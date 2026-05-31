let currentLang = "ar";
let musicStarted = false;
let lightboxIndex = 0;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const backgroundMap = {
  islamic: "assets/backgrounds/islamic.png",
  romantic: "assets/backgrounds/romantic.png",
};

function getText(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[currentLang] || value.ar || value.en || "";
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.dir = lang === "ar" ? "rtl" : "ltr";

  $("#langToggle").textContent = lang === "ar" ? "English" : "عربي";
  $("#musicToggle").textContent = lang === "ar"
    ? (musicStarted ? "إيقاف الموسيقى" : "تشغيل الموسيقى")
    : (musicStarted ? "Stop music" : "Play music");

  $("#initFirst").textContent = INVITE.couple.initials.first;
  $("#initLast").textContent = INVITE.couple.initials.last;
  $("#groomName").textContent = getText(INVITE.couple.groom);
  $("#brideName").textContent = getText(INVITE.couple.bride);
  $("#dateText").textContent = getText(INVITE.event.dateText);
  $("#timeText").textContent = getText(INVITE.event.timeText);
  $("#venueNameSpan").textContent = getText(INVITE.event.venue);

  const invG = $("#invGroomName");
  const invB = $("#invBrideName");
  if (invG) invG.textContent = getText(INVITE.couple.groom);
  if (invB) invB.textContent = getText(INVITE.couple.bride);
  const invD = $("#invDateText");
  const invT = $("#invTimeText");
  const invV = $("#invVenueText");
  if (invD) invD.textContent = getText(INVITE.event.dateText);
  if (invT) invT.textContent = getText(INVITE.event.timeText);
  if (invV) invV.textContent = getText(INVITE.event.venue);

  $$('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const map = {
      eventType: INVITE.event.type,
      heroLine: INVITE.wording.heroLine,
      invitationIntro: INVITE.wording.invitationIntro,
      invitationAction: INVITE.wording.invitationAction,
      footer: INVITE.wording.footer,
      ourStoryTitle: INVITE.ourStory && INVITE.ourStory.title,
      ourStorySubtitle: INVITE.ourStory && INVITE.ourStory.subtitle
    };
    el.textContent = getText(map[key]);
  });

  $$('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    const map = {
      ourStoryText: INVITE.ourStory && INVITE.ourStory.text
    };
    el.innerHTML = getText(map[key]);
  });

  $$('[data-i18n-static-ar]').forEach((el) => {
    el.textContent = lang === "ar" ? el.dataset.i18nStaticAr : el.dataset.i18nStaticEn;
  });

  // Update guest message placeholder
  const msgInput = $("#guestMessageInput");
  if (msgInput) {
    msgInput.placeholder = lang === "ar"
      ? (INVITE.guestMessage && INVITE.guestMessage.defaultText.ar || "")
      : (INVITE.guestMessage && INVITE.guestMessage.defaultText.en || "");
  }

  // Update guest name input placeholder
  const nameInput = $("#guestNameInput");
  if (nameInput) {
    nameInput.placeholder = lang === "ar" ? "اسمك (اختياري)" : "Your name (optional)";
  }

  // Re-render wishes on language change
  const wishesSection = $("#wishesSection");
  if (wishesSection && wishesSection.style.display !== "none") {
    renderWishes();
  }

  const whatsappText = encodeURIComponent(getText(INVITE.whatsapp.message));
  $("#whatsappBtn").href = `https://wa.me/${INVITE.whatsapp.phone}?text=${whatsappText}`;

  const skipBtn = $("#introSkip");
  if (skipBtn) skipBtn.textContent = lang === "ar" ? "تخط" : "Skip";

  if (INVITE.intro && INVITE.intro.enabled) {
    const title = $("#introTitle");
    if (title) title.textContent = getText(INVITE.intro.title) || (lang === "ar" ? "دعوة خاصة لكم" : "You are invited!");
    const tap = $("#introTapText");
    if (tap) tap.textContent = getText(INVITE.intro.tapText) || (lang === "ar" ? "اضغط لفتح الدعوة" : "Tap to open");
    const names = $("#introCoupleNames");
    if (names) names.textContent = `${getText(INVITE.couple.groom)} & ${getText(INVITE.couple.bride)}`;
  }
}

function setupTheme() {
  document.body.classList.add(`theme-${INVITE.theme || "islamic"}`);
}

