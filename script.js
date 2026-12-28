/* =====================================================================
   EDITABLE WEDDING CONFIGURATION — UPDATE YOUR DETAILS RIGHT HERE!
   ===================================================================== */
const MAPS_LINKS = {
  weddingVenue: "https://share.google/mcjhUWPsJCcA0BIVz",
  receptionVenue: "https://share.google/rf56jVCszsFcRwtwM",
  pratyayHome:
    "https://www.google.com/maps/search/?api=1&query=A-9%2F37+Near+Vidyasagar+Udyan+Kalyani+741235",
  piuHome:
    "https://www.google.com/maps/search/?api=1&query=2%2F1+Ashok+Sen+Nagar+Ghola+Panihati",
};

const WEDDING_CONFIG = {
  groom: {
    name: "Pratyay",
    parents: "A-9/37, Near Vidyasagar Udyan, Kalyani – 741235",
  },
  bride: {
    name: "Piu",
    parents: "2/1 Ashok Sen Nagar, Ghola, Panihati",
  },
  date: {
    day: "12",
    month: "February",
    year: "2027",
    display: "Friday, 12 February 2027",
    time: "11:30 pm",
    // ISO timestamp in IST (+05:30) used for the live countdown timer
    countdownISO: "2027-02-12T23:30:00+05:30",
  },
  mainVenue: "Udayan Banquet, Kathghola, Sodepur",
  mainVenueUrl: MAPS_LINKS.weddingVenue,
  mantra: "Om Shree Ganeshaya Namah",
  // Separate RSVP WhatsApp numbers & Save-the-Date configs per side
  sides: {
    groom: {
      key: "groom",
      label: "Groom's Side (Pratyay)",
      pillLabel: "GROOM'S SIDE",
      whatsappNumber: "918335013468", // 83350 13468
      heartDay: "14",
      heartMonth: "February",
      heartYear: "2027",
      heartDisplay: "Sunday, 14 February 2027 (Reception)",
      inviteDate: "Sunday, 14 February 2027",
      inviteTime: "Reception • Evening",
      inviteVenue: "Reception Venue (Tap for Directions)",
      inviteVenueUrl: MAPS_LINKS.receptionVenue,
      countdownISO: "2027-02-14T19:00:00+05:30",
      closingDate: "14 February 2027",
    },
    bride: {
      key: "bride",
      label: "Bride's Side (Piu)",
      pillLabel: "BRIDE'S SIDE",
      whatsappNumber: "917449757449", // 7449757449
      heartDay: "12",
      heartMonth: "February",
      heartYear: "2027",
      heartDisplay: "Friday, 12 February 2027 (Wedding)",
      inviteDate: "Friday, 12 February 2027",
      inviteTime: "11:30 pm",
      inviteVenue: "Udayan Banquet, Kathghola, Sodepur",
      inviteVenueUrl: MAPS_LINKS.weddingVenue,
      countdownISO: "2027-02-12T23:30:00+05:30",
      closingDate: "12 February 2027",
    },
  },
  // Default fallback before selection
  whatsappNumber: "917449757449",

  // All 6 Celebration Event Cards (chronological order, standard English)
  events: [
    {
      title: "Mehendi & Sangeet",
      tag: "BRIDE'S CELEBRATION",
      note: "Bride's Family & Friends",
      images: ["assets/event-mehendi.jpg", "assets/event-sangeet.jpg"],
      date: "Thursday, 11 February 2027",
      time: "Evening Celebration",
      venue: "Piu's Residence",
      venueUrl: MAPS_LINKS.piuHome,
      city: "2/1 Ashok Sen Nagar, Ghola, Panihati",
      dressCode: "Greens, pastels & glam",
      mapButtons: [{ label: "PIU'S RESIDENCE", url: MAPS_LINKS.piuHome }],
    },
    {
      title: "Haldi Ceremony",
      tag: "TURMERIC & BLESSINGS",
      image: "assets/event-haldi.jpg",
      date: "Friday, 12 February 2027",
      time: "11:00 am",
      venue: "Respective Residences",
      dualVenues: [
        {
          who: "Pratyay's Residence",
          address: "A-9/37, Near Vidyasagar Udyan, Kalyani – 741235",
          url: MAPS_LINKS.pratyayHome,
        },
        {
          who: "Piu's Residence",
          address: "2/1 Ashok Sen Nagar, Ghola, Panihati",
          url: MAPS_LINKS.piuHome,
        },
      ],
      dressCode: "Shades of yellow",
      mapButtons: [
        { label: "KALYANI MAP", url: MAPS_LINKS.pratyayHome },
        { label: "PANIHATI MAP", url: MAPS_LINKS.piuHome },
      ],
    },
    {
      title: "Wedding Ceremony",
      tag: "SACRED VOWS",
      image: "assets/event-wedding.jpg",
      date: "Friday, 12 February 2027",
      time: "11:30 pm",
      venue: "Udayan Banquet",
      venueUrl: MAPS_LINKS.weddingVenue,
      city: "Kathghola, Sodepur",
      dressCode: "Traditional ethnic attire",
      mapButtons: [{ label: "VIEW ON MAP", url: MAPS_LINKS.weddingVenue }],
    },
    {
      title: "Bride's Homecoming",
      tag: "WELCOME CEREMONY",
      image: "assets/event-lokkhi.jpg",
      date: "Saturday, 13 February 2027",
      time: "Welcome Home Ceremony",
      venue: "Pratyay's Residence",
      venueUrl: MAPS_LINKS.pratyayHome,
      city: "A-9/37, Near Vidyasagar Udyan, Kalyani – 741235",
      dressCode: "Traditional red & ivory",
      mapButtons: [{ label: "PRATYAY'S RESIDENCE", url: MAPS_LINKS.pratyayHome }],
    },
    {
      title: "First Feast",
      tag: "VALENTINE'S DAY • NEW BEGINNING",
      image: "assets/event-bhat-kapor.jpg",
      date: "Sunday, 14 February 2027",
      time: "12:00 pm",
      venue: "Pratyay's Residence",
      venueUrl: MAPS_LINKS.pratyayHome,
      city: "A-9/37, Near Vidyasagar Udyan, Kalyani – 741235",
      dressCode: "Festive traditional",
      mapButtons: [{ label: "PRATYAY'S RESIDENCE", url: MAPS_LINKS.pratyayHome }],
    },
    {
      title: "Reception",
      tag: "EVENING CELEBRATION",
      image: "assets/event-boubhat.jpg",
      date: "Sunday, 14 February 2027",
      time: "Evening Reception",
      venue: "Reception Venue (Tap for Directions)",
      venueUrl: MAPS_LINKS.receptionVenue,
      city: "Open in Google Maps for exact directions",
      dressCode: "Royal ethnic & evening glam",
      mapButtons: [{ label: "VIEW ON MAP", url: MAPS_LINKS.receptionVenue }],
    },
  ],

  // Tales of Two Lovebirds video replaces the old static image
  lovebirdsVideo: "assets/tales-of-two-lovebirds.mp4",
};

