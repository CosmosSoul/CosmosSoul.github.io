/* =========================================================
   Portfolio v3 — main.js
   ========================================================= */

// ── PROJECT DATA ─────────────────────────────────────────
// Categories: game-design, analysis, music, academic, other
// Set published: false to keep a card in this file without showing it.
// Leave links empty until a real file or URL exists — "#" buttons are not rendered.
// description: collapsed card blurb
// role + responsibilities: shown when the card is expanded
// preview: optional .gif / .mp4 / .webm shown on the collapsed card (umbrella cards especially)
const projects = [
    // ── 2026 ──────────────────────────────────────────────
    {
        id: "game-design-joyed-literacy",
        title: "Ground Control",
        shortTitle: "Ground Control",
        category: "game-design",
        year: 2026,
        published: false,
        thumbnail: "",
        emoji: "🌱",
        description: "In progress with Joy Education: working with students, teachers, and caregivers to build research-informed, game-based literacy games — learning mechanics kids can grow with while they play.",
        role: "Product & Game Designer · Joy Education",
        responsibilities: [
            "Translating reading literacy fundamentals into game mechanics and communicating design objectives to engineering",
            "Facilitating co-generative design sprints with students and educators",
            "Running user testing with students, teachers, and caregivers to iterate on play and features",
            "Conducting qualitative UX research across students, educators, caregivers, and out-of-school providers to inform product direction"
        ],
        comingSoon: true,
        links: []
    },
    {
        id: "game-design-assimulation",
        title: "Assimulation",
        category: "game-design",
        year: 2026,
        thumbnail: "",
        preview: "assets/previews/assimulation.mp4",
        emoji: "🎭",
        description: "A Global Game Jam 2026 social sim: assign masks from NPC thoughts and keep a festival from collapsing as happiness spreads — or sours.",
        role: "Game Designer",
        responsibilities: [
            "Designed the core loop: click NPCs to read their thoughts, assign a matching mask, and watch happiness spread or sour",
            "Tuned retry (mash off a wrong mask) against festival-failure stakes so a bad read still has a cost",
            "Collaborated in Unity with Sam You'll and Lendelacreme for Global Game Jam 2026"
        ],
        itchEmbed: "https://itch.io/embed-upload/16341037?color=333333&border_width=0&border_radius=0",
        links: [
            { text: "Play on Itch.io", url: "https://sam-youll.itch.io/assimulation", icon: "fa-gamepad", style: "solid" }
        ]
    },
    {
        id: "collection-learning-games",
        title: "Learning Games",
        category: "game-design",
        year: 2026,
        yearLabel: "2025 – 2026",
        thumbnail: "",
        preview: "assets/previews/learning-games.mp4",
        previewPending: true,
        emoji: "🌱",
        description: "Research-informed games for literacy and classroom learning — phonics, moon phases, and in-progress work with Joy Education.",
        collectionLabel: "Choose a game",
        itemNoun: "games",
        itemsFrom: [
            "game-design-phonics-capstone",
            "game-design-moon-phases-vr",
            "game-design-joyed-literacy"
        ]
    },
    {
        id: "collection-analyses",
        title: "Design Analyses",
        category: "analysis",
        year: 2026,
        yearLabel: "2024 – 2026",
        thumbnail: "",
        preview: "",
        emoji: "🔬",
        description: "Close reads of how games teach — through space, architecture, combat, and onboarding.",
        collectionLabel: "Choose a study",
        itemNoun: "studies",
        itemsFrom: [
            "analysis-animal-well",
            "analysis-control",
            "analysis-europa-ux",
            "analysis-clair-obscur",
            "analysis-chrono-trigger"
        ]
    },
    {
        id: "collection-reworks",
        title: "Design Reworks",
        category: "game-design",
        year: 2024,
        yearLabel: "2024",
        thumbnail: "",
        preview: "",
        emoji: "♟️",
        description: "Systems redesigns that locate a gap in an existing game and propose a more teachable, more playful alternative.",
        collectionLabel: "Choose a rework",
        itemNoun: "reworks",
        itemsFrom: ["rework-ffxiv", "rework-super-mario-maker"]
    },
    {
        id: "collection-mixes",
        title: "Mixes",
        category: "music",
        year: 2025,
        yearLabel: "2021 – 2025",
        thumbnail: "",
        preview: "",
        emoji: "🎧",
        description: "Live jazz-hop, Afro house, and chillhop sets — selected, mixed, and published as Cosmos_.",
        collectionLabel: "Choose a mix",
        itemNoun: "mixes",
        itemsFrom: ["music-0.2", "music-0.6", "music-0.7"],
        quickPlayId: "music-0.2"
    },
    {
        id: "collection-prototypes",
        title: "Prototypes",
        category: "game-design",
        year: 2024,
        yearLabel: "2018 – 2024",
        thumbnail: "",
        preview: "",
        emoji: "🧪",
        description: "Playable and in-progress prototypes — a browser shooter plus NYU Games for Learning puzzle and reading experiments.",
        collectionLabel: "Choose a prototype",
        itemNoun: "prototypes",
        itemsFrom: [
            "game-design-shooter-prototype",
            "game-design-puzzle-prototype",
            "game-design-reading-prototype"
        ]
    },
    {
        id: "analysis-europa-ux",
        title: "UX Research — Europa",
        shortTitle: "Europa",
        category: "analysis",
        year: 2026,
        published: false,
        thumbnail: "",
        emoji: "🪐",
        description: "A UX / usability study of Europa: how a peaceful exploration adventure onboards movement, wayfinding, and story across a low-challenge, open landscape.",
        role: "UX / Usability Researcher",
        responsibilities: [
            "Observing onboarding, wayfinding, and jetpack-movement readability in Europa's exploration loop",
            "Documenting where usability friction shows up in a low-challenge, story-driven adventure",
            "Writing a UX / usability research analysis — in progress"
        ],
        comingSoon: true,
        links: []
    },
    // ── 2025 ──────────────────────────────────────────────
    {
        id: "game-design-moon-phases-vr",
        title: "Alien Farm VR",
        shortTitle: "Alien Farm",
        category: "game-design",
        year: 2025,
        published: false,
        thumbnail: "",
        emoji: "🌔",
        description: "A VR learning-game design for practicing moon phases for Grades 5~6 based on Mislevy's Evidence-Centered Design for assessment, design, pedagogy, and session flow.",
        role: "Learning Game Designer",
        responsibilities: [
            "Framed moon-phase practice for Grades 5–6 using Mislevy's Evidence-Centered Design across assessment, pedagogy, and session flow",
            "Designed and storyboarded the core loop plus two example levels",
            "Documented the theoretical framework in a design deck for review and teaching"
        ],
        slidesEmbed: "https://www.canva.com/design/DAG2Xss5gew/YvDS3W553V2I-L9cXM9pTQ/view?embed",
        links: [
            { text: "Open in Canva", url: "https://www.canva.com/design/DAG2Xss5gew/YvDS3W553V2I-L9cXM9pTQ/view", icon: "fa-up-right-from-square", style: "ghost" }
        ]
    },
    {
        id: "game-design-phonics-capstone",
        title: "Bubble Letters",
        shortTitle: "Bubble Letters",
        category: "game-design",
        year: 2025,
        published: false,
        thumbnail: "",
        emoji: "🔤",
        description: "A phonics learning game grounded in Science of Reading research, designed and storyboarded for early literacy practice that also served as my Capstone Thesis Design Project.",
        role: "Game Designer · Capstone Thesis",
        responsibilities: [
            "Designed a phonics learning game grounded in Science of Reading research",
            "Storyboarded early-literacy practice into a playable core loop",
            "Packaged the research frame, loop, and design argument for the capstone expo poster"
        ],
        links: [
            { text: "Expo poster (PDF)", url: "assets/pdfs/SP25.Th2.ExpoPoster.darrylH.v3.pdf", icon: "fa-file-pdf", style: "solid" }
        ]
    },
    {
        id: "analysis-shinobi",
        title: "Design Analysis — Shinobi: Art of Vengeance",
        category: "analysis",
        year: 2025,
        thumbnail: "",
        emoji: "🥷🏾",
        description: "When combat fights against combatants — a close read of Shinobi: Art of Vengeance's encounter design.",
        role: "Design Analyst",
        responsibilities: [
            "Close-reading how combat systems, enemy roles, and player expression support — or undercut — each other",
            "Writing a GameXP-style case study of Treasure's revival of Shinobi"
        ],
        published: false,
        comingSoon: true,
        links: []
    },
    {
        id: "analysis-arc-raiders",
        title: "Design Analysis — Arc Raiders",
        category: "analysis",
        year: 2025,
        thumbnail: "",
        emoji: "📡",
        description: "Extraction tension, squad communication, and how PvPvE risk shapes every raid decision.",
        role: "Design Analyst",
        responsibilities: [
            "Analyzing extraction tension, squad communication, and how PvPvE risk shapes raid decisions"
        ],
        published: false,
        comingSoon: true,
        links: []
    },
    {
        id: "analysis-absolum",
        title: "Design Analysis — Absolum",
        category: "analysis",
        year: 2025,
        thumbnail: "",
        emoji: "👊",
        description: "Beat 'em up encounter pacing, co-op readability, and how Absolum teaches its combat vocabulary.",
        role: "Design Analyst",
        responsibilities: [
            "Close-reading encounter pacing, co-op readability, and how Absolum teaches its combat vocabulary"
        ],
        published: false,
        comingSoon: true,
        links: []
    },
    {
        id: "analysis-re-village",
        title: "Design Analysis — Resident Evil Village",
        category: "analysis",
        year: 2025,
        thumbnail: "",
        emoji: "🧟",
        description: "Resource pressure, first-person survival horror, and how Village moves between exploration and set-piece combat.",
        role: "Design Analyst",
        responsibilities: [
            "Analyzing resource pressure and how Village moves between exploration and set-piece combat"
        ],
        published: false,
        comingSoon: true,
        links: []
    },
    {
        id: "analysis-elden-ring-nightreign",
        title: "Design Analysis — Elden Ring Nightreign",
        category: "analysis",
        year: 2025,
        thumbnail: "",
        emoji: "🌙",
        description: "How Nightreign retools Elden Ring's combat for co-op, session-based runs.",
        role: "Design Analyst",
        responsibilities: [
            "Close-reading how Nightreign retools Elden Ring's combat for co-op, session-based runs"
        ],
        published: false,
        comingSoon: true,
        links: []
    },
    {
        id: "analysis-clair-obscur",
        title: "Design Analysis — Clair Obscur: Expedition 33",
        shortTitle: "Expedition 33",
        category: "analysis",
        year: 2025,
        published: false,
        thumbnail: "",
        emoji: "🎨",
        description: "Turn-based timing, party identity, and how Expedition 33 gives mechanical encounters narrative weight.",
        role: "Design Analyst",
        responsibilities: [
            "Close-reading turn-based timing, party identity, and how mechanical encounters carry narrative weight",
            "Writing a GameXP-style case study — in progress"
        ],
        comingSoon: true,
        links: []
    },
    {
        id: "analysis-animal-well",
        title: "Design Analysis — Animal Well",
        shortTitle: "Animal Well",
        category: "analysis",
        year: 2025,
        published: false,
        thumbnail: "",
        emoji: "🐸",
        description: "Secret density and environmental teaching — how Animal Well onboards through space instead of text.",
        role: "Design Analyst",
        responsibilities: [
            "Wrote a GameXP case study on how Animal Well teaches through toys, threats, and space instead of a conventional tutorial",
            "Traced secret density and environmental onboarding as a design pattern",
            "Articulated a takeaway for how space can replace instructional text"
        ],
        links: [
            { text: "Read PDF", url: "assets/pdfs/GameXP.AnimalWell.pdf", icon: "fa-file-pdf", style: "solid" }
        ]
    },
    {
        id: "analysis-chrono-trigger",
        title: "Design Analysis — Chrono Trigger",
        shortTitle: "Chrono Trigger",
        category: "analysis",
        year: 2025,
        published: false,
        thumbnail: "",
        emoji: "⏳",
        description: "Double techs, encounter rhythm, and how combat supports a time-travel narrative.",
        role: "Design Analyst",
        responsibilities: [
            "Close-reading double techs, encounter rhythm, and how combat supports a time-travel narrative",
            "Writing a GameXP-style case study — in progress"
        ],
        comingSoon: true,
        links: []
    },
    {
        id: "analysis-wow-midnight",
        title: "Design Analysis — World of Warcraft: Midnight",
        category: "analysis",
        year: 2025,
        thumbnail: "",
        emoji: "🌚",
        description: "Notes on upcoming expansion systems — onboarding, activity structure, and how Midnight frames new player goals.",
        role: "Design Analyst",
        responsibilities: [
            "Analyzing onboarding, activity structure, and how Midnight frames new player goals"
        ],
        published: false,
        comingSoon: true,
        links: []
    },
    {
        id: "music-0.7",
        title: "Vol 0.7 — Jazz-Hop Mix",
        shortTitle: "0.7 Jazz-Hop",
        category: "music",
        year: 2025,
        published: false,
        thumbnail: "",
        emoji: "🎧",
        description: "A live jazz-hop and downtempo mix — Nujabes, Freddie Joachim, Toonorth, Middle School, and more.",
        role: "DJ / Selector",
        responsibilities: [
            "Selected, curated tracks via bandcamp and mixed a live jazz-hop and downtempo set",
            "Performed live via a VCI-380 and Serato, recorded and edited with Audacity and published the mix on Mixcloud"
        ],
        embed: `<iframe width="100%" height="120" src="https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&feed=%2FCosmos_%2Fmix-v07%2F" frameborder="0" allow="encrypted-media; fullscreen; autoplay; idle-detection; speaker-selection; web-share;"></iframe>`,
        links: [
            { text: "Listen on Mixcloud", url: "https://www.mixcloud.com/Cosmos_/mix-v07/", icon: "fa-headphones", style: "solid" }
        ]
    },
    {
        id: "music-0.6",
        title: "Vol 0.6 — Afro House Mix",
        shortTitle: "0.6 Afro House",
        category: "music",
        year: 2024,
        published: false,
        thumbnail: "",
        emoji: "🎧",
        description: "An Afro house set recorded in 2024, from Iorona through Yara",
        role: "DJ / Selector",
        responsibilities: [
            "Selected, curated tracks via beatport, then mixed an Afro house set, including Carlos Francisco and Sam One to Simon Kidzoo and Luedji Luna edits.",
            "Performed live via a VCI-380 and Serato, recorded and edited with Audacity and published the mix on SoundCloud"
        ],
        embed:`<iframe width="100%" height="300" scrolling="no" frameborder="no" allow="autoplay" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A1855351530&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true"></iframe><div style="font-size: 10px; color: #cccccc;line-break: anywhere;word-break: normal;overflow: hidden;white-space: nowrap;text-overflow: ellipsis; font-family: Interstate,Lucida Grande,Lucida Sans Unicode,Lucida Sans,Garuda,Verdana,Tahoma,sans-serif;font-weight: 100;"><a href="https://soundcloud.com/darryl_21" title="Cosmos_" target="_blank" style="color: #cccccc; text-decoration: none;">Cosmos_</a> · <a href="https://soundcloud.com/darryl_21/mix-vol-06" title="Mix v0.6" target="_blank" style="color: #cccccc; text-decoration: none;">Mix v0.6</a></div>`,
        links: [
            { text: "Listen on SoundCloud", url: "https://soundcloud.com/darryl_21/mix-vol-06", icon: "fa-headphones", style: "solid" }
        ]
    },
    // ── 2024 ──────────────────────────────────────────────
    {
        id: "game-design-puzzle-prototype",
        title: "Puzzle Game Prototype",
        shortTitle: "Puzzle",
        category: "game-design",
        year: 2024,
        published: false,
        thumbnail: "",
        emoji: "🧩",
        description: "NYU Games for Learning prototype exploring puzzle structure, spatial reasoning, and player onboarding.",
        role: "Game Designer · NYU Games for Learning",
        responsibilities: [
            "Prototyped puzzle structure, spatial reasoning, and player onboarding",
            "Build and write-up coming soon"
        ],
        comingSoon: true,
        links: []
    },
    {
        id: "game-design-reading-prototype",
        title: "Reading Game Prototype",
        shortTitle: "Reading",
        category: "game-design",
        year: 2024,
        published: false,
        thumbnail: "",
        emoji: "📚",
        description: "A learning-game prototype focused on reading engagement, feedback, and tutorialization.",
        role: "Learning Game Designer · NYU Games for Learning",
        responsibilities: [
            "Prototyped reading engagement, feedback, and tutorialization",
            "Build and write-up coming soon"
        ],
        comingSoon: true,
        links: []
    },
    {
        id: "rework-ffxiv",
        title: "Design Rework — Final Fantasy XIV",
        shortTitle: "FFXIV",
        category: "game-design",
        year: 2024,
        published: false,
        thumbnail: "",
        emoji: "⚔️",
        description: "A systems rework looking at combat identity, job onboarding, and how FFXIV teaches its own complexity.",
        role: "Content Designer",
        responsibilities: [
            "Wrote a dungeon-boss plan examining combat identity and how the encounter teaches FFXIV's complexity",
            "Pitched Aether Break / Aether Chain as a growth system for job onboarding",
            "Documented both as content-designer exercises"
        ],
        links: [
            { text: "Boss design (PDF)", url: "assets/pdfs/FFXIV-Boss-Design.pdf", icon: "fa-file-pdf", style: "solid", preview: "Preview boss plan" },
            { text: "Aether Break (PDF)", url: "assets/pdfs/FFXIV-Aether-Break.pdf", icon: "fa-file-pdf", style: "ghost", preview: "Preview Aether Break" }
        ]
    },
    {
        id: "rework-super-mario-maker",
        title: "Design Rework — Super Mario Maker",
        shortTitle: "Mario Maker",
        category: "game-design",
        year: 2024,
        published: false,
        thumbnail: "",
        emoji: "🍄",
        description: "A design rework that aims at the gap between how Mario Maker facilitates creation within levels instead of only outside of levels.",
        role: "Game Designer",
        responsibilities: [
            "Identified the gap between creation tools used outside levels and creation facilitated inside play",
            "Proposed a gameplay rework that brings making into the level itself",
            "Documented the redesign as a systems/design brief"
        ],
        links: [
            { text: "Open PDF", url: "assets/pdfs/Mario-Maker-Gameplay-Redesign.pdf", icon: "fa-file-pdf", style: "solid" }
        ]
    },
    {
        id: "analysis-turing-test",
        title: "Design Analysis — The Turing Test",
        category: "analysis",
        year: 2024,
        thumbnail: "",
        emoji: "🔋",
        description: "Energy-transfer puzzles, narrative framing, and how The Turing Test uses a single mechanic to pace discovery.",
        role: "Design Analyst",
        responsibilities: [
            "Close-reading energy-transfer puzzles, narrative framing, and how a single mechanic paces discovery"
        ],
        published: false,
        comingSoon: true,
        links: []
    },
    {
        id: "analysis-ff7-remake",
        title: "Design Analysis — Final Fantasy VII Remake",
        category: "analysis",
        year: 2024,
        thumbnail: "",
        emoji: "🌟",
        description: "Real-time combat versus classic structure — character banter, pacing, and how Remake teaches a new battle language.",
        role: "Design Analyst",
        responsibilities: [
            "Analyzing real-time combat versus classic structure, and how Remake teaches a new battle language"
        ],
        published: false,
        comingSoon: true,
        links: []
    },
    {
        id: "analysis-pokemon-arceus",
        title: "Design Analysis — Pokémon Legends: Arceus",
        category: "analysis",
        year: 2024,
        thumbnail: "",
        emoji: "🪙",
        description: "Catching as the core loop, research tasks, and how Arceus rebuilds Pokémon around exploration instead of gyms.",
        role: "Design Analyst",
        responsibilities: [
            "Close-reading catching as the core loop and how Arceus rebuilds Pokémon around exploration"
        ],
        published: false,
        comingSoon: true,
        links: []
    },
    {
        id: "analysis-control",
        title: "Design Analysis — Control",
        shortTitle: "Control",
        category: "analysis",
        year: 2024,
        published: false,
        thumbnail: "",
        emoji: "🏢",
        description: "How does the Oldest House serve as both the main character and The Mentor for the player?",
        role: "Design Analyst",
        responsibilities: [
            "Wrote a GameXP case study on how architecture, not UI, onboards Control's sci-fi fantasy",
            "Analyzed the Oldest House as both main character and Mentor for the player",
            "Tracked where late-game lore, upgrades, and errands undercut that teaching"
        ],
        links: [
            { text: "Read PDF", url: "assets/pdfs/GameXP.Control.UPLOAD.pdf", icon: "fa-file-pdf", style: "solid" }
        ]
    },
    // ── 2021 ──────────────────────────────────────────────
    {
        id: "music-0.2",
        title: "Vol 0.2 — Chillhop Mix",
        shortTitle: "0.2 Chillhop",
        category: "music",
        year: 2021,
        published: false,
        thumbnail: "",
        emoji: "🎧",
        description: "An early chillhop set — Vanilla, jinsang, goosetaf, Blue Wednesday, and adjacent lo-fi.",
        role: "DJ / Selector",
        responsibilities: [
            "Selected and mixed an early chillhop set — Vanilla, jinsang, goosetaf, Blue Wednesday, and appropriate lo-fi adjacent vibes",
            "Performed live via a VCI-380 and Serato, recorded and edited with Audacity and published the mix on SoundCloud"
        ],
        embed:`<iframe width="100%" height="166" scrolling="no" frameborder="no" allow="autoplay" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A1003790935&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"></iframe><div style="font-size: 10px; color: #cccccc;line-break: anywhere;word-break: normal;overflow: hidden;white-space: nowrap;text-overflow: ellipsis; font-family: Interstate,Lucida Grande,Lucida Sans Unicode,Lucida Sans,Garuda,Verdana,Tahoma,sans-serif;font-weight: 100;"><a href="https://soundcloud.com/darryl_21" title="Cosmos_" target="_blank" style="color: #cccccc; text-decoration: none;">Cosmos_</a> · <a href="https://soundcloud.com/darryl_21/mix-v02" title="Mix v0.2" target="_blank" style="color: #cccccc; text-decoration: none;">Mix v0.2</a></div>`,
        links: [
            { text: "Listen on SoundCloud", url: "https://soundcloud.com/darryl_21/mix-v02", icon: "fa-headphones", style: "solid" }
        ]
    },
    // ── 2018 ──────────────────────────────────────────────
    {
        id: "game-design-shooter-prototype",
        title: "Shooter Prototype",
        shortTitle: "Shooter",
        category: "game-design",
        year: 2018,
        published: false,
        thumbnail: "",
        emoji: "🔫",
        description: "An early Unity HTML5 shooter prototype — still playable in the browser.",
        role: "Game Designer",
        responsibilities: [
            "Designed and built an early Unity HTML5 shooter prototype",
            "Shipped a still-playable in-browser build on itch.io"
        ],
        itchEmbed: "https://itch.io/embed-upload/1044737?color=333333",
        links: [
            { text: "Play on Itch.io", url: "https://cosmos-soul.itch.io/shooter-protoype", icon: "fa-gamepad", style: "solid" }
        ]
    },
];

