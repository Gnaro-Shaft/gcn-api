/*
  index.js — Point d'entrée du serveur

  C'est ici qu'on :
  1. Configure Express
  2. Connecte MongoDB
  3. Déclare les routes
  4. Lance le serveur
*/

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import authRouter from "./routes/auth.js";
import visitsRouter from "./routes/visits.js";

// Charge les variables du fichier .env
// process.env.PORT, process.env.MONGO_URI... sont maintenant accessibles
dotenv.config();

const app = express();

/*
  Middleware = fonction qui s'exécute sur CHAQUE requête
  avant d'arriver à la route.
  
  express.json()  → lit le body JSON des requêtes POST
  cors()          → autorise le frontend (localhost:5173) à appeler l'API
*/
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5174", "https://gcn-dashboard.vercel.app"],
  }),
);

// Les routes
app.use("/api/auth", authRouter);
app.use("/api/visits", visitsRouter);

// Route de test — pour vérifier que le serveur tourne
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Serveur GCN en ligne ✅" });
});

// Connexion MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connecté"))
  .catch((err) => console.error("❌ MongoDB erreur :", err));

// Lancement du serveur
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
