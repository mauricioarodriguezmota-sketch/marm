# MARM Landing Page — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page personal brand landing page for Mauricio Rodríguez (MARM) in vanilla HTML/CSS/JS, deployable to Netlify with drag & drop.

**Architecture:** Three files — `index.html` (all sections), `styles.css` (design system via CSS custom properties + all styles), `main.js` (minimal JS for smooth scroll and nav shadow). Assets in `assets/`. No build tools, no frameworks, no dependencies beyond Google Fonts loaded via CDN.

**Tech Stack:** HTML5, CSS3 (Grid, Flexbox, custom properties), JavaScript ES6 vanilla, Google Fonts (Cormorant Garamond + Jost), Netlify.

---

## File Map

| File | Responsibility |
|---|---|
| `index.html` | Full page structure — all 7 sections |
| `styles.css` | All visual styles — design tokens, reset, section-by-section CSS, media queries |
| `main.js` | Smooth scroll for anchor links, nav shadow on scroll |
| `assets/foto.jpg` | Professional photo (user adds in Task 10) |
| `assets/logo.svg` | Personal MARM logo (user adds in Task 10) |

---

### Task 1: Project setup — files, design tokens, CSS reset

**Files:**
- Create: `index.html`
- Create: `styles.css`
- Create: `main.js`
- Create: `assets/` directory

- [ ] **Step 1: Create folder structure**

```bash
mkdir assets && touch assets/.gitkeep && touch main.js
```

- [ ] **Step 2: Create `index.html`**

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Mauricio Rodríguez — Analista de mercados financieros y mentor 1:1. Formo traders con criterio propio.">
  <title>Mauricio Rodríguez — MARM</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body>

  <!-- nav -->
  <!-- hero -->
  <!-- sobre-mi -->
  <!-- enfoque -->
  <!-- mentoria -->
  <!-- contacto -->
  <!-- footer -->

  <script src="main.js" defer></script>
</body>
</html>
```

- [ ] **Step 3: Create `styles.css` with design tokens and reset**

```css
/* ============================================================
   DESIGN TOKENS
============================================================ */
:root {
  --color-bg:         #F5F0E8;
  --color-bg-alt:     #EDE8E0;
  --color-accent:     #4E7A3A;
  --color-text:       #1A1A1A;
  --color-text-muted: #6B5E4E;
  --color-nav:        #1A1A1A;

  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-body:    'Jost', system-ui, sans-serif;

  --max-width:       1200px;
  --section-padding: 88px 40px;
}

/* ============================================================
   RESET
============================================================ */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
}

body {
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-body);
  font-weight: 300;
}

img {
  display: block;
  max-width: 100%;
}

a {
  text-decoration: none;
  color: inherit;
}

/* ============================================================
   UTILITY — reused across sections
============================================================ */
.section-label {
  font-family: var(--font-body);
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 4px;
  color: var(--color-accent);
  text-transform: uppercase;
  margin-bottom: 32px;
}
```

- [ ] **Step 4: Open `index.html` in your browser and verify**

Drag `index.html` into Chrome or Safari. You should see a blank cream page (`#F5F0E8`). Open DevTools (Cmd+Option+J on Mac) — no errors in the console.

- [ ] **Step 5: Commit**

```bash
git add index.html styles.css main.js assets/.gitkeep
git commit -m "feat: project setup — HTML skeleton, design tokens, CSS reset"
```

---

### Task 2: Nav

**Files:**
- Modify: `index.html` (replace `<!-- nav -->` comment)
- Modify: `styles.css` (append)

- [ ] **Step 1: Replace `<!-- nav -->` in `index.html` with:**

```html
<nav class="nav" id="nav">
  <span class="nav__logo">MARM</span>
  <a href="#contacto" class="nav__cta">Contactar ↗</a>
</nav>
```

- [ ] **Step 2: Append to `styles.css`:**

