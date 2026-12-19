/* =====================================================================
 * NextGen Languages — Réception d'une copie de candidat
 * POST /api/soumettre  — appelée automatiquement par index.html à la fin de l'examen
 * 1. vérifie la copie   2. corrige CO et CE   3. enregistre sur le serveur
 * 4. lance la correction IA de l'EE et de l'EO en arrière-plan
 * Le candidat ne reçoit aucun score (seulement un accusé de réception).
 * ===================================================================== */
import { json, env, clean, originOf, loadTests, gradeQCM, copiesStore, saveRecord } from "../lib/tcf.mjs";

export const config = { path: "/api/soumettre" };

const MAX_BODY = 300000; // ~300 Ko

export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "Méthode non autorisée." });
  let raw;
  try { raw = await req.text(); } catch (e) { return json(400, { error: "Requête illisible." }); }
  if (raw.length > MAX_BODY) return json(413, { error: "Copie trop volumineuse." });
  let copy;
  try { copy = JSON.parse(raw); } catch (e) { return json(400, { error: "Copie invalide (JSON)." }); }
  if (!copy || copy.format !== "NGL-TCF-COPIE" || !copy.testId || !copy.answers || !copy.candidate) {
    return json(400, { error: "Ce contenu n'est pas une copie d'examen valide." });
  }
  const submissionId = clean(copy.submissionId, 80).replace(/[^A-Za-z0-9_-]/g, "");
  if (submissionId.length < 8) return json(400, { error: "Identifiant de copie manquant." });

  const origin = originOf(req);
  let tests;
  try { tests = await loadTests(origin); } catch (e) { return json(500, { error: e.message }); }
  const test = tests.find(t => t && t.testId === copy.testId);
  if (!test) return json(400, { error: `Le test « ${clean(copy.testId, 40)} » n'existe pas sur le serveur.` });

  const store = copiesStore();
  try {
    // Anti-doublon : une même copie renvoyée deux fois n'est enregistrée qu'une fois
    const existing = await store.getMetadata(submissionId);
    if (existing) return json(200, { ok: true, id: submissionId, duplicate: true });
  } catch (e) { /* on continue */ }

  // Nettoyage de la copie (limites de taille)
  copy.candidate = {
    name: clean(copy.candidate.name, 120), email: clean(copy.candidate.email, 160), phone: clean(copy.candidate.phone, 40), civility: ["M.", "Mme"].includes(copy.candidate.civility) ? copy.candidate.civility : ""
  };
  if (Array.isArray(copy.expressionEcrite)) copy.expressionEcrite = copy.expressionEcrite.slice(0, 5).map(t => ({ ...t, text: clean(t && t.text, 8000) }));
  if (Array.isArray(copy.expressionOrale)) copy.expressionOrale = copy.expressionOrale.slice(0, 5).map(t => ({ ...t, transcript: clean(t && t.transcript, 8000) }));

  const rec = {
    id: submissionId,
    receivedAt: new Date().toISOString(),
    testId: test.testId,
    testTitle: test.title || "",
    candidate: copy.candidate,
    copy,
    co: gradeQCM(test.co, copy.answers.co, "co"),
    ce: gradeQCM(test.ce, copy.answers.ce, "ce"),
    ai: { status: env("ANTHROPIC_API_KEY") ? "en_attente" : "non_configuree", ee: {}, eo: {}, errors: [], startedAt: null, finishedAt: null },
    notes: { ee: null, eo: null, source: null },
    teacher: { comment: "", examiner: "", corrDate: "", validated: false }
  };
  try { await saveRecord(rec); }
  catch (e) { return json(500, { error: "Enregistrement impossible : " + e.message }); }

  // Déclenche la correction IA en arrière-plan (réponse immédiate 202)
  if (rec.ai.status === "en_attente") {
    try {
      await fetch(origin + "/.netlify/functions/correction-ia-background", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-teacher-pin": env("TEACHER_PIN") || "" },
        body: JSON.stringify({ id: rec.id })
      });
    } catch (e) { /* le portail enseignant relancera la correction si besoin */ }
  }
  return json(200, { ok: true, id: rec.id });
};
