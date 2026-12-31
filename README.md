<div align="center">
  <img src="./assets/icons/symbol.svg" alt="DROP Rewards Symbol" width="76" />

  <h1>DROP Rewards — Interactive 3D Gaming Loyalty Experience</h1>

  <p>
    <strong>An Astro-powered 3D loyalty platform landing experience (<em>"Tu vida, tus recompensas"</em>) combining Three.js floating coins &amp; cards, Draco geometry decoding, GSAP ScrollTrigger sequences, Swiper carousels, and JSON-driven Spanish localization.</strong>
  </p>

  <p>
    <a href="https://annorisfdez.github.io/drop-rewards/">
      <img src="https://img.shields.io/badge/Live%20Demo-annorisfdez.github.io%2Fdrop--rewards-22C55E?style=for-the-badge&labelColor=0A0F0D" alt="Live Demo" />
    </a>
    &nbsp;
    <a href="https://github.com/annorisfdez/drop-rewards">
      <img src="https://img.shields.io/badge/GitHub-annorisfdez%2Fdrop--rewards-F4F4F5?style=for-the-badge&labelColor=0A0F0D" alt="GitHub Repository" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Astro-Static%20Build-0A0F0D?style=for-the-badge&logo=astro&logoColor=FF5D01" alt="Astro" />
    <img src="https://img.shields.io/badge/Three.js-Orbit%20%2B%20Draco-0A0F0D?style=for-the-badge&logo=threedotjs&logoColor=22C55E" alt="Three.js" />
    <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-0A0F0D?style=for-the-badge&logo=greensock&logoColor=88CE02" alt="GSAP" />
    <img src="https://img.shields.io/badge/Lenis%20%2B%20Swiper-Motion%20UI-22C55E?style=for-the-badge&labelColor=0A0F0D" alt="Lenis and Swiper" />
    <img src="https://img.shields.io/badge/i18n-JSON%20Runtime-0A0F0D?style=for-the-badge&labelColor=131C18" alt="i18n JSON" />
  </p>
</div>

---

<div align="center">
  <a href="https://annorisfdez.github.io/drop-rewards/">
    <img src="./drop-rewards-demo.gif" alt="DROP Rewards animated walkthrough preview" width="100%" />
  </a>
  <br />
  <sub><em>Live preview recorded from the interactive 3D loyalty experience — <a href="https://annorisfdez.github.io/drop-rewards/">open the live demo</a>.</em></sub>
</div>

---

## What It Does

**DROP Rewards** turns everyday real-world activity into in-game rewards (*"Tu vida, tus recompensas"*). Built on **Astro**, the site layers interactive **Three.js** scenes (a gold-matcap 3D coin stage, floating cards, and point-cloud typography decoded with **Draco** WASM), **GSAP ScrollTrigger** motion choreography, **Lenis** smooth scrolling, **Swiper** card decks, and a live **JSON translation engine** (`translations.json`) that localizes rendered UI text including post-interaction updates.

---

## What Problem It Solves

Loyalty and rewards apps often read like dry fintech spreadsheets, failing to spark excitement for younger, gaming-first audiences. **DROP Rewards** bridges real-life habits with gaming aesthetics using vibrant energy accents, tactile 3D coins and skin previews, scroll-driven image sequences, and crisp Spanish onboarding copy.

---

## Who It's For

- **Consumer loyalty, fitness, and gaming reward platforms** seeking energetic, high-conversion product storytelling.
- **Creative frontend engineers** inspecting **Astro partial islands**, **Three.js matcap coin shaders**, **Draco WASM decoding**, and scroll-synced frame sequences (`Sequence.astro`).
- **Teams building localized web apps** looking at lightweight runtime JSON translation overrides (`custom.js` + `translations.json`).

---

## Key Features