```css
/* ============================================================
   NAV
============================================================ */
.nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--color-nav);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 40px;
  transition: box-shadow 0.3s;
}

.nav--scrolled {
  box-shadow: 0 2px 24px rgba(0, 0, 0, 0.3);
}

.nav__logo {
  font-family: var(--font-body);
  font-weight: 600;
  letter-spacing: 5px;
  font-size: 12px;
  color: var(--color-bg);
  text-transform: uppercase;
}

.nav__cta {
  font-family: var(--font-body);
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 2px;
  color: var(--color-accent);
  border-bottom: 1px solid var(--color-accent);
  padding-bottom: 2px;
  transition: opacity 0.2s;
}

.nav__cta:hover {
  opacity: 0.7;
}
```

- [ ] **Step 3: Refresh the browser and verify**

A dark bar appears at the top with `MARM` in cream on the left and `Contactar ↗` in green on the right. The bar stays fixed as you scroll (once content is added below).

- [ ] **Step 4: Commit**

```bash
git add index.html styles.css
git commit -m "feat: add nav"
```

---

### Task 3: Hero section

**Files:**
- Modify: `index.html` (replace `<!-- hero -->` comment)
- Modify: `styles.css` (append)

- [ ] **Step 1: Replace `<!-- hero -->` in `index.html` with:**

```html
<section class="hero">
  <div class="hero__content">
    <p class="hero__label">Analista de Mercados · Mentor</p>
    <h1 class="hero__name">
      MAURICIO<br>
      <em>Rodríguez</em>
    </h1>
    <p class="hero__tagline">
      Formo traders que operan con estructura,<br>
      no con emoción.
    </p>
    <a href="#sobre-mi" class="hero__cta">Conoce mi trabajo ↓</a>
  </div>
  <div class="hero__photo">
    <img src="assets/foto.jpg" alt="Mauricio Rodríguez" class="hero__img">
  </div>
</section>
```

- [ ] **Step 2: Append to `styles.css`:**

```css
/* ============================================================
   HERO
============================================================ */
.hero {
  display: grid;
  grid-template-columns: 1fr 420px;
  min-height: calc(100vh - 57px);
}

.hero__content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 64px 48px 64px 64px;
}

.hero__label {
  font-family: var(--font-body);
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 4px;
  color: var(--color-accent);
  text-transform: uppercase;
  margin-bottom: 20px;
}

.hero__name {
  font-family: var(--font-display);
  font-size: clamp(52px, 6.5vw, 88px);
  font-weight: 600;
  line-height: 1.0;
  color: var(--color-text);
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 28px;
}

.hero__name em {
  font-style: italic;
  font-weight: 400;
  text-transform: none;
  letter-spacing: 1px;
}

.hero__tagline {
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 300;
  color: var(--color-text-muted);
  line-height: 1.9;
  letter-spacing: 0.3px;
  max-width: 380px;
  margin-bottom: 48px;
}

.hero__cta {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 3px;
  color: var(--color-text);
  text-transform: uppercase;
  border: 1px solid var(--color-text);
  padding: 14px 28px;
  align-self: flex-start;
  transition: background 0.25s, color 0.25s;
}

.hero__cta:hover {
  background: var(--color-text);
  color: var(--color-bg);
}

.hero__photo {
  position: relative;
  border-bottom: 4px solid var(--color-accent);
  overflow: hidden;
  background: #d8d0c4;
}

.hero__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}
```

- [ ] **Step 3: Refresh the browser and verify**

You should see:
- Left column: green label, large Cormorant Garamond name (`MAURICIO` in caps, *Rodríguez* in italic), tagline in Jost light, bordered CTA button
- Right column: a warm gray block (photo placeholder — will fill in Task 10)
- The hero occupies most of the viewport height

- [ ] **Step 4: Commit**

```bash
git add index.html styles.css
git commit -m "feat: add hero section"
```

---

### Task 4: Sobre mí section

**Files:**
- Modify: `index.html` (replace `<!-- sobre-mi -->` comment)
- Modify: `styles.css` (append)

