# Wedding Invitation — Client Setup Guide

## Quick Start

1. **Duplicate** this entire project folder and rename it for your client.
2. Open `data.js` in any text editor (Notepad, VS Code, etc.).
3. Edit the fields described below.
4. Replace the photo/image/video/audio files inside `assets/`.
5. Open `index.html` in your browser to preview.
6. Upload the folder to Netlify or Vercel to publish.

---

## Editing `data.js`

Only ONE file to edit: **`data.js`**. Do NOT touch `index.html`, `script.js`, or `styles.css`.

### Theme

```js
theme: "islamic"
```

Options: `"islamic"` (gold/beige), `"romantic"` (pink), `"anime"` (blue), `"modern"` (black/white).

### Couple Names

```js
couple: {
  groom: { ar: "أحمد", en: "Ahmed" },
  bride: { ar: "منة", en: "Menna" }
}
```

`ar` = Arabic name, `en` = English/Latin name.

### Event Details

```js
event: {
  type:    { ar: "حفل زفاف", en: "Wedding Celebration" },
  dateISO: "2026-12-20T20:00:00+02:00",
  dateText:{ ar: "الجمعة 20 ديسمبر 2026", en: "Friday, December 20, 2026" },
  timeText:{ ar: "الثامنة مساءً", en: "8:00 PM" },
  venue:   { ar: "قاعة النور - القاهرة", en: "Al Noor Hall - Cairo" },
  mapsUrl: "https://maps.google.com/?q=Cairo",
  mapsEmbedUrl: "https://www.google.com/maps?q=Cairo&output=embed"
}
```