/* =====================================================================
   DOM HYDRATION
   ===================================================================== */
function hydrateWeddingDetails() {
  document.getElementById("hero-groom").textContent = WEDDING_CONFIG.groom.name;
  document.getElementById("hero-bride").textContent = WEDDING_CONFIG.bride.name;
  document.getElementById("invite-groom").textContent = WEDDING_CONFIG.groom.name;
  document.getElementById("invite-groom-parents").textContent = WEDDING_CONFIG.groom.parents;
  document.getElementById("invite-bride").textContent = WEDDING_CONFIG.bride.name;
  document.getElementById("invite-bride-parents").textContent = WEDDING_CONFIG.bride.parents;
  document.getElementById("invite-mantra").textContent = WEDDING_CONFIG.mantra;
  document.getElementById("invite-date").textContent = WEDDING_CONFIG.date.display;
  document.getElementById("invite-time").textContent = WEDDING_CONFIG.date.time;
  const inviteVenueEl = document.getElementById("invite-venue");
  inviteVenueEl.textContent = WEDDING_CONFIG.mainVenue;
  if (inviteVenueEl.tagName === "A" && WEDDING_CONFIG.mainVenueUrl) {
    inviteVenueEl.href = WEDDING_CONFIG.mainVenueUrl;
  }

  document.getElementById("scratch-day").textContent = WEDDING_CONFIG.date.day;
  document.getElementById("scratch-month").textContent = WEDDING_CONFIG.date.month;
  document.getElementById("scratch-year").textContent = WEDDING_CONFIG.date.year;

  document.getElementById("closing-pill").textContent =
    `${WEDDING_CONFIG.groom.name.toUpperCase()} & ${WEDDING_CONFIG.bride.name.toUpperCase()}`;
  document.querySelector(".closing-date-note").textContent =
    `${WEDDING_CONFIG.date.day} ${WEDDING_CONFIG.date.month} ${WEDDING_CONFIG.date.year}`;

  const gInit = WEDDING_CONFIG.groom.name.charAt(0).toUpperCase();
  const bInit = WEDDING_CONFIG.bride.name.charAt(0).toUpperCase();
  document.getElementById("footer-monogram").innerHTML =
    `${gInit} &hearts; ${bInit} &bull; ${WEDDING_CONFIG.date.day}.02.${WEDDING_CONFIG.date.year}`;

  // Build Celebration Event Cards
  const pinIcon = `
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/>
      <circle cx="12" cy="9.5" r="2.5"/>
    </svg>`;

  const eventsList = document.getElementById("events-list");
  eventsList.innerHTML = WEDDING_CONFIG.events
    .map((ev) => {
      const mediaHtml = ev.images
        ? `<div class="event-illustration-wrap dual-art">
             ${ev.images
               .map(
                 (src) =>
                   `<img src="${src}" alt="${ev.title} celebration illustration" class="event-illustration" loading="lazy" />`
               )
               .join("")}
           </div>`
        : `<div class="event-illustration-wrap">
             <img src="${ev.image}" alt="${ev.title} celebration illustration" class="event-illustration" loading="lazy" />
           </div>`;

      const venueHtml = ev.dualVenues
        ? `<p class="event-venue">${ev.venue}</p>
           <div class="event-dual-venues">
             ${ev.dualVenues
               .map(
                 (v) => `
                 <div class="dual-venue-item">
                   <span class="dual-venue-who">${v.who}</span>
                   <a href="${v.url}" target="_blank" rel="noopener" class="venue-link dual-venue-addr">${v.address}</a>
                 </div>`
               )
               .join("")}
           </div>`
        : `<p class="event-venue">
             ${
               ev.venueUrl
                 ? `<a href="${ev.venueUrl}" target="_blank" rel="noopener" class="venue-link">${ev.venue}</a>`
                 : ev.venue
             }
           </p>
           ${ev.city ? `<p class="event-city">${ev.city}</p>` : ""}`;

      const noteHtml = ev.note ? `<span class="event-note-pill">${ev.note}</span>` : "";

      const btns = ev.mapButtons || [{ label: "VIEW ON MAP", url: ev.mapUrl }];
      const buttonsHtml = `<div class="map-actions-row">
        ${btns
          .map(
            (b) =>
              `<a href="${b.url}" target="_blank" rel="noopener" class="map-btn">${pinIcon}${b.label}</a>`
          )
          .join("")}
      </div>`;

      return `
      <article class="event-card reveal">
        <div class="event-card-inner">
          ${mediaHtml}
          <h3 class="event-title">${ev.title}</h3>
          <p class="event-tag">${ev.tag}</p>
          ${noteHtml}
          <div class="event-meta">
            <p class="event-date">${ev.date}</p>
            <p class="event-time">&#9719; ${ev.time}</p>
            ${venueHtml}
          </div>
          <div class="event-dresscode">
            <span class="dresscode-label">DRESS CODE</span>
            <span class="dresscode-value">${ev.dressCode}</span>
          </div>
          ${buttonsHtml}
        </div>
      </article>`;
    })
    .join("");

  // Gallery is now replaced by the Tales of Two Lovebirds video element.
  const track = document.getElementById("gallery-track");
  const dotsWrap = document.getElementById("gallery-dots");
  if (track && dotsWrap && Array.isArray(WEDDING_CONFIG.gallery)) {
    track.innerHTML = WEDDING_CONFIG.gallery
      .map((item) => {
        if (item.src) {
          return `
            <div class="gallery-slide">
              <img src="${item.src}" alt="${item.label} — ${item.caption}" class="lovebirds-photo" />
              <span class="photo-warm-glow" aria-hidden="true"></span>
            </div>`;
        }
        return "";
      })
      .join("");

    dotsWrap.innerHTML = WEDDING_CONFIG.gallery
      .map(
        (_, i) =>
          `<button class="gallery-dot ${i === 0 ? "active" : ""}" data-index="${i}" role="tab" aria-label="Slide ${i + 1}"></button>`
      )
      .join("");
  }
}

