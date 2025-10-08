// src/middlewares/AuthMiddleware.ts
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const SECRET = process.env.JWT_SECRET as string;

export const verificarToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ auth: false, message: "Token não fornecido" });
  }

  const token = authHeader.split(" ")[1]; // Espera receber "Bearer <token>"

  if (!token) {
    return res.status(401).json({ auth: false, message: "Token inválido" });
  }

  try {
    const decoded = jwt.verify(token, SECRET);
    req.body.usuario = decoded; // opcional, pra usar dados do usuário nas rotas
    next(); // permite continuar para a rota
  } catch (error) {
    return res.status(401).json({ auth: false, message: "Token inválido ou expirado" });
  }
};