// ── TYPED ROLE ANIMATION ──────────────────────────────────
const roles = [
    "Game Designer",
    "ゲームプランナー",
    "Learning Experience Designer",
    "UX デザイナー",
    "Educator",
    "教師",
    "Producer",
    "ゲームプロデューサー",
    "DJ"
];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {
    const el = document.getElementById("typed-role");
    if (!el) return;
    const current = roles[roleIndex];

    if (!deleting) {
        el.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
            deleting = true;
            setTimeout(typeRole, 1600);
            return;
        }
    } else {
        el.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }
    setTimeout(typeRole, deleting ? 55 : 90);
}

// ── NAVBAR SCROLL + ACTIVE LINK ──────────────────────────
function initNavbar() {
    const navbar = document.getElementById("navbar");
    const links  = document.querySelectorAll(".nav-links a[href^='#']");
    const sections = document.querySelectorAll("section[id], footer[id]");

    window.addEventListener("scroll", () => {
        // Scrolled shadow
        navbar.classList.toggle("scrolled", window.scrollY > 40);

        // Active link highlighting
        let current = "";
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
        });
        links.forEach(a => {
            a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
        });
    }, { passive: true });
}

// ── HAMBURGER MENU ────────────────────────────────────────
function initHamburger() {
    const btn   = document.getElementById("hamburger");
    const links = document.getElementById("nav-links");
    if (!btn || !links) return;

    btn.addEventListener("click", () => {
        const open = links.classList.toggle("open");
        btn.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", String(open));
    });

    // Close on link click
    links.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => {
            links.classList.remove("open");
            btn.classList.remove("open");
            btn.setAttribute("aria-expanded", "false");
        });
    });
}


