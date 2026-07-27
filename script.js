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
  const musicToggle = $("#musicToggle");
  if (musicToggle) {
    if (musicStarted) {
      musicToggle.classList.add("playing");
    } else {
      musicToggle.classList.remove("playing");
    }
    const iconSvg = musicStarted 
      ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="display:inline-block;vertical-align:middle;margin-inline-end:6px;"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`
      : `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="display:inline-block;vertical-align:middle;margin-inline-end:6px;"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>`;
    const text = lang === "ar"
      ? (musicStarted ? "إيقاف الموسيقى" : "تشغيل الموسيقى")
      : (musicStarted ? "Stop music" : "Play music");
    musicToggle.innerHTML = `${iconSvg}<span>${text}</span>`;
  }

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

  // Update local wishes placeholders
  const localWishName = $("#localWishNameInput");
  if (localWishName) {
    localWishName.placeholder = lang === "ar" ? "اسمك الكريم" : "Your name";
  }
  const localWishText = $("#localWishTextInput");
  if (localWishText) {
    localWishText.placeholder = lang === "ar" ? "اكتب رسالة تهنئة للعروسين 🎉" : "Write a congratulatory message for the couple 🎉";
  }

  // Re-render wishes, timeline, and dresscode on language change
  const wishesSection = $("#wishesSection");
  if (wishesSection && wishesSection.style.display !== "none") {
    renderWishes();
  }
  
  if (INVITE.event.timeline && INVITE.event.timeline.enabled) {
    setupTimeline();
  }

  if (INVITE.event.dressCode && INVITE.event.dressCode.enabled) {
    setupDressCode();
  }

  const whatsappText = encodeURIComponent(getText(INVITE.whatsapp.message));
  $("#whatsappBtn").href = `https://wa.me/${INVITE.whatsapp.phone}?text=${whatsappText}`;

  const skipBtn = $("#introSkip");
  if (skipBtn) skipBtn.textContent = lang === "ar" ? "تخط" : "Skip";

  if (INVITE.intro && INVITE.intro.enabled) {
    const title = $("#introTitle");
    if (title) title.textContent = getText(INVITE.intro.title) || (lang === "ar" ? "دعوة خاصة لكم" : "You are invited!");
    const tap = $("#introTapInstructions");
    if (tap) tap.textContent = lang === "ar" ? "اضغط على الختم لفتح الدعوة" : "Tap on seal to open invitation";
    const names = $("#introCoupleNames");
    if (names) names.textContent = `${getText(INVITE.couple.groom)} & ${getText(INVITE.couple.bride)}`;
    const welcomeMsg = $("#introWelcomeMessage");
    if (welcomeMsg) welcomeMsg.textContent = lang === "ar" ? (INVITE.intro.welcomeMessage.ar || "نورتوا فرحتنا") : (INVITE.intro.welcomeMessage.en || "Welcome!");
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
  const floatingPlayer = $("#floatingMusicPlayer");
  const discBtn = $("#musicDiscBtn");

  if (!INVITE.musicEnabled) {
    btn.style.display = "none";
    if (floatingPlayer) floatingPlayer.style.display = "none";
    return;
  }

  audio.src = INVITE.musicFile;

  async function togglePlay() {
    try {
      if (audio.paused) {
        if (audio.currentTime === 0) {
          audio.currentTime = 32;
        }
        await audio.play();
        musicStarted = true;
        if (floatingPlayer) floatingPlayer.classList.add("playing");
      } else {
        audio.pause();
        musicStarted = false;
        if (floatingPlayer) floatingPlayer.classList.remove("playing");
      }
    } catch (err) {
      console.warn("Audio playback failed or was interrupted", err);
    }
    setLanguage(currentLang);
  }

  btn.addEventListener("click", togglePlay);
  if (discBtn) {
    discBtn.addEventListener("click", togglePlay);
  }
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

  // Get static items
  let items = [...(INVITE.wishes && INVITE.wishes.items || [])];

  // Get local storage items
  let localWishesStr = localStorage.getItem("wedding_local_wishes");
  if (localWishesStr) {
    try {
      const localItems = JSON.parse(localWishesStr);
      localItems.forEach(item => {
        items.unshift({
          name: item.name,
          message: typeof item.message === 'string' ? { ar: item.message, en: item.message } : item.message,
          isLocal: true
        });
      });
    } catch(e) {
      console.error(e);
    }
  }

  if (items.length === 0) {
    grid.innerHTML = `<p class="hint">${
      currentLang === "ar"
        ? "لا توجد تهاني بعد. كن أول من يهنئ!"
        : "No wishes yet. Be the first to congratulate!"
    }</p>`;
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "wish-card reveal";
    if (item.isLocal) {
      card.classList.add("local-wish-card");
    }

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

  const submitBtn = $("#localWishSubmitBtn");
  const nameInput = $("#localWishNameInput");
  const textInput = $("#localWishTextInput");

  if (submitBtn) {
    // Prevent duplicate handlers
    const newSubmitBtn = submitBtn.cloneNode(true);
    submitBtn.parentNode.replaceChild(newSubmitBtn, submitBtn);

    newSubmitBtn.addEventListener("click", () => {
      const name = nameInput.value.trim();
      const message = textInput.value.trim();

      if (!name || !message) {
        alert(currentLang === "ar" ? "برجاء كتابة الاسم والتهنئة" : "Please enter your name and wish");
        return;
      }

      // Save to local storage
      let localWishes = [];
      let localWishesStr = localStorage.getItem("wedding_local_wishes");
      if (localWishesStr) {
        try { localWishes = JSON.parse(localWishesStr); } catch(e) {}
      }
      localWishes.push({ name, message });
      localStorage.setItem("wedding_local_wishes", JSON.stringify(localWishes));

      // Clear inputs
      nameInput.value = "";
      textInput.value = "";

      // Re-render wishes
      renderWishes();

      // Show success message
      alert(currentLang === "ar" ? "تمت إضافة تهنئتك بنجاح شكراً لك! 🎉" : "Your wish has been added successfully, thank you! 🎉");
    });
  }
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

  // Populate groom name
  const groomEl = $("#introNameGroom");
  if (groomEl) groomEl.textContent = getText(INVITE.couple.groom);

  // Populate bride name
  const brideEl = $("#introNameBride");
  if (brideEl) brideEl.textContent = getText(INVITE.couple.bride);

  // Eyebrow
  const eyebrow = $("#introEyebrow");
  if (eyebrow) {
    eyebrow.textContent = lang === "ar" ? "دعوة خاصة" : "A Special Invitation";
  }

  // Subtitle
  const subtitle = $("#introSubtitle");
  if (subtitle) {
    subtitle.textContent = lang === "ar"
      ? "يسرّنا دعوتكم لمشاركتنا فرحة عمرنا"
      : "We joyfully invite you to share our happiest day";
  }

  // Tap instructions
  const tapText = $("#introTapInstructions");
  if (tapText) {
    tapText.textContent = lang === "ar"
      ? "اضغط الختم لفتح الدعوة"
      : "Tap the seal to open your invitation";
  }

  // Spawn twinkling background stars
  spawnIntroStars();

  // Skip button
  const skipBtn = $("#introSkip");
  if (skipBtn) {
    skipBtn.textContent = lang === "ar" ? "تخط" : "Skip";
    skipBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      document.body.classList.remove("intro-active");
      document.body.classList.add("main-revealed");
      overlay.classList.add("intro-hidden");

      const audio = $("#bgMusic");
      if (audio && audio.paused && INVITE.musicEnabled) {
        audio.currentTime = 32;
        audio.play().catch(err => console.warn(err));
        musicStarted = true;
        setLanguage(currentLang);
        const floatingPlayer = $("#floatingMusicPlayer");
        if (floatingPlayer) {
          floatingPlayer.classList.add("playing");
          floatingPlayer.classList.add("visible");
        }
      }

      setTimeout(() => {
        overlay.style.display = "none";
        overlay.classList.remove("intro-hidden");
        completeIntro();
        document.body.scrollTop = 0;
        window.scrollTo(0, 0);
      }, 1200);
    });
  }

  const seal    = $("#introWaxSeal");
  const welcome = $("#introWelcome");
  const welcomeText = $("#introWelcomeText");
  const particles = $("#introParticles");

  if (seal) {
    seal.addEventListener("click", () => {
      seal.style.pointerEvents = "none";
      seal.classList.add("seal-broken");

      if (INVITE.intro.showOnce) {
        localStorage.setItem("wedding_intro_seen", "true");
      }

      // Start music on seal click
      const audio = $("#bgMusic");
      if (audio && audio.paused && INVITE.musicEnabled) {
        audio.currentTime = 32;
        audio.play().catch(err => console.warn(err));
        musicStarted = true;
        setLanguage(currentLang);
        const floatingPlayer = $("#floatingMusicPlayer");
        if (floatingPlayer) {
          floatingPlayer.classList.add("playing");
        }
      }

      // Show welcome overlay after seal breaks
      setTimeout(() => {
        if (welcomeText) {
          welcomeText.textContent = lang === "ar"
            ? (INVITE.intro.welcomeMessage?.ar || "أهلاً وسهلاً بكم")
            : (INVITE.intro.welcomeMessage?.en || "Welcome to our celebration");
        }
        if (welcome) {
          welcome.style.display = "flex";
          requestAnimationFrame(() => {
            welcome.classList.add("visible");
          });
        }
        if (particles) spawnIntroParticles(particles);
      }, 500);

      // Auto-hide intro and reveal main content
      const delay = INVITE.intro.autoHideDelay || 1800;
      setTimeout(() => {
        document.body.classList.remove("intro-active");
        document.body.classList.add("main-revealed");
        overlay.classList.add("intro-hidden");

        const floatingPlayer = $("#floatingMusicPlayer");
        if (floatingPlayer) {
          floatingPlayer.classList.add("visible");
        }

        setTimeout(() => {
          overlay.style.display = "none";
          overlay.classList.remove("intro-hidden");
          completeIntro();
          document.body.scrollTop = 0;
          window.scrollTo(0, 0);
        }, 1200);
      }, delay + 500);
    });
  }
}

