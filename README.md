# Portfolio v3

A clean, single-page personal portfolio ready to host on **GitHub Pages** for free.

---

## Changelog — 3 December 2026

### Hero photo toggles
The portrait can be customized with four combinable overlay toggles (original / option A / option B). Layers are 1024×1024 transparent PNGs in `assets/overlays/`, aligned to `assets/images/profile.jpg`. Labels live in `initHeroPhotoMods()` in `js/main.js`. Sunglasses stay hanging on the shirt collar (they are not placed on the face).

| Toggle | Original | A | B |
|---|---|---|---|
| Shirt | white shirt | Knicks blue (`shirt-a.png`) | Knicks orange (`shirt-b.png`) |
| Jar | chickpeas | mixed polyhedral dice (`jar-a.png`) | basketballs stamped from the 🏀 emoji (`jar-b.png`) |
| Headphones | none | khaki-taupe cans (`headphones-a.png`) | gold / black cans (`headphones-b.png`) |
| Sunglasses | original black | round gold (`sunglasses-a.png`) | cyan frames (`sunglasses-b.png`) |

Headphones option A started as cyan and was recolored to a muted khaki-taupe. Cups were filled so the original photo does not show through around the pads.

### Headphone mixes
Putting the headphones on starts a mix in the existing now-playing dock. Switching colors swaps the track; returning to none stops it.

| Headphones | Mix |
|---|---|
| Khaki | Vol 0.2 — Chillhop (`music-0.2`, SoundCloud) |
| Gold | Vol 0.7 — Jazz-Hop (`music-0.7`, Mixcloud) |

Change the mapping in `HEADPHONE_MIX_IDS` in `js/main.js`. Vol 0.6 still plays from the Mixes card.

### Learning Games card
Collapsed card preview is `assets/previews/learning-games.mp4` (bubble-letters clip).

### Experience dice
Clicking a timeline die still rolls a new face and highlights a bullet. The highlighted bullet now also switches typeface by face: Fraunces, IBM Plex Mono, Caveat, Oswald, Nunito, then italic Raleway.

### Skill card backs
The gold trim on the unflipped skill cards is a Knicks orange-gold (`#e3942a`, `--skill-trim` on `.skill-card-back`) instead of yellow gold. Cyan inner rings are unchanged.

---

## 🚀 Going Live on GitHub Pages (5 minutes)

1. **Create a GitHub repository** named exactly:
   ```
   yourgithubusername.github.io
   ```
   (Replace `yourgithubusername` with your actual GitHub username.)

2. **Upload this folder's contents** to the root of that repository.  
   You can drag-and-drop files in the GitHub web UI, or use Git:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/yourgithubusername/yourgithubusername.github.io.git
   git push -u origin main
   ```

3. **Enable GitHub Pages** — go to your repo → Settings → Pages → Source: `main` branch, `/ (root)`.

4. Your site will be live at `https://yourgithubusername.github.io` within ~60 seconds.

---

## ✏️ Personalising the Site

### index.html — things to update
| What | Where |
|---|---|
| Your name | `.nav-logo`, `.hero-name`, `<footer>` |
| GitHub / LinkedIn / email links | `.hero-socials`, `#contact` socials, `.about-facts` |
| About blurb | `#about` section paragraphs |
| Tag cloud skills | `.tag-cloud` spans |
| Experience entries | `#experience` `.timeline` items |
| Skill bar labels & percentages | `#skills` `.skill-bar` items (update `data-pct` and label text) |

### js/main.js — things to update
| What | Where |
|---|---|
| Typed role strings | `const roles = [...]` at the top |
| Your projects | `const projects = [...]` — add/edit objects |
| Photo toggle labels | `initHeroPhotoMods()` `labels` |
| Which mix each headphone color plays | `HEADPHONE_MIX_IDS` |

### Adding a project
Copy this object into the `projects` array in `js/main.js`:
```js
{
    id: "unique-id",
    title: "Your Project Title",
    category: "game-design",   // game-design | analysis | music | academic | other
    year: 2024,
    thumbnail: "assets/images/your-image.png",  // or leave "" for emoji placeholder
    emoji: "🎮",
    description: "Short description shown on the card.",
    links: [
        { text: "View PDF",  url: "assets/pdfs/your-file.pdf", icon: "fa-file-pdf", style: "solid" },
        { text: "Live Demo", url: "https://...",               icon: "fa-play",     style: "ghost" }
    ]
}
```

### Adding your resume
Drop your PDF into `assets/pdfs/DarrylH-Resume.pdf`. The navbar and hero buttons already link to it.

### Adding your photo
Drop your photo into `assets/images/profile.jpg`.  
The `<img>` in the hero already points there; if it's missing it falls back to your initials.

Photo-mod overlays must stay **1024×1024** and lined up with that portrait. Replace the matching file in `assets/overlays/` (for example `shirt-a.png` or `headphones-b.png`).

### Headphone audio
Headphones use the same now-playing bar as the Mixes card (`#now-playing` in `index.html`). Autoplay is set on the SoundCloud / Mixcloud embed when the overlay turns on.

---

## 📁 File Structure
```
CosmosSoul.github.io/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js                 ← projects, photo mods, mix dock, dice
└── assets/
    ├── images/
    │   └── profile.jpg
    ├── overlays/               ← 1024×1024 PNG layers for the hero photo
    │   ├── shirt-a.png         ← Knicks blue
    │   ├── shirt-b.png         ← Knicks orange
    │   ├── jar-a.png           ← dice
    │   ├── jar-b.png           ← basketballs
    │   ├── headphones-a.png    ← khaki cans
    │   ├── headphones-b.png    ← gold / black cans
    │   ├── sunglasses-a.png    ← round gold, hanging
    │   └── sunglasses-b.png    ← cyan frames, hanging
    ├── previews/
    │   ├── assimulation.mp4
    │   └── learning-games.mp4  ← Learning Games card preview
    └── pdfs/
        └── DarrylH-Resume.pdf
```