// ── FADE-IN ON SCROLL ─────────────────────────────────────
function initFadeIn() {
    const els = document.querySelectorAll(".fade-in");
    if (!els.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    els.forEach(el => observer.observe(el));
}

// ── PROJECT CARDS ─────────────────────────────────────────
const CATEGORY_EMOJI = {
    "game-design": "🎮",
    "analysis":    "🔬",
    "music":       "🎧",
    "academic":    "📄",
    "other":       "⚡"
};

function isLiveUrl(url) {
    return Boolean(url) && url !== "#";
}

function visibleProjects() {
    return projects.filter(p => p.published !== false);
}

function liveProjectLinks(p) {
    return (p.links || []).filter(l => isLiveUrl(l.url));
}

function collectionItems(p) {
    if (Array.isArray(p.itemsFrom)) {
        return p.itemsFrom.map(id => projects.find(item => item.id === id)).filter(Boolean);
    }
    return p.items || [];
}

function itemShortTitle(item) {
    if (item.shortTitle) return item.shortTitle;
    return item.title
        .replace(/^Design Analysis — /, "")
        .replace(/^Design Rework — /, "")
        .replace(/^UX Research — /, "");
}

function itemActionButtons(item) {
    const liveLinks = liveProjectLinks(item);
    const previewBtn = pdfPreviewButtons(item, liveLinks);
    const playBtn = item.itchEmbed
        ? `<button class="project-link solid project-preview-btn" data-embed="${item.itchEmbed}" data-title="${item.title}" data-type="game">
               <i class="fas fa-play"></i> Play in Browser
           </button>`
        : "";
    const slidesBtn = item.slidesEmbed
        ? `<button class="project-link ghost project-preview-btn" data-embed="${item.slidesEmbed}" data-title="${item.title}" data-type="slides">
               <i class="fas fa-expand"></i> Larger view
           </button>`
        : "";
    return liveLinks.map(l =>
        `<a href="${l.url}" class="project-link ${l.style}" ${(l.url.startsWith("http") || l.url.endsWith(".pdf")) ? 'target="_blank" rel="noopener"' : ""}>
            <i class="fas ${l.icon}"></i> ${l.text}
        </a>`
    ).join("") + previewBtn + playBtn + slidesBtn;
}

function collectionNavHtml(p) {
    const items = collectionItems(p);
    if (!items.length) return "";
    const tabs = items.map((item, i) => {
        const soon = item.comingSoon ? `<span class="collection-tab-soon">Soon</span>` : "";
        return `<button type="button" class="collection-tab${i === 0 ? " active" : ""}" data-index="${i}" aria-pressed="${i === 0}">
            ${itemShortTitle(item)}${soon}
        </button>`;
    }).join("");
    const label = p.collectionLabel
        ? `<p class="collection-nav-label">${p.collectionLabel}</p>`
        : "";
    return `${label}<div class="collection-nav" role="tablist" aria-label="${p.collectionLabel || p.title}">${tabs}</div>
            <div class="collection-pane" data-active="0"></div>`;
}

function mixPlayStatusHtml(item) {
    if (!item.embed) return "";
    const bar = nowPlayingRoot();
    const playing = nowPlaying.itemId === item.id && bar && !bar.hidden;
    if (playing) {
        return `<p class="mix-now-status"><i class="fas fa-volume-up"></i> Playing below</p>`;
    }
    return `<button type="button" class="mix-pane-play" data-play-id="${item.id}">
        <i class="fas fa-play"></i> Play ${item.shortTitle || item.title}
    </button>`;
}

function collectionPaneHtml(item) {
    const soon = item.comingSoon ? `<span class="collection-item-soon">Coming soon</span>` : "";
    const actions = itemActionButtons(item);
    const links = actions ? `<div class="project-links collection-links">${actions}</div>` : "";
    const slides = item.slidesEmbed
        ? `<div class="project-slides" data-embed="${item.slidesEmbed}" data-title="${item.title}"></div>`
        : "";
    return `
        <div class="collection-item-head">
            <h4 class="collection-item-title">${item.title}</h4>
            <p class="collection-item-meta">${item.year}${soon ? " " : ""}${soon}</p>
        </div>
        <p class="collection-item-desc">${item.description}</p>
        ${roleBlockHtml(item)}
        ${mixPlayStatusHtml(item)}
        ${slides}
        ${links}`;
}

function cardMediaHtml(p) {
    const src = p.preview || p.thumbnail;
    if (src) {
        const file = src.split("?")[0].toLowerCase();
        if (file.endsWith(".mp4") || file.endsWith(".webm")) {
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const autoplay = reduceMotion ? "" : " autoplay";
            return `<video class="project-thumb project-preview-media" src="${src}" muted loop playsinline preload="metadata"${autoplay} aria-label="${p.title} preview"></video>`;
        }
        return `<img class="project-thumb" src="${src}" alt="${p.title}" loading="lazy">`;
    }
    if (p.previewPending) {
        return `<div class="project-thumb project-preview-media project-preview-placeholder" aria-label="${p.title} preview coming soon">
            <i class="fas fa-film" aria-hidden="true"></i>
            <span>Preview coming soon</span>
        </div>`;
    }
    if (p.embed) return `<div class="project-embed">${p.embed}</div>`;
    return `<div class="project-thumb-placeholder">${p.emoji || CATEGORY_EMOJI[p.category] || "⚡"}</div>`;
}

const nowPlaying = {
    itemId: null,
    title: ""
};

function nowPlayingRoot() {
    return document.getElementById("now-playing");
}

function stopNowPlaying(opts) {
    const bar = nowPlayingRoot();
    if (!bar) return;
    const holder = bar.querySelector(".now-playing-embed");
    if (holder) holder.innerHTML = "";
    bar.hidden = true;
    nowPlaying.itemId = null;
    nowPlaying.title = "";
    if (!opts?.silent) refreshExpandedMixPanes();
}

function initNowPlaying() {
    const bar = nowPlayingRoot();
    if (!bar) return;
    bar.querySelector(".now-playing-close")?.addEventListener("click", (e) => {
        e.stopPropagation();
        stopNowPlaying();
    });
    bar.addEventListener("click", (e) => e.stopPropagation());
}

function autoplayingEmbedHtml(item) {
    let html = item.embed || "";
    html = html.replace(/auto_play=false/g, "auto_play=true").replace(/autoplay=0/g, "autoplay=1");
    if (html.includes("mixcloud.com") && !/[?&]autoplay=/.test(html)) {
        html = html.replace("hide_cover=1", "hide_cover=1&autoplay=1");
    }
    return html;
}

function playItemInDock(item) {
    if (!item?.embed) return;
    const bar = nowPlayingRoot();
    const holder = bar?.querySelector(".now-playing-embed");
    const titleEl = bar?.querySelector(".now-playing-title");
    if (!bar || !holder) return;
    if (nowPlaying.itemId === item.id && !bar.hidden && holder.querySelector("iframe")) {
        refreshExpandedMixPanes();
        return;
    }

    stopNowPlaying({ silent: true });
    const wrap = document.createElement("div");
    wrap.className = "collection-embed";
    wrap.innerHTML = autoplayingEmbedHtml(item);
    holder.appendChild(wrap);
    nowPlaying.itemId = item.id;
    nowPlaying.title = item.title;
    if (titleEl) titleEl.textContent = item.title;
    bar.hidden = false;
    refreshExpandedMixPanes();
}

function refreshExpandedMixPanes() {
    document.querySelectorAll(".project-card.expanded.collection-card").forEach(card => {
        const p = projects.find(project => project.id === card.dataset.id);
        if (!p) return;
        const pane = card.querySelector(".collection-pane");
        const index = Number(pane?.dataset.active || 0);
        showCollectionItem(card, p, index);
    });
}

function collectionQuickPlayItem(p) {
    const items = collectionItems(p);
    if (p.quickPlayId) {
        return items.find(item => item.id === p.quickPlayId) || items[0] || null;
    }
    return items[0] || null;
}

const HEADPHONE_MIX_IDS = {
    a: "music-0.2",
    b: "music-0.7"
};

function headphoneMixItem(state) {
    const id = HEADPHONE_MIX_IDS[state];
    return id ? projects.find(p => p.id === id) : null;
}

function syncHeadphonesAudio(fromState, toState) {
    if (toState === "0") {
        stopNowPlaying();
        return;
    }
    const item = headphoneMixItem(toState);
    if (item) playItemInDock(item);
}

function quickPlayButtonHtml(p) {
    const item = collectionQuickPlayItem(p);
    if (!item?.embed) return "";
    return `<button type="button" class="mix-quick-play" data-play-id="${item.id}">
        <i class="fas fa-play"></i> Play ${item.shortTitle || item.title}
    </button>`;
}

function bindCollectionPreviewButtons(card) {
    card.querySelectorAll(".collection-pane .project-preview-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            window.openEmbedModal(btn.dataset.embed, btn.dataset.title, btn.dataset.type);
        });
    });
    card.querySelectorAll(".collection-pane .mix-pane-play").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const item = projects.find(p => p.id === btn.dataset.playId);
            playItemInDock(item);
        });
    });
}

