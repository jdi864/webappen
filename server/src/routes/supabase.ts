import { Router, Request, Response } from "express";
import { createClient } from "@supabase/supabase-js";

const router = Router();

// Hjelpefunksjon som lager Supabase-klienten
function getSupabase() {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Mangler SUPABASE_URL eller SUPABASE_ANON_KEY i .env");
  }

  return createClient(supabaseUrl, supabaseKey);
}

// Henter alle brukere fra Supabase (eksempel)
router.get("/users", async (_req: Request, res: Response) => {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase.from("users").select("*");

    if (error) throw error;

    res.json({ users: data });
  } catch (feil) {
    // TypeError betyr at .env mangler, send vennlig melding
    const melding = feil instanceof Error ? feil.message : "Ukjent feil";
    res.status(500).json({ error: melding });
  }
});

// Legger til en ny bruker
router.post("/users", async (req: Request, res: Response) => {
  try {
    const supabase = getSupabase();
    const { name, email } = req.body;

    // Validerer input
    if (!name || !email) {
      res.status(400).json({ error: "name og email er påkrevd" });
      return;
    }

    const { data, error } = await supabase
      .from("users")
      .insert({ name, email })
      .select();

    if (error) throw error;

    res.status(201).json({ user: data[0] });
  } catch (feil) {
    const melding = feil instanceof Error ? feil.message : "Ukjent feil";
    res.status(500).json({ error: melding });
  }
});

export default router;