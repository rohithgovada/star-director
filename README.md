# STAR DIRECTOR

> **Your Vision. Your Story. Your Cinema.**  
> *India's Complete Film & Entertainment Career Guidance and Creative Development Platform.*

---

## Features Included

1. **Explore Cinema Industries (14 Guides)** — South Indian (Telugu/Tollywood, Tamil/Kollywood, Malayalam/Mollywood, Kannada/Sandalwood), North Indian (Hindi/Bollywood, Punjabi, Marathi, Bengali, Other Regional) and International (Hollywood, British, Korean, Japanese, Other World Cinema).
2. **Cinema Flavour Generator** — Industry × Story Flavour × Budget Scale × Language customization.
3. **North & South Indian Creative Studio** — Separate regional creative modes plus Cross-Industry Concept Blender.
4. **Hollywood Inspiration Studio** — High-concept genres, 10 international filmmaking concepts and Indo-Global Fusion Generator.
5. **AI Creative Studio (10 Tools)** — Story Idea, Cinema Flavour, Movie Titles, Climax, Dialogue Writer, Screenplay Assistant, Character Creator, Plot Twists, Scene Generator, Concept Pitch — with **Copy, Edit, Regenerate & Save to Workspace**.
6. **Indian Film Industry Entry Roadmaps** — General 13-step roadmap + dedicated roadmaps for Telugu, Tamil, Malayalam, Kannada, Hindi and Regional industries.
7. **Reality Shows & Bigg Boss Preparation Guide** — 10 reality show formats + 8-step Bigg Boss prep checklist & official-only safety reminders.
8. **Anchoring & Hosting Career Guide** — 11 specializations, 10-skill learning roadmap, and AI Anchoring Script & Interview Question Generator.
9. **17 Film Departments & Careers** — Detailed role guides with responsibilities, skills, tools, resources, beginner projects & career roadmaps (with category tabs & search).
10. **Audition & Portfolio Builder** — Role-based checklists, auto-draft self-introduction template and saved portfolio cards.
11. **Filmmaking Education Academy (17 Lessons)** — Visual inline SVG diagrams (Three-Act Curve, Three-Point Lighting, Shot Sizes, J/L-Cut, Sound Layers, Navarasa), practical exercises, terminology & progress tracking.
12. **My Movie Workspace** — JWT-authenticated user accounts, movie projects CRUD, linked creative drafts, Markdown & JSON project export.
13. **AI Entertainment Career Assistant** — Interactive career guidance mentor with quick prompts.
14. **Authenticity & Artist Safety** — Scam warnings, official institutional links (FTII, SRFTI, NSD, NFDC, IFFI, SWA India) and clear disclaimers.

---

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (zero build step, responsive desktop/tablet/mobile)
- **Backend:** Node.js & Express.js (`helmet`, `cors`, `express-rate-limit`, `bcryptjs`, `jsonwebtoken`)
- **Database:** MySQL (`mysql2/promise` with full parameterized queries in `server/db.js` and schema in `db/schema.sql`; includes an automatic local JSON fallback if MySQL is not running yet so you can preview immediately)
- **AI Integration:** Secure backend-only integration supporting `gemini`, `openai` (or compatible endpoint), and a built-in original **Cinema Engine** fallback (never exposes API keys to the frontend)

---

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```

Set at minimum:
- `JWT_SECRET` — a long random string
- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` — your MySQL credentials
- *(Optional)* `AI_PROVIDER` (`gemini` or `openai`), `AI_API_KEY`, `AI_MODEL`

### 3. Set Up MySQL Database
Run the schema file:
```bash
mysql -u root -p < db/schema.sql
```

### 4. Start the Server
```bash
npm start
```
Open **http://localhost:3000** in your browser.

---

## Verification & Automated Tests

```bash
npm run check   # JS syntax, HTML ID integrity, CSP inline-handler audit & nav-link checks
npm test        # Full end-to-end API & UI smoke tests across all 11 AI tools, auth, CRUD & export
```

GitHub Actions automatically runs both `npm run check` and `npm test` on every push and pull request (see `.github/workflows/ci.yml`).

---

## Deployment Options

### Option A — Docker Compose (App + MySQL 8.0)
```bash
docker compose up -d --build
```
This launches both the **Star Director** Node.js app and **MySQL 8.0** pre-initialized with `db/schema.sql` and a persistent volume.

### Option B — Render (1-Click Blueprint)
Connect your GitHub repository to Render — it automatically detects `render.yaml`. Add your managed MySQL connection string as `MYSQL_URL` (with `DB_SSL=true`) and optional `AI_PROVIDER` / `AI_API_KEY` in Render Environment Variables. *(Schema tables auto-initialize on first MySQL connection!)*

### Option C — Railway / Cloud VPS
Deploy directly from GitHub (`npm start`). Provide `MYSQL_URL` (or `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`) and `JWT_SECRET`.

---

## Final Brand Message

> *"From Indian Cinema to Global Dreams — Your Journey Starts with Star Director."*
