# Portfolio bertii1.dev — Design Spec
Date: 2026-03-27

## Obiettivo

Vetrina personale per Filippo Berti (GitHub: Bertii1) che si aggiorna automaticamente dai repo pubblici GitHub. Stile tech/hacker con effetti visivi ricchi.

## Stack

- **Framework:** Next.js 14 (App Router)
- **Deploy:** Vercel (gratuito)
- **Dati:** GitHub API pubblica con ISR (revalidate: 3600s)
- **Stile:** Tailwind CSS + CSS custom per effetti
- **Linguaggio:** TypeScript

## Architettura

```
/app
  layout.tsx           → layout globale con particelle + scanlines
  page.tsx             → one-page: tutte le sezioni
  /api/github/route.ts → proxy GitHub API (evita rate limit lato client)
/components
  /Hero/
    Hero.tsx           → finestra terminale animata
    MatrixRain.tsx     → canvas Matrix in background
    Typewriter.tsx     → hook per effetto typewriter
  /About/
    About.tsx          → bio + stats GitHub live
    GlitchText.tsx     → effetto glitch RGB sul nome
  /Projects/
    Projects.tsx       → griglia card filtrabili
    ProjectCard.tsx    → singola card repo
    FilterBar.tsx      → filtri per linguaggio
  /Skills/
    Skills.tsx         → badge tecnici raggruppati
  /Contact/
    Contact.tsx        → link GitHub + email
  /shared/
    Particles.tsx      → particelle interattive (sfondo globale)
    Scanlines.tsx      → overlay CRT globale
    ScrollReveal.tsx   → wrapper fade-in allo scroll
/lib
  github.ts            → fetch GitHub API con cache ISR
  types.ts             → tipi TypeScript
```

## Sezioni

### 1. Hero
- Finestra terminale simulata con pulsanti macOS (rosso/giallo/verde)
- Matrix rain canvas in background (caratteri verdi che cadono)
- Typewriter che scrive in sequenza:
  ```
  $ whoami
  > filippo_berti — developer
  $ ls projects/
  > classeviva/ blockchain/ balistica/ cybersec/ ...
  $ cat skills.txt
  > JS · Java · Python · PHP · Docker · MQTT
  ```
- Cursore verde lampeggiante alla fine
- CTA buttons: `./projects` e `./about`

### 2. About
- Breve bio testuale
- Stats GitHub live (fetch ISR):
  - Repo pubblici: 22
  - Followers: 12
  - Linguaggi principali (calcolati dai repo)
- "FILIPPO BERTI" con glitch effect RGB (spostamenti CSS al hover + loop)
- Hireable badge verde

### 3. Progetti
- Card generate dinamicamente da GitHub API (solo repo non-fork)
- Ogni card:
  - Nome repo
  - Descrizione (o "No description" se assente)
  - Linguaggio con pallino colorato (colori GitHub standard)
  - Numero stars
  - Link al repo (icona GitHub)
  - Data ultimo aggiornamento
- FilterBar per linguaggio: All | JavaScript | Java | Python | PHP | HTML
- Animazione fade-in allo scroll (Intersection Observer)
- Ordine: per data aggiornamento (più recente prima)

### 4. Skills
Badge tecnici raggruppati per categoria. I linguaggi sono estratti dinamicamente dalla GitHub API; le altre categorie sono hardcoded basate sull'analisi dei repo:

| Categoria | Tecnologie | Fonte |
|-----------|-----------|-------|
| Languages | JavaScript, Java, Python, PHP, HTML | GitHub API (dinamico) |
| Backend | Node.js, TCP/IP, MQTT, REST API | Hardcoded (da analisi repo) |
| Tools | Docker, Git, GitHub | Hardcoded |
| Other | Blockchain, IoT, Cybersecurity | Hardcoded (da nomi repo) |

### 5. Contatti
- Link GitHub (github.com/Bertii1)
- Email (filippoberti104@gmail.com)
- Testo minimalista stile terminale

## Effetti Visivi

| Effetto | Dove | Implementazione |
|---------|------|----------------|
| Matrix Rain | Hero background | `<canvas>` con requestAnimationFrame |
| Typewriter | Hero terminale | Hook custom con setTimeout |
| Glitch RGB | Nome in About | CSS keyframes con clip-path + color shift |
| Particelle | Sfondo globale | Canvas con linee tra punti vicini, mouse tracking |
| CRT Scanlines | Overlay globale | `::after` pseudo-element con `repeating-linear-gradient` |
| Fade-in scroll | Tutte le sezioni | IntersectionObserver con CSS transition |

## Colori

```css
--bg-primary:   #0a0a0f
--bg-secondary: #0d0d1a
--bg-card:      #0f0f1e
--accent-green: #00ff88
--accent-blue:  #00aaff
--text-primary: #cccccc
--text-muted:   #555555
--border:       #1a1a2e
```

## Aggiornamento Automatico

- GitHub API viene chiamata lato server in `lib/github.ts`
- Next.js ISR: `revalidate: 3600` (ogni ora)
- Vercel ri-genera le pagine statiche in background automaticamente
- Nessun token necessario (repo pubblici, rate limit 60 req/h per IP)

## Requisiti Non-Funzionali

- Performance: Lighthouse score > 90 (effetti canvas solo client-side con `dynamic import`)
- Mobile: responsive, effetti pesanti disattivati su `prefers-reduced-motion`
- SEO: metadata OpenGraph con nome e bio

## Deploy

1. Push su GitHub
2. Connetti repo a Vercel
3. Deploy automatico ad ogni push
4. ISR gestisce aggiornamenti GitHub senza re-deploy