function setupBackground() {
  const theme = INVITE.theme || "romantic";
  const bg = backgroundMap[theme] || backgroundMap.romantic;
  if (bg) {
    document.body.style.backgroundImage = `url('${bg}')`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundAttachment = "fixed";
  }
}

function preloadAssets() {
  const assets = [];

  const theme = INVITE.theme || "romantic";
  const bg = backgroundMap[theme] || backgroundMap.romantic;
  if (bg) assets.push({ type: "image", src: bg });
  if (INVITE.photos && INVITE.photos[0]) assets.push({ type: "image", src: INVITE.photos[0] });
  if (INVITE.heroVideo) {
    const isVideo = /\.(mp4|webm|ogg)$/i.test(INVITE.heroVideo);
    assets.push({ type: isVideo ? "video" : "image", src: INVITE.heroVideo });
  }
  if (INVITE.musicFile) assets.push({ type: "audio", src: INVITE.musicFile });

  assets.forEach((asset) => {
    if (asset.type === "image") {
      const img = new Image();
      img.src = asset.src;
    }

    if (asset.type === "video") {
      const video = document.createElement("video");
      video.preload = "metadata";
      video.muted = true;
      video.src = asset.src;
    }

    if (asset.type === "audio") {
      const audio = document.createElement("audio");
      audio.preload = "metadata";
      audio.src = asset.src;
    }
  });
}

function setupMap() {
  $("#mapsBtn").href = INVITE.event.mapsUrl;
  $("#mapFrame").src = INVITE.event.mapsEmbedUrl;
}

function setupGallery() {
  const gallery = $("#gallery");
  gallery.innerHTML = "";

  INVITE.photos.forEach((src, index) => {
    const card = document.createElement("div");
    card.className = "photo-card";
    card.style.opacity = "0";
    card.style.transform = "translateY(16px) scale(0.97)";
    card.style.transition = `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.12}s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.12}s`;

    const img = document.createElement("img");
    img.src = src;
    img.alt = `Wedding photo ${index + 1}`;
    img.loading = index === 0 ? "eager" : "lazy";

    img.onerror = () => {
      card.classList.add("placeholder");
      card.innerHTML = currentLang === "ar"
        ? `صورة ${index + 1}<br>ضع الصورة هنا`
        : `Photo ${index + 1}<br>Place image here`;
      card.style.opacity = "1";
      card.style.transform = "translateY(0) scale(1)";
    };

    img.onload = () => {
      card.addEventListener("click", () => openLightbox(index));
      setTimeout(() => {
        card.style.opacity = "1";
        card.style.transform = "translateY(0) scale(1)";
      }, 100);
    };

    card.appendChild(img);
    gallery.appendChild(card);
  });
}

function openLightbox(index) {
  lightboxIndex = index;
  const lb = $("#lightbox");
  const img = $("#lightboxImg");
  lb.classList.add("active");
  lb.setAttribute("aria-hidden", "false");
  updateLightbox();
}

function closeLightbox() {
  const lb = $("#lightbox");
  lb.classList.remove("active");
  lb.setAttribute("aria-hidden", "true");
}

function updateLightbox() {
  const img = $("#lightboxImg");
  const counter = $("#lightboxCounter");
  img.src = INVITE.photos[lightboxIndex];
  img.alt = `Photo ${lightboxIndex + 1}`;
  counter.textContent = `${lightboxIndex + 1} / ${INVITE.photos.length}`;
}

function setupLightbox() {
  $("#lightboxClose").addEventListener("click", closeLightbox);
  $("#lightboxPrev").addEventListener("click", () => {
    lightboxIndex = (lightboxIndex - 1 + INVITE.photos.length) % INVITE.photos.length;
    updateLightbox();
  });
  $("#lightboxNext").addEventListener("click", () => {
    lightboxIndex = (lightboxIndex + 1) % INVITE.photos.length;
    updateLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!$("#lightbox").classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") {
      lightboxIndex = (lightboxIndex - 1 + INVITE.photos.length) % INVITE.photos.length;
      updateLightbox();
    }
    if (e.key === "ArrowRight") {
      lightboxIndex = (lightboxIndex + 1) % INVITE.photos.length;
      updateLightbox();
    }
  });
  $("#lightbox").addEventListener("click", (e) => {
    if (e.target === $("#lightbox")) closeLightbox();
  });
}