- [ ] **Step 1: Replace `<!-- sobre-mi -->` in `index.html` with:**

Replace the body copy paragraphs with your actual story before going live. The structure stays the same.

```html
<section class="sobre-mi" id="sobre-mi">
  <p class="section-label">Sobre mí</p>
  <div class="sobre-mi__grid">

    <div class="sobre-mi__text">
      <h2 class="sobre-mi__headline">
        No soy un curso de internet.<br>
        Soy el resultado de años operando.
      </h2>
      <p class="sobre-mi__body">
        Llevo más de 7 años operando en mercados financieros. Como muchos, empecé buscando atajos y pagué el precio de aprender sin estructura. Lo que nadie me dijo es que el problema no era el mercado — era yo: la forma en que tomaba decisiones, el miedo, la falta de un proceso real.
      </p>
      <p class="sobre-mi__body" style="margin-top: 18px;">
        Cuando resolví eso, todo cambió. Hoy acompaño a personas serias a recorrer ese mismo camino sin los errores que yo cometí. No trabajo con quien busca hacerse rico rápido. Trabajo con quien está dispuesto a construir algo sólido.
      </p>
    </div>

    <div class="sobre-mi__stats">
      <p class="stats-label">En números</p>
      <div class="stat">
        <span class="stat__number">+7 años</span>
        <span class="stat__desc">operando mercados financieros</span>
      </div>
      <div class="stat">
        <span class="stat__number">Mentoría 1:1</span>
        <span class="stat__desc">acompañamiento personalizado</span>
      </div>
    </div>

  </div>
</section>
```

- [ ] **Step 2: Append to `styles.css`:**

```css
/* ============================================================
   SOBRE MÍ
============================================================ */
.sobre-mi {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--section-padding);
  border-bottom: 1px solid #ddd6ca;
}

.sobre-mi__grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 56px;
  align-items: start;
}

.sobre-mi__headline {
  font-family: var(--font-display);
  font-size: clamp(22px, 2.8vw, 34px);
  font-weight: 400;
  color: var(--color-text);
  line-height: 1.25;
  margin-bottom: 24px;
}

.sobre-mi__body {
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 300;
  color: var(--color-text-muted);
  line-height: 1.95;
}

.sobre-mi__stats {
  border-left: 2px solid var(--color-accent);
  padding-left: 28px;
}

.stats-label {
  font-family: var(--font-body);
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 3px;
  color: var(--color-accent);
  text-transform: uppercase;
  margin-bottom: 24px;
}

.stat {
  margin-bottom: 24px;
}

.stat__number {
  display: block;
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 600;
  color: var(--color-text);
  line-height: 1.1;
  margin-bottom: 4px;
}

.stat__desc {
  display: block;
  font-family: var(--font-body);
  font-size: 11px;
  font-weight: 300;
  color: var(--color-text-muted);
  letter-spacing: 0.5px;
}
```

- [ ] **Step 3: Refresh and verify**

Scrolling past the hero, you should see:
- "SOBRE MÍ" label in green
- Left: headline in Cormorant Garamond, two body paragraphs in Jost light
- Right: vertical green line, "EN NÚMEROS" label, two stat blocks with large serif numbers

- [ ] **Step 4: Commit**

```bash
git add index.html styles.css
git commit -m "feat: add sobre-mi section"
```

---

### Task 5: Mi enfoque section

**Files:**
- Modify: `index.html` (replace `<!-- enfoque -->` comment)
- Modify: `styles.css` (append)

- [ ] **Step 1: Replace `<!-- enfoque -->` in `index.html` with:**

