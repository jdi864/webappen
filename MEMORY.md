# PROSJEKTHUKOMMELSE

## 📅 22. JUNI 2026

- Startet prosjektet
- Valgt stack: React + Node.js + Supabase
- Installert Claude Code

## ✅ FULLFØRT

- [x] Opprettet prosjektstruktur (rot-package.json med concurrently)
- [x] Satt opp Express + TypeScript backend (`/api/hello`, cors, dotenv)
- [x] Satt opp React + Vite frontend (proxy til server, App.tsx med server-sjekk)
- [x] Lagt til Supabase-ruter (`/api/users` GET/POST)
- [x] Supabase-tilkobling verifisert (`GET /api/users` returnerer `{"users":[]}`)
- [x] Bygget bruker-side i frontend (legg til + vis brukere)
- [x] Verifisert: TypeScript 0 feil, server svarer, frontend bygger

## 📁 PROSJEKTSTRUKTUR

```text
webappen/
├── package.json          # Rot: kjører client + server samtidig
├── .env                  # Miljøvariabler (Supabase, PORT)
├── .env.example          # Mal for .env
├── RULES.md              # Prosjektets grunnlov
├── MEMORY.md             # Denne filen
│
├── client/               # React + TypeScript (Vite)
│   ├── src/
│   │   ├── App.tsx       # Hoved-side med server-tilkoblingstest
│   │   ├── App.css       # Stilark
│   │   ├── main.tsx      # Inngangspunkt
│   │   └── ...
│   ├── index.html
│   ├── vite.config.ts    # Proxy /api → localhost:5000
│   └── package.json
│
└── server/               # Node.js + Express + TypeScript
    ├── src/
    │   ├── index.ts      # Express-server med ruter
    │   └── routes/
    │       └── supabase.ts  # Supabase CRUD (GET/POST users)
    ├── tsconfig.json
    └── package.json
```

## ⏭️ NESTE STEG

- Legg til flere API-endepunkter (slett/rediger bruker)
- Bygg ut frontend med flere sider (ruting)

## 🐛 FEIL

- Ingen feil så langt ✅