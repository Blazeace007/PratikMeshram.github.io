// All portfolio content in one place. Paths are relative to the site root.
const A = 'assets/';
const LINKEDIN = 'https://www.linkedin.com/in/pratik-meshram-870180181/';

window.P5 = {
  menu: [
    { id: 'work',       label: 'WORK',        art: A + 'images/home/p5-builder.webp',        cap: 'THE BUILDER', full: true },  // full painted scene
    { id: 'experience', label: 'EXPERIENCE',  art: A + 'images/home/p5-dev1.webp',           cap: 'THE DEVELOPER', full: true,
      alt: A + 'images/home/p5-dev2.webp' },   // real photo, then the painted version
    { id: 'skills',     label: 'TOOLBOX',     art: A + 'images/home/p5-tech3.webp',          cap: 'THE TECHNICIAN', full: true },
    { id: 'design',     label: 'GAME DESIGN', art: A + 'images/home/p5-mag1.webp',           cap: 'THE DESIGNER', full: true,
      alt: A + 'images/home/p5-mag2.webp' },   // real photo, then the painted version
    { id: 'stories',    label: 'STORIES',     art: A + 'images/home/p5-story1.webp',         cap: 'THE STORYTELLER', full: true,
      alt: A + 'images/home/p5-story2.webp' },   // real photo, then the painted version
    { id: 'book',       label: 'THE BOOK',    art: A + 'images/home/mohit-author.webp',      cap: 'THE AUTHOR' },
    { id: 'about',      label: 'ABOUT ME',    art: A + 'images/home/p5-tech1.webp',          cap: 'PRATIK MESHRAM', full: true },
  ],

  games: [
    { title: 'MadMax', type: 'Multiplayer Shooter', status: 'Live · Android', poster: A + 'images/home/madmax-poster.webp', video: A + 'videos/previews/madmax.mp4',
      text: 'A multiplayer shooter with Photon networking, inspired by Mini Militia and built around real-time player interaction.',
      work: 'Multiplayer gameplay, Photon networking, core systems, networked interactions.', tags: ['Unity', 'C#', 'Photon'],
      link: 'https://play.google.com/store/apps/details?id=com.BlazonGmaes.MadMax', cta: 'Google Play ↗' },
    { title: 'Zard', type: '3D Combat Prototype', status: 'Prototype · PC', poster: A + 'images/home/zard-poster.webp', video: A + 'videos/previews/zard.mp4',
      text: 'A 3D combat prototype exploring responsive attacks, combos, AI, hit impact and timing windows.',
      work: 'Combat systems, combo flow, AI, hit impact, parry mechanics.', tags: ['Combat', 'AI', 'Game Feel'],
      link: 'projects/zard.html', cta: 'View project →' },
    { title: 'Ballsy', type: 'Physics Puzzle', status: 'Live · Android', poster: A + 'images/home/ballsy-poster.webp', video: A + 'videos/previews/ballsy.mp4',
      text: 'A physics puzzle game inspired by the pull-and-release feel of Angry Birds.',
      work: 'Physics-driven gameplay, core puzzle interactions, pull-and-release.', tags: ['Physics', 'Level Design', 'Mobile'],
      link: 'https://play.google.com/store/apps/details?id=com.BlazonGames.Ballsy2', cta: 'Google Play ↗' },
    { title: 'Last Laugh', type: '2D Platformer', status: 'Project · PC', poster: A + 'images/home/last-laugh-poster.webp', video: A + 'videos/previews/last-laugh.mp4',
      text: 'A 2D platformer developed as a focused gameplay and systems project.',
      work: 'Gameplay programming, player systems, 2D development.', tags: ['2D', 'Player Systems', 'Level Design'],
      link: 'projects/last-laugh.html', cta: 'View project →' },
    { title: 'Capital Rush', type: 'Mobile Trading Game', status: 'Live · Mobile', poster: A + 'images/home/capital-rush-poster.webp', video: A + 'videos/previews/capital-rush.mp4',
      text: 'A live trading game with real-time buying and selling, in 2D and 3D versions.',
      work: 'Real-time trading, economy, progression, payments, analytics, live ops.', tags: ['PlayFab', 'Firebase', 'Live Ops'],
      link: 'https://play.google.com/store/apps/details?id=com.metronome.capital&hl=en_IN', cta: 'Google Play ↗' },
  ],
  small: [
    { title: 'Train Maths', img: A + 'images/home/p5-side-train.svg', text: 'Math learning game for early grades.', link: 'https://blazeace.itch.io/trainmaths' },
    { title: 'Soroban', img: A + 'images/home/p5-side-soroban.svg', text: 'Digital soroban for mental maths practice.', link: 'https://blazeace.itch.io/soroban' },
    { title: 'SumMaths', img: A + 'images/home/p5-side-sum.svg', text: 'Quick maths exercises with a game-like flow.', link: 'https://blazeace.itch.io/summaths' },
  ],

  jobs: [
    { when: 'Aug 2026 – Present', role: 'Senior AR Game Developer / Level & Combat Designer', org: 'Zunisha Private Limited', where: 'Remote · Australia', now: true,
      text: 'Ultraverse — a connected PC and AR game. FPS gameplay, level and combat design, enemy AI and modular architecture, plus AR spatial scanning and location-based loot.', tags: ['FPS', 'Level Design', 'Enemy AI', 'AR'] },
    { when: 'Nov 2025 – Jul 2026', role: 'Senior Unity Game Developer / Designer', org: 'MunchTechnoZ', where: 'Remote · India',
      text: 'A real-time multiplayer wrestling-inspired arena game and a PC roguelike. Photon Fusion networking, GDDs, asset bundling, SDK and purchase integrations, Steam release prep.', tags: ['Photon Fusion', 'Steam', 'Game Design'] },
    { when: 'May 2023 – Nov 2025', role: 'Senior Unity Game Developer', org: 'Capital Rush', where: 'Remote · Bengaluru',
      text: 'Real-time trading game: multiplayer, PlayFab and Firebase backend, economy and progression design, payments, analytics and live operations.', tags: ['PlayFab', 'Firebase', 'Live Ops'] },
    { when: 'Dec 2022 – May 2023', role: 'Software Engineer', org: 'Woodiewin Technologies', where: 'Remote · Raipur',
      text: 'Led PvP card and casino game projects; rapid prototyping with state machines and SOLID design; Android and iOS releases.', tags: ['Project Lead', 'Prototyping'] },
    { when: 'Oct 2022 – Dec 2022', role: 'Unity WebGL Developer · Freelance', org: 'PakkaProfile', where: 'Remote · Bengaluru',
      text: 'Interview-based WebGL game with speech recognition, a MongoDB backend and web integration.', tags: ['WebGL', 'Web APIs'] },
    { when: 'Jan 2022 – Oct 2022', role: 'Game Programmer / Developer', org: 'WebMobril Technologies', where: 'Indore',
      text: 'Multiple Android and iOS games: Photon multiplayer, REST APIs, Firebase, ads and notifications.', tags: ['Photon', 'Mobile'] },
    { when: 'Jan 2019 – Dec 2021', role: 'Junior Game Developer', org: 'TriOops Private Limited', where: 'Noida',
      text: 'Gameplay, UI and physics for casual and board games in Unity and C#.', tags: ['Unity', 'C#'] },
  ],
  recs: [
    { quote: "I have seen Pratik's growth for 2 years and can definitely say that he does what he does best. He is a great team member to have for his core and hard-working nature as he continues to complete any tasks heading his way!", name: 'Nilesh Sharma', role: 'Senior SDK Developer · managed Pratik directly' },
    { quote: 'Pratik is a rising star in the company. As the game developer, he effortlessly juggles feature implementation, bug-fixing, and research for user adaptability. I strongly recommend him due to his core strengths and hard work nature.', name: 'Yogesh Lakhpatani', role: 'Product Manager · managed Pratik directly' },
  ],
  linkedin: LINKEDIN,

  // '*' marks a core skill
  skills: [
    { name: 'Game Development', items: ['*Unity (6+ years)', '*C# (Advanced)', 'OOP & SOLID', 'Design Patterns', 'State Machines', 'ScriptableObjects', 'Debugging & Profiling', 'Performance Optimization', 'Rapid Prototyping', 'AR/VR', 'Godot', 'Procedural Generation', 'ECS / DOTS', 'GameMaker', 'Data Structures', 'Android Studio', 'Math & Physics'] },
    { name: 'Multiplayer & Backend', items: ['*Photon Fusion 2', 'Netcode for GameObjects', '*PlayFab (Backend, Economy)', '*Firebase (Auth, Storage)', 'REST APIs', 'JSON / Data', 'CloudScript', 'Server APIs'] },
    { name: 'Unity & Production', items: ['AssetBundles & Addressables', 'Unity CCD & DevOps', 'URP & Shaders', 'Sprite Atlases', 'Git & Version Control', 'Analytics', 'Live Operations', 'Optimization'] },
    { name: 'Platforms & Services', items: ['Android (Play Store)', 'iOS (App Store)', 'PC / Steam', 'WebGL / Web Games', 'Payments & IAP', 'Ads & SDK Integrations', 'Database Management'] },
    { name: 'Game Design', items: ['*Systems Design', '*Combat Design', 'Level Design', 'Progression & Economy', 'Game Feel & Feedback', 'Player Psychology', 'Game Balancing', 'Monetization'] },
    { name: 'Content & Storytelling', items: ['*Script Writing', 'Narrative Design', 'YouTube Content (Essays)', 'Game & Anime Analysis', 'Book Writing', 'DaVinci Resolve', 'Photoshop', 'Audio Editing', 'SEO', 'Social Strategy'] },
  ],

  designs: [
    { title: 'Half-Life 2 Level Design', tag: 'Level Design', img: A + 'images/home/gd-half-life-2.webp', link: 'game-design/half-life-2.html', text: 'Eight techniques for guiding players, pacing and storytelling without breaking immersion.' },
    { title: 'Echo Circuit', tag: 'System Design · GDD', img: A + 'images/home/gd-echo-circuit.webp', link: 'game-design/echo-circuit.html', text: 'A puzzle game built on 20-second loops where past actions return as Echoes.' },
    { title: 'Combat Feel Design', tag: 'Combat Design', img: A + 'images/home/gd-combat-feel.webp', link: 'game-design/combat-feel.html', text: 'How hit flash, hit stop, knockback, shake and sound make attacks feel powerful.' },
    { title: 'Peak-End Rule in Games', tag: 'Player Psychology', img: A + 'images/home/gd-peak-end-rule.webp', link: 'game-design/peak-end-rule.html', text: 'Why players judge a game by its strongest moment and its ending.' },
    { title: 'Final Fantasy VII & Camera Design', tag: 'Camera Design', img: A + 'images/home/gd-ff7-camera.webp', link: 'game-design/ff7-camera.html', text: 'How fixed cameras guided attention and gave every area its own identity.' },
    { title: 'Game Design Rules', tag: 'Game Design', img: A + 'images/home/gd-game-design-rules.webp', link: 'game-design/game-design-rules.html', text: 'Four rules for clearer, more readable games and failure that teaches.' },
    { title: 'Tutorial Design Rules', tag: 'UX Design', img: A + 'images/home/gd-tutorial-design.webp', link: 'game-design/tutorial-design.html', text: 'Teaching through play: gradual mechanics, clarity and familiar interactions.' },
  ],

  videos: [
    { title: 'The Art of Parry', img: A + 'images/home/yt-01.webp', link: 'https://www.youtube.com/watch?v=5UZD4K3c3jY&t=2s' },
    { title: 'The 40 Second Rule', img: A + 'images/home/yt-02.webp', link: 'https://www.youtube.com/watch?v=DZqANCWVUKQ&t=55s' },
    { title: 'How Games Make Walking Interesting', img: A + 'images/home/yt-03.webp', link: 'https://www.youtube.com/watch?v=xIN51NkPIk0&t=683s' },
    { title: 'The Power of Time in Games & Anime', img: A + 'images/home/yt-04.webp', link: 'https://www.youtube.com/watch?v=ckfR1rfvNg4&t=221s' },
    { title: 'Why Games Are No Longer Fun', img: A + 'images/home/yt-05.webp', link: 'https://www.youtube.com/watch?v=ejVkWKLg6dY&t=29s' },
  ],
  channel: 'https://www.youtube.com/@BlazeGameTalk007/videos',

  book: {
    title: 'K se Kanha', cover: A + 'images/home/book-k-se-kanha.webp', tagline: 'A mix of psychology and human beauty.',
    text: 'Sanchev, a handsome man, spends his life trying to understand humanity. He is an artist who can make people laugh, make them cry and touch their hearts with his stories. Yet in that very search, he slowly drifts away from it — using people, and women, in every wrong way for his own desires, selfishness and greed.',
    more: 'https://play.google.com/store/books/details?id=TRQFEgAAQBAJ', amazon: 'https://www.amazon.in/dp/9379033222',
    flipkart: 'https://dl.flipkart.com/s/ngP4kONNNN', meta: "Published by Writer's Pocket · 2026",
  },

  about: {
    photo: A + 'images/home/p5-tech1.webp', photoAlt: A + 'images/home/p5-tech2.webp',   // real photo, then the painted version
    text: [
      "I'm a game developer and game designer with 6+ years of making mobile and PC games in Unity and C# — gameplay programming, multiplayer, backend, monetization, live operations and performance.",
      'I came to games from mechanical engineering, pulled by one question: why do some games stay with us? That curiosity still drives my work, from systems and combat feel to level design and player psychology.',
      'Beyond development, I explore game design, storytelling and psychology on my YouTube channel, BlazeGameTalk, and I write fiction — my novel K se Kanha is out now.',
    ],
    services: [
      ['Game development', 'Unity gameplay, multiplayer with Photon Fusion, PlayFab and Firebase backend, SDKs, payments and live ops — for mobile, PC/Steam and web.'],
      ['Game design', 'Systems and combat design, level design, economy and progression, game feel and clear design documents.'],
      ['Writing', 'Game narrative and scripts, video-essay scripts, articles and long-form fiction.'],
      ['Content creation', 'Game and anime analysis videos — research, scripting, voice-over and editing.'],
    ],
    email: 'pratikls007@gmail.com',
    links: [
      ['LinkedIn', LINKEDIN], ['YouTube', 'https://www.youtube.com/@BlazeGameTalk007/videos'], ['GitHub', 'https://github.com/Blazeace007'],
      ['itch.io', 'https://blazeace.itch.io/'], ['Phone', 'tel:+919479052332'], ['Resume ↓', A + 'Pratik_Meshram_Latest_Resume.pdf'],
    ],
  },
};