function showCollectionItem(card, p, index) {
    const items = collectionItems(p);
    const item = items[index];
    if (!item) return;
    const pane = card.querySelector(".collection-pane");
    if (!pane) return;
    pane.dataset.active = String(index);
    pane.innerHTML = collectionPaneHtml(item);
    card.querySelectorAll(".collection-tab").forEach((tab, i) => {
        const on = i === index;
        tab.classList.toggle("active", on);
        tab.setAttribute("aria-pressed", String(on));
        tab.classList.toggle("playing", items[i]?.id === nowPlaying.itemId);
    });
    const placeholder = card.querySelector(".project-thumb-placeholder");
    if (placeholder) placeholder.textContent = item.emoji || p.emoji || CATEGORY_EMOJI[p.category] || "⚡";
    bindCollectionPreviewButtons(card);
    loadCardSlides(card);
}

function bindCollectionNav(card, p) {
    card.querySelectorAll(".collection-tab").forEach(tab => {
        tab.addEventListener("click", (e) => {
            e.stopPropagation();
            const index = Number(tab.dataset.index);
            showCollectionItem(card, p, index);
            const item = collectionItems(p)[index];
            if (item?.embed) playItemInDock(item);
        });
    });
}

function collapseCardChrome(card) {
    unloadCardSlides(card);
    const pane = card.querySelector(".collection-pane");
    if (pane) pane.innerHTML = "";
    const placeholder = card.querySelector(".project-thumb-placeholder");
    if (placeholder && card.dataset.collectionEmoji) {
        placeholder.textContent = card.dataset.collectionEmoji;
    }
    card.classList.remove("expanded");
    card.style.gridColumn = "";
    card.style.gridRow = "";
    const links = card.querySelector(":scope > .project-body > .project-links");
    if (links) links.style.display = "none";
}

