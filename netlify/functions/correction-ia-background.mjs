/* =====================================================================
 * NextGen Languages — Correction IA en arrière-plan (jusqu'à 15 minutes)
 * POST /.netlify/functions/correction-ia-background   { id }
 * Appelée par soumettre.mjs (et par le portail enseignant pour relancer).
 * Corrige les 3 tâches d'EE et les 3 tâches d'EO, puis enregistre les notes.
 * ===================================================================== */
import { env, originOf, loadTests, copiesStore, saveRecord, aiJobs, gradeTask, globalNote } from "../lib/tcf.mjs";

export default async (req) => {
  const pin = env("TEACHER_PIN");
  if (!pin || req.headers.get("x-teacher-pin") !== pin) return;
  let id = null;
  try { id = (await req.json()).id; } catch (e) { return; }
  if (!id) return;
  try {
    const store = copiesStore();
    const rec = await store.get(String(id), { type: "json" });
    if (!rec) return;
    if (rec.ai && rec.ai.status === "en_cours" && rec.ai.startedAt && Date.now() - Date.parse(rec.ai.startedAt) < 10 * 60000) return;

    rec.ai = { status: "en_cours", ee: {}, eo: {}, errors: [], startedAt: new Date().toISOString(), finishedAt: null };
    await saveRecord(rec);

    const tests = await loadTests(originOf(req));
    const test = tests.find(t => t.testId === rec.testId);
    if (!test) throw new Error("Test introuvable : " + rec.testId);

    let jobs = aiJobs(test, rec.copy);
    // Aucune transcription orale (navigateur sans reconnaissance vocale) : l'EO sera notée par l'enseignant
    const eoJobs = jobs.filter(j => j.kind === "eo");
    rec.ai.eoManual = eoJobs.length > 0 && eoJobs.every(j => !j.task.text.trim());
    if (rec.ai.eoManual) jobs = jobs.filter(j => j.kind !== "eo");
    await Promise.all(jobs.map(async j => {
      if (!j.task.text.trim()) { rec.ai[j.kind][j.k] = { vide: true, noteSur20: 0 }; return; }
      try { rec.ai[j.kind][j.k] = await gradeTask(j.kind, j.task); }
      catch (e) { rec.ai.errors.push(`${j.kind.toUpperCase()} tâche ${j.k + 1} : ${e.message}`); }
    }));

    // Les notes IA ne remplacent jamais une note déjà validée par l'enseignant
    const validated = rec.teacher && rec.teacher.validated;
    const gEE = globalNote(rec.ai.ee, (test.ee || []).length);
    const gEO = globalNote(rec.ai.eo, (test.eo || []).length);
    if (!validated) {
      if (gEE != null) rec.notes.ee = gEE;
      if (gEO != null) rec.notes.eo = gEO;
      rec.notes.source = "ia";
    }
    rec.ai.status = rec.ai.errors.length ? "erreur" : "termine";
    rec.ai.finishedAt = new Date().toISOString();
    await saveRecord(rec);
  } catch (e) {
    try {
      const store = copiesStore();
      const rec = await store.get(String(id), { type: "json" });
      if (rec) {
        rec.ai = rec.ai || {};
        rec.ai.status = "erreur";
        rec.ai.errors = (rec.ai.errors || []).concat([e.message]);
        rec.ai.finishedAt = new Date().toISOString();
        await saveRecord(rec);
      }
    } catch (e2) { /* rien à faire */ }
  }
};