function spawnIntroStars() {
  const container = document.getElementById("introBgStars");
  if (!container) return;

  const starCount = 60;
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div");
    star.className = "intro-star";
    const size = 1.5 + Math.random() * 3.5;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const dur = 1.8 + Math.random() * 3.5;
    const delay = Math.random() * 4;
    star.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      top: ${y}%;
      animation-duration: ${dur}s;
      animation-delay: ${delay}s;
    `;
    container.appendChild(star);
  }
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
  setupTimeline();
  setupDressCode();
  setupCalendar();
  setupBackgroundParticles();
  setupMouseTrail();
  setupButtons();
  setupScrollProgress();
  setupBackToTop();
  setupRevealAnimations();
  setLanguage("ar");
}

function setupTimeline() {
  const section = $("#timelineSection");
  if (!INVITE.event.timeline || !INVITE.event.timeline.enabled) {
    if (section) section.style.display = "none";
    return;
  }
  if (section) section.style.display = "";
  const timelineEl = $("#timeline");
  if (!timelineEl) return;
  timelineEl.innerHTML = "";

  INVITE.event.timeline.items.forEach((item, index) => {
    const isLeft = index % 2 === 0;
    const div = document.createElement("div");
    div.className = `timeline-item ${isLeft ? "left" : "right"} reveal`;

    const badge = document.createElement("div");
    badge.className = "timeline-badge";

    const time = document.createElement("span");
    time.className = "timeline-time";
    time.textContent = currentLang === "ar" ? item.timeAr : item.time;

    const title = document.createElement("h3");
    title.className = "timeline-item-title";
    title.textContent = getText(item.title);

    const desc = document.createElement("p");
    desc.className = "timeline-desc";
    desc.textContent = getText(item.desc);

    div.appendChild(badge);
    div.appendChild(time);
    div.appendChild(title);
    div.appendChild(desc);
    timelineEl.appendChild(div);
  });

  if (window.IntersectionObserver) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -20px 0px" });

    timelineEl.querySelectorAll(".timeline-item").forEach((el, i) => {
      el.style.transitionDelay = `${(i % 3) * 0.1}s`;
      observer.observe(el);
    });
  }
}

function setupDressCode() {
  const section = $("#dressCodeSection");
  if (!INVITE.event.dressCode || !INVITE.event.dressCode.enabled) {
    if (section) section.style.display = "none";
    return;
  }
  if (section) section.style.display = "";

  const titleEl = $("#dressCodeTitle");
  if (titleEl) titleEl.textContent = getText(INVITE.event.dressCode.title);

  const subtitleEl = $("#dressCodeSubtitle");
  if (subtitleEl) subtitleEl.textContent = getText(INVITE.event.dressCode.subtitle);

  const descEl = $("#dressCodeDesc");
  if (descEl) descEl.textContent = getText(INVITE.event.dressCode.description);

  const colorsGrid = $("#paletteColors");
  if (colorsGrid) {
    colorsGrid.innerHTML = "";
    INVITE.event.dressCode.colors.forEach(color => {
      const item = document.createElement("div");
      item.className = "color-item";

      const swatch = document.createElement("div");
      swatch.className = "color-swatch";
      swatch.style.backgroundColor = color.hex;

      const name = document.createElement("span");
      name.className = "color-name";
      name.textContent = getText(color.name);

      item.appendChild(swatch);
      item.appendChild(name);
      colorsGrid.appendChild(item);
    });
  }
}

function setupCalendar() {
  const btn = $("#addToCalendarBtn");
  const dropdown = $("#calendarDropdown");
  if (!btn || !dropdown) return;

  // Clear previous listeners to prevent multiple clicks registration
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);

  newBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("active");
    newBtn.setAttribute("aria-expanded", dropdown.classList.contains("active"));
  });

  document.addEventListener("click", (e) => {
    if (!newBtn.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.remove("active");
      newBtn.setAttribute("aria-expanded", "false");
    }
  });

  const groom = getText(INVITE.couple.groom).trim();
  const bride = getText(INVITE.couple.bride).trim();
  const title = encodeURIComponent(currentLang === "ar" ? `حفل زفاف ${groom} و ${bride}` : `Wedding of ${groom} & ${bride}`);
  
  const venue = getText(INVITE.event.venue).trim();
  const details = encodeURIComponent(currentLang === "ar" ? `نسعد بحضوركم حفل زفافنا. رابط الدعوة: ${window.location.href}` : `We are excited to celebrate our wedding with you. Invitation: ${window.location.href}`);
  const location = encodeURIComponent(venue);

  function formatGoogleDate(isoString) {
    const d = new Date(isoString);
    return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  }

  const startGDate = formatGoogleDate(INVITE.event.dateISO);
  const endGDate = formatGoogleDate(INVITE.event.dateEndISO || INVITE.event.dateISO);

  $("#googleCalLink").href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startGDate}/${endGDate}&details=${details}&location=${location}`;

  const summary = currentLang === "ar" ? `حفل زفاف ${groom} و ${bride}` : `Wedding of ${groom} & ${bride}`;
  const descriptionText = currentLang === "ar" ? `حفل زفاف ${groom} و ${bride}. رابط الدعوة: ${window.location.href}` : `Wedding celebration. Link: ${window.location.href}`;
  
  function formatICSDate(isoString) {
    const d = new Date(isoString);
    return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  }

  const startICS = formatICSDate(INVITE.event.dateISO);
  const endICS = formatICSDate(INVITE.event.dateEndISO || INVITE.event.dateISO);

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Antigravity//Wedding Invitation//EN",
    "BEGIN:VEVENT",
    `UID:wedding-${Date.now()}@wedding-invite`,
    `DTSTAMP:${formatICSDate(new Date().toISOString())}`,
    `DTSTART:${startICS}`,
    `DTEND:${endICS}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${descriptionText}`,
    `LOCATION:${venue}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  $("#appleCalLink").href = URL.createObjectURL(blob);
}

function setupBackgroundParticles() {
  const theme = INVITE.theme || "romantic";
  let particleInterval = 850;
  
  let colors = ["#c4944a", "#ebdcc8", "#b8863a"];
  let isPetal = false;
  let isSparkle = false;

  if (theme === "romantic") {
    colors = ["#ffb3c1", "#ff85a1", "#f08080", "#ffc0cb", "#bd6a82"];
    isPetal = true;
    particleInterval = 900;
  } else if (theme === "islamic") {
    colors = ["#d4a853", "#b8863a", "#faf3e0", "#ffffff"];
    isSparkle = true;
    particleInterval = 700;
  } else if (theme === "anime") {
    colors = ["#ffc5d9", "#ffd6e8", "#e3f2fd", "#fff9c4"];
    isPetal = true;
    particleInterval = 800;
  } else {
    colors = ["#a0a0a0", "#deded8", "#1f1f1c", "#ffffff"];
    particleInterval = 1300;
  }

  setInterval(() => {
    if (document.hidden || document.body.classList.contains("intro-active")) return;

    const p = document.createElement("div");
    p.className = "bg-particle";

    const size = 6 + Math.random() * 12;
    const color = colors[Math.floor(Math.random() * colors.length)];

    p.style.width = `${size}px`;
    
    if (isPetal) {
      p.style.height = `${size * 0.6}px`;
      p.style.borderRadius = "50% 0 50% 0";
    } else if (isSparkle) {
      p.style.height = `${size}px`;
      p.style.borderRadius = "50%";
      p.style.boxShadow = `0 0 10px ${color}`;
    } else {
      p.style.height = `${size}px`;
      p.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";
      p.style.border = `1px solid ${color}`;
      p.style.background = "transparent";
    }

    if (p.style.background === "" && (isPetal || isSparkle)) {
      p.style.background = color;
    }

    p.style.left = `${Math.random() * 100}%`;
    p.style.top = `-20px`;
    
    const duration = 8 + Math.random() * 8;
    p.style.animationDuration = `${duration}s`;
    p.style.opacity = 0.15 + Math.random() * 0.45;

    document.body.appendChild(p);
    
    setTimeout(() => p.remove(), duration * 1000);
  }, particleInterval);
}

function setupMouseTrail() {
  if (matchMedia('(hover: none)').matches) return;

  let lastX = 0;
  let lastY = 0;
  const minDistance = 6;

  document.addEventListener("mousemove", (e) => {
    const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
    if (dist < minDistance) return;
    lastX = e.clientX;
    lastY = e.clientY;

    const count = Math.random() > 0.6 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("div");
      
      const rand = Math.random();
      if (rand < 0.45) {
        p.className = "sparkle-particle shape-star";
      } else if (rand < 0.75) {
        p.className = "sparkle-particle shape-diamond";
      } else {
        p.className = "sparkle-particle shape-circle";
      }
      
      const size = 6 + Math.random() * 12;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      
      p.style.left = `${e.clientX}px`;
      p.style.top = `${e.clientY}px`;

      const angle = Math.random() * Math.PI * 2;
      const distance = 15 + Math.random() * 35;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance;
      const rot = 90 + Math.random() * 270;

      p.style.setProperty('--dx', `${dx}px`);
      p.style.setProperty('--dy', `${dy}px`);
      p.style.setProperty('--rot', `${rot}deg`);

      const duration = 0.5 + Math.random() * 0.4;
      p.style.animationDuration = `${duration}s`;

      document.body.appendChild(p);
      setTimeout(() => p.remove(), duration * 1000);
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
