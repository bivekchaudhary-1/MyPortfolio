/* =========================================================
   EDIT THIS FILE'S DATA SECTIONS TO UPDATE YOUR PORTFOLIO
   ========================================================= */

/* 1. FILTER CATEGORIES (key must match the "category" in each project) */
const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "uiux", label: "UI/UX Design" },
  { key: "graphic", label: "Graphic Design" }
];

/* 2. PROJECTS
   To add a project: copy one block, paste it at the end, change the text.
   - image: path to your image, e.g. "assets/projects/my-project/cover.jpg". Leave "" to show a placeholder.
   - category: one key from CATEGORIES above (not "all").
   - link: external URL (Figma, GitHub, YouTube...). Leave "" to hide the button.
   - Case study fields are optional: empty ones are hidden in the popup.
   - gallery: list of image paths for screenshots / wireframes / final designs. */
const PLACEHOLDER = (cat) => ({
  title: "[PROJECT TITLE]", description: "[PROJECT DESCRIPTION]", image: "", category: cat,
  tools: "[TOOLS USED]", link: "", overview: "", problem: "", objectives: "", role: "",
  process: "", research: "", wireframes: "", explorations: "", finalDesign: "", outcome: "", gallery: []
});

const PROJECTS = [
  { /* From your CV — add your images, links and extra details */
    title: "CommunityHub — Local Events & Volunteer Coordination",
    description: "Academic team project. I designed the Volunteer Dashboard and Community Impact screens.",
    image: "assets/images/uiux/communityhub/cover.png",
    category: "uiux", tools: "Figma", link: "https://www.figma.com/design/45iYqKvTZEVTOVh2K6NUuP/Assignment?node-id=1-2&t=7cu6DFETZMrWZ6aV-1",
    overview: "A platform for local events and volunteer coordination (2026).",
    problem: "", objectives: "",
    role: "Designed the Volunteer Dashboard and Community Impact; collaborated with teammates on other modules.",
    process: "Wireframes, then high-fidelity UI screens in Figma, with reusable components and design variables for consistency.",
    research: "", wireframes: "", explorations: "",
    finalDesign: "Interactive prototype demonstrating interactions and navigation.", outcome: "", gallery: []
  },
  {
    title: "Fretsense — Online Guitar Learning Platform",
    description: "Low-fidelity wireframes and page structure for an online guitar learning platform.",
    image: "assets/images/uiux/Fretsense/Mid-Fidelity Prototype for Fretsense.png", category: "uiux", tools: "Figma", link: "",
    overview: "A mid-fidelity prototype for a structured online guitar learning platform.", problem: "", objectives: "",
    role: "Designed the landing page and wireframed the login, home, courses, community, and profile screens.",
    process: "Developed a structured course interface with search, category filters, course cards, and clear learning hierarchy.",
    research: "", wireframes: "", explorations: "", finalDesign: "Mid-fidelity prototype showing the course discovery and enrolment experience.", outcome: "",
    gallery: ["assets/images/uiux/Fretsense/Mid-Fidelity Prototype for Fretsense.png"]
  },
  {
    title: "MoMo Poster",
    description: "Poster design for a food and momo brand concept.",
    image: "assets/images/graphic-design/mo-mo-poster.png",
    category: "graphic", tools: "Adobe Illustrator", link: "",
    overview: "A promotional poster created as a graphic design composition.",
    problem: "", objectives: "", role: "Created the poster layout and visual composition.",
    process: "Developed the poster in Adobe Illustrator with typography, imagery, and structured visual hierarchy.",
    research: "", wireframes: "", explorations: "", finalDesign: "", outcome: "",
    gallery: ["assets/images/graphic-design/mo-mo-poster.png"]
  },
  {
    title: "MFC Social Media Post",
    description: "A bold social media post design created for MFC.",
    image: "assets/images/graphic-design/MFC.png",
    category: "graphic", tools: "Adobe Illustrator", link: "",
    overview: "A promotional social media composition for MFC.",
    problem: "", objectives: "", role: "Created the visual layout, typography, and social media composition.",
    process: "Designed the artwork in Adobe Illustrator, with emphasis on hierarchy, brand impact, and a clear social media format.",
    research: "", wireframes: "", explorations: "", finalDesign: "", outcome: "",
    gallery: ["assets/images/graphic-design/MFC.png"]
  }
];

