/*
╔══════════════════════════════════════════════════════════════╗
║               WEDDING INVITATION — DATA FILE                 ║
║                                                              ║
║  To create a new invitation:                                 ║
║  1. Duplicate this entire project folder                     ║
║  2. Edit ONLY this file (data.js)                            ║
║  3. Replace photos inside assets/photos                      ║
║  4. Replace music inside assets/audio  (optional)            ║
║  5. Replace video  inside assets/videos  (optional)          ║
║  6. Open index.html in browser or upload to Netlify/Vercel   ║
║                                                              ║
║  Do NOT edit index.html, script.js, or styles.css            ║
╚══════════════════════════════════════════════════════════════╝
*/

window.INVITE = {

  // ─── THEME ───────────────────────────────────────────────────
  // Options: "islamic" (gold/beige), "romantic" (pink),
  //          "anime" (blue), "modern" (black/white)
  theme: "romantic",

  // ─── COUPLE NAMES ────────────────────────────────────────────
  couple: {
    initials: { first: "A", last: "S" },
    groom: { ar: "أحمد ", en: "Ahmed " },
    bride: { ar: "منة ", en: "Menna " }
  },

  // ─── EVENT DETAILS ───────────────────────────────────────────
  event: {

    // Type of event (appears as eyebrow text in hero)
    type: { ar: "حفل زفاف", en: "Wedding Celebration" },

    // ISO date for the countdown timer (format: YYYY-MM-DDTHH:MM:SS±HH:MM)
    dateISO: "2026-12-20T20:00:00+02:00",

    // Display text for the date (appears in hero & invitation)
    dateText: { ar: "الأحد 20 ديسمبر 2026", en: "Sunday, December 20, 2026" },

    // Display text for the time
    timeText: { ar: "الثامنة مساءً", en: "8:00 PM" },

    // Venue / Hall name
    venue: { ar: "فيلا بالبيانو", en: "Villa Balbiano" },

    // Full Google Maps URL (opens when user clicks "Open location")
    mapsUrl: "https://maps.google.com/?q=Villa+Balbiano+Italy",

    // Google Maps embed URL (shows the map inline on the page)
    // Get this from Google Maps → Share → Embed a map
    mapsEmbedUrl: "https://www.google.com/maps?q=Villa+Balbiano+Italy&output=embed"
  },

  // ─── PHOTOS ──────────────────────────────────────────────────
  // Place your image files inside  assets/photos/
  // Supported formats: .jpg, .jpeg, .png, .webp
  // Recommended size: 800–1200px wide, under 500KB each
  photos: [
    "assets/photos/3448137210511742.jpg",
    "assets/photos/38069559344830409.jpg",
    "assets/photos/Romantic Burnt Orange Wedding Sunset Moment.jpg"
  ],

  // ─── CUSTOM TEXTS ────────────────────────────────────────────
  wording: {

    // The main tagline under the date in hero section
    heroLine: {
      ar: "بكل الحب والسرور ندعوكم لمشاركتنا فرحة العمر والاحتفال ببداية فصل جديد من حياتنا",
      en: "With all love and joy, we invite you to share our joy and celebrate the beginning of a new chapter in our lives"
    },

    // Invitation card intro text (appears above couple names)
    invitationIntro: {
      ar: "نتشرف بحضوركم",
      en: "Together with their families,"
    },

    // Invitation card action text (appears below couple names)
    invitationAction: {
      ar: "في حفل زفاف",
      en: "invite you to celebrate their marriage"
    },

    // Footer text at the bottom of the page
    footer: {
      ar: "نسعد بحضوركم",
      en: "We would love to celebrate with you"
    }
  },

  // ─── BACKGROUND IMAGE ────────────────────────────────────────
  // ─── HERO VIDEO / IMAGE (OPTIONAL) ──────────────────────────
  // Place your video (.mp4) or image (.jpg/.png) here
  // Video plays in the hero section with autoplay
  // Image appears as a static hero background
  // Leave empty string "" to use the theme color/gradient
  // Recommended size: 1920×1080px or larger
  heroVideo: "assets/videos/romantic.mp4",

  // ─── MUSIC (OPTIONAL) ────────────────────────────────────────
  musicEnabled: true,
  // Place your audio file inside  assets/audio/
  // Supported formats: .mp3, .ogg, .wav
  musicFile: "assets/audio/Ordinary.mp3",

  // ─── WHATSAPP CONTACT ────────────────────────────────────────
  whatsapp: {
    // Phone number WITHOUT the + sign (include country code)
    // Example: "201000000000" for Egypt (+20)
    phone: "201226761859",

    // The pre-filled message when someone clicks "Contact on WhatsApp"
    message: {
      ar: "مرحباً، أريد الاستفسار عن دعوة الفرح الرقمية.",
      en: "Hello, I would like to ask about the digital wedding invitation."
    }
  },

  // ─── RSVP (VIA WHATSAPP) ─────────────────────────────────────
  rsvp: {
    // WhatsApp link for RSVP confirmations
    // Edit the text after "?text=" to customize the message
    url: "https://wa.me/201226761859?text=أؤكد%20حضوري%20لحفل%20زفاف%20أحمد%20سارة",
    // Set to false to hide the RSVP button
    enabled: true
  },

  // ─── OUR STORY ───────────────────────────────────────────────
  ourStory: {
    // Set to false to hide this section
    enabled: true,

    // Section heading
    title: { ar: "قصتنا", en: "Our Story" },

    // A short romantic tagline under the title
    subtitle: {
      ar: "من لقاء الصدفة إلى أجمل قصة حب",
      en: "From a chance meeting to the most beautiful love story"
    },

    // The full story text. Supports <br> for line breaks.
    // You can use multiple paragraphs separated by <br><br>
    text: {
      ar: "بدأت قصتنا في عام 2021 عندما جمعنا القدر في لقاء بسيط لم نتوقع أن يغير حياتنا.<br><br>تحولت الصداقة إلى حب، والحب إلى حلم جميل نسعى لتحقيقه معًا.<br><br>واليوم يسعدنا أن نشارككم أجمل لحظات حياتنا ونبدأ رحلتنا الجديدة وسط أحبابنا.",
      en: "Our story began in 2021 when fate brought us together in a simple meeting we never expected would change our lives.<br><br>Friendship turned into love, and love into a beautiful dream we strive to achieve together.<br><br>Today, we are happy to share with you the most beautiful moments of our lives and begin our new journey surrounded by our loved ones."
    },

    // Optional image alongside the text (place in assets/photos/)
    // Leave empty string "" to hide the image
    image: "assets/photos/7248049396825967.jpg"
  },

  // ─── GUEST MESSAGE ───────────────────────────────────────────
  guestMessage: {
    // Set to false to hide this section
    enabled: true,

    // The WhatsApp number messages will be sent to (WITHOUT the + sign)
    whatsappNumber: "201226761859",

    // Placeholder text shown inside the textarea
    defaultText: {
      ar: "اكتب رسالة تهنئة للعروسين 🎉",
      en: "Write a congratulatory message for the couple 🎉"
    }
  },

  // ─── GUEST WISHES ────────────────────────────────────────────
  wishes: {
    // Set to false to hide this section
    enabled: true,

    // ───────────────────────────────────────────────────────────
    // 📝 IMPORTANT NOTES:
    //   - This is a STATIC list — you manually add wishes here.
    //   - For public submissions (guests adding their own), you
    //     need a backend (Firebase, Google Sheets API, etc.).
    //   - To add a wish, add a new object to the array below.
    // ───────────────────────────────────────────────────────────
    items: [
      {
        name: "محمد",
        message: {
          ar: "ألف مبروك وربنا يتمم لكم على خير 🤍",
          en: "A thousand congratulations, may God bless your union 🤍"
        }
      },
      {
        name: "ندى",
        message: {
          ar: "أتمنى لكم حياة مليئة بالسعادة والحب 🌷",
          en: "Wishing you a life full of happiness and love 🌷"
        }
      },
      {
        name: "عمر",
        message: {
          ar: "مبارك عليكم وبالتوفيق في حياتكم الجديدة 🎉",
          en: "Blessings upon you, best of luck in your new life 🎉"
        }
      },
      {
        name: "مريم",
        message: {
          ar: "الله يسعدكم ويجمع بينكم في خير 🤍",
          en: "May God make you happy and unite you in goodness 🤍"
        }
      },
      {
        name: "خالد",
        message: {
          ar: "أجمل الأمنيات لكم بحياة سعيدة ومستقرة 🌹",
          en: "Best wishes for a happy and stable life 🌹"
        }
      }
    ]
  },

  // ─── INTRO (WAX SEAL ENVELOPE) ─────────────────────────────
  intro: {
    enabled: true,
    title: { ar: "دعوة خاصة لكم", en: "You are invited!" },
    tapText: { ar: "اضغط لفتح الدعوة", en: "Tap to open" },
    welcomeMessage: {
      ar: "نورتوا فرحتنا",
      en: "Welcome to our celebration"
    },
    sealImage: "",
    autoHideDelay: 2000,
    showOnce: false
  }

  // ══════════════════════════════════════════════════════════════
  //  THAT'S IT!  Close this file, open index.html in your
  //  browser to preview. When ready, upload the entire
  //  project folder to Netlify, Vercel, or any static host.
  // ══════════════════════════════════════════════════════════════

};
