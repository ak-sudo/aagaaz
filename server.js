import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import scanRoutes from "./routes/scanRoutes.js";  // <-- MUST MATCH FILE NAME EXACTLY

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors({ origin: "*" }));

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/scan", scanRoutes);  // <-- MUST MATCH FILE NAME EXACTLY


app.get("/", (req, res) => {
    res.send("Admin Auth API Running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
