import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import supabaseRouter from "./routes/supabase.js";

// Laster miljøvariabler fra .env-filen
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Laster .env fra prosjektroten
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware – kjører på hver forespørsel
app.use(cors());             // Tillater andre domener å snakke med API-et
app.use(express.json());     // Leser JSON fra forespørsler

// Enkel test-rute – sjekk at serveren fungerer
app.get("/api/hello", (_req, res) => {
  res.json({ message: "Hei fra serveren! 🚀" });
});

// Supabase-ruter (kommer i steg 4)
app.use("/api", supabaseRouter);

// Starter serveren
app.listen(PORT, () => {
  console.log(`Server kjører på http://localhost:${PORT}`);
});