function setupMusic() {
  const audio = $("#bgMusic");
  const btn = $("#musicToggle");

  if (!INVITE.musicEnabled) {
    btn.style.display = "none";
    return;
  }

  audio.src = INVITE.musicFile;
  btn.addEventListener("click", async () => {
    try {
      if (audio.paused) {
        if (audio.readyState >= 1) {
          audio.currentTime = 32;
        } else {
          audio.addEventListener("loadedmetadata", () => {
            audio.currentTime = 32;
          }, { once: true });
        }
        await audio.play();
        musicStarted = true;
      } else {
        audio.pause();
        musicStarted = false;
      }
    } catch (err) {
      alert(currentLang === "ar" ? "ضع ملف الموسيقى داخل assets/audio" : "Place music file inside assets/audio");
    }
    setLanguage(currentLang);
  });
}

function setupCountdown() {
  const target = new Date(INVITE.event.dateISO).getTime();
  const els = { days: $("#days"), hours: $("#hours"), minutes: $("#minutes"), seconds: $("#seconds") };
  const prev = { days: null, hours: null, minutes: null, seconds: null };

  function update() {
    const now = Date.now();
    const distance = Math.max(0, target - now);

    const vals = {
      days: String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, "0"),
      hours: String(Math.floor((distance / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
      minutes: String(Math.floor((distance / (1000 * 60)) % 60)).padStart(2, "0"),
      seconds: String(Math.floor((distance / 1000) % 60)).padStart(2, "0")
    };

    Object.keys(vals).forEach((key) => {
      if (vals[key] !== prev[key]) {
        els[key].textContent = vals[key];
        els[key].style.transform = "scale(1.08)";
        els[key].style.opacity = "0.6";
        setTimeout(() => {
          els[key].style.transform = "scale(1)";
          els[key].style.opacity = "1";
        }, 200);
        prev[key] = vals[key];
      }
    });
  }

  update();
  setInterval(update, 1000);
}

function setupShare() {
  $("#shareBtn").addEventListener("click", async () => {
    const names = `${getText(INVITE.couple.groom)} & ${getText(INVITE.couple.bride)}`;
    const shareData = {
      title: names,
      text: getText(INVITE.wording.heroLine),
      url: window.location.href
    };

    if (navigator.share) {
      try { await navigator.share(shareData); } catch (e) { /* user cancelled */ }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert(currentLang === "ar" ? "تم نسخ رابط الدعوة" : "Invitation link copied");
      } catch (e) {
        alert(currentLang === "ar" ? "الرابط: " + window.location.href : "Link: " + window.location.href);
      }
    }
  });

  const rsvpBtn = $("#rsvpBtn");
  if (rsvpBtn) {
    if (INVITE.rsvp && INVITE.rsvp.enabled && INVITE.rsvp.url) {
      rsvpBtn.href = INVITE.rsvp.url;
    } else {
      rsvpBtn.style.display = "none";
    }
  }
}

function setupRipple() {
  $$(".pill-btn, .main-btn, .ghost-btn").forEach((btn) => {
    btn.addEventListener("pointerdown", (e) => {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });
}

function setupParallax() {
  const theme = INVITE.theme || "romantic";
  const bg = backgroundMap[theme] || backgroundMap.romantic;
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        if (bg) {
          document.body.style.backgroundPosition = `center ${-(scrolled * 0.03)}px`;
        }
        ticking = false;
      });
      ticking = true;
    }
  });
}

function setupHeroVideo() {
  const hero = $("#hero");
  const bg = hero.querySelector(".hero-bg");
  const videoEl = hero.querySelector(".hero-video");
  if (!bg || !INVITE.heroVideo) {
    if (bg) bg.style.backgroundImage = "none";
    return;
  }

  const isVideo = /\.(mp4|webm|ogg)$/i.test(INVITE.heroVideo);

  if (isVideo && videoEl) {
    videoEl.src = INVITE.heroVideo;
    videoEl.preload = "metadata";
    videoEl.muted = true;
    videoEl.addEventListener("canplay", () => hero.classList.add("has-video"));
    videoEl.addEventListener("error", () => { bg.style.backgroundImage = "none"; });
  } else {
    bg.style.backgroundImage = `url('${INVITE.heroVideo}')`;
    bg.style.backgroundSize = "cover";
    bg.style.backgroundPosition = "center";
    hero.classList.add("has-video");
  }
}

