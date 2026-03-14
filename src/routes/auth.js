/*
  auth.js — Route de login

  POST /api/auth/login
  Body : { password: "gcn2026" }
  
  Si mot de passe correct → renvoie un JWT token.
  Le frontend stockera ce token et l'enverra
  à chaque requête protégée.
*/

import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const router = express.Router();

/*
  Le mot de passe hashé.
  On ne stocke JAMAIS un mot de passe en clair.
  
  bcrypt.hash("gcn2026", 10) génère ce hash.
  On le génère une fois et on le met ici en dur
  (en Phase 4 on le mettra dans MongoDB).

  Pour regénérer ce hash si tu changes de mot de passe :
  node -e "import('bcrypt').then(b => b.default.hash('tonMotDePasse', 10).then(console.log))"
*/
const PASSWORD_HASH =
  "$2b$10$j/IwSEmfJGw7R1zVvzRqEeoPXIrgK4xC5yDj/Rb1yNAPS65NeJYSW";

router.post("/login", async (req, res) => {
  const { password } = req.body;

  if (!password) {
    return res.status(400).json({ error: "Mot de passe requis" });
  }

  try {
    /*
      bcrypt.compare() compare le mot de passe tapé
      avec le hash stocké. Retourne true ou false.
      
      C'est sécurisé car on ne peut pas retrouver
      le mot de passe original depuis le hash.
    */
    const isValid = await bcrypt.compare(password, PASSWORD_HASH);

    if (!isValid) {
      return res.status(401).json({ error: "Mot de passe incorrect" });
    }

    /*
      jwt.sign() crée un token avec :
      - un payload (données à stocker dans le token)
      - le secret (pour signer le token)
      - une expiration (le token expire dans 24h)
    */
    const token = jwt.sign(
      { user: "gcn" }, // payload
      process.env.JWT_SECRET, // secret
      { expiresIn: "24h" }, // expiration
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
