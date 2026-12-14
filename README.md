# Bivek Chaudhary — Personal Creative Portfolio

A static, responsive portfolio built with HTML5, CSS3, and vanilla JavaScript. No framework or build step is required.

## Project structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   ├── profile/
    │   ├── interests/
    │   ├── uiux/
    │   ├── graphic-design/
    │   └── videography/
    └── videos/
```

## Replace image placeholders

- Add the hero portrait at `assets/images/profile/portrait.jpg`.
- Add a portrait or workspace photo at `assets/images/profile/workspace.jpg`.
- Add interest photos using the exact names already referenced in `index.html`:
  `travel.jpg`, `videography.jpg`, `drawing.jpg`, `music.jpg`, `coffee.jpg`, and `running.jpg`.
- Place graphic and video work in their matching folders under `assets/images/`.
- Place local videos in `assets/videos/`.

Missing images automatically remain as designed placeholder areas.

## Add or edit projects

Open `script.js` and edit the `PROJECTS` array near the top. Copy an existing project object or replace a `PLACEHOLDER()` entry.

```js
{
  title: "Project title",
  description: "Short project description",
  image: "assets/images/uiux/project-cover.jpg",
  category: "uiux",
  tools: "Figma, Photoshop",
  link: "https://your-project-link.example",
  overview: "Project overview",
  problem: "Problem statement",
  objectives: "Project objectives",
  role: "My role",
  process: "Design process",
  research: "Research details you can verify",
  wireframes: "Wireframe details",
  explorations: "Visual explorations",
  finalDesign: "Final design summary",
  outcome: "Verified outcome",
  gallery: ["assets/images/uiux/screen-1.jpg"]
}
```

Supported category keys are `uiux`, `graphic`, `web`, `video`, `photography`, and `experiments`. Do not claim research or validation unless you have actually conducted it.

## Project detail information

For each real UI/UX project, you can fill `overview`, `problem`, `objectives`, `role`, `process`, `research`, `wireframes`, `explorations`, `finalDesign`, and `outcome`. Empty fields are hidden by the project modal.

## Add video projects

1. Put a poster image in `assets/images/videography/`.
2. Put an optional MP4 or WebM file in `assets/videos/`.
3. Update the featured video markup or project data with the actual poster and embed URL.
4. Do not enable autoplay or background audio.

## Play the two portfolio videos locally

Instagram embeds are unreliable for private or restricted posts. Download the two videos you own and place them here:

- `assets/videos/video-1.mp4` — matching the first Instagram post
- `assets/videos/video-2.mp4` — matching the Instagram reel

Optional poster images:

- `assets/images/videography/video-1-poster.jpg`
- `assets/images/videography/video-2-poster.jpg`

MP4 with H.264 video and AAC audio provides the broadest browser support. You can then play them directly with the native controls in the **Motion & moving image** section. The Instagram links remain available beneath each player.

## Contact form

The contact form uses FormSubmit's AJAX endpoint and sends messages to `bivekchaudhary377@gmail.com`. No API key or secret token is stored in the website frontend.

On the first submission, FormSubmit sends an activation email to `bivekchaudhary377@gmail.com`. Open that email and confirm activation. Until activation is confirmed, the first test submission will not deliver normally. After activation, submissions will include Name, Email, Subject, and Message.

The form provides required-field validation, email validation, message-length validation, a loading state, success feedback, and failure feedback.

To change the delivery address, replace `bivekchaudhary377@gmail.com` in the form `action` in `index.html` and the fallback address in `script.js`, then activate the new address through FormSubmit's confirmation email.

Replace `#` Behance and Instagram links in `index.html` with real profile URLs when available.

## Run locally

Open `index.html` directly in a browser, or run a local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository and upload `index.html`, `style.css`, `script.js`, `README.md`, and `assets/`.
2. Open **Repository Settings → Pages**.
3. Choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. GitHub Pages will publish the site at `https://<username>.github.io/<repository>/`.

A repository named `<username>.github.io` will publish at `https://<username>.github.io/`.

## Interest media carousels

The interests grid is configured to auto-scroll smoothly:

- Travel: add `assets/images/interests/travel/1.jpg` through `5.jpg`
- Videography: add `assets/videos/videography-1.mp4` and `videography-2.mp4`
- Drawing: add `assets/images/interests/drawing/1.jpg` through `3.jpg`
- Music: add `assets/audio/music-1.mp3` through `music-3.mp3`
- Coffee: add or replace `assets/images/interests/coffee.jpg`
- Running: add `assets/images/interests/running/1.jpg` and `2.jpg`

Click or keyboard-select the Music tile to smooth-scroll it into view and play/pause its track collection. Tracks automatically advance when one finishes.

## Work section structure

The gallery is limited to:

- 2 UI/UX projects
- 2 Graphic Design projects
- 2 Videography projects
- 1 Photography project with 7 image slots

The unnamed Graphic Design and Videography projects are clearly marked placeholders and do not claim completed work. Add real titles and media later.

For Photography, add images as:

```text
assets/images/photography/1.jpg
assets/images/photography/2.jpg
assets/images/photography/3.jpg
assets/images/photography/4.jpg
assets/images/photography/5.jpg
assets/images/photography/6.jpg
assets/images/photography/7.jpg
```