function setupButtons() {
  $("#langToggle").addEventListener("click", () => {
    setLanguage(currentLang === "ar" ? "en" : "ar");
    setupGallery();
  });
}

function setupScrollProgress() {
  const bar = $("#scrollProgress");
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(progress, 100)}%`;
  });
}

function setupBackToTop() {
  const btn = $("#backToTop");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setupOurStory() {
  const section = $("#ourStorySection");
  if (!INVITE.ourStory || !INVITE.ourStory.enabled) {
    section.style.display = "none";
    return;
  }
  section.style.display = "";

  const img = $("#ourStoryImage");
  const wrap = $("#ourStoryImageWrap");
  if (INVITE.ourStory.image) {
    img.src = INVITE.ourStory.image;
    img.alt = getText(INVITE.ourStory.title) || "Our Story";
    wrap.style.display = "";
  } else {
    wrap.style.display = "none";
  }
}

function setupGuestMessage() {
  const section = $("#guestMessageSection");
  if (!INVITE.guestMessage || !INVITE.guestMessage.enabled) {
    section.style.display = "none";
    return;
  }
  section.style.display = "";

  const btn = $("#guestMessageSend");
  const textarea = $("#guestMessageInput");
  const nameInput = $("#guestNameInput");
  const errorEl = $("#guestMessageError");

  btn.addEventListener("click", () => {
    const message = textarea.value.trim();
    if (!message) {
      errorEl.textContent = currentLang === "ar"
        ? "الرجاء كتابة رسالة قبل الإرسال"
        : "Please write a message before sending";
      errorEl.style.display = "block";
      return;
    }
    errorEl.style.display = "none";

    const name = nameInput.value.trim();
    const fullMessage = name
      ? `${message}\n\n— ${name}`
      : message;

    const number = INVITE.guestMessage.whatsappNumber;
    const encoded = encodeURIComponent(fullMessage);
    window.open(`https://wa.me/${number}?text=${encoded}`, "_blank");
  });

  // Clear error on input
  textarea.addEventListener("input", () => {
    if (textarea.value.trim()) {
      errorEl.style.display = "none";
    }
  });
}

function renderWishes() {
  const grid = $("#wishesGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const items = INVITE.wishes && INVITE.wishes.items;
  if (!items || items.length === 0) {
    grid.innerHTML = `<p class="hint">${
      currentLang === "ar"
        ? "لا توجد كلمات بعد. أضفها في data.js"
        : "No wishes yet. Add them in data.js"
    }</p>`;
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "wish-card reveal";

    const msg = document.createElement("p");
    msg.className = "wish-message";
    msg.textContent = getText(item.message);

    const name = document.createElement("span");
    name.className = "wish-name";
    name.textContent = `— ${item.name}`;

    card.appendChild(msg);
    card.appendChild(name);
    grid.appendChild(card);
  });

  // Re-trigger reveal for new cards
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

  grid.querySelectorAll(".wish-card.reveal").forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i * 0.08, 0.4)}s`;
    observer.observe(el);
  });
}

function setupWishes() {
  const section = $("#wishesSection");
  if (!INVITE.wishes || !INVITE.wishes.enabled) {
    section.style.display = "none";
    return;
  }
  section.style.display = "";
  renderWishes();
}

function setupRevealAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i * 0.06, 0.4)}s`;
    observer.observe(el);
  });
}

function completeIntro() {
  document.body.classList.remove("intro-active");
  document.body.classList.add("main-revealed");
}

