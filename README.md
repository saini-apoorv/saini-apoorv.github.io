# Apoorv Saini — cinematic academic website

Static GitHub Pages website. No build tools or external JavaScript dependencies.

## Research identity update
The original research emblem and Observe / Measure / Understand waveform panel are restored beside the desktop film hero, and immediately below the film on smaller screens. Editable research prose uses anthropogenic disturbance; exact publication titles and specific references to human presence and human-produced moose calls are preserved. The Horizons film, audio controls, project data, CV and scientific acoustic experiment are unchanged.

## Publish
Extract the ZIP. Upload its root files directly to the main branch of `saini-apoorv/saini-apoorv.github.io`, not an enclosing directory. Upload the files inside `assets/` to the repository's existing `assets/` directory. Commit and check GitHub Pages deployment under Actions. Existing files not replaced can remain.

If you already uploaded the previous cinematic website, the emblem-only update ZIP contains `index.html`, `style.css`, `README.md` and `assets/emblem.webp` (the asset is unchanged and provided for convenience). Otherwise use the complete ZIP.

For the earlier cinematic update from a scrolling spectrogram / drone website, that update ZIP contained the changed root files (`index.html`, `style.css`, `app.js`, `film.js`, `README.md`) and three assets. The complete ZIP is self-contained and includes `content.js`, the original scientific spectrogram and the previously published public CV. No changes to publication titles, bibliographic metadata, project claims or the existing downloadable CV were made.

## Film and audio
- `assets/fieldwork.mp4`: the user's selected Horizons edit; H.264 video and AAC audio, ~25 seconds. The original bird/wind/music layers are not used. Film autoplays muted via JavaScript, loops, and has explicit pause and music controls. Browsers may block autoplay or restrict volume control on mobile. The film pauses outside the hero or when the tab is hidden, and starts muted again. Visitors who prefer reduced motion receive a still image initially, with optional playback.
- The former site-wide ambient bird audio player was removed. The separately activated scientific acoustic experiment remains available; it never starts automatically. Starting the experiment mutes film music.
- Film music: “Horizons” by Scott Buckley — released under CC BY 4.0. https://www.scottbuckley.com.au/library/horizons/ ; https://creativecommons.org/licenses/by/4.0/ . Excerpt edited for duration and fades and synchronised with original drone footage. Visible attribution is in the website footer. Preserve the credit when reusing the video.
- `fieldwork-poster.jpg` and `landscape-detail.jpg` are actual frames from the selected film.

## Edit content
`content.js` contains the existing projects, publication data and WildTrax links. `index.html` contains the conservation statement, expertise, academic background and credits. `style.css` controls the dark-first design and light mode. `app.js` maintains the research explorer and acoustic experiment; `film.js` controls the homepage film.

## Scientific audio
The original two-minute June 2025 recording is retained for the visitor-activated research demonstration only. The spectrogram uses the original WAV-derived time–frequency data with relative peak spectral power, not calibrated SPL. Simulated background noise is relative to the recording's RMS; the detection radius is a separate illustrative model. The audio must not be represented as synchronised with the winter footage.