```html
<section class="enfoque">
  <div class="enfoque__inner">
    <p class="section-label">Mi enfoque</p>
    <div class="enfoque__grid">

      <div class="enfoque__pilar">
        <h3 class="enfoque__title">Estructura</h3>
        <p class="enfoque__desc">
          Antes de operar, entiendes el porqué de cada decisión.
          No sigues reglas ciegamente — construyes un proceso
          que puedes explicar y repetir.
        </p>
      </div>

      <div class="enfoque__pilar">
        <h3 class="enfoque__title">Criterio Propio</h3>
        <p class="enfoque__desc">
          No dependes de señales externas ni de grupos de Telegram.
          Tú lees el mercado y tomas tus propias decisiones
          con fundamento.
        </p>
      </div>

      <div class="enfoque__pilar">
        <h3 class="enfoque__title">Sin Atajos</h3>
        <p class="enfoque__desc">
          El proceso es el resultado. La consistencia construye
          la confianza que ningún atajo puede darte.
        </p>
      </div>

    </div>
  </div>
</section>
```

- [ ] **Step 2: Append to `styles.css`:**

```css
/* ============================================================
   MI ENFOQUE
============================================================ */
.enfoque {
  background: var(--color-bg-alt);
  padding: var(--section-padding);
}

.enfoque__inner {
  max-width: var(--max-width);
  margin: 0 auto;
}

.enfoque__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 48px;
}

.enfoque__pilar {
  border-top: 2px solid var(--color-text);
  padding-top: 20px;
}

.enfoque__title {
  font-family: var(--font-body);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 3px;
  color: var(--color-text);
  text-transform: uppercase;
  margin-bottom: 16px;
}

.enfoque__desc {
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 300;
  color: var(--color-text-muted);
  line-height: 1.9;
}
```

- [ ] **Step 3: Refresh and verify**

After "Sobre mí" you should see a slightly darker cream band (`#EDE8E0`) with three columns, each topped by a black horizontal line, an uppercase title, and body copy in Jost light.

- [ ] **Step 4: Commit**

```bash
git add index.html styles.css
git commit -m "feat: add mi-enfoque section"
```

---

### Task 6: Mentoría 1:1 section

**Files:**
- Modify: `index.html` (replace `<!-- mentoria -->` comment)
- Modify: `styles.css` (append — includes button styles used also in Task 7)

- [ ] **Step 1: Replace `<!-- mentoria -->` in `index.html` with:**

Replace `https://t.me/TUUSERNAME` with your actual Telegram profile URL before going live.

```html
<section class="mentoria" id="mentoria">
  <p class="section-label">Mentoría 1:1</p>
  <div class="mentoria__grid">

    <div class="mentoria__main">
      <h2 class="mentoria__subheading">Para quién es esto</h2>
      <p class="mentoria__body">
        Si llevas tiempo intentando operar mercados financieros pero sientes que te falta estructura, que tomas decisiones por emoción, o simplemente que no confías en tu propio análisis — esto es para ti. No trabajo con personas que buscan hacerse ricas rápido. Trabajo con personas dispuestas a aprender el proceso completo.
      </p>

      <h2 class="mentoria__subheading">Cómo funciona</h2>
      <p class="mentoria__body">
        Sesiones 1:1 completamente personalizadas. Empezamos desde donde estés, sin importar si eres nuevo en los mercados o llevas años intentándolo sin resultados consistentes. Cubrimos desde los fundamentos hasta el análisis técnico propio, a tu ritmo y con atención directa.
      </p>
    </div>

    <div class="mentoria__card">
      <p class="mentoria__card-label">¿Listo para empezar?</p>
      <p class="mentoria__card-text">
        Si esto resuena contigo, hablemos. Sin presión, sin pitch de ventas. Solo una conversación para ver si tiene sentido trabajar juntos.
      </p>
      <a href="https://t.me/TUUSERNAME" class="btn btn--primary" target="_blank" rel="noopener noreferrer">
        Escribir por Telegram
      </a>
    </div>

  </div>
</section>
```

- [ ] **Step 2: Append to `styles.css`:**