function setupIntro() {
  const overlay = $("#introOverlay");

  if (!INVITE.intro || !INVITE.intro.enabled) {
    if (overlay) overlay.style.display = "none";
    completeIntro();
    return;
  }

  if (INVITE.intro.showOnce && localStorage.getItem("wedding_intro_seen")) {
    overlay.style.display = "none";
    completeIntro();
    return;
  }

  const lang = currentLang;
  const title = $("#introTitle");
  title.textContent = lang === "ar"
    ? (INVITE.intro.title.ar || "دعوة خاصة لكم")
    : (INVITE.intro.title.en || "You are invited!");

  const tapText = $("#introTapText");
  tapText.textContent = lang === "ar"
    ? (INVITE.intro.tapText.ar || "اضغط لفتح الدعوة")
    : (INVITE.intro.tapText.en || "Tap to open");

  const namesEl = $("#introCoupleNames");
  namesEl.textContent = `${getText(INVITE.couple.groom)} & ${getText(INVITE.couple.bride)}`;

  const skipBtn = $("#introSkip");
  skipBtn.textContent = lang === "ar" ? "تخط" : "Skip";
  skipBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    document.body.classList.remove("intro-active");
    document.body.classList.add("main-revealed");
    overlay.classList.add("intro-hidden");
    setTimeout(() => {
      overlay.style.display = "none";
      overlay.classList.remove("intro-hidden");
      completeIntro();
      document.body.scrollTop = 0;
      window.scrollTo(0, 0);
    }, 1200);
  });

  const seal = $("#introWaxSeal");
  const envelope = $("#introEnvelope");
  const welcome = $("#introWelcome");
  const welcomeText = $("#introWelcomeText");
  const particles = $("#introParticles");

  if (INVITE.intro.sealImage) {
    seal.style.backgroundImage = `url('${INVITE.intro.sealImage}')`;
    seal.style.backgroundSize = "cover";
    seal.style.backgroundPosition = "center";
  }

  seal.addEventListener("click", () => {
    seal.style.pointerEvents = "none";

    if (INVITE.intro.showOnce) {
      localStorage.setItem("wedding_intro_seen", "true");
    }

    seal.classList.add("seal-broken");

    setTimeout(() => {
      envelope.classList.add("envelope-open");

      setTimeout(() => {
        welcomeText.textContent = lang === "ar"
          ? (INVITE.intro.welcomeMessage.ar || "نورتوا فرحتنا")
          : (INVITE.intro.welcomeMessage.en || "Welcome to our celebration");
        welcome.style.display = "flex";
        requestAnimationFrame(() => {
          welcome.classList.add("visible");
        });

        spawnIntroParticles(particles);
      }, 500);

      const delay = INVITE.intro.autoHideDelay || 2000;
      setTimeout(() => {
        document.body.classList.remove("intro-active");
        document.body.classList.add("main-revealed");
        overlay.classList.add("intro-hidden");
        setTimeout(() => {
          overlay.style.display = "none";
          overlay.classList.remove("intro-hidden");
          completeIntro();
          document.body.scrollTop = 0;
          window.scrollTo(0, 0);
        }, 1200);
      }, delay + 500);
    }, 400);
  });
}

function spawnIntroParticles(container) {
  const colors = ["#c4944a", "#d4a853", "#e3c9a6", "#f0e6d0", "#b8865a", "#8b6b3d", "#a0785a", "#d9b892"];
  const petalCount = 28;

  for (let i = 0; i < petalCount; i++) {
    const p = document.createElement("div");
    p.className = "intro-particle";

    const size = 5 + Math.random() * 9;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const isPetal = Math.random() > 0.4;

    p.style.width = `${size}px`;
    p.style.height = isPetal ? `${size * 0.55}px` : `${size}px`;
    p.style.background = color;
    p.style.borderRadius = isPetal ? "50% 0 50% 0" : "50%";
    p.style.left = `${5 + Math.random() * 85}%`;
    p.style.top = `${-10}%`;
    p.style.animationDuration = `${3.5 + Math.random() * 3.5}s`;
    p.style.animationDelay = `${Math.random() * 2.5}s`;
    p.style.opacity = 0.2 + Math.random() * 0.5;

    container.appendChild(p);
    setTimeout(() => p.remove(), 10000);
  }
}

function init() {
  if (typeof INVITE === "undefined" || !INVITE) {
    document.body.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;font-size:1.2rem;color:#c00;text-align:center;padding:2rem">
      <p><b>data.js not loaded</b><br>Make sure <code>data.js</code> exists and is loaded before <code>script.js</code>.</p>
    </div>`;
    return;
  }
  document.title = `${getText(INVITE.couple.groom)} & ${getText(INVITE.couple.bride)}`;
  preloadAssets();
  setupIntro();
  setupTheme();
  setupBackground();
  setupHeroVideo();
  setupRipple();
  setupParallax();
  setupMap();
  setupGallery();
  setupLightbox();
  setupMusic();
  setupCountdown();
  setupShare();
  setupOurStory();
  setupGuestMessage();
  setupWishes();
  setupButtons();
  setupScrollProgress();
  setupBackToTop();
  setupRevealAnimations();
  setLanguage("ar");
}

document.addEventListener("DOMContentLoaded", init);
