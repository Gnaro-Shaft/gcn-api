/*
  Visit.js — Modèle Mongoose

  Un modèle = la structure d'un document MongoDB.
  C'est comme définir les colonnes d'une table SQL,
  mais pour une base de données NoSQL.

  Chaque visite stockée ressemblera à ça :
  {
    date: "2026-03-14",
    count: 3
  }
*/

import mongoose from "mongoose";

/*
  Le Schema définit la structure du document.
  On précise le type de chaque champ.
*/
const visitSchema = new mongoose.Schema({
  date: { type: String, required: true, unique: true },
  count: { type: Number, default: 0 },
});

/*
  On crée le modèle à partir du schema.
  "Visit" → MongoDB créera une collection "visits".
*/
export default mongoose.model("Visit", visitSchema);