function roleBlockHtml(p) {
    const items = (p.responsibilities || []).map(item => `<li>${item}</li>`).join("");
    if (!p.role && !items) return "";
    const role = p.role ? `<p class="project-role-name">${p.role}</p>` : "";
    const list = items ? `<ul class="project-responsibilities">${items}</ul>` : "";
    return `<div class="project-role-block">
                <p class="project-role-label">Role &amp; responsibilities</p>
                ${role}
                ${list}
            </div>`;
}

function pdfPreviewButtons(p, liveLinks) {
    const pdfs = liveLinks.filter(l => l.url.endsWith(".pdf"));
    return pdfs.map(l => {
        const label = pdfs.length > 1 ? (l.preview || `Preview ${l.text}`) : "Preview";
        const title = pdfs.length > 1 ? `${p.title} — ${l.text.replace(/\s*\(PDF\)\s*$/i, "")}` : p.title;
        return `<button class="project-link ghost project-preview-btn" data-embed="${l.url}" data-title="${title}" data-type="pdf">
                   <i class="fas fa-eye"></i> ${label}
               </button>`;
    }).join("");
}

function loadCardSlides(card) {
    const holder = card.querySelector(".project-slides");
    if (!holder || holder.querySelector("iframe")) return;
    const url = holder.dataset.embed;
    const title = holder.dataset.title || "Slides";
    if (!url) return;
    holder.innerHTML = `<iframe src="${url}" title="${title} slides" loading="lazy" allowfullscreen="allowfullscreen" allow="fullscreen"></iframe>`;
}

