import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET || "secret";

export async function register(req, res){
  const { name, email, password, role } = req.body;
  if(!email || !password || !name) return res.status(400).json({ error: "missing fields" });
  const existing = await User.findOne({ email });
  if(existing) return res.status(400).json({ error: "email already in use" });
  const hash = await bcrypt.hash(password, 10);
  const user = new User({ name, email, passwordHash: hash, role: role || "basis" });
  await user.save();
  res.json({ id: user._id, email: user.email });
}

export async function login(req, res){
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if(!user) return res.status(401).json({ error: "invalid credentials" });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if(!ok) return res.status(401).json({ error: "invalid credentials" });
  const token = jwt.sign({ id: user._id, role: user.role, email: user.email }, JWT_SECRET, { expiresIn: "8h" });
  res.json({ token, user: { id: user._id, email: user.email, name: user.name, role: user.role } });
}
