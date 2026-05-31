window.INVITE = {

  // ─── THEME ───────────────────────────────────────────────────
  // Options: "islamic" (gold/beige), "romantic" (pink),
  //          "anime" (blue), "modern" (black/white)
  theme: "islamic",

  // ─── COUPLE NAMES ────────────────────────────────────────────
  couple: {
    initials: { first: "A", last: "Z" },
    groom: { ar: "أحمد", en: "Ahmed" },
    bride: { ar: "زينب", en: "Zaynab" }
  },

  // ─── EVENT DETAILS ───────────────────────────────────────────
  event: {
    type: { ar: "حفل زفاف", en: "Wedding Celebration" },
    dateISO: "2026-12-20T20:00:00+02:00",
    dateText: { ar: "الجمعة 20 ديسمبر 2026", en: "Friday, December 20, 2026" },
    timeText: { ar: "الثامنة مساءً", en: "8:00 PM" },
    venue: { ar: "قاعة الاحتفالات الكبرى", en: "Grand Celebration Hall" },
    mapsUrl: "https://maps.google.com/?q=Grand+Celebration+Hall",
    mapsEmbedUrl: ""
  },

  // ─── PHOTOS ──────────────────────────────────────────────────
  // List of photo paths (relative to index.html).
  // At least 2–3 photos recommended for the gallery.
  // Supported: .jpg, .jpeg, .png, .webp
  // Example: "assets/photos/engagement.jpg"
  photos: [
    "assets/photos/photo1.jpg",
    "assets/photos/photo2.jpg",
    "assets/photos/photo3.jpg"
  ],

  // ─── CUSTOM TEXTS ────────────────────────────────────────────
  wording: {
    heroLine: { ar: "وبشر الصابرين", en: "And give good news to the patient" },
    invitationIntro: {
      ar: "بسم الله الرحمن الرحيم\nنحن سعداء بدعوتكم لحضور حفل زفافنا",
      en: "In the name of God, the Most Gracious, the Most Merciful\nWe are pleased to invite you to our wedding celebration"
    },
    invitationAction: { ar: "يسعدنا حضوركم", en: "We look forward to celebrating with you" },
    footer: { ar: "دمتم بخير", en: "With love and gratitude" }
  },

  // ─── BACKGROUND IMAGE ────────────────────────────────────────
  // Set this to an image path to use a photo as the page background.
  // Leave empty string "" to use the solid theme color + CSS watercolor washes.
  // Example: "assets/backgrounds/bg.jpg"
  backgroundImage: "",

  // ─── HERO BACKGROUND VIDEO (OPTIONAL) ────────────────────────
  // Recommended format: .mp4 (H.264), max 10MB
  // Example: "assets/videos/hero.mp4"
  heroVideo: "",

  // ─── MUSIC (OPTIONAL) ────────────────────────────────────────
  // Supported: .mp3, .ogg, .wav
  music: {
    src: "",
    autoplay: true,
    loop: true,
    volume: 0.4
  },

  // ─── OUR STORY ───────────────────────────────────────────────
  ourStory: {
    enabled: true,
    title: { ar: "قصتنا", en: "Our Story" },
    subtitle: { ar: "كيف بدأت الحكاية", en: "How it all began" },
    text: {
      ar: "التقينا في رحلة جامعية...<br><br>ومنذ تلك اللحظة عرفنا أن هذه بداية شيء جميل.",
      en: "We met during a university trip...<br><br>From that moment, we knew this was the beginning of something beautiful."
    },
    image: ""
  },

  // ─── RSVP (WHATSAPP ONLY) ────────────────────────────────────
  rsvp: {
    enabled: true,
    whatsappNumber: "966500000000",
    buttonText: { ar: "تأكيد الحضور عبر واتساب", en: "Confirm via WhatsApp" },
    messageTemplate: {
      ar: "السلام عليكم، أؤكد حضوري حفل زفاف",
      en: "Hello, I confirm my attendance at the wedding of"
    }
  },

  // ─── GUEST MESSAGE (WHATSAPP ONLY) ───────────────────────────
  guestMessage: {
    enabled: true,
    whatsappNumber: "966500000000",
    title: { ar: "رسالة للعروسين", en: "A Message for the Couple" },
    placeholder: { ar: "اكتب رسالتك هنا...", en: "Write your message here..." },
    sendText: { ar: "إرسال عبر واتساب", en: "Send via WhatsApp" },
    namePlaceholder: { ar: "اسمك (اختياري)", en: "Your name (optional)" },
    errorText: { ar: "الرجاء كتابة رسالة", en: "Please write a message" },
    successText: {
      ar: "شكراً! سيتم فتح واتساب لإرسال رسالتك",
      en: "Thank you! WhatsApp will open to send your message."
    }
  },

  // ─── GUEST WISHES (STATIC LIST) ──────────────────────────────
  // These are pre-written wishes from family/friends.
  // The couple can update this list manually before publishing.
  wishes: {
    title: { ar: "عبارات التهنئة", en: "Wishes & Congratulations" },
    items: [
      {
        name: { ar: "الوالدان", en: "Parents" },
        message: {
          ar: "بارك الله لكم وبارك عليكم وجمع بينكم في خير",
          en: "May God bless you and bring you together in goodness"
        }
      },
      {
        name: { ar: "الأخ أحمد", en: "Brother Ahmed" },
        message: {
          ar: "ألف مبروك! عقبال ما نفرح بكم جميعاً",
          en: "Congratulations! We are so happy for you both"
        }
      },
      {
        name: { ar: "الصديقة سارة", en: "Friend Sarah" },
        message: {
          ar: "الله يتمم فرحتكم ويسعد أيامكم 🤍",
          en: "May God complete your joy and bless your days 🤍"
        }
      }
    ]
  },

  // ─── INTRO (WAX SEAL SPLASH SCREEN) ──────────────────────────
  intro: {
    enabled: true,
    title: { ar: "دعوة خاصة لكم", en: "You're Invited" },
    tapText: { ar: "اضغط لفتح الدعوة", en: "Tap to open" },
    welcomeMessage: {
      ar: "الحمد لله الذي بنعمته تتم الصالحات 🤍",
      en: "All praise is due to God, by whose grace all good deeds are completed 🤍"
    },
    // Custom seal image (replaces CSS wax seal). Leave empty "" to use the default CSS wax seal.
    // Recommended: 200x200px PNG with transparency
    sealImage: "",
    // Milliseconds before welcome auto-hides (after seal tap)
    autoHideDelay: 2000,
    // If true, intro shows only once per browser (uses localStorage)
    showOnce: false
  }

};
