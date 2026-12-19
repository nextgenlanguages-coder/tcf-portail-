/* =====================================================================
 * NextGen Languages — Accès enseignant aux copies reçues (protégé par PIN)
 *   GET    /api/resultats              liste des copies + résultats finaux
 *   GET    /api/resultats?id=XXX       copie complète
 *   PUT    /api/resultats?id=XXX       enregistre notes / commentaire / correction IA
 *   POST   /api/resultats?id=XXX&action=relancer-ia   relance la correction IA
 *   DELETE /api/resultats?id=XXX       supprime la copie
 * En-tête obligatoire : x-teacher-pin
 * ===================================================================== */
import { json, env, clean, originOf, checkPin, copiesStore, saveRecord } from "../lib/tcf.mjs";

export const config = { path: "/api/resultats" };

// Grille manuelle EE : { "0": { crit: { realisationTache: 4, ... }, note: 14 }, ... }
function sanitizeGrid(g) {
  const out = {};
  if (!g || typeof g !== "object") return out;
  for (const k of Object.keys(g).slice(0, 5)) {
    const t = g[k] || {}, crit = {};
    for (const c of ["realisationTache", "coherence", "lexique", "grammaire"]) {
      const v = Number(t.crit && t.crit[c]);
      if (isFinite(v) && v >= 0 && v <= 5) crit[c] = Math.round(v * 2) / 2;
    }
    const n = Number(t.note);
    out[String(k).replace(/\D/g, "").slice(0, 2) || "0"] = { crit, note: isFinite(n) && n >= 0 && n <= 20 ? Math.round(n) : null };
  }
  return out;
}

function noteOrNull(v) {
  if (v === "" || v == null) return null;
  const n = Number(v);
  return isFinite(n) && n >= 0 && n <= 20 ? Math.round(n) : null;
}

export default async (req) => {
  const auth = checkPin(req);
  if (!auth.ok) return auth.res;
  const url = new URL(req.url);
  const id = (url.searchParams.get("id") || "").replace(/[^A-Za-z0-9_-]/g, "");
  const store = copiesStore();

  try {
    if (req.method === "GET" && !id) {
      const { blobs } = await store.list();
      const items = await Promise.all(blobs.slice(0, 1000).map(async b => {
        try {
          const rec = await store.get(b.key, { type: "json" });
          if (!rec) return null;
          return {
            id: rec.id, receivedAt: rec.receivedAt, updatedAt: rec.updatedAt, testId: rec.testId, testTitle: rec.testTitle,
            candidate: rec.candidate, aiStatus: rec.ai ? rec.ai.status : "", aiStartedAt: rec.ai ? rec.ai.startedAt : null,
            final: rec.final, validated: !!(rec.teacher && rec.teacher.validated)
          };
        } catch (e) { return null; }
      }));
      const list = items.filter(Boolean).sort((a, b) => String(b.receivedAt).localeCompare(String(a.receivedAt)));
      return json(200, { items: list, aiConfigured: !!env("ANTHROPIC_API_KEY") });
    }

    if (!id) return json(400, { error: "Identifiant manquant." });
    const rec = await store.get(id, { type: "json" });
    if (!rec) return json(404, { error: "Copie introuvable (déjà supprimée ?)." });

    if (req.method === "GET") return json(200, rec);

    if (req.method === "DELETE") {
      await store.delete(id);
      return json(200, { ok: true });
    }

    if (req.method === "POST" && url.searchParams.get("action") === "relancer-ia") {
      if (!env("ANTHROPIC_API_KEY")) return json(400, { error: "ANTHROPIC_API_KEY n'est pas configurée sur Netlify." });
      rec.ai = { ...(rec.ai || {}), status: "en_attente", startedAt: null };
      await saveRecord(rec);
      const r = await fetch(originOf(req) + "/.netlify/functions/correction-ia-background", {
        method: "POST", headers: { "Content-Type": "application/json", "x-teacher-pin": env("TEACHER_PIN") }, body: JSON.stringify({ id })
      });
      return json(200, { ok: true, background: r.status });
    }

    if (req.method === "PUT") {
      let body;
      try { body = await req.json(); } catch (e) { return json(400, { error: "Requête invalide." }); }
      if (body.notes) {
        rec.notes = { ee: noteOrNull(body.notes.ee), eo: noteOrNull(body.notes.eo), source: clean(body.notes.source || "enseignant", 20) };
      }
      if (body.teacher) {
        rec.teacher = {
          comment: clean(body.teacher.comment, 4000), examiner: clean(body.teacher.examiner, 120),
          corrDate: clean(body.teacher.corrDate, 20), validated: !!body.teacher.validated,
          eeGrid: sanitizeGrid(body.teacher.eeGrid)
        };
      }
      if (body.ai && typeof body.ai === "object") {
        // Correction IA faite depuis le portail (secours si l'arrière-plan n'a pas fonctionné)
        rec.ai = { status: clean(body.ai.status, 20) || "termine", ee: body.ai.ee || {}, eo: body.ai.eo || {}, errors: Array.isArray(body.ai.errors) ? body.ai.errors.slice(0, 10) : [], startedAt: rec.ai && rec.ai.startedAt, finishedAt: new Date().toISOString(), source: "portail" };
      }
      await saveRecord(rec);
      return json(200, { ok: true, final: rec.final });
    }
    return json(405, { error: "Méthode non autorisée." });
  } catch (e) {
    return json(500, { error: "Erreur serveur : " + e.message });
  }
};
