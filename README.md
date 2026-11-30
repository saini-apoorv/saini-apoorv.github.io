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

The acoustic playground uses a schematic model (not measured data) and streams a real Ovenbird song (Jonathon Jongsma, XC77882, CC BY-SA 3.0; https://commons.wikimedia.org/wiki/File:Seiurus_aurocapilla_-_Ovenbird_XC77882.mp3) with independently generated simulated background noise. Sound starts only on explicit request. The nominal SNR is not a measured audio ratio. The remote audio requires internet access; a direct original recording link is provided if playback fails. All graphics are schematic except your existing emblem. Update manuscript statuses and links as they change. Add project photos you own and have permission to publish, and code repository URLs when public. No analytics or tracking code is included. 