/* 3. DISCIPLINES (colour = card accent) */
const DISCIPLINES = [
  { name: "UI/UX Design", color: "#0099FF", items: ["Website UI", "Mobile App UI", "Wireframes", "User Flows", "Interactive Prototypes", "Design Systems", "Dashboard Design"] },
  { name: "Graphic Design", color: "#EF2F00", items: ["Posters", "Branding", "Social Media Designs", "Typography", "Visual Compositions", "Marketing Materials"] },
  { name: "Videography & Video Editing", color: "#77BEE8", items: ["Cinematic Videos", "Short-form Content", "Video Editing", "Color Grading", "Cinematography", "Visual Storytelling"] },
  { name: "Creative Experiments", color: "#D85A43", items: ["Personal Experiments", "Concept Designs", "Motion Experiments", "Photography", "Other Creative Work"] }
];

/* 4. SKILLS (no percentages on purpose) */
const SKILLS = {
  "UI/UX Design": ["Figma", "Wireframing", "Prototyping", "UI Design", "UX Fundamentals", "Design Systems"],
  "Graphic Design": ["Adobe Illustrator"],
  "Video & Visual Production": ["DaVinci Resolve", "Video Editing", "Color Grading", "Cinematography"]
};

/* =========================================================
   CODE BELOW — you usually don't need to edit
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const catLabel = (k) => (CATEGORIES.find(c => c.key === k) || {}).label || k;

/* Image or placeholder box */
function imgHTML(src, alt) {
  return src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`
             : `<div class="ph-img"><span>[PROJECT IMAGE PATH]</span></div>`;
}

/* Disciplines */
const disciplinesGrid = $("#disciplines-grid");
if (disciplinesGrid) disciplinesGrid.innerHTML = DISCIPLINES.map(d =>
  `<article class="disc reveal" style="--c:${d.color}"><h3>${esc(d.name)}</h3><ul>${d.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></article>`).join("");

/* Skills */
$("#skills-grid").innerHTML = Object.entries(SKILLS).map(([g, list]) =>
  `<div class="reveal"><h3>${esc(g)}</h3><ul class="chips">${list.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>`).join("");

/* Filters + project grid */
let active = "all";
function renderFilters() {
  $("#filters").innerHTML = CATEGORIES.map(c =>
    `<button data-key="${c.key}" aria-pressed="${c.key === active}">${c.label}</button>`).join("");
}
function renderGrid() {
  const list = PROJECTS.map((p, i) => ({ p, i })).filter(({ p }) => active === "all" || p.category === active);
  $("#project-grid").innerHTML = list.map(({ p, i }) => {
    const preview = p.category === "video" && p.gallery.length
      ? `<video class="project-video-preview" src="${esc(p.gallery[0])}" autoplay muted loop playsinline preload="metadata" aria-label="Preview of ${esc(p.title)}"></video>`
      : imgHTML(p.image, p.title);
    return `
    <article class="card">
      <div class="thumb">${preview}</div>
      <div class="body">
        <span class="cat">${esc(catLabel(p.category))}</span>
        <h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
        <span class="tools">${esc(p.tools)}</span>
        <button class="btn" data-open="${i}">View Project</button>
      </div></article>`;
  }).join("") || "<p>No projects in this category yet.</p>";
  document.querySelectorAll(".project-video-preview").forEach(video => {
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    const startPreview = () => {
      const promise = video.play();
      if (promise) promise.catch(() => {});
    };
    video.addEventListener("loadedmetadata", startPreview);
    video.addEventListener("canplay", startPreview);
    startPreview();
  });
}
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  active = b.dataset.key; renderFilters(); renderGrid();
});
renderFilters(); renderGrid();

/* Project modal */
const modal = $("#modal"); let lastFocus;
const SECTIONS = [["overview", "Overview"], ["problem", "Problem statement"], ["objectives", "Objectives"], ["role", "My role"],
  ["process", "Design process"], ["research", "Research & references"], ["wireframes", "Wireframes"],
  ["explorations", "Design explorations"], ["finalDesign", "Final design"], ["outcome", "Outcome"]];
function openModal(i) {
  const p = PROJECTS[i]; lastFocus = document.activeElement;
  $("#modal-body").innerHTML = `
    <span class="cat">${esc(catLabel(p.category))}</span>
    <h2 id="m-title">${esc(p.title)}</h2><p>${esc(p.description)}</p>
    <div style="margin-top:1.2rem">${imgHTML(p.image, p.title)}</div>
    ${SECTIONS.filter(([k]) => p[k]).map(([k, l]) => `<h3>${l}</h3><p>${esc(p[k])}</p>`).join("")}
    ${p.gallery.length ? `<h3>Screenshots & images</h3><div class="m-gal">${p.gallery.map(g => imgHTML(g, p.title)).join("")}</div>` : ""}
    <h3>Tools & technologies</h3><p>${esc(p.tools)}</p>
    ${p.link ? `<p style="margin-top:1.5rem"><a class="btn primary" href="${esc(p.link)}" target="_blank" rel="noopener">Open external project</a></p>` : ""}`;
  modal.hidden = false; document.body.style.overflow = "hidden"; $("#close").focus();
}
function closeModal() { modal.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
$("#project-grid").addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) openModal(+b.dataset.open); });
$("#close").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

/* Mobile nav */
const burger = $("#burger"), menu = $("#menu");
burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

/* Scroll effects */
const topBtn = $("#top");
addEventListener("scroll", () => {
  $("#nav").classList.toggle("scrolled", scrollY > 20);
  topBtn.classList.toggle("show", scrollY > 600);
}, { passive: true });
topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

/* Reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* Footer year */
$("#year").textContent = new Date().getFullYear();

/* Contact form submission */
const form = $("#form");
const formStatus = $("#form-status");

form.addEventListener("submit", async e => {
  e.preventDefault();
  let ok = true;

  [...form.elements].filter(field => field.name && !field.name.startsWith("_") && field.type !== "hidden").forEach(field => {
    const value = field.value.trim();
    let message = "";

    if (!value) {
      message = "Required";
    } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      message = "Enter a valid email";
    } else if (field.name === "subject" && value.length < 3) {
      message = "Please enter at least 3 characters";
    } else if (field.name === "message" && value.length < 10) {
      message = "Please write at least 10 characters";
    }

    field.parentElement.querySelector("small").textContent = message;
    field.setAttribute("aria-invalid", message ? "true" : "false");
    if (message) ok = false;
  });

  formStatus.textContent = "";
  formStatus.className = "";
  if (!ok) {
    formStatus.textContent = "Please correct the highlighted fields.";
    formStatus.className = "form-error";
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  const submitLabel = submitButton.querySelector(".submit-label");
  submitButton.disabled = true;
  submitLabel.textContent = "Sending...";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: new FormData(form)
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(result.message || "Submission failed");
    }

    form.reset();
    form.querySelectorAll("small").forEach(small => small.textContent = "");
    form.querySelectorAll("[aria-invalid]").forEach(field => field.setAttribute("aria-invalid", "false"));
    formStatus.textContent = "Message sent successfully. Thank you!";
    formStatus.className = "form-success";
  } catch (error) {
    formStatus.textContent = "Couldn't send your message. Please try again or email bivekchaudhary377@gmail.com directly.";
    formStatus.className = "form-error";
  } finally {
    submitButton.disabled = false;
    submitLabel.textContent = "Send message";
  }
});

/* Mark missing images as visual placeholders instead of broken images */
document.addEventListener("error", e => {
  if (e.target.tagName === "IMG") {
    e.target.style.display = "none";
  }
}, true);

/* Active navigation section */
const navLinks = [...document.querySelectorAll("#menu a")];
const observedSections = [...document.querySelectorAll("main section[id]")];
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });
observedSections.forEach(section => navObserver.observe(section));

/* Video placeholder dialog */
const videoOpen = $("#video-open");
if (videoOpen) {
  videoOpen.addEventListener("click", () => {
    lastFocus = document.activeElement;
    $("#modal-body").innerHTML = `<span class="cat">Video / Visual story</span><h2 id="m-title">[VIDEO PROJECT TITLE]</h2><p>Place a poster or exported frame here, then add an embedded video URL or a local MP4 in <strong>assets/videos/</strong>.</p><div class="ph-img" style="aspect-ratio:16/9"><span>[16:9 VIDEO PLAYER PLACEHOLDER]</span></div><h3>Editing & production</h3><p>[SOFTWARE / CAMERA / STORY / DETAILS]</p>`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#close").focus();
  });
}

/* =========================================================
   EDITABLE INTEREST MEDIA COLLECTIONS
   Add the following files when ready:
   Travel:      assets/images/interests/travel/1.jpg ... 5.jpg
   Drawing:     assets/images/interests/drawing/1.jpg ... 3.jpg
   Running:     assets/images/interests/running/1.jpg ... 2.jpg
   Coffee:      assets/images/interests/coffee.jpg
   Videography: assets/videos/videography-1.mp4, videography-2.mp4
   Music:       assets/audio/music-1.mp3, music-2.mp3, music-3.mp3
   ========================================================= */
const INTEREST_MEDIA = {
  travel: [
    "assets/images/interests/travel/1.jpg", "assets/images/interests/travel/2.jpg",
    "assets/images/interests/travel/3.jpg", "assets/images/interests/travel/4.jpg",
    "assets/images/interests/travel/5.jpg"
  ],
  videography: ["assets/videos/video-1.mp4", "assets/videos/video-2.mp4"],
  drawing: [
    "assets/images/interests/drawing/1.jpg", "assets/images/interests/drawing/2.jpg",
    "assets/images/interests/drawing/3.jpg"
  ],
  music: [
    "assets/images/interests/music-1.png",
    "assets/images/interests/music-2.jpg",
    "assets/images/interests/music-3.jpg"
  ],
  coffee: ["assets/images/interests/coffee.jpg"],
  running: ["assets/images/interests/running/1.jpg", "assets/images/interests/running/2.jpg"]
};

/* =========================================================
   MUSIC SECTION — single isolated implementation
   ========================================================= */
function startInterestCarousel(tile, mediaPaths, interval = 3500) {
  if (!tile || !mediaPaths.length) return;
  const media = tile.querySelector(".interest-media");
  if (!media) return;

  const original = media.querySelector("img");
  if (original) original.remove();

  const dots = document.createElement("div");
  dots.className = "carousel-dots";

  const slides = [];
  mediaPaths.forEach((path, index) => {
    const isVideo = /\.(mp4|webm|ogg)$/i.test(path);
    const slide = isVideo ? document.createElement("video") : document.createElement("img");

    slide.className = "carousel-slide";
    slide.classList.toggle("active", index === 0);

    if (isVideo) {
      slide.src = path;
      slide.muted = true;
      slide.loop = true;
      slide.autoplay = true;
      slide.playsInline = true;
      slide.preload = "auto";
      slide.setAttribute("muted", "");
      slide.setAttribute("playsinline", "");
    } else {
      slide.src = path;
      slide.alt = "";
      slide.loading = "eager";
      slide.decoding = "async";
    }

    media.insertBefore(slide, media.querySelector(".missing-label") || null);
    slides.push(slide);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot" + (index === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Select item ${index + 1}`);
    dots.appendChild(dot);
  });

  media.appendChild(dots);

  const dotList = [...dots.querySelectorAll(".carousel-dot")];
  let current = 0;
  let timer;

  const show = index => {
    if (!slides.length) return;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
    dotList.forEach((dot, i) => dot.classList.toggle("active", i === index));

    if (tile.classList.contains("interest-music")) {
      const title = tile.querySelector(".music-track-name");
      if (title) title.textContent = ["Flamin' Hot Cheetos", "Ik Kudi", "Aparichit Bhaawanaa"][index] || "";
    }

    slides.forEach((slide, i) => {
      if (slide.tagName === "VIDEO") {
        if (i === index) slide.play().catch(() => {});
        else slide.pause();
      }
    });
    current = index;
  };

  const stopTimer = () => clearInterval(timer);
  const startTimer = () => {
    stopTimer();
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(() => {
      if (tile.classList.contains("interest-music") && tile.classList.contains("is-playing")) return;
      show((current + 1) % slides.length);
    }, interval);
  };

  dotList.forEach((dot, index) => {
    if (!tile.classList.contains("interest-music")) {
      dot.addEventListener("click", event => {
        event.stopPropagation();
        show(index);
      });
    }
  });

  tile.addEventListener("mouseenter", stopTimer);
  tile.addEventListener("mouseleave", startTimer);
  show(0);
  startTimer();

  return { slides, dotList, show };
}