/* =====================================================================
   CONTINUOUS WEDDING SONG PLAYER
   Loops the couple's chosen song continuously from card open until the
   tab is closed; automatically pauses ONLY while the Tales of Two
   Lovebirds video plays, and seamlessly resumes & repeats forever.
   ===================================================================== */
class BiyerSanaiPlayer {
  constructor() {
    this.audio = document.getElementById("wedding-audio");
    this.targetVol = 0.72;
    this.userMuted = false;
    this.videoActive = false;
    this.started = false;
    this.fadeTimer = null;
    if (this.audio) {
      this.audio.volume = 0;
      this.audio.loop = true;
      // Extra guarantee for continuous repeat on every browser
      this.audio.addEventListener("ended", () => {
        if (!this.userMuted && !this.videoActive) {
          this.audio.currentTime = 0;
          this.audio.play().catch(() => {});
        }
      });
    }
  }

  _fadeTo(target, durationMs = 500, onDone = null) {
    if (!this.audio) {
      if (onDone) onDone();
      return;
    }
    if (this.fadeTimer) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    const startVol = this.audio.volume;
    const steps = 16;
    const stepMs = Math.max(16, Math.floor(durationMs / steps));
    let current = 0;

    this.fadeTimer = setInterval(() => {
      current++;
      const p = Math.min(1, current / steps);
      this.audio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * p));
      if (p >= 1) {
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
        if (onDone) onDone();
      }
    }, stepMs);
  }

  syncPill() {
    const toggle = document.getElementById("audio-toggle");
    const label = document.getElementById("audio-label");
    if (!toggle || !label) return;

    if (this.videoActive) {
      toggle.classList.remove("muted");
      toggle.classList.add("paused-for-video");
      label.textContent = "MUSIC PAUSED";
    } else if (this.userMuted || !this.started) {
      toggle.classList.remove("paused-for-video");
      toggle.classList.add("muted");
      label.textContent = "MUSIC OFF";
    } else {
      toggle.classList.remove("muted", "paused-for-video");
      label.textContent = "MUSIC ON";
    }
  }

  start() {
    if (!this.audio) return;
    this.started = true;
    this.userMuted = false;
    if (this.videoActive) {
      this.syncPill();
      return;
    }
    const playPromise = this.audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          this._fadeTo(this.targetVol, 800);
          this.syncPill();
        })
        .catch(() => {
          this.syncPill();
        });
    } else {
      this._fadeTo(this.targetVol, 800);
      this.syncPill();
    }
  }

  stop() {
    if (!this.audio) return;
    this._fadeTo(0, 320, () => {
      if (this.userMuted || this.videoActive) {
        this.audio.pause();
      }
    });
    this.syncPill();
  }

  toggle() {
    if (!this.audio) return false;
    if (this.videoActive) {
      this.userMuted = !this.userMuted;
      this.syncPill();
      return !this.userMuted;
    }
    if (!this.userMuted && !this.audio.paused) {
      this.userMuted = true;
      this.stop();
      return false;
    } else {
      this.userMuted = false;
      this.started = true;
      this.audio.play().catch(() => {});
      this._fadeTo(this.targetVol, 450);
      this.syncPill();
      return true;
    }
  }

  pauseForVideo() {
    this.videoActive = true;
    if (this.audio && !this.audio.paused) {
      this._fadeTo(0, 300, () => {
        if (this.videoActive) this.audio.pause();
      });
    }
    this.syncPill();
  }

  resumeAfterVideo() {
    this.videoActive = false;
    if (this.audio && this.started && !this.userMuted) {
      this.audio.play().catch(() => {});
      this._fadeTo(this.targetVol, 650);
    }
    this.syncPill();
  }
}

/* =====================================================================
   GUEST SIDE STATE (GROOM'S SIDE vs BRIDE'S SIDE)
   Controls: Scratch Heart date, WhatsApp RSVP number, Invite date/venue
   ===================================================================== */
let selectedSide = "bride";
let scratchHelperResetFn = null;
let countdownResetFn = null;

