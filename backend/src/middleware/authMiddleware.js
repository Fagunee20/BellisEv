import jwt from "jsonwebtoken";
import User from "../models/User.js";
import dotenv from "dotenv";
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET || "secret";

export async function requireAuth(req, res, next){
  const auth = req.headers.authorization;
  if(!auth || !auth.startsWith("Bearer ")) return res.status(401).json({ error: "token missing" });
  try{
    const token = auth.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id).select("-passwordHash");
    if(!user) return res.status(401).json({ error: "invalid token" });
    req.user = user;
    next();
  } catch(err){
    return res.status(401).json({ error: "invalid token" });
  }
}

export function requireRole(roles = []){
  return (req, res, next) => {
    if(!req.user) return res.status(401).json({ error: "auth required" });
    if(roles.length === 0 || roles.includes(req.user.role)) return next();
    return res.status(403).json({ error: "forbidden" });
  };
}