```css
/* ============================================================
   MENTORÍA
============================================================ */
.mentoria {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--section-padding);
  border-bottom: 1px solid #ddd6ca;
}

.mentoria__grid {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 56px;
  align-items: start;
}

.mentoria__subheading {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 400;
  color: var(--color-text);
  margin-bottom: 14px;
  margin-top: 36px;
}

.mentoria__subheading:first-child {
  margin-top: 0;
}

.mentoria__body {
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 300;
  color: var(--color-text-muted);
  line-height: 1.95;
}

.mentoria__card {
  background: var(--color-bg-alt);
  border-top: 3px solid var(--color-accent);
  padding: 32px;
}

.mentoria__card-label {
  font-family: var(--font-body);
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 3px;
  color: var(--color-accent);
  text-transform: uppercase;
  margin-bottom: 16px;
}

.mentoria__card-text {
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 300;
  color: var(--color-text-muted);
  line-height: 1.85;
  margin-bottom: 28px;
}

/* ============================================================
   BUTTONS — used in mentoria and contacto
============================================================ */
.btn {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 3px;
  text-transform: uppercase;
  padding: 15px 24px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
  text-align: center;
}

.btn--primary {
  background: var(--color-text);
  color: var(--color-bg);
  border: 1px solid var(--color-text);
  width: 100%;
  display: block;
}

.btn--primary:hover {
  background: var(--color-accent);
  border-color: var(--color-accent);
}

.btn--outline {
  border: 1px solid var(--color-text);
  color: var(--color-text);
  background: transparent;
}

.btn--outline:hover {
  background: var(--color-text);
  color: var(--color-bg);
}

.btn--outline-muted {
  border: 1px solid var(--color-text-muted);
  color: var(--color-text-muted);
  background: transparent;
}

.btn--outline-muted:hover {
  background: var(--color-text-muted);
  color: var(--color-bg);
}
```

- [ ] **Step 3: Refresh and verify**

You should see:
- "MENTORÍA 1:1" section label
- Left: two subheadings in Cormorant Garamond, body copy in Jost light
- Right: card with cream-dark bg, green top border, label, text, full-width dark button "ESCRIBIR POR TELEGRAM"

- [ ] **Step 4: Commit**

```bash
git add index.html styles.css
git commit -m "feat: add mentoria section and button styles"
```

---

### Task 7: Contacto + Footer

**Files:**
- Modify: `index.html` (replace `<!-- contacto -->` and `<!-- footer -->` comments)
- Modify: `styles.css` (append)

- [ ] **Step 1: Replace `<!-- contacto -->` in `index.html` with:**

Replace `https://t.me/TUUSERNAME` and `TUEMAIL@gmail.com` with your actual details before going live.

```html
<section class="contacto" id="contacto">
  <div class="contacto__inner">
    <p class="section-label">Contacto</p>
    <h2 class="contacto__headline">¿Hablamos?</h2>
    <p class="contacto__sub">Sin formularios. Directo.</p>
    <div class="contacto__btns">
      <a href="https://t.me/TUUSERNAME" class="btn btn--outline" target="_blank" rel="noopener noreferrer">
        Telegram
      </a>
      <a href="mailto:TUEMAIL@gmail.com" class="btn btn--outline-muted">
        Email
      </a>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Replace `<!-- footer -->` in `index.html` with:**

```html
<footer class="footer">
  <span class="footer__logo">MARM</span>
  <span class="footer__copy">© 2026 Mauricio Rodríguez</span>
</footer>
```

- [ ] **Step 3: Append to `styles.css`:**

```css
/* ============================================================
   CONTACTO
============================================================ */
.contacto {
  padding: var(--section-padding);
  border-top: 1px solid #ddd6ca;
}

.contacto__inner {
  max-width: 520px;
  margin: 0 auto;
  text-align: center;
}

.contacto__headline {
  font-family: var(--font-display);
  font-size: clamp(40px, 5.5vw, 64px);
  font-weight: 400;
  font-style: italic;
  color: var(--color-text);
  line-height: 1.0;
  margin-bottom: 10px;
}

.contacto__sub {
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 300;
  color: var(--color-text-muted);
  letter-spacing: 1.5px;
  margin-bottom: 36px;
}