function applyGuestSide(sideKey) {
  const side = WEDDING_CONFIG.sides[sideKey] || WEDDING_CONFIG.sides.bride;
  selectedSide = side.key;

  // Update Scratch Heart reveal date
  const sDay = document.getElementById("scratch-day");
  const sMonth = document.getElementById("scratch-month");
  const sYear = document.getElementById("scratch-year");
  if (sDay) sDay.textContent = side.heartDay;
  if (sMonth) sMonth.textContent = side.heartMonth;
  if (sYear) sYear.textContent = side.heartYear;
  if (scratchHelperResetFn) scratchHelperResetFn(side.heartDisplay);

  // Update Formal Invitation card date, time & venue
  const iDate = document.getElementById("invite-date");
  const iTime = document.getElementById("invite-time");
  const iVenue = document.getElementById("invite-venue");
  if (iDate) iDate.textContent = side.inviteDate;
  if (iTime) iTime.textContent = side.inviteTime;
  if (iVenue) {
    iVenue.textContent = side.inviteVenue;
    if (iVenue.tagName === "A") iVenue.href = side.inviteVenueUrl;
  }

  // Update closing date note
  const cDate = document.querySelector(".closing-date-note");
  if (cDate) cDate.textContent = side.closingDate;

  // Update active WhatsApp RSVP target
  WEDDING_CONFIG.whatsappNumber = side.whatsappNumber;

  // Update bottom-right pill
  const pillLabel = document.getElementById("side-pill-label");
  if (pillLabel) pillLabel.textContent = side.pillLabel;

  // Update Countdown target
  WEDDING_CONFIG.date.countdownISO = side.countdownISO;
  if (countdownResetFn) countdownResetFn(side.countdownISO);
}

/* =====================================================================
   STAGE 1 -> SIDE SELECTION -> STAGE 2 CURTAINS -> MAIN REVEAL
   ===================================================================== */
function setupIntroSequence(music) {
  const gate = document.getElementById("envelope-gate");
  const openBtn = document.getElementById("tap-to-open-btn");
  const skipGate = document.getElementById("skip-intro-gate");
  const curtainStage = document.getElementById("curtain-stage");
  const sideChooser = document.getElementById("side-chooser");
  const sideButtons = Array.from(document.querySelectorAll(".side-choice-btn"));
  const skipCurtain = document.getElementById("skip-intro-curtain");
  const audioToggle = document.getElementById("audio-toggle");
  const audioLabel = document.getElementById("audio-label");
  const sideSwitchPill = document.getElementById("side-switch-pill");

  let introTimers = [];
  let finished = false;
  let awaitingSide = false;

  const clearTimers = () => {
    introTimers.forEach((id) => clearTimeout(id));
    introTimers = [];
  };

  const revealMain = () => {
    if (finished) return;
    finished = true;
    clearTimers();
    gate.classList.add("opened");
    if (sideChooser) sideChooser.classList.remove("visible");
    curtainStage.classList.remove("active", "parting");
    curtainStage.classList.add("done");
    document.body.classList.remove("locked");
    document.body.classList.add("entered");
    audioToggle.classList.remove("hidden");
    if (sideSwitchPill) sideSwitchPill.classList.remove("hidden");
    skipGate.classList.remove("visible");
    skipCurtain.classList.remove("visible");
  };

  const startCurtainParting = (sideKey) => {
    applyGuestSide(sideKey);
    awaitingSide = false;
    if (sideChooser) sideChooser.classList.remove("visible");
    skipCurtain.classList.add("visible");

    // Part ivory silk curtains right after the chooser fades
    introTimers.push(
      setTimeout(() => {
        requestAnimationFrame(() => curtainStage.classList.add("parting"));
      }, 280)
    );

    introTimers.push(
      setTimeout(() => {
        revealMain();
      }, 2700)
    );
  };

  // Optional URL param support (?side=groom or ?side=bride)
  const params = new URLSearchParams(window.location.search);
  const presetSide = params.get("side");
  if (presetSide === "groom" || presetSide === "bride") {
    applyGuestSide(presetSide);
  }

  openBtn.addEventListener("click", () => {
    music.start();

    // 1. Open embossed sage doors, keeping ivory silk curtains CLOSED behind them
    gate.classList.add("opening");
    curtainStage.classList.add("active");

    // 2. Once sage doors slide open, show Groom's Side / Bride's Side chooser before parting curtains
    introTimers.push(
      setTimeout(() => {
        gate.classList.add("opened");
        skipGate.classList.remove("visible");
        if (sideChooser) {
          awaitingSide = true;
          sideChooser.classList.add("visible");
        } else {
          startCurtainParting(selectedSide);
        }
      }, 950)
    );
  });

  sideButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!awaitingSide && finished) return;
      startCurtainParting(btn.dataset.side);
    });
  });

  skipGate.addEventListener("click", () => {
    music.start();
    revealMain();
  });

  skipCurtain.addEventListener("click", () => {
    revealMain();
  });

  audioToggle.addEventListener("click", () => {
    music.toggle();
  });

  // Allow switching Groom <-> Bride anytime after entering
  if (sideSwitchPill) {
    sideSwitchPill.addEventListener("click", () => {
      const nextSide = selectedSide === "groom" ? "bride" : "groom";
      applyGuestSide(nextSide);
      burstCelebrationPetals();
    });
  }
}

/* =====================================================================
   INTERACTIVE SCRATCH-TO-REVEAL HEART (HTML5 Canvas)
   ===================================================================== */
