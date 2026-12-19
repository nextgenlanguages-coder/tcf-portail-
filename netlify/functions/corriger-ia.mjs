/* =====================================================================
 * NextGen Languages — Correction d'une tâche EE / EO par l'IA (à la demande)
 * POST /api/corriger-ia  — utilisée par correcteur.html (bouton « Corriger par l'IA »)
 * La clé API reste côté serveur. Le PIN enseignant est vérifié ici.
 * ===================================================================== */
import { json, env, anthropicRequest } from "../lib/tcf.mjs";

export const config = { path: "/api/corriger-ia" };

export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "Méthode non autorisée." });
  if (!env("ANTHROPIC_API_KEY")) return json(500, { error: "La variable ANTHROPIC_API_KEY n'est pas configurée sur Netlify." });
  const serverPin = env("TEACHER_PIN");
  if (!serverPin) return json(500, { error: "La variable TEACHER_PIN n'est pas configurée sur Netlify." });

  let body;
  try { body = await req.json(); } catch (e) { return json(400, { error: "Requête invalide (JSON attendu)." }); }
  if (!body || String(body.pin || "") !== String(serverPin)) {
    return json(401, { error: "Code PIN refusé par le serveur. Vérifiez que TEACHER_PIN sur Netlify est identique au code utilisé." });
  }
  if (body.kind !== "ee" && body.kind !== "eo") return json(400, { error: "Type de correction inconnu." });
  const task = body.task && typeof body.task === "object" ? body.task : {};

  let upstream;
  try { upstream = await anthropicRequest(body.kind, task, true); }
  catch (e) { return json(/Aucun texte/.test(e.message) ? 400 : 502, { error: e.message }); }
  if (!upstream.ok) {
    let detail = "";
    try { const j = await upstream.json(); detail = (j && j.error && j.error.message) || ""; } catch (e) { /* ignore */ }
    return json(502, { error: `L'API Claude a répondu ${upstream.status}${detail ? " : " + detail : ""}` });
  }

  // Relais en streaming pour éviter les délais d'expiration
  const enc = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const reader = upstream.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += dec.decode(value, { stream: true }).replace(/\r\n/g, "\n");
          let idx;
          while ((idx = buf.indexOf("\n\n")) >= 0) {
            const evt = buf.slice(0, idx);
            buf = buf.slice(idx + 2);
            const data = evt.split("\n").filter(l => l.startsWith("data:")).map(l => l.slice(5).trim()).join("");
            if (!data) continue;
            let d;
            try { d = JSON.parse(data); } catch (e) { continue; }
            if (d.type === "content_block_delta" && d.delta && d.delta.type === "text_delta") controller.enqueue(enc.encode(d.delta.text));
            else if (d.type === "message_delta" && d.delta && d.delta.stop_reason === "max_tokens") controller.enqueue(enc.encode("\n[[ERREUR_IA]] Réponse tronquée (trop longue)."));
            else if (d.type === "error") controller.enqueue(enc.encode("\n[[ERREUR_IA]] " + ((d.error && d.error.message) || "Erreur de l'API.")));
          }
        }
      } catch (e) {
        controller.enqueue(enc.encode("\n[[ERREUR_IA]] " + e.message));
      }
      controller.close();
    }
  });
  return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
};
