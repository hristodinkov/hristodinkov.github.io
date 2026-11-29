
const PROJECTS = [
  {
    slug: "gameengine",                         // page: projects/rawengine.html
    title: "GameEngine",
    subtitle: "Custom C++ / OpenGL game engine",
    image: "img/GameEngine/cubes_noGrid.gif",    // copy the GIFs from your repo's _gifs folder into img/rawengine/
    text: "A game engine built from scratch in C++ and OpenGL, with a Unity-like GameObject and behavior system, SAT collision detection, post-processing and ADS lighting.",
    stats: {
      Type: "School project",                                // WRITE: e.g. "Personal project" or "School project"
      Engine: "Custom (C++ / OpenGL)",
      Year: "2025-2026",                                // WRITE: e.g. "2025-2026"
      Team: "Solo",                                // WRITE: e.g. "Solo"
      Duration: "9 months"                             // WRITE: e.g. "3 months" or "Ongoing"
    },
    did: [
      "Game Object & Transform System","Behaviour System" ,"Camera Movement and Rotation" , "Convex Colision System(SAT)", "Spatial Hash Grid for more colissions", "Scenes and Scene management","ADS lighting" ,"Post-processing" 
    ],
    github: "https://github.com/hristodinkov/GameEngine",                               
    links: []                                 
  }, 
  {
    slug: "dungeon-generator",
    title: "Dungeon Generator",
    subtitle: "Procedural dungeon generation in Unity",
    image: "img/DungeonGenerator/dungeon.gif",
        fit: "cover",
    position: "50% 65%",
    text: "A procedural dungeon generator using Binary Space Partitioning, a room graph, marching squares walls and BFS floor filling.",
    stats: {
      Type: "School project",                                // WRITE: e.g. "Personal project"
      Engine: "Unity",
      Year: "2025",                                // WRITE
      Team: "Solo",                                // WRITE
      Duration: "3 months"                             // WRITE
    },
    did: [
      "Spliting of the rooms", "A room graph to prevent looping inside the dungeon", "marching squares walls", "BFS floor filling", "Dijkstra Pathfinding(in progress)"
    ],
    github: "https://github.com/hristodinkov/DungeonGenerator",
    links: []
  },
  {
    slug: "knucklebones",
    title: "Knucklebones",
    subtitle: "Online multiplayer dice game",
    image: "img/Knucklebones/KnucklebonesShowcase.gif",
    text: "A two-player, turn-based dice game in Unity with a server-authoritative C# console server, using OSC messages over TCP.",
    stats: {
      Type: "School Project/Personal project",                                
      Engine: "Unity + C# console server",
      Year: "2026",                                
      Team: "Solo",                                
      Duration: "2 months"                             
    },
    did: [
      "MVC", "server-authoritative multiplayer architecture","reconection" ,"game rooms","C# server console"  
    ],
    github: "https://github.com/hristodinkov/Knucklebones",                                
    links: [["Gameplay video", "https://youtu.be/gObpI6FQbgk"]]
  },
 
  {
    slug: "dungeon-crawler",
    title: "Dungeon Crawler",
    subtitle: "Design patterns in Unity",
    image: "img/DungeonCrawler/dungeon_enemies.gif",
    text: "My own Unity game, made to explore design patterns: FSM-driven enemies, a global EventBus, ScriptableObject data, Observer and Factory patterns.",
    stats: {
      Type: "Personal project",
      Engine: "Unity",
      Year: "2025",                                
      Team: "Solo",                                
      Duration: "2-3 months"
    },
    did: [
      "FSM-driven enemies", "EventBus", "ScriptableObject data", "Observer patterns","Factory Pattern"
    ],
    github: "https://github.com/hristodinkov/Dungeon_crawler_project",
    links: []
  },
  {
    slug: "minesweeper",
    title: "Minesweeper",
    subtitle: "Internship project at Programista",
    image: "img/minesweeper/Minesweeper-Preview.gif",
    text: "A Minesweeper with an online Firebase database, five difficulties and a custom difficulty, made during my internship in Plovdiv, Bulgaria.",
    stats: {
      Type: "Internship project",
      Engine: "Windows Form application",                            
      Year: "2023",                              
      Team: "3 engineers",                                // WRITE
      Duration: "2 months"                             // WRITE
    },
    did: [
      "Logic of the game", "Connecting the view with the game logic"
    ],
    github: "https://github.com/hristodinkov/Minesweeper",                               
    links: [["Play on itch.io", "https://icaka-xd.itch.io/minesweeper"]]
  },
  {
    slug: "theHemennekersOfAmsveen",
    title: "The Hemennekers of Amsveen",
    subtitle: "A legend from the Twente region",                              
    image: "img/TheHemennekersOfAmsveen/Banner.png",   
    text: "You've heard many stories of the Hémennekes, and you know that they have kidnapped your brother. You have to save him.",  
    stats: {
      Type: "Group project",                                
      Engine: "Unity",
      Year: "2026",                                
      Team: "2 engineers, 2 designers, 3 artists",                                
      Duration: "6 weeks"                             
    },
    did: [
      "Enemy AI", "Enemy FSM", "Hands mechanic (grabing the Hemennekers and throwing them)", "Team Leader", 
    ],
    github: "https://github.com/hristodinkov/The-Hemennekes-of-Aamsveen",                               
    links: [
      ["Trailer", "https://www.youtube.com/watch?v=9zp2X2war_U"],                      
      ["Play on itch.io", "https://solthi.itch.io/the-hemennekes-of-aamsveen"]          
    ]
  }
  // },
  // {
  //   slug: "ski-vr",
  //   title: "Ski VR Simulation (SkiR)",
  //   subtitle: "USTP Sankt Pölten",
  //   image: "img/ski-vr/preview.png",           // WRITE: put a picture or GIF at this path
  //   text: "A ski simulation built to explore VR and AR technologies.",   // WRITE: improve this description when your README is ready
  //   stats: {
  //     Type: "University project",
  //     Engine: "",                              // WRITE
  //     Year: "",                                // WRITE
  //     Team: "",                                // WRITE
  //     Duration: ""                             // WRITE
  //   },
  //   did: [
  //     // WRITE: what YOU did on this project
  //   ],
  //   github: "",                                // WRITE (optional)
  //   links: []
  // }
];

