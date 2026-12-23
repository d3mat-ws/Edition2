# D<sup>3</sup>Mat Workshop 2027 (2<sup>nd</sup> Edition)

Static GitHub Pages website for the **2<sup>nd</sup> Edition of the Digital Design & Discovery of Materials (D<sup>3</sup>Mat) Workshop** — *Computational Materials Modelling & Atomistic Simulations*, planned for **January 26–27, 2027** at **PSG Institute of Advanced Studies, Coimbatore**.

Built on the same layout and template structure as the [1<sup>st</sup> Edition website](https://d3mat-ws.github.io/), updated for a two-day winter workshop with an arctic/winter color palette.

## Workshop Overview

- **Dates:** January 26–27, 2027 (Tuesday & Wednesday)
- **Time:** 09:00 AM – 05:00 PM (IST)
- **Format:** On-site and online (hybrid)
- **Venue:** Digital Lab, I-Block, PSG Institute of Advanced Studies, Peelamedu, Coimbatore
- **Software Covered:** Quantum ESPRESSO, BURAI-UI, VESTA, XCrySDen
- **Contact:** [d3mat@psgias.ac.in](mailto:d3mat@psgias.ac.in)

## Deploying to GitHub Pages

This repository is ready for static GitHub Pages deployment (`.nojekyll` is included and all asset paths are relative):

1. Push the contents of this folder to your GitHub repository (e.g., `main` branch).
2. Open **Settings → Pages** in the GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.

## Updating Content Before the Workshop

- **Color Theme:** All winter theme palette variables are centralized under `:root` in [`css/style.css`](css/style.css).
- **Speakers:** Update the placeholder speaker cards in `#speakers` and `#modal-speaker-tba` in [`index.html`](index.html) once invited/keynote speakers are confirmed.
- **Schedule:** Day 1 (`#day-1`) and Day 2 (`#day-2`) tabs in [`index.html`](index.html) can be edited directly as talks and timings are finalized.
- **Brochure PDF:** Place your PDF in `documents/D3Mat-2027-Brochure.pdf` and uncomment the `<iframe>` and download link inside `#abstracts` in [`index.html`](index.html).
- **Registration & Contact Forms:** Set `GOOGLE_APPS_SCRIPT_URL` (recommended so uploaded fee transfer proof PDFs/images are saved directly to Google Drive alongside form responses) or `GOOGLE_FORM_URL` in [`registrationform/registrationform.js`](registrationform/registrationform.js), and `GOOGLE_FORM_URL` in [`contactform/contactform.js`](contactform/contactform.js).
- **Certificates:** After the workshop, upload certificate PDFs into a `certificates/` folder and uncomment the searchable certificate directory in [`certificates.html`](certificates.html).