.contacto__btns {
  display: flex;
  gap: 16px;
  justify-content: center;
}

/* ============================================================
   FOOTER
============================================================ */
.footer {
  background: var(--color-nav);
  padding: 22px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer__logo {
  font-family: var(--font-body);
  font-weight: 600;
  letter-spacing: 5px;
  font-size: 11px;
  color: var(--color-bg);
  text-transform: uppercase;
}

.footer__copy {
  font-family: var(--font-body);
  font-size: 11px;
  font-weight: 300;
  color: #555;
}
```

- [ ] **Step 4: Refresh and verify the full page**

The page is now visually complete top to bottom. Verify:
- Contacto: large italic "¿Hablamos?", subtitle, two side-by-side buttons (Telegram dark outline, Email muted outline)
- Footer: dark bar, MARM left, copyright right

- [ ] **Step 5: Commit**

```bash
git add index.html styles.css
git commit -m "feat: add contacto and footer"
```

---

### Task 8: Responsive — mobile and tablet

**Files:**
- Modify: `styles.css` (append media queries at the very bottom)

- [ ] **Step 1: Append to `styles.css`:**

```css
/* ============================================================
   RESPONSIVE — TABLET (≤1024px)
============================================================ */
@media (max-width: 1024px) {
  .hero {
    grid-template-columns: 1fr 340px;
  }

  .hero__content {
    padding: 48px 36px 48px 48px;
  }

  .sobre-mi__grid {
    gap: 40px;
  }

  .mentoria__grid {
    gap: 40px;
  }
}

/* ============================================================
   RESPONSIVE — MOBILE (≤768px)
============================================================ */
@media (max-width: 768px) {
  :root {
    --section-padding: 56px 24px;
  }

  .nav {
    padding: 16px 24px;
  }

  /* Hero: photo on top, text below */
  .hero {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .hero__photo {
    order: -1;
    height: 380px;
  }

  .hero__content {
    padding: 40px 24px 48px;
  }

  /* Sobre mí: single column */
  .sobre-mi__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .sobre-mi__stats {
    border-left: none;
    border-top: 2px solid var(--color-accent);
    padding-left: 0;
    padding-top: 28px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    align-items: start;
  }

  .stats-label {
    grid-column: 1 / -1;
    margin-bottom: 8px;
  }

  /* Enfoque: single column */
  .enfoque__grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  /* Mentoría: single column */
  .mentoria__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  /* Contacto: stack buttons */
  .contacto__btns {
    flex-direction: column;
    align-items: center;
  }

  .contacto__btns .btn {
    width: 200px;
  }

  .footer {
    padding: 20px 24px;
  }
}
```

- [ ] **Step 2: Test on mobile in browser**

In Chrome, open DevTools (Cmd+Option+J), click the phone icon (Toggle Device Toolbar), select "iPhone 12 Pro" (390px). Verify:
- Hero: photo stacked on top, text below
- Sobre mí: single column, stats in a 2-column grid
- Enfoque: 3 pillars stacked vertically
- Mentoría: card below the text
- Contacto buttons: stacked vertically and centered

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "feat: responsive mobile and tablet styles"
```

---

### Task 9: JavaScript — smooth scroll and nav shadow

**Files:**
- Modify: `main.js` (write full implementation)

- [ ] **Step 1: Write `main.js`:**

```javascript
// Smooth scroll — offsets for sticky nav height
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function(e) {
    var targetId = this.getAttribute('href');
    var target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    var navHeight = document.querySelector('.nav').offsetHeight;
    var targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});

// Nav shadow appears after scrolling past hero label
var nav = document.querySelector('.nav');
window.addEventListener('scroll', function() {
  if (window.scrollY > 60) {
    nav.classList.add('nav--scrolled');
  } else {
    nav.classList.remove('nav--scrolled');
  }
});
```

- [ ] **Step 2: Refresh and verify**

- Click "Conoce mi trabajo ↓" in the hero → page smoothly scrolls to Sobre mí, landing below the sticky nav
- Click "Contactar ↗" in the nav → smoothly scrolls to Contacto section
- Scroll down past the hero → nav gains a subtle shadow; scroll back to top → shadow disappears

- [ ] **Step 3: Commit**

```bash
git add main.js
git commit -m "feat: smooth scroll and nav shadow on scroll"
```

---

### Task 10: Add photo, logo, and update personal content

**Files:**
- Add: `assets/foto.jpg`
- Add: `assets/logo.svg` (or `assets/logo.png`)
- Modify: `index.html` (update Telegram/email links, replace text logo if desired)

- [ ] **Step 1: Add your professional photo**

Copy your professional photo to `assets/foto.jpg`. Requirements:
- Portrait orientation (taller than wide, ~2:3 ratio)
- Minimum 800px wide
- Face and upper body visible, centered
- File must be named exactly `foto.jpg` (lowercase)

If your file has a different name, rename it or change `src="assets/foto.jpg"` in index.html to match.

- [ ] **Step 2: Add your logo (optional — replaces MARM text)**

Copy your logo to `assets/logo.svg`.

In `index.html`, replace the nav logo:
```html
<!-- BEFORE -->
<span class="nav__logo">MARM</span>

<!-- AFTER -->
<img src="assets/logo.svg" alt="MARM" class="nav__logo-img">
```

Replace the footer logo:
```html
<!-- BEFORE -->
<span class="footer__logo">MARM</span>

<!-- AFTER -->
<img src="assets/logo.svg" alt="MARM" class="footer__logo-img">
```

Append to `styles.css`:
```css
.nav__logo-img {
  height: 28px;
  width: auto;
  filter: brightness(0) invert(1);
}

.footer__logo-img {
  height: 24px;
  width: auto;
  filter: brightness(0) invert(1);
}
```

The `filter` makes any dark logo appear white on the dark nav/footer. If your logo is already white or light, remove both `filter` lines.

- [ ] **Step 3: Update Telegram and email links**

In `index.html`, find and replace both occurrences of `https://t.me/TUUSERNAME` with your actual Telegram profile URL (e.g., `https://t.me/mauriciotrader`).

Replace `TUEMAIL@gmail.com` with your actual Gmail address.

- [ ] **Step 4: Update the "En números" stats**

In the `sobre-mi__stats` block, update the numbers and descriptions to reflect your actual figures.

- [ ] **Step 5: Refresh and verify the complete page**

- Your photo fills the right hero column
- Logo (or MARM text) appears in nav and footer
- Clicking "Telegram" and "Email" buttons opens the correct destinations
- All sections look correct on desktop and mobile

- [ ] **Step 6: Commit**

```bash
git add assets/ index.html styles.css
git commit -m "feat: add photo, logo, and personal content"
```

---

### Task 11: Deploy to Netlify

No code changes — deployment only.

- [ ] **Step 1: Create a Netlify account**

Go to [netlify.com](https://netlify.com) and sign up for free with your email.

- [ ] **Step 2: Deploy with drag & drop**

1. Log in and go to `app.netlify.com`
2. In the "Sites" section, find the drop zone: **"Drag and drop your site output folder here"**
3. Open Finder → navigate to your Desktop → find the `marm` folder
4. Drag the entire `marm` folder into that Netlify drop zone
5. Netlify deploys in ~10 seconds and gives you a live URL like `https://charming-phoenix-abc123.netlify.app`

- [ ] **Step 3: Test the live URL**

Open the live URL on your phone and on desktop. Verify all sections render correctly and Telegram/email links work.

- [ ] **Step 4: Set a custom site name**

In Netlify dashboard → Site configuration → Change site name. Set something clean like `marm` or `mauricio-marm` so the URL becomes `https://marm.netlify.app`.

- [ ] **Step 5: Redeploy after future changes**

Each time you update the site locally, drag the `marm` folder to Netlify again to redeploy. The previous deploy is replaced automatically.