function unloadCardSlides(card) {
    const holder = card.querySelector(".project-slides");
    if (holder) holder.innerHTML = "";
}

function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    grid.innerHTML = "";

    visibleProjects().forEach(p => {
        const card = document.createElement("article");
        card.className = "project-card fade-in";
        card.dataset.category = p.category;
        card.dataset.id = p.id;

        const thumb = cardMediaHtml(p);

        const liveLinks = liveProjectLinks(p);
        const previewBtn = pdfPreviewButtons(p, liveLinks);

        const playBtn = p.itchEmbed
            ? `<button class="project-link solid project-preview-btn" data-embed="${p.itchEmbed}" data-title="${p.title}" data-type="game">
                   <i class="fas fa-play"></i> Play in Browser
               </button>`
            : "";

        const slidesBtn = p.slidesEmbed
            ? `<button class="project-link ghost project-preview-btn" data-embed="${p.slidesEmbed}" data-title="${p.title}" data-type="slides">
                   <i class="fas fa-expand"></i> Larger view
               </button>`
            : "";

        const linksHtml = liveLinks.map(l =>
            `<a href="${l.url}" class="project-link ${l.style}" ${(l.url.startsWith("http") || l.url.endsWith(".pdf")) ? 'target="_blank" rel="noopener"' : ''}>
                <i class="fas ${l.icon}"></i> ${l.text}
            </a>`
        ).join("") + previewBtn + playBtn + slidesBtn;

        const slidesHolder = p.slidesEmbed
            ? `<div class="project-slides" data-embed="${p.slidesEmbed}" data-title="${p.title}"></div>`
            : "";

        const soonBadge = p.comingSoon ? `<span class="project-soon">Coming soon</span>` : "";
        const items = collectionItems(p);
        const isCollection = items.length > 0;
        const yearMeta = p.yearLabel || p.year;
        const countHint = isCollection
            ? `<p class="collection-count">${items.length} ${p.itemNoun || "items"}</p>`
            : "";
        const quickPlay = isCollection ? quickPlayButtonHtml(p) : "";
        const linksBlock = isCollection
            ? ""
            : `<div class="project-links" style="display: none;">${linksHtml}</div>`;

        if (isCollection) {
            card.classList.add("collection-card");
            card.dataset.collectionEmoji = p.emoji || CATEGORY_EMOJI[p.category] || "⚡";
        }

        card.innerHTML = `
            <div class="project-media">${thumb}${soonBadge}</div>
            <div class="project-body">
                <p class="project-category">${p.category.replace("-", " ")} &middot; ${yearMeta}</p>
                <h3 class="project-title">${p.title}</h3>
                <p class="project-desc">${p.description}</p>
                ${countHint}
                ${quickPlay}
                ${isCollection ? collectionNavHtml(p) : roleBlockHtml(p)}
                ${p.summary ? `<p class="project-summary">${p.summary}</p>` : ""}
                ${isCollection ? "" : slidesHolder}
                ${linksBlock}
                <span class="project-collapse-hint">Click to collapse</span>
            </div>`;

        if (isCollection) bindCollectionNav(card, p);

        grid.appendChild(card);

        card.addEventListener("click", (e) => {
            const previewBtn = e.target.closest(".project-preview-btn");
            if (previewBtn) {
                e.stopPropagation();
                window.openEmbedModal(previewBtn.dataset.embed, previewBtn.dataset.title, previewBtn.dataset.type);
                return;
            }

            const quickPlayBtn = e.target.closest(".mix-quick-play");
            if (quickPlayBtn) {
                e.stopPropagation();
                playItemInDock(collectionQuickPlayItem(p));
                return;
            }

            if (e.target.closest(".project-link")) return;
            if (e.target.closest(".project-slides")) return;
            if (e.target.closest(".collection-nav")) return;
            if (e.target.closest(".collection-pane")) return;

            const isExpanded = card.classList.contains("expanded");

            // Collapse any other expanded card first
            document.querySelectorAll(".project-card.expanded").forEach(collapseCardChrome);

            if (!isExpanded) {
                // Only consider visible (non-hidden) cards for column calculation
                const gridEl   = card.parentElement;
                const allCards = Array.from(gridEl.querySelectorAll(".project-card:not(.card-hidden)"));
                const colCount = getComputedStyle(gridEl).gridTemplateColumns.split(" ").length;

                if (colCount > 1) {
                    const cardIndex = allCards.indexOf(card);
                    const colIndex  = cardIndex % colCount;
                    const isLastCol = colIndex === colCount - 1;

                    if (isLastCol) {
                        // Pin the row explicitly so the card doesn't drift to the next
                        // row when its column start shifts left (CSS Grid would otherwise
                        // look for the next available slot at those columns).
                        const rowIndex = Math.floor(cardIndex / colCount) + 1;
                        card.style.gridColumn = `${colCount - 1} / span 2`;
                        card.style.gridRow    = `${rowIndex}`;
                    } else {
                        card.style.gridColumn = "span 2";
                    }
                }

                card.classList.add("expanded");
                const topLinks = card.querySelector(":scope > .project-body > .project-links");
                if (topLinks && topLinks.innerHTML.trim()) topLinks.style.display = "flex";
                if (isCollection) {
                    let startIndex = 0;
                    if (nowPlaying.itemId) {
                        const playing = items.findIndex(item => item.id === nowPlaying.itemId);
                        if (playing >= 0) startIndex = playing;
                    }
                    showCollectionItem(card, p, startIndex);
                }
                loadCardSlides(card);
                card.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        });
    });

    initFadeIn();
}

function filterProjects(filter) {
    // Collapse any expanded card before filtering
    document.querySelectorAll(".project-card.expanded").forEach(collapseCardChrome);

    document.querySelectorAll(".project-card").forEach(card => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("card-hidden", !matches);
    });
}

function initProjectFilters() {
    const publishedCats = new Set(visibleProjects().map(p => p.category));
    const tabs = document.querySelectorAll(".filter-tab");
    tabs.forEach(tab => {
        const filter = tab.dataset.filter;
        if (filter !== "all" && !publishedCats.has(filter)) {
            tab.hidden = true;
            return;
        }
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            filterProjects(tab.dataset.filter);
        });
    });
}

// ── THEME TOGGLE ─────────────────────────────────────────
function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;

    const icon = btn.querySelector("i");

    function applyTheme(theme) {
        document.documentElement.dataset.theme = theme;
        icon.className = theme === "light" ? "fas fa-moon" : "fas fa-sun";
        btn.setAttribute("aria-label", theme === "light" ? "Switch to dark mode" : "Switch to light mode");
    }

    // Restore saved preference, defaulting to dark
    const saved = localStorage.getItem("theme") || "dark";
    applyTheme(saved);

    btn.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
        localStorage.setItem("theme", next);
        applyTheme(next);
    });
}