function setupScratchHeart() {
  const canvas = document.getElementById("scratch-canvas");
  const hint = document.getElementById("scratch-hint");
  const helper = document.getElementById("scratch-reset-note");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });

  const w = canvas.width;
  const h = canvas.height;
  let drawing = false;
  let revealed = false;
  let strokeCount = 0;

  // Paint sage-green foil with soft metallic sheen matching the video
  function paintFoil() {
    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#9ab094");
    grad.addColorStop(0.32, "#b5c7af");
    grad.addColorStop(0.55, "#c5d4bf");
    grad.addColorStop(0.78, "#a2b69c");
    grad.addColorStop(1, "#8fa588");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle diagonal foil sparkle grain
    for (let i = 0; i < 650; i++) {
      ctx.fillStyle =
        Math.random() > 0.5 ? "rgba(255,255,255,0.12)" : "rgba(70,90,65,0.08)";
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  }

  paintFoil();

  function getPointerPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * w,
      y: ((clientY - rect.top) / rect.height) * h,
    };
  }

  function scratchAt(x, y) {
    if (revealed) return;
    hint.classList.add("hidden-hint");
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
    strokeCount++;
    if (strokeCount % 6 === 0) checkProgress();
  }

  function getActiveDateLabel() {
    const side = WEDDING_CONFIG.sides[selectedSide] || WEDDING_CONFIG.sides.bride;
    return side.heartDisplay;
  }

  scratchHelperResetFn = (displayText) => {
    if (revealed) {
      helper.textContent = `Save the Date — ${displayText}`;
    }
  };

  function checkProgress() {
    const img = ctx.getImageData(0, 0, w, h).data;
    let transparent = 0;
    let sampled = 0;
    // Sample every 16th pixel for speed
    for (let i = 3; i < img.length; i += 64) {
      sampled++;
      if (img[i] < 100) transparent++;
    }
    const pct = transparent / sampled;
    if (pct > 0.42) {
      revealed = true;
      canvas.classList.add("revealed");
      hint.classList.add("hidden-hint");
      helper.textContent = `Save the Date — ${getActiveDateLabel()}`;
      burstCelebrationPetals();
    }
  }

  const onStart = (e) => {
    if (revealed) return;
    drawing = true;
    const pos = getPointerPos(e);
    scratchAt(pos.x, pos.y);
  };

  const onMove = (e) => {
    if (!drawing || revealed) return;
    e.preventDefault();
    const pos = getPointerPos(e);
    scratchAt(pos.x, pos.y);
  };

  const onEnd = () => {
    drawing = false;
  };

  canvas.addEventListener("mousedown", onStart);
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onEnd);

  canvas.addEventListener("touchstart", onStart, { passive: true });
  canvas.addEventListener("touchmove", onMove, { passive: false });
  window.addEventListener("touchend", onEnd);

  // Tapping the helper text lets users instantly reveal or reset if desired
  helper.addEventListener("click", () => {
    if (!revealed) {
      revealed = true;
      canvas.classList.add("revealed");
      hint.classList.add("hidden-hint");
      helper.textContent = `Save the Date — ${getActiveDateLabel()}`;
      burstCelebrationPetals();
    }
  });
}

/* =====================================================================
   LIVE COUNTDOWN TIMER
   ===================================================================== */
function setupCountdown() {
  let target = new Date(WEDDING_CONFIG.date.countdownISO).getTime();
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");

  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

  function update() {
    const diff = target - Date.now();
    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      return;
    }
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(mins);
    secsEl.textContent = pad(secs);
  }

  countdownResetFn = (iso) => {
    target = new Date(iso).getTime();
    update();
  };

  update();
  setInterval(update, 1000);
}

/* =====================================================================
   OUR MOMENTS CAROUSEL
   ===================================================================== */
function setupGalleryCarousel() {
  const track = document.getElementById("gallery-track");
  const prevBtn = document.getElementById("gallery-prev");
  const nextBtn = document.getElementById("gallery-next");
  if (!track || !prevBtn || !nextBtn || !Array.isArray(WEDDING_CONFIG.gallery)) return;

  const dots = Array.from(document.querySelectorAll(".gallery-dot"));
  const capTitle = document.getElementById("gallery-caption-title");
  const capSub = document.getElementById("gallery-caption-sub");
  const total = WEDDING_CONFIG.gallery.length;
  let current = 0;

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
    const slide = WEDDING_CONFIG.gallery[current];
    if (capTitle) capTitle.textContent = slide.label;
    if (capSub) capSub.textContent = slide.caption;
  }

  prevBtn.addEventListener("click", () => goTo(current - 1));
  nextBtn.addEventListener("click", () => goTo(current + 1));
  dots.forEach((dot) => {
    dot.addEventListener("click", () => goTo(Number(dot.dataset.index)));
  });

  // Basic touch swipe support
  let startX = 0;
  const viewport = document.getElementById("gallery-viewport");
  if (!viewport) return;
  viewport.addEventListener(
    "touchstart",
    (e) => {
      startX = e.touches[0].clientX;
    },
    { passive: true }
  );
  viewport.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) goTo(dx < 0 ? current + 1 : current - 1);
    },
    { passive: true }
  );
}

/* =====================================================================
   TALES OF TWO LOVEBIRDS VIDEO <-> BIYER SANAI AUTO PAUSE / RESUME
   ===================================================================== */
function setupLovebirdsVideo(music) {
  const video = document.getElementById("lovebirds-video");
  const overlay = document.getElementById("video-play-overlay");
  const section = document.getElementById("moments-section");
  if (!video) return;

  const updateOverlay = () => {
    if (!overlay) return;
    if (!video.paused && !video.ended) {
      overlay.classList.add("is-playing");
    } else {
      overlay.classList.remove("is-playing");
    }
  };

  if (overlay) {
    overlay.addEventListener("click", (e) => {
      e.stopPropagation();
      // Pause Shehnai right before unmuted video starts so audio never overlaps
      music.pauseForVideo();
      video.play().catch(() => {
        // Fallback if browser blocks unmuted autoplay
        video.muted = false;
        music.resumeAfterVideo();
      });
    });
  }

  video.addEventListener("play", () => {
    music.pauseForVideo();
    updateOverlay();
  });

  video.addEventListener("playing", () => {
    music.pauseForVideo();
    updateOverlay();
  });

  video.addEventListener("pause", () => {
    updateOverlay();
    music.resumeAfterVideo();
  });

  video.addEventListener("ended", () => {
    updateOverlay();
    music.resumeAfterVideo();
  });

  // Pause video automatically when scrolled completely off-screen so Shehnai resumes smoothly
  if ("IntersectionObserver" in window && section) {
    const visObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && !video.paused && !video.ended) {
            video.pause();
          }
        });
      },
      { threshold: 0.05 }
    );
    visObs.observe(section);
  }
}