| Field | Purpose |
|-------|---------|
| `dateISO` | ISO format for the countdown timer. [Get your timezone offset here](https://en.wikipedia.org/wiki/List_of_UTC_offsets). Example: Egypt = `+02:00`, KSA = `+03:00`. |
| `mapsUrl` | Full Google Maps link (opens in new tab when user clicks "Open location"). |
| `mapsEmbedUrl` | Embed URL for the inline map. Get it from Google Maps → Share → "Embed a map". |

### Photos

```js
photos: [
  "assets/photos/photo-1.jpg",
  "assets/photos/photo-2.jpg",
  "assets/photos/photo-3.jpg"
]
```

- Place your actual image files inside `assets/photos/`.
- Supported: `.jpg`, `.jpeg`, `.png`, `.webp`.
- Recommended: 800–1200px wide, under 500KB each.
- Add or remove entries as needed. The gallery adjusts automatically.
- The first photo gets a larger 2×2 card.

### Custom Texts (Hero & Footer)

```js
wording: {
  heroLine: {
    ar: "بكل الحب والسرور ندعوكم لمشاركتنا فرحة العمر",
    en: "With love and joy, we invite you to share our special day"
  },
  invitationIntro: {
    ar: "نتشرف بحضوركم",
    en: "Together with their families,"
  },
  invitationAction: {
    ar: "في حفل زفاف",
    en: "invite you to celebrate their marriage"
  },
  footer: {
    ar: "نسعد بحضوركم",
    en: "We would love to celebrate with you"
  }
}
```

| Field | Location on page |
|-------|-----------------|
| `heroLine` | Below the date in hero section |
| `invitationIntro` | Above couple names in the invitation card |
| `invitationAction` | Below couple names in the invitation card |
| `footer` | Bottom of the page |

### Background Image

```js
backgroundImage: "assets/backgrounds/your-image.jpg"
```

- Place the file inside `assets/backgrounds/`.
- Recommended: 1920×1080px or larger.
- Set to `""` (empty string) to use solid theme color only.

### Hero Video (Optional)

```js
heroVideo: "assets/videos/your-video.mp4"
```

- Place the file inside `assets/videos/`.
- Recommend `.mp4` (H.264), max 10MB.
- Set to `""` to hide the video entirely.

### Music (Optional)

```js
musicEnabled: true,
musicFile: "assets/audio/your-music.mp3"
```

- Place the file inside `assets/audio/`.
- Supported: `.mp3`, `.ogg`, `.wav`.
- Set `musicEnabled: false` to hide the music toggle button.

### WhatsApp Contact

```js
whatsapp: {
  phone: "201000000000",
  message: {
    ar: "مرحباً، أريد الاستفسار عن دعوة الفرح الرقمية.",
    en: "Hello, I would like to ask about the digital wedding invitation."
  }
}
```

- `phone`: Number **without** the `+` sign. Include country code. Example: Egypt = `201000000000`, KSA = ``
- `message`: The pre-filled message that appears when someone clicks "Contact on WhatsApp".

### RSVP (via WhatsApp)

```js
rsvp: {
  url: "https://wa.me/201000000000?text=...",
  enabled: true
}
```

- The RSVP button opens this WhatsApp link.
- To customize the pre-filled message, edit the text after `?text=` (URL-encoded).
- Set `enabled: false` to hide the RSVP button.

### Intro Overlay

```js
intro: {
  enabled: true,
  title:    { ar: "دعوة خاصة لكم", en: "You are invited!" },
  tapText:  { ar: "اضغط لفتح الدعوة", en: "Tap to open" },
  welcomeMessage: { ar: "نورتوا فرحتنا", en: "Welcome to our celebration" },
  sealImage: "",
  autoHideDelay: 2000,
  showOnce: false
}
```

| Field | Purpose |
|-------|---------|
| `enabled` | Set to `false` to skip the intro and show the main page directly |
| `title` | Main heading on the envelope card |
| `tapText` | Small text below the wax seal |
| `welcomeMessage` | Short message shown briefly after tapping the seal |
| `sealImage` | Custom image for the wax seal (crest/logo). Leave `""` for default gold/brown gradient |
| `autoHideDelay` | Milliseconds to show the welcome message before auto-hiding |
| `showOnce` | If `true`, the intro shows only once per visitor (uses localStorage) |

### Our Story

```js
ourStory: {
  enabled: true,
  title:    { ar: "قصتنا", en: "Our Story" },
  subtitle: { ar: "...", en: "..." },
  text:     { ar: "...", en: "..." },
  image: "assets/photos/story.jpg"
}
```

| Field | Purpose |
|-------|---------|
| `enabled` | Set to `false` to hide the section |
| `title` | Section heading |
| `subtitle` | Short romantic tagline under the heading |
| `text` | The full story. Use `<br><br>` between paragraphs |
| `image` | Optional photo path. Set to `""` to hide the image |

### Guest Message

```js
guestMessage: {
  enabled: true,
  whatsappNumber: "201000000000",
  defaultText: {
    ar: "اكتب رسالة تهنئة للعروسين 🎉",
    en: "Write a congratulatory message for the couple 🎉"
  }
}
```

| Field | Purpose |
|-------|---------|
| `enabled` | Set to `false` to hide the section |
| `whatsappNumber` | Number messages are sent to (WITHOUT the `+` sign) |
| `defaultText` | Placeholder text shown inside the message textarea |

When the guest clicks "Send via WhatsApp", the message opens in WhatsApp with the pre-filled text. No data is stored on any server.

### Guest Wishes

```js
wishes: {
  enabled: true,
  items: [
    { name: "سارة", message: { ar: "...", en: "..." } },
    { name: "أحمد", message: { ar: "...", en: "..." } }
  ]
}
```

- **This is a STATIC list.** You manually add wishes here.
- For public submissions (guests adding their own), you need a backend
  (Firebase, Google Sheets API, etc.).
- Add or remove items from the `items` array as needed.
- Each wish has a `name` (string) and a `message` (bilingual object).

---

## Replacing Assets

```
assets/
  ├── backgrounds/    ← 1 background image (1920×1080+)
  ├── photos/         ← gallery photos (any number)
  ├── videos/         ← 1 hero video (optional, .mp4)
  └── audio/          ← 1 music file (optional, .mp3)
```

**File names do NOT matter** — just update the paths in `data.js` to match.

---

## Previewing

Open `index.html` directly in your browser. No server needed.

**Tip:** If you see a blank page or missing images, check the browser's
Developer Console (F12 → Console) for file-not-found errors.

---

## Publishing (Live)

### Option A: Netlify (recommended — free & easy)

1. Go to [https://app.netlify.com](https://app.netlify.com)
2. Drag and drop the **entire project folder** onto the Netlify dashboard.
3. Done. Your invitation is live at a Netlify URL.

### Option B: Vercel

1. Go to [https://vercel.com](https://vercel.com)
2. Drag and drop the **entire project folder** onto the Vercel dashboard.
3. Done.

### Option C: Any static host (GitHub Pages, Cloudflare Pages, etc.)

Upload the folder contents as-is. No build step needed.

---

## Custom Domain (Optional)

Both Netlify and Vercel let you set a custom domain like `wedding.yourname.com`.
Go to your site settings → Domain management and follow the instructions.

---

## FAQ

**Q: Can I add more sections?**  
A: The template includes Hero, Countdown, Our Story, Invitation, Gallery, Venue,
Guest Message, Guest Wishes, and Footer. You can enable/disable most sections
from `data.js`. To add custom sections, edit `index.html` and `script.js`.

**Q: Can I remove the gallery or venue section?**  
A: Not from `data.js` alone. Comment out or remove the corresponding `<section>`
in `index.html`.

**Q: How do "Guest Wishes" work? Are they dynamic?**  
A: No. Wishes are manually added to `data.js`. The template is fully static.
To allow guests to submit wishes publicly, you need a backend service
(Firebase, Google Sheets API, etc.).

**Q: The countdown shows wrong time.**  
A: Check the `dateISO` field — the timezone offset (e.g. `+02:00`) must match
your local timezone.

**Q: Video / music doesn't play on iPhone.**  
A: iOS requires user interaction to play media. The user must tap the Play
button first. This is a browser restriction.