/* ---------------- helpers used by the home page and the project pages ---------------- */
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

// small line icons for the stats (drawn inline, no external files)
const ICONS = {
  Type: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  Engine: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  Year: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  Team: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  Duration: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'
};

// the "Stats" and "Key Responsibilities" columns (returns null if both are empty)
function buildFacts(p) {
  const cols = el("div", "cols");

  const stats = Object.entries(p.stats || {}).filter(([, v]) => v);
  if (stats.length) {
    const col = el("div", "col");
    col.append(el("h4", "", "Stats"));
    const ul = el("ul", "slist");
    stats.forEach(([k, v]) => {
      const li = el("li");
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("aria-hidden", "true");
      svg.innerHTML = ICONS[k] || ICONS.Type;
      li.append(svg, el("span", "", v));
      li.title = k;
      ul.append(li);
    });
    col.append(ul);
    cols.append(col);
  }

  if (p.did && p.did.length) {
    const col = el("div", "col");
    col.append(el("h4", "", "Key Responsibilities"));
    const ul = el("ul", "dlist");
    p.did.forEach(x => ul.append(el("li", "", x)));
    col.append(ul);
    cols.append(col);
  }

  if (!cols.children.length) return null;
  if (cols.children.length === 1) cols.classList.add("one");
  return cols;
}

// buttons for GitHub / trailer / itch.io etc. (links left empty are skipped)
function buildLinks(p) {
  return [...(p.github ? [["GitHub", p.github]] : []), ...(p.links || [])].filter(([, href]) => href);
}



/* =====================================================================
   PROJECT PAGES: README look, stat cards, video player, buttons at the bottom
   (this only runs on the pages inside the "projects" folder)
   ===================================================================== */