// ── PROJECT DETAIL MODAL ──────────────────────────────────
function initProjectModal() {
    const modal    = document.getElementById("project-modal");
    const backdrop = modal.querySelector(".project-modal-backdrop");
    const closeBtn = document.getElementById("project-modal-close");
    const thumbEl  = document.getElementById("project-modal-thumb");
    const metaEl   = document.getElementById("project-modal-meta");
    const titleEl  = document.getElementById("project-modal-title");
    const descEl   = document.getElementById("project-modal-desc");
    const summaryEl= document.getElementById("project-modal-summary");
    const linksEl  = document.getElementById("project-modal-links");
    if (!modal) return;

    window.openProjectModal = function(p) {
        thumbEl.textContent = p.emoji || CATEGORY_EMOJI[p.category] || "⚡";
        metaEl.textContent  = `${p.category.replace("-", " ")} · ${p.year}`;
        titleEl.textContent = p.title;
        descEl.textContent  = p.description;
        summaryEl.innerHTML = roleBlockHtml(p) + (p.summary ? `<p class="project-summary">${p.summary}</p>` : "");

        const liveLinks = liveProjectLinks(p);
        const previewBtn = pdfPreviewButtons(p, liveLinks);
        const playBtn = p.itchEmbed
            ? `<button class="project-link solid project-preview-btn" data-embed="${p.itchEmbed}" data-title="${p.title}" data-type="game">
                   <i class="fas fa-play"></i> Play in Browser
               </button>`
            : "";
        const slidesBtn = p.slidesEmbed
            ? `<button class="project-link ghost project-preview-btn" data-embed="${p.slidesEmbed}" data-title="${p.title}" data-type="slides">
                   <i class="fas fa-expand"></i> Larger view
               </button>`
            : "";
        linksEl.innerHTML = liveLinks.map(l =>
            `<a href="${l.url}" class="project-link ${l.style}" ${(l.url.startsWith("http") || l.url.endsWith(".pdf")) ? 'target="_blank" rel="noopener"' : ''}>
                <i class="fas ${l.icon}"></i> ${l.text}
            </a>`
        ).join("") + previewBtn + playBtn + slidesBtn;

        // Wire up preview/play buttons inside the detail modal
        linksEl.querySelectorAll(".project-preview-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                window.openEmbedModal(btn.dataset.embed, btn.dataset.title, btn.dataset.type);
            });
        });

        modal.hidden = false;
        document.body.style.overflow = "hidden";
        closeBtn.focus();
    };

    function closeModal() {
        modal.hidden = true;
        document.body.style.overflow = "";
    }

    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.hidden) closeModal();
    });
}

// ── EMBED MODAL (PDFs + Itch.io games) ────────────────────
function initPdfModal() {
    const modal     = document.getElementById("pdf-modal");
    const container = modal.querySelector(".pdf-modal-container");
    const frame     = document.getElementById("pdf-modal-frame");
    const title     = document.getElementById("pdf-modal-title");
    const closeBtn  = document.getElementById("pdf-modal-close");
    const backdrop  = modal.querySelector(".pdf-modal-backdrop");
    if (!modal) return;

    window.openEmbedModal = function(url, label, type) {
        title.textContent = label || "Preview";
        frame.src = url;
        // Games get more vertical space than documents
        container.dataset.type = type || "pdf";
        modal.hidden = false;
        document.body.style.overflow = "hidden";
        closeBtn.focus();
    };

    // Keep old name working just in case
    window.openPdfModal = (url, label) => window.openEmbedModal(url, label, "pdf");

    function closeModal() {
        modal.hidden = true;
        frame.src = "";
        document.body.style.overflow = "";
        delete container.dataset.type;
    }

    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.hidden) closeModal();
    });

    document.querySelectorAll(".hero-btns .project-preview-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            window.openEmbedModal(btn.dataset.embed, btn.dataset.title, btn.dataset.type);
        });
    });
}

// ── FOOTER YEAR ───────────────────────────────────────────
function setYear() {
    const el = document.getElementById("footer-year");
    if (el) el.textContent = new Date().getFullYear();
}

function burstConfetti(anchor) {
    const canvas = document.createElement("canvas");
    canvas.className = "confetti-layer";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const rect = anchor.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 3;

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ["#00b4d8", "#90e0ef", "#caf0f8", "#ffffff", "#ffd166", "#ef476f"];
    const pieces = Array.from({ length: 96 }, () => ({
        x: originX,
        y: originY,
        vx: (Math.random() - 0.5) * 16,
        vy: Math.random() * -13 - 3,
        w: 5 + Math.random() * 6,
        h: 7 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.35,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
    }));

    const started = performance.now();
    function frame(now) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        pieces.forEach(p => {
            p.vy += 0.2;
            p.x += p.vx;
            p.y += p.vy;
            p.rot += p.vr;
            p.life -= 0.011;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        });
        if (now - started < 1700) requestAnimationFrame(frame);
        else canvas.remove();
    }
    requestAnimationFrame(frame);
}

function initSkillCards() {
    const grid = document.querySelector(".skills-icons-grid");
    if (!grid) return;
    const getCards = () => Array.from(grid.querySelectorAll(".skill-group"));
    let shuffling = false;

    const wait = (ms) => new Promise(resolve => window.setTimeout(resolve, ms));

    const shuffleOrder = (items) => {
        const next = [...items];
        for (let i = next.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [next[i], next[j]] = [next[j], next[i]];
        }
        return next;
    };

    const pilePose = (card, i, total, gridRect) => {
        const rect = card.getBoundingClientRect();
        const cx = gridRect.left + gridRect.width / 2;
        const cy = gridRect.top + gridRect.height / 2;
        const mid = (total - 1) / 2;
        return {
            dx: cx - (rect.left + rect.width / 2) + (i - mid) * 5,
            dy: cy - (rect.top + rect.height / 2),
            rot: (i - mid) * 7
        };
    };

    const moveCard = (card, transform, transition) => {
        card.style.transition = transition;
        card.style.transform = transform;
    };

    const clearCardMotion = (card) => {
        card.style.transition = "";
        card.style.transform = "";
        card.style.zIndex = "";
    };

    const reorderCards = (cards) => {
        const order = shuffleOrder(cards);
        order.forEach(card => grid.appendChild(card));
        return order;
    };

    const turnFaceDown = (cards) => {
        cards.forEach(card => {
            card.classList.remove("is-flipped");
            card.setAttribute("aria-expanded", "false");
        });
    };

    async function playShuffle(cards) {
        shuffling = true;
        grid.classList.add("is-shuffling");
        try {
        const gridRect = grid.getBoundingClientRect();
        const poses = cards.map((card, i) => pilePose(card, i, cards.length, gridRect));
        const gatherMs = 420;
        const stagger = 40;

        cards.forEach((card, i) => {
            const pose = poses[i];
            card.style.zIndex = String(20 + i);
            moveCard(
                card,
                `translate(${pose.dx}px, ${pose.dy}px) rotate(${pose.rot}deg) scale(0.94)`,
                `transform ${gatherMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${i * stagger}ms`
            );
        });
        await wait(gatherMs + cards.length * stagger);

        cards.forEach(card => card.classList.add("is-flipping"));
        await wait(200);
        turnFaceDown(cards);
        cards.forEach(card => card.classList.remove("is-flipping"));
        await wait(200);

        for (let pass = 0; pass < 2; pass++) {
            cards.forEach((card, i) => {
                const pose = poses[i];
                const dir = i % 2 === 0 ? -1 : 1;
                card.style.zIndex = String(20 + (dir > 0 ? i : 10 + i));
                moveCard(
                    card,
                    `translate(${pose.dx + dir * 78}px, ${pose.dy - 10}px) rotate(${dir * 16}deg) scale(0.94)`,
                    "transform 0.2s ease"
                );
            });
            await wait(210);
            cards.forEach((card, i) => {
                const pose = poses[i];
                moveCard(
                    card,
                    `translate(${pose.dx}px, ${pose.dy}px) rotate(${pose.rot}deg) scale(0.94)`,
                    "transform 0.2s ease"
                );
            });
            await wait(220);
        }

        const visual = new Map(cards.map(card => [card, card.getBoundingClientRect()]));
        const order = reorderCards(cards);
        order.forEach((card, i) => {
            const first = visual.get(card);
            card.style.transition = "none";
            card.style.transform = "none";
            const last = card.getBoundingClientRect();
            card.style.zIndex = String(30 + i);
            card.style.transform = `translate(${first.left - last.left}px, ${first.top - last.top}px) rotate(${poses[cards.indexOf(card)].rot}deg) scale(0.94)`;
        });
        void grid.offsetWidth;
        order.forEach((card, i) => {
            moveCard(card, "translate(0px, 0px) rotate(0deg) scale(1)", `transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${i * 55}ms`);
        });
        await wait(560 + order.length * 55);

        getCards().forEach(clearCardMotion);
        } finally {
            grid.classList.remove("is-shuffling");
            shuffling = false;
        }
    }

    function maybeShuffle() {
        if (shuffling) return;
        const cards = getCards();
        if (!cards.length || !cards.every(card => card.classList.contains("is-flipped"))) return;

        const start = () => {
            if (shuffling) return;
            const ready = getCards();
            if (!ready.every(card => card.classList.contains("is-flipped"))) return;
            if (ready.some(card => card.classList.contains("is-flipping"))) {
                window.setTimeout(start, 50);
                return;
            }
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                reorderCards(ready);
                turnFaceDown(ready);
                return;
            }
            playShuffle(ready);
        };

        window.setTimeout(start, 380);
    }

    getCards().forEach(card => {
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "button");
        card.setAttribute("aria-expanded", "false");
        const title = card.querySelector(".skill-group-title");
        if (title) card.setAttribute("aria-label", `${title.textContent.trim()} skill card`);
        const inner = card.querySelector(".skill-card-inner");

        const swapFace = () => {
            const on = card.classList.toggle("is-flipped");
            card.setAttribute("aria-expanded", String(on));
            if (on) maybeShuffle();
        };

        const toggle = () => {
            if (shuffling || card.classList.contains("is-flipping")) return;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                swapFace();
                return;
            }
            card.classList.add("is-flipping");
            let settled = false;
            const finish = (e) => {
                if (settled) return;
                if (e instanceof Event && (e.target !== inner || e.propertyName !== "transform")) return;
                settled = true;
                inner.removeEventListener("transitionend", finish);
                swapFace();
                card.classList.remove("is-flipping");
            };
            inner.addEventListener("transitionend", finish);
            window.setTimeout(finish, 260);
        };

        card.addEventListener("click", toggle);
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggle();
            }
        });
    });
}