const carouselState = {};
carouselState.travel = startInterestCarousel(document.querySelector(".interest-travel"), INTEREST_MEDIA.travel, 4200);
carouselState.videography = startInterestCarousel(document.querySelector(".interest-videography"), INTEREST_MEDIA.videography, 5500);
carouselState.drawing = startInterestCarousel(document.querySelector(".interest-drawing"), INTEREST_MEDIA.drawing, 4000);
carouselState.music = startInterestCarousel(document.querySelector(".interest-music"), INTEREST_MEDIA.music, 3800);
carouselState.running = startInterestCarousel(document.querySelector(".interest-running"), INTEREST_MEDIA.running, 3800);

/* Music — independent players for all three tracks */
const musicTile = document.querySelector(".interest-music");
if (musicTile) {
  const tracks = [
    "assets/audio/music-1.mp3",
    "assets/audio/music-2.mp3",
    "assets/audio/music-3.mp3"
  ];
  const names = ["Flamin' Hot Cheetos", "Ik Kudi", "Aparichit Bhaawanaa"];
  const players = tracks.map(src => {
    const audio = new Audio(src);
    audio.preload = "auto";
    audio.loop = false;
    return audio;
  });

  let selectedTrack = 0;
  let playTimer;

  const title = musicTile.querySelector(".music-track-name");
  const playLabel = musicTile.querySelector(".music-play-label");

  const stopMusic = () => {
    clearTimeout(playTimer);
    players.forEach(audio => {
      audio.pause();
      audio.currentTime = 0;
    });
    musicTile.classList.remove("is-playing");
    if (playLabel) playLabel.textContent = "Tap a track to play · Double-click to stop";
  };

  const updateMusicUI = () => {
    if (title) title.textContent = names[selectedTrack];
    musicTile.querySelectorAll(".carousel-slide").forEach((slide, index) => {
      slide.classList.toggle("active", index === selectedTrack);
      slide.setAttribute("aria-label", `Play ${names[index]}`);
    });
    musicTile.querySelectorAll(".carousel-dot").forEach((dot, index) => {
      dot.classList.toggle("active", index === selectedTrack);
      dot.setAttribute("aria-label", `Play ${names[index]}`);
    });
  };

  const playTrack = index => {
    stopMusic();
    selectedTrack = Number(index);
    updateMusicUI();

    const audio = players[selectedTrack];
    audio.play().then(() => {
      musicTile.classList.add("is-playing");
      if (playLabel) playLabel.textContent = `Playing ${names[selectedTrack]} · Double-click to stop`;
    }).catch(() => {
      stopMusic();
      if (playLabel) playLabel.textContent = "Tap again to play · Audio could not start";
    });
  };

  const singleClickTrack = index => {
    clearTimeout(playTimer);
    playTimer = setTimeout(() => playTrack(index), 220);
  };

  musicTile.querySelectorAll(".carousel-slide").forEach((slide, index) => {
    slide.style.cursor = "pointer";
    slide.addEventListener("click", event => {
      event.stopPropagation();
      singleClickTrack(index);
    });
  });

  musicTile.querySelectorAll(".carousel-dot").forEach((dot, index) => {
    dot.addEventListener("click", event => {
      event.stopPropagation();
      singleClickTrack(index);
    });
  });

  musicTile.addEventListener("click", event => {
    if (event.target.closest(".carousel-slide") || event.target.closest(".carousel-dot")) return;
    singleClickTrack(selectedTrack);
  });

  musicTile.addEventListener("dblclick", event => {
    event.preventDefault();
    clearTimeout(playTimer);
    stopMusic();
  });

  musicTile.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      playTrack(selectedTrack);
    } else if (event.key === "Escape") {
      stopMusic();
    }
  });

  players.forEach((audio, index) => {
    audio.addEventListener("ended", () => {
      if (index === selectedTrack && musicTile.classList.contains("is-playing")) {
        playTrack((selectedTrack + 1) % players.length);
      }
    });
  });

  const musicObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) stopMusic();
    });
  }, { threshold: 0.15 });
  musicObserver.observe(musicTile);

  updateMusicUI();
}