- **Interactive 3D Coin &amp; Floating Cards (`_astro/`):** Custom Three.js scenes (`coin-scene`, `floating-cards`, `text-points`) with `OrbitControls`, gold matcap texture (`gold-matcap.png`), and **Draco** WASM compression.
- **Scroll-Driven Frame Sequence:** Dedicated `Sequence.astro` module scrubs cinematic frame imagery smoothly alongside **GSAP ScrollTrigger** and **Lenis**.
- **Skins, Cards &amp; Onboarding Decks:** Interactive `Cards`, `Skins`, `Steps`, and `Join` sections enhanced with **Swiper** touch gestures.
- **Runtime JSON Localization (`translations.json`):** `custom.js` dynamically translates both initial DOM text and post-interaction nodes into natural Spanish copy (*"Tu vida, tus recompensas"*).
- **Mobile-Ready &amp; PWA Touch Icons:** Includes `site.webmanifest`, `apple-touch-icon.png`, and multi-size favicons (`16×16`, `32×32`, `.ico`).
- **Built-In Server &amp; Asset QA:** Zero-dependency `server.mjs` (port `5182`) plus `check.mjs` and `verify-assets.mjs` verification scripts.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Static Framework** | Astro (`_astro/` modular script &amp; CSS chunks) |
| **3D & Shaders** | Three.js, `OrbitControls`, gold matcap, Draco WASM (`draco_decoder.wasm`) |
| **Scroll & Sliders** | GSAP ScrollTrigger, Lenis smooth scroll, Swiper |
| **Localization** | Runtime JSON dictionary (`translations.json` + `custom.js`) |
| **Local Server & QA** | Node.js ESM (`server.mjs`, port `5182`, `check.mjs`, `verify-assets.mjs`) |
| **Hosting** | GitHub Pages (`main` branch static deployment) |

---

## Live Demo

Explore the live interactive experience here: **[https://annorisfdez.github.io/drop-rewards/](https://annorisfdez.github.io/drop-rewards/)**

**What to try:**
1. Watch the **opening loader and hero reveal**, then scroll through the **3D coin** and **floating card** stages.
2. Scrub down through the **animated frame sequence** and test the interactive **Skins / Cards** sections.
3. Resize down to mobile (`390×844`) to check the Spanish localization, touch-friendly **Swiper** cards, and responsive navbar.

---

## How to Install & Run Locally

Clone the repository and run the included zero-dependency Node.js server (`server.mjs`):

```bash
git clone https://github.com/annorisfdez/drop-rewards.git
cd drop-rewards
node server.mjs
```

Or use the npm scripts from `package.json`:

```bash
npm start
npm run check
npm run verify-assets
```

Open **`http://127.0.0.1:5182`** in your browser. Override the port anytime with `PORT=8080 node server.mjs`.

---

## Key Screenshots

### Live Website Walkthrough

| Desktop Hero (`1440×900`) | 3D Rewards &amp; Motion Story |
| :---: | :---: |
| <img src="./assets/showcase/01-hero.png" alt="DROP Rewards Hero" width="420" /> | <img src="./assets/showcase/02-mid-top.png" alt="DROP Rewards Core Experience" width="420" /> |

| Interactive Cards &amp; Skins | Footer &amp; Finale |
| :---: | :---: |
| <img src="./assets/showcase/03-mid-bottom.png" alt="DROP Rewards Interactive Showcase" width="420" /> | <img src="./assets/showcase/04-footer.png" alt="DROP Rewards Footer" width="420" /> |

<div align="center">
  <p><strong>Mobile Responsive View (<code>390×844</code>)</strong></p>
  <img src="./assets/showcase/05-mobile.png" alt="DROP Rewards Mobile View" width="260" />
</div>

### Brand &amp; 3D Shader Assets

| App Touch Icon (`apple-touch-icon.png`) | Gold Matcap Texture (`gold-matcap.png`) |
| :---: | :---: |
| <img src="./apple-touch-icon.png" alt="DROP Rewards Touch Icon" width="140" /> | <img src="./assets/textures/gold-matcap.png" alt="DROP Rewards Gold Matcap Texture" width="140" /> |

---

## What I Learned Building It

- **Matcap shading for fast 3D coins:** Using a baked `gold-matcap.png` texture produces rich metallic reflections on floating 3D coins with minimal shader overhead.
- **Reliable post-interaction translation:** Designing `custom.js` to traverse DOM text nodes from `translations.json` keeps interactive states localized cleanly without modifying compiled Astro bundles.
- **Combining Three.js with scroll sequences:** Synchronizing `Lenis`, `GSAP ScrollTrigger`, and canvas frame sequences smoothly while keeping frame rates responsive on mobile.
- **Verifying large static trees:** Running `verify-assets.mjs` catches broken asset URLs across 1,700+ repository blobs before publishing.

---

## Project Status & Future Improvements

**Current status:** Live, responsive, and deployed on GitHub Pages with verified local Node.js serving, Draco WASM assets, and Spanish localization.

**Planned improvements:**
- Add an **instant language toggle (`ES` / `EN`)** wired directly to structured translation packs.
- Build an **interactive rewards calculator** estimating monthly points across daily walking, workouts, and partner perks.
- Migrate **runtime DOM translation** to build-time Astro i18n routes for improved SEO and zero flash on initial paint.
- Add **`prefers-reduced-motion` support** to present static key frames instead of scrubbed animations when enabled.
