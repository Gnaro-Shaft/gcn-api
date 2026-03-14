/*
  auth.js — Middleware d'authentification

  Un middleware = une fonction qui s'exécute
  AVANT la route pour vérifier quelque chose.

  req  → la requête entrante
  res  → la réponse à envoyer
  next → "passe à la suite" (la vraie route)

  Flux :
  Requête → middleware auth → route protégée
                ↓ si token invalide
            401 Unauthorized
*/

import jwt from "jsonwebtoken";

export default function authMiddleware(req, res, next) {
  /*
    Le token est envoyé dans le header HTTP :
    Authorization: Bearer eyJhbGc...
    
    On récupère la deuxième partie après "Bearer ".
  */
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Token manquant" });
  }

  try {
    /*
      jwt.verify() vérifie :
      1. Le token est valide (pas modifié)
      2. Il n'est pas expiré
      
      Si OK → decoded contient les données du token
      Si KO → throw une erreur → caught par le catch
    */
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // On attache les données au req pour les utiliser dans la route
    req.user = decoded;
    next(); // tout est OK → on passe à la route
  } catch (err) {
    return res.status(401).json({ error: "Token invalide" });
  }
}
