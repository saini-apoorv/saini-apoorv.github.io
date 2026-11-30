# Apoorv Saini – academic website

No frameworks, dependencies, API keys or build commands. Open `index.html` locally or publish the files on GitHub Pages.

## Publish
1. Create a **public** repository named `saini-apoorv.github.io` (or use a separate repository for a project site).
2. Unzip the downloaded archive. Upload the *contents* of this folder to the repository root (index.html, style.css, content.js, app.js, .nojekyll, assets). Commit to `main`.
3. Open Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `(root)` → Save.
4. Wait for the deployment status to finish; open the site URL shown in Pages.

## Update
- `content.js`: project descriptions, publication entries and WildTrax project links.
- `index.html`: biography, affiliations, contact links and section content.
- `style.css`: visual theme.
- `assets/Apoorv_Saini_CV.pdf`: public CV copy; replaces personal telephone, reference section and provisional funding amounts with no public disclosure. Review this PDF and all project descriptions before publishing.

## WildTrax
Open https://discover.wildtrax.ca/ and copy the exact public project URL. Check it in an incognito window. In `content.js`, add an entry to `wildtraxProjects`:

```js
const wildtraxProjects=[
  { title: 'Exact project name', url: 'PASTE VERIFIED PUBLIC HTTPS URL', access: 'Public / Map + Report Only / Map Only', description: 'Approved short description' }
];
```

The page renders links automatically; do not add private credentials, sensitive wildlife coordinates or Indigenous community data without permission. No external project IDs or links have been invented. The general Data Discover link is already active. The supplied project link (ARU 2937) is included. Its title and unauthenticated access have not been verified; confirm these in a signed-out browser before publishing.

The acoustic playground uses a 120-second excerpt of Apoorv Saini's supplied field recording (source 08:00–10:00, original sample rate 32 kHz; MP3 encoded without filtering or normalization). The spectrogram is calculated from the original uncompressed excerpt using a 1024-sample Hann window, 768-sample overlap, and maximum time pooling for display, showing 0–10 kHz. Brightness is relative spectral power (65 dB display range), not calibrated SPL. The original recording can be played without noise. Simulated noise is generated in the browser, with nominal RMS relative to the complete recording, not an individual bird signal. The active-space radius is theoretical. Audio starts only on request; volume affects both streams equally. No external audio services or credits are needed. Test using GitHub Pages or a local HTTP server (`python -m http.server 8000`). Confirm public sharing rights for the recording. No full source WAV or recording-site identifiers are included.