function initTagQuest() {
    const cloud = document.querySelector(".about-skills-summary .tag-cloud");
    if (!cloud) return;
    const tags = Array.from(cloud.querySelectorAll(".tag"));
    const seen = new Set();
    let locked = false;

    function quickResetHighlights() {
        tags.forEach(tag => {
            const style = getComputedStyle(tag);
            tag.style.transition = "none";
            tag.style.backgroundColor = style.backgroundColor;
            tag.style.color = style.color;
        });
        void cloud.offsetWidth;
        cloud.classList.add("is-resetting");
        tags.forEach(tag => {
            tag.style.transition = "background-color 0.3s ease, color 0.3s ease";
            tag.style.backgroundColor = "";
            tag.style.color = "";
        });
        window.setTimeout(() => {
            tags.forEach(tag => {
                tag.style.transition = "";
                tag.style.backgroundColor = "";
                tag.style.color = "";
            });
            cloud.classList.remove("is-resetting");
            seen.clear();
            locked = false;
        }, 320);
    }

    tags.forEach(tag => {
        tag.addEventListener("pointerenter", () => {
            if (locked) return;
            seen.add(tag);
            if (seen.size === tags.length) {
                locked = true;
                const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                window.setTimeout(() => {
                    if (!reduceMotion) burstConfetti(cloud);
                    quickResetHighlights();
                }, 280);
            }
        });
    });
}

function initHeroPhotoMods() {
    const photo = document.querySelector(".hero-photo");
    if (!photo) return;
    const letters = ["a", "b", "c", "d", "e", "f"];
    const labels = {
        sunglasses: ["original", "round gold", "cyan frames"],
        shirt: ["original", "knicks blue", "knicks orange"],
        jar: ["original", "dice", "basketballs"],
        headphones: ["none", "khaki", "gold"]
    };

    document.querySelectorAll(".photo-mod").forEach(btn => {
        const mod = btn.dataset.mod;
        if (!mod || !labels[mod]) return;
        const names = labels[mod];
        const states = names.map((_, i) => i === 0 ? "0" : letters[i - 1]);

        const setState = (state) => {
            btn.dataset.state = state;
            photo.dataset[mod] = state;
            const dotsWrap = btn.querySelector(".photo-mod-dots");
            if (dotsWrap && dotsWrap.children.length !== names.length) {
                dotsWrap.innerHTML = names.map(() => "<span></span>").join("");
            }
            const dots = btn.querySelectorAll(".photo-mod-dots span");
            const index = Math.max(0, states.indexOf(state));
            dots.forEach((dot, i) => dot.classList.toggle("is-on", i === index));
            btn.setAttribute("aria-label", `${mod}: ${names[index]}. Click to change.`);
        };

        setState(btn.dataset.state || "0");
        btn.addEventListener("click", () => {
            const fromState = btn.dataset.state || "0";
            const current = states.indexOf(fromState);
            const toState = states[(current + 1) % states.length];
            setState(toState);
            if (mod === "headphones") syncHeadphonesAudio(fromState, toState);
        });
    });
}

function initExperienceDice() {
    const faces = [
        "fa-dice-one",
        "fa-dice-two",
        "fa-dice-three",
        "fa-dice-four",
        "fa-dice-five",
        "fa-dice-six"
    ];
    const labels = ["one", "two", "three", "four", "five", "six"];

    document.querySelectorAll(".timeline-dot").forEach((btn, index) => {
        const icon = btn.querySelector("i");
        if (!icon) return;
        const bullets = Array.from(btn.closest(".timeline-item")?.querySelectorAll(".timeline-bullets li") || []);
        let face = index % faces.length;
        let highlighted = -1;
        icon.classList.remove(...faces);
        icon.classList.add(faces[face]);
        btn.setAttribute("aria-label", `Die showing ${labels[face]}. Click to roll.`);

        const highlightBullet = (faceIndex) => {
            if (!bullets.length) return;
            let target = faceIndex % bullets.length;
            if (bullets.length > 1 && target === highlighted) {
                target = (target + 1) % bullets.length;
            }
            bullets.forEach((item, i) => {
                const on = i === target;
                item.classList.toggle("is-highlighted", on);
                if (on) item.dataset.diceFace = String(faceIndex);
                else delete item.dataset.diceFace;
            });
            highlighted = target;
        };

        btn.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            if (btn.classList.contains("is-rolling")) return;

            let next = face;
            while (next === face) next = Math.floor(Math.random() * faces.length);

            const reveal = () => {
                icon.classList.remove(...faces);
                icon.classList.add(faces[next]);
                face = next;
                btn.setAttribute("aria-label", `Die showing ${labels[face]}. Click to roll.`);
                highlightBullet(face);
            };

            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                reveal();
                return;
            }

            btn.classList.add("is-rolling");
            window.setTimeout(reveal, 250);
            window.setTimeout(() => btn.classList.remove("is-rolling"), 560);
        });
    });
}

// ── INIT ──────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
    setYear();
    initThemeToggle();
    initNavbar();
    initHamburger();
    initNowPlaying();
    renderProjects();
    initProjectFilters();
    initFadeIn();
    initProjectModal();
    initPdfModal();
    initTagQuest();
    initSkillCards();
    initExperienceDice();
    initHeroPhotoMods();
    setTimeout(typeRole, 500);
});
