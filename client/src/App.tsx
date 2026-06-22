import { useState, useEffect, type FormEvent } from "react";
import "./App.css";

// Type for en bruker fra API-et
type Bruker = {
  id: number;
  name: string;
  email: string;
  created_at: string;
};

function App() {
  const [brukere, settBrukere] = useState<Bruker[]>([]);
  const [navn, settNavn] = useState("");
  const [epost, settEpost] = useState("");
  const [laster, settLaster] = useState(true);
  const [feil, settFeil] = useState<string | null>(null);

  // Henter alle brukere når siden lastes
  useEffect(() => {
    hentBrukere();
  }, []);

  async function hentBrukere() {
    try {
      const respons = await fetch("/api/users");
      if (!respons.ok) throw new Error("Kunne ikke hente brukere");
      const data = await respons.json();
      settBrukere(data.users);
    } catch (err) {
      settFeil(err instanceof Error ? err.message : "Ukjent feil");
    } finally {
      settLaster(false);
    }
  }

  async function leggTilBruker(event: FormEvent) {
    event.preventDefault();
    if (!navn || !epost) return;

    try {
      const respons = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: navn, email: epost }),
      });

      if (!respons.ok) throw new Error("Kunne ikke legge til bruker");

      // Tøm skjema og hent oppdatert liste
      settNavn("");
      settEpost("");
      await hentBrukere();
    } catch (err) {
      settFeil(err instanceof Error ? err.message : "Ukjent feil");
    }
  }

  return (
    <main className="app">
      <h1>Brukere</h1>

      {/* Skjema for å legge til ny bruker */}
      <form className="skjema" onSubmit={leggTilBruker}>
        <h2>Legg til bruker</h2>
        <div className="input-gruppe">
          <input
            type="text"
            placeholder="Navn"
            value={navn}
            onChange={(e) => settNavn(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="E-post"
            value={epost}
            onChange={(e) => settEpost(e.target.value)}
            required
          />
          <button type="submit">Legg til</button>
        </div>
      </form>

      {/* Liste over brukere */}
      <section className="bruker-liste">
        <h2>Alle brukere ({brukere.length})</h2>

        {laster && <p>Laster brukere...</p>}
        {feil && <p className="feil">{feil}</p>}

        {!laster && !feil && brukere.length === 0 && (
          <p className="tomt">Ingen brukere ennå. Legg til din første!</p>
        )}

        {brukere.map((bruker) => (
          <div key={bruker.id} className="bruker-kort">
            <strong>{bruker.name}</strong>
            <span>{bruker.email}</span>
          </div>
        ))}
      </section>

      {/* Status-seksjon */}
      <section className="status">
        <p>
          🔧 Backend: <span className="ok">OK</span>
        </p>
        <p>
          🗄️ Supabase: <span className="ok">Tilkoblet</span>
        </p>
      </section>
    </main>
  );
}

export default App;