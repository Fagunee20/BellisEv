import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import caseRoutes from "./routes/caseRoutes.js";
import inquiryRoutes from "./routes/inquiryRoutes.js";
import fieldRoutes from "./routes/fieldRoutes.js";
import presetRoutes from "./routes/presetRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";

const app = express();
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/cases", caseRoutes);
app.use("/api/inquiries", inquiryRoutes);
app.use("/api/fields", fieldRoutes);
app.use("/api/presets", presetRoutes);
app.use("/api/users", userRoutes);
app.use("/api/statistics", statsRoutes);

const PORT = process.env.PORT || 5000;
(async () => {
  await connectDB();
  // create default admin if needed
  app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
})();