function youtubeId(url) {
  const m = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? m[1] : null;
}

// an icon with its size written directly on it, so it can never turn into a huge black picture
function svgIcon(paths, size) {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24");
  s.setAttribute("width", size);
  s.setAttribute("height", size);
  s.setAttribute("fill", "none");
  s.setAttribute("stroke", "currentColor");
  s.setAttribute("stroke-width", "2");
  s.setAttribute("stroke-linecap", "round");
  s.setAttribute("stroke-linejoin", "round");
  s.setAttribute("aria-hidden", "true");
  s.innerHTML = paths;
  return s;
}

function videoBlock(title, src, tall) {
  const block = el("div", "media-block");
  block.append(el("h2", "sec", title));
  const frame = el("div", tall ? "video tall" : "video");
  const f = el("iframe");
  f.src = src; f.title = title; f.loading = "lazy"; f.allowFullscreen = true;
  f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen";
  frame.append(f);
  block.append(frame);
  return block;
}

document.addEventListener("DOMContentLoaded", () => {
  const main = document.querySelector("main.page");
  const back = main && main.querySelector(".back");
  if (!main || !back) return;                                  // not a project page

  const slug = decodeURIComponent(location.pathname.split("/").pop()).replace(/\.html$/, "");
  const p = PROJECTS.find(x => x.slug === slug);

  // 1) put the whole page inside a README box
  const box = el("article", "readme");
  const bar = el("div", "readme-bar");
  bar.append(svgIcon('<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>', 18), el("span", "", "README.md"));
  const body = el("div", "readme-body");
  [...main.children].forEach(c => { if (c !== back) body.append(c); });
  box.append(bar, body);
  main.insertBefore(box, back);

  // 2) buttons (GitHub, itch.io, ...) go to the bottom; YouTube links become players instead
  const row = document.getElementById("plinks");
  if (row) {
    [...row.children].forEach(a => { if (youtubeId(a.href)) a.remove(); });
    if (row.children.length) {
      const sec = el("div", "links-block");
      sec.append(el("h2", "sec", "Links"));
      row.classList.add("big");
      sec.append(row);
      body.append(sec);
    } else {
      row.remove();
    }
  }

  // 3) stats as cards, responsibilities as chips (data comes from projects.js)
  const panel = document.getElementById("panel");
  if (panel && p) {
    const facts = el("div", "facts2");
    const stats = Object.entries(p.stats || {}).filter(([, v]) => v);
    if (stats.length) {
      const grid = el("div", "statgrid");
      stats.forEach(([k, v]) => {
        const card = el("div", "stat");
        const ico = el("span", "ico");
        ico.append(svgIcon(ICONS[k] || ICONS.Type, 22));
        const txt = el("div", "txt");
        txt.append(el("div", "k", k), el("div", "v", v));
        card.append(ico, txt);
        grid.append(card);
      });
      facts.append(grid);
    }
    if (p.did && p.did.length) {
      facts.append(el("h3", "didh", "Key responsibilities"));
      const chips = el("div", "chips");
      p.did.forEach(x => chips.append(el("span", "chip", x)));
      facts.append(chips);
    }
    if (facts.children.length) { panel.replaceChildren(facts); panel.classList.add("facts2-panel"); }
    else panel.remove();
  } else if (panel && !panel.querySelector(".cols")) {
    panel.remove();
  }

  // 4) YouTube links become a video player; "play" becomes a game player
  const blocks = [];
  if (p) {
    (p.links || []).forEach(([label, href]) => {
      const id = youtubeId(href);
      if (id) blocks.push(videoBlock(label || "Video", "https://www.youtube-nocookie.com/embed/" + id));
    });
    if (p.play) blocks.push(videoBlock("Play in your browser", p.play, true));
  }
  const anchor = body.querySelector("#panel") || body.querySelector(".intro");
  blocks.reverse().forEach(b => (anchor ? anchor.after(b) : body.prepend(b)));
});