/* =====================================================================
   TALES OF TWO LOVEBIRDS — FLYING DOVES, FIREFLIES & MIST REVEAL
   ===================================================================== */
function setupLovebirdsAnimation() {
  const section = document.getElementById("moments-section");
  const frame = document.getElementById("gallery-viewport");
  const replayBtn = document.getElementById("replay-birds-btn");
  const firefliesWrap = document.getElementById("nature-fireflies");
  const birdsCanvas = document.getElementById("birds-canvas");
  if (!section || !birdsCanvas) return;

  const bCtx = birdsCanvas.getContext("2d");
  let flyingBirds = [];
  let sparkles = [];
  let animFrameId = null;
  let hasAutoPlayed = false;

  // Seed soft twinkling golden fireflies around the section
  if (firefliesWrap) {
    firefliesWrap.innerHTML = "";
    for (let i = 0; i < 20; i++) {
      const dot = document.createElement("span");
      dot.className = "firefly";
      const size = 4 + Math.random() * 8;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${4 + Math.random() * 92}%`;
      dot.style.top = `${8 + Math.random() * 82}%`;
      dot.style.setProperty("--dur", `${4.5 + Math.random() * 4.5}s`);
      dot.style.setProperty("--delay", `${-Math.random() * 6}s`);
      dot.style.setProperty("--dx", `${(Math.random() - 0.5) * 44}px`);
      dot.style.setProperty("--dy", `${-16 - Math.random() * 34}px`);
      firefliesWrap.appendChild(dot);
    }
  }

  function resizeBirdsCanvas() {
    birdsCanvas.width = window.innerWidth;
    birdsCanvas.height = window.innerHeight;
  }
  resizeBirdsCanvas();
  window.addEventListener("resize", resizeBirdsCanvas);

  // Create a graceful flock of white/ivory/gold-tipped birds soaring outward
  function launchBirdFlock() {
    const rect = frame
      ? frame.getBoundingClientRect()
      : { left: window.innerWidth * 0.3, top: window.innerHeight * 0.4, width: 320, height: 180 };

    const originX = rect.left + rect.width * 0.5;
    const originY = rect.top + rect.height * 0.52;
    const count = 26;

    for (let i = 0; i < count; i++) {
      const goLeft = i % 3 === 0 ? true : i % 3 === 1 ? false : Math.random() < 0.45;
      const spreadX = (Math.random() - 0.5) * rect.width * 0.72;
      const spreadY = (Math.random() - 0.5) * rect.height * 0.5;
      const scale = 0.62 + Math.random() * 0.92;
      const tintPick = i % 4;
      const bodyColor =
        tintPick === 0
          ? "#fffdf8"
          : tintPick === 1
          ? "#f9efe2"
          : tintPick === 2
          ? "#fdf4f1"
          : "#f1f5ec";
      const strokeColor = tintPick === 1 ? "#c6a26d" : "#bda383";

      flyingBirds.push({
        x: originX + spreadX,
        y: originY + spreadY,
        vx: (goLeft ? -1 : 1) * (1.7 + Math.random() * 3.1),
        vy: -(2.4 + Math.random() * 3.3),
        waveAmp: 0.4 + Math.random() * 0.8,
        waveFreq: 0.03 + Math.random() * 0.03,
        phase: Math.random() * Math.PI * 2,
        wingSpeed: 0.16 + Math.random() * 0.12,
        wingPhase: Math.random() * Math.PI * 2,
        scale,
        delay: Math.floor(Math.random() * 28),
        alpha: 0,
        bodyColor,
        strokeColor,
        dir: goLeft ? -1 : 1,
        age: 0,
        maxAge: 200 + Math.floor(Math.random() * 90),
      });
    }

    // Golden shimmer sparkles trailing out with the birds
    for (let s = 0; s < 48; s++) {
      sparkles.push({
        x: originX + (Math.random() - 0.5) * rect.width * 0.9,
        y: originY + (Math.random() - 0.5) * rect.height * 0.7,
        vx: (Math.random() - 0.5) * 3.2,
        vy: -(1.0 + Math.random() * 2.6),
        r: 1.5 + Math.random() * 2.8,
        alpha: 1,
        decay: 0.01 + Math.random() * 0.012,
        color: s % 2 === 0 ? "#f4d794" : "#f6c9c2",
      });
    }

    // Gently add floating rose petals at the same time
    burstCelebrationPetals();

    if (!animFrameId) animateBirds();
  }

  function drawDove(ctx, bird) {
    const flap = Math.sin(bird.wingPhase);
    const wingLift = flap * 16;
    const lowerWingLift = flap * 11;

    ctx.save();
    ctx.translate(bird.x, bird.y);
    ctx.scale(bird.dir * bird.scale, bird.scale);
    // Tilt gently along flight trajectory
    const tilt = Math.max(-0.55, Math.min(0.45, Math.atan2(bird.vy, Math.abs(bird.vx)) * 0.65));
    ctx.rotate(tilt);
    ctx.globalAlpha = bird.alpha;

    // Back wing
    ctx.beginPath();
    ctx.moveTo(-2, -1);
    ctx.quadraticCurveTo(-8, -14 - lowerWingLift, -19, -8 - lowerWingLift);
    ctx.quadraticCurveTo(-11, -2 - lowerWingLift * 0.35, -3, 1);
    ctx.fillStyle = bird.bodyColor;
    ctx.globalAlpha = bird.alpha * 0.78;
    ctx.fill();
    ctx.strokeStyle = bird.strokeColor;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Dove body & fanned tail
    ctx.globalAlpha = bird.alpha;
    ctx.beginPath();
    ctx.moveTo(-14, 4);
    ctx.quadraticCurveTo(-6, -3, 6, -3);
    ctx.quadraticCurveTo(13, -3, 15, 0);
    ctx.quadraticCurveTo(10, 4, 2, 4);
    ctx.quadraticCurveTo(-5, 5, -14, 4);
    ctx.closePath();
    ctx.fillStyle = bird.bodyColor;
    ctx.fill();
    ctx.strokeStyle = bird.strokeColor;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Tiny beak
    ctx.beginPath();
    ctx.moveTo(14.5, -0.5);
    ctx.lineTo(18, 0.5);
    ctx.lineTo(14.5, 1.8);
    ctx.closePath();
    ctx.fillStyle = "#c9a063";
    ctx.fill();

    // Front flapping wing (graceful curved arc)
    ctx.beginPath();
    ctx.moveTo(1, 0);
    ctx.quadraticCurveTo(-2, -18 - wingLift, -15, -14 - wingLift);
    ctx.quadraticCurveTo(-7, -3 - wingLift * 0.4, -5, 2);
    ctx.closePath();
    ctx.fillStyle = bird.bodyColor;
    ctx.fill();
    ctx.strokeStyle = bird.strokeColor;
    ctx.lineWidth = 0.9;
    ctx.stroke();

    ctx.restore();
  }

  function animateBirds() {
    bCtx.clearRect(0, 0, birdsCanvas.width, birdsCanvas.height);

    // Draw golden sparkles
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const sp = sparkles[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.02;
      sp.alpha -= sp.decay;
      if (sp.alpha <= 0) {
        sparkles.splice(i, 1);
        continue;
      }
      bCtx.save();
      bCtx.globalAlpha = sp.alpha;
      bCtx.fillStyle = sp.color;
      bCtx.beginPath();
      bCtx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      bCtx.fill();
      bCtx.restore();
    }

    // Draw flying doves
    for (let i = flyingBirds.length - 1; i >= 0; i--) {
      const b = flyingBirds[i];
      if (b.delay > 0) {
        b.delay--;
        continue;
      }
      b.age++;
      b.wingPhase += b.wingSpeed;
      b.x += b.vx;
      b.y += b.vy + Math.sin(b.age * b.waveFreq + b.phase) * b.waveAmp;

      // Soft fade in at launch and fade out near edges/end
      if (b.age < 14) {
        b.alpha = b.age / 14;
      } else if (b.age > b.maxAge - 40) {
        b.alpha = Math.max(0, (b.maxAge - b.age) / 40);
      } else {
        b.alpha = 0.96;
      }

      // Drop an occasional tiny golden speck behind birds
      if (Math.random() < 0.08 && b.alpha > 0.3) {
        sparkles.push({
          x: b.x,
          y: b.y,
          vx: (Math.random() - 0.5) * 0.6,
          vy: 0.4 + Math.random() * 0.6,
          r: 1.2 + Math.random() * 1.4,
          alpha: 0.85,
          decay: 0.02,
          color: "#f2d89b",
        });
      }

      drawDove(bCtx, b);

      const offscreen =
        b.x < -80 ||
        b.x > birdsCanvas.width + 80 ||
        b.y < -80 ||
        b.y > birdsCanvas.height + 80;
      if (b.age >= b.maxAge || offscreen) {
        flyingBirds.splice(i, 1);
      }
    }

    if (flyingBirds.length > 0 || sparkles.length > 0) {
      animFrameId = requestAnimationFrame(animateBirds);
    } else {
      animFrameId = null;
      bCtx.clearRect(0, 0, birdsCanvas.width, birdsCanvas.height);
    }
  }

  function triggerRevealAnimation() {
    section.classList.remove("birds-revealed");
    // Force reflow so mist curtain & shimmer replay cleanly
    void section.offsetWidth;
    setTimeout(() => {
      section.classList.add("birds-revealed");
      launchBirdFlock();
    }, 120);
  }

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoPlayed) {
            hasAutoPlayed = true;
            setTimeout(triggerRevealAnimation, 240);
            obs.unobserve(section);
          }
        });
      },
      { threshold: 0.28 }
    );
    obs.observe(section);
  } else {
    section.classList.add("birds-revealed");
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", triggerRevealAnimation);
  }
  if (frame) {
    frame.addEventListener("click", (e) => {
      if (e.target.closest("button") || e.target.closest("video")) return;
      launchBirdFlock();
    });
  }
}

/* =====================================================================
   RSVP FORM (saved locally + optional WhatsApp message link)
   ===================================================================== */
function setupRSVPForm() {
  const form = document.getElementById("rsvp-form");
  const errorEl = document.getElementById("rsvp-error");
  const successEl = document.getElementById("rsvp-success");
  const successText = document.getElementById("rsvp-success-text");
  const waLink = document.getElementById("rsvp-whatsapp-link");
  const editBtn = document.getElementById("rsvp-edit-btn");
  const attendanceInput = document.getElementById("rsvp-attendance");
  const guestsField = document.getElementById("guests-field");
  const toggleBtns = Array.from(document.querySelectorAll(".toggle-btn"));

  toggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      attendanceInput.value = btn.dataset.value;
      const declining = btn.dataset.value === "Regretfully declines";
      guestsField.style.opacity = declining ? "0.45" : "1";
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rsvp-name").value.trim();
    const phone = document.getElementById("rsvp-phone").value.trim();
    const attendance = attendanceInput.value;
    const guests = document.getElementById("rsvp-guests").value;
    const message = document.getElementById("rsvp-message").value.trim();

    if (!name) {
      errorEl.textContent = "Please enter your name.";
      document.getElementById("rsvp-name").focus();
      return;
    }

    errorEl.textContent = "";

    const activeSide = WEDDING_CONFIG.sides[selectedSide] || WEDDING_CONFIG.sides.bride;
    const record = {
      side: activeSide.label,
      name,
      phone,
      attendance,
      guests: attendance === "Joyfully accepts" ? guests : "0",
      message,
      submittedAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem("pratyay_piu_rsvps") || "[]");
      existing.push(record);
      localStorage.setItem("pratyay_piu_rsvps", JSON.stringify(existing));
    } catch (_) {
      // Ignore storage quota issues
    }

    const summary =
      `Wedding RSVP — ${WEDDING_CONFIG.groom.name} & ${WEDDING_CONFIG.bride.name}\n` +
      `Side: ${activeSide.label}\n` +
      `Name: ${name}\n` +
      (phone ? `Phone: ${phone}\n` : "") +
      `Response: ${attendance}\n` +
      (attendance === "Joyfully accepts" ? `Guests: ${guests}\n` : "") +
      (message ? `Wishes: ${message}` : "");

    const waNumber = activeSide.whatsappNumber || WEDDING_CONFIG.whatsappNumber;
    const waBase = waNumber ? `https://wa.me/${waNumber}` : `https://wa.me/`;
    const waUrl = `${waBase}?text=${encodeURIComponent(summary)}`;
    waLink.href = waUrl;

    successText.textContent =
      attendance === "Joyfully accepts"
        ? `Thank you, ${name}! Please tap below to send your RSVP (${activeSide.label}) on WhatsApp.`
        : `Thank you for letting us know, ${name}. Please tap below to send your message on WhatsApp.`;

    form.classList.add("hidden");
    successEl.classList.remove("hidden");
    burstCelebrationPetals();

    // Open WhatsApp directly from the user's submit click so the message is ready to send
    if (waNumber) {
      window.open(waUrl, "_blank", "noopener");
    }
  });

  editBtn.addEventListener("click", () => {
    successEl.classList.add("hidden");
    form.classList.remove("hidden");
  });
}

/* =====================================================================
   FALLING ROSE PETALS CANVAS + CELEBRATION BURST
   ===================================================================== */
let petals = [];
const petalsCanvas = document.getElementById("petals-canvas");
const pCtx = petalsCanvas.getContext("2d");

function resizePetals() {
  petalsCanvas.width = window.innerWidth;
  petalsCanvas.height = window.innerHeight;
}

function makePetal(burst = false) {
  const colors = ["#f2d3cc", "#f7e6df", "#ead3b2", "#dfe8d8", "#f3c7c0"];
  return {
    x: burst
      ? window.innerWidth * 0.5 + (Math.random() - 0.5) * 140
      : Math.random() * window.innerWidth,
    y: burst
      ? window.innerHeight * 0.45 + (Math.random() - 0.5) * 60
      : Math.random() * -window.innerHeight,
    r: 4 + Math.random() * 6,
    vx: burst ? (Math.random() - 0.5) * 5.2 : (Math.random() - 0.5) * 0.7,
    vy: burst ? -2.5 - Math.random() * 3.5 : 0.65 + Math.random() * 0.9,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.04,
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: burst ? 0.95 : 0.45 + Math.random() * 0.35,
    life: burst ? 120 + Math.random() * 60 : Infinity,
    gravity: burst ? 0.08 : 0,
  };
}

function burstCelebrationPetals() {
  for (let i = 0; i < 42; i++) {
    petals.push(makePetal(true));
  }
}

function startPetals() {
  resizePetals();
  window.addEventListener("resize", resizePetals);
  for (let i = 0; i < 16; i++) petals.push(makePetal(false));

  function loop() {
    pCtx.clearRect(0, 0, petalsCanvas.width, petalsCanvas.height);
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.vy += p.gravity;
      p.x += p.vx + Math.sin(p.y * 0.015) * 0.35;
      p.y += p.vy;
      p.rot += p.vrot;

      if (p.life !== Infinity) {
        p.life--;
        p.alpha = Math.max(0, p.life / 120);
        if (p.life <= 0) {
          petals.splice(i, 1);
          continue;
        }
      } else if (p.y > petalsCanvas.height + 20) {
        p.y = -20;
        p.x = Math.random() * petalsCanvas.width;
      }

      pCtx.save();
      pCtx.globalAlpha = p.alpha;
      pCtx.translate(p.x, p.y);
      pCtx.rotate(p.rot);
      pCtx.fillStyle = p.color;
      pCtx.beginPath();
      pCtx.ellipse(0, 0, p.r, p.r * 0.62, 0, 0, Math.PI * 2);
      pCtx.fill();
      pCtx.restore();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

/* =====================================================================
   SCROLL REVEAL OBSERVER
   ===================================================================== */
function setupScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in-view"));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  els.forEach((el) => obs.observe(el));
}

/* =====================================================================
   BOOT
   ===================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const music = new BiyerSanaiPlayer();
  hydrateWeddingDetails();
  setupIntroSequence(music);
  setupScratchHeart();
  setupCountdown();
  setupGalleryCarousel();
  setupLovebirdsVideo(music);
  setupLovebirdsAnimation();
  setupRSVPForm();
  startPetals();
  setupScrollReveal();
});
