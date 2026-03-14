/*
  visits.js — Routes des visites

  GET  /api/visits       → récupère les stats (protégé)
  POST /api/visits/track → enregistre une visite (public)
*/

import express from "express";
import Visit from "../models/Visit.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

/*
  POST /api/visits/track — public
  Appelé par le site vitrine à chaque visite.
  Incrémente le compteur du jour dans MongoDB.
*/
router.post("/track", async (req, res) => {
  try {
    // Date du jour → "2026-03-14"
    const today = new Date().toISOString().split("T")[0];

    /*
      findOneAndUpdate() :
      - cherche un document avec { date: today }
      - si trouvé → incrémente count de 1
      - si pas trouvé → crée le document (upsert: true)
      - retourne le document mis à jour (new: true)
    */
    const visit = await Visit.findOneAndUpdate(
      { date: today },
      { $inc: { count: 1 } }, // $inc = incrémenter
      { upsert: true, new: true },
    );

    res.json({ date: visit.date, count: visit.count });
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

/*
  GET /api/visits — protégé par le middleware auth
  Retourne les stats pour le dashboard.
  
  authMiddleware est passé en 2ème paramètre →
  il s'exécute AVANT la fonction de la route.
*/
router.get("/", authMiddleware, async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];

    // Total de toutes les visites
    const all = await Visit.find();
    const total = all.reduce((acc, v) => acc + v.count, 0);

    // Visites du jour
    const todayDoc = await Visit.findOne({ date: today });

    res.json({
      total,
      today: todayDoc?.count || 0,
    });
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
