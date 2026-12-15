export type AppStatus = 'Available' | 'In development' | 'Planning';

interface Image {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type SchemaCategory =
  | 'BusinessApplication'
  | 'MultimediaApplication'
  | 'DeveloperApplication'
  | 'EducationalApplication'
  | 'FinanceApplication'
  | 'GameApplication';

export type CoverGlyph = 'kreds' | 'savenly' | 'relay' | 'ticket' | 'branch' | 'sweep';

/** One capability on the detail page. icon is a Phosphor icon name. */
export interface Feature {
  icon: string;
  title: string;
  body: string;
}

export interface AppEntry {
  slug: string;
  name: string;
  tagline: string;
  /** One plain sentence: what it does for the person using it. */
  summary: string;
  /** Spanish copy for consumers that render in Spanish (the portfolio). */
  es: { tagline: string; summary: string };
  /** Search copy: a plain-words headline for titles, and the schema.org applicationCategory. */
  seo: { headline: string; category: SchemaCategory };
  kind: 'Mac app' | 'Desktop app' | 'Web app' | 'CLI' | 'Web + mobile';
  platforms: string[];
  status: AppStatus;
  /** Brand palette for the hand-designed cover (see components/Cover.astro). */
  brand: { ground: string; ink: string; accent: string; glyph?: CoverGlyph };
  icon?: string;
  /** Present only for OSI-licensed public repos. */
  openSource?: { license: string };
  /** Public repo with a non-OSI license. */
  sourceAvailable?: { license: string };
  links: { label: 'Website' | 'Source' | 'Download'; href: string }[];
  started: string;
  story: string[];
  features: Feature[];
  stack: string[];
  screenshots: Image[];
  featured?: boolean;
}

export const apps: AppEntry[] = [
  {
    slug: 'earshot',
    name: 'Earshot',
    tagline: 'Hear it. Read it. Keep it on your Mac.',
    summary:
      'Records your calls and transcribes them on-device. No cloud, no account, just plain files on your Mac.',
    es: { tagline: 'Escúchalo. Léelo. Guárdalo en tu Mac.', summary: 'Graba tus llamadas y las transcribe en el propio equipo. Sin nube ni cuenta, solo archivos normales en tu Mac.' },
    seo: { headline: 'Private, on-device meeting transcription for Mac', category: 'BusinessApplication' },
    kind: 'Mac app',
    platforms: ['macOS 14.2+', 'Apple silicon'],
    status: 'Available',
    brand: { ground: '#14254a', ink: '#f2f6fb', accent: '#a8e8d8' },
    icon: '/apps/earshot/icon.png',
    openSource: { license: 'MIT' },
    links: [
      { label: 'Download', href: 'https://github.com/isaacismaelx14/earshot/releases/latest' },
      { label: 'Source', href: 'https://github.com/isaacismaelx14/earshot' },
    ],
    started: 'December 2026',
    story: [
      'Most meeting transcribers send your calls to a server and charge a subscription for it. Earshot takes the opposite route: the audio, the speech models and the transcripts all stay on your Mac as plain files you own.',
      'The first release shipped on December 11, 2026, with CI releases and Sparkle auto-updates on day one. A day later, version 0.2 added onboarding, a mini recorder, live language detection and voices you can rename, merge or forget.',
      'It is at 0.2.1 today. Next up is a speaker-split editor for fixing who said what.',
    ],
    features: [
      { icon: 'microphone', title: 'Two clean tracks', body: 'Records your microphone and the other apps on the call separately.' },
      { icon: 'cpu', title: 'Transcribed on-device', body: 'Whisper runs locally. Nothing leaves the machine.' },
      { icon: 'closed-captioning', title: 'Live captions', body: 'Follow along while you record, on macOS 26.' },
      { icon: 'users-three', title: 'Knows who spoke', body: 'Tells speakers apart and remembers voices across meetings.' },
      { icon: 'play-circle', title: 'Replay any line', body: 'Click a line to hear it from the original audio.' },
      { icon: 'terminal-window', title: 'Menu bar and CLI', body: 'Always one click away, with a meet command for scripting.' },
    ],
    stack: ['Swift 6', 'SwiftUI', 'WhisperKit', 'FluidAudio', 'Core Audio taps', 'Sparkle'],
    screenshots: [
      { src: '/apps/earshot/home.png', alt: 'Starting a new recording.', width: 1512, height: 949 },
      { src: '/apps/earshot/live.png', alt: 'Live captions while a call is recording.', width: 1512, height: 949 },
      { src: '/apps/earshot/meeting.png', alt: 'A finished transcript, split by speaker.', width: 1512, height: 949 },
    ],
    featured: true,
  },
  {
    slug: 'pullbox',
    name: 'Pullbox',
    tagline: 'Paste a link. Keep the file.',
    summary:
      'Downloads, converts, compresses and organizes media from links, magnets and torrents. Nothing gets uploaded.',
    es: { tagline: 'Pega un link. Quédate con el archivo.', summary: 'Descarga, convierte, comprime y organiza contenido desde links, magnets y torrents. No se sube nada.' },
    seo: { headline: 'Desktop media downloader for links, magnets and torrents', category: 'MultimediaApplication' },
    kind: 'Desktop app',
    platforms: ['macOS', 'Windows', 'Linux'],
    status: 'Available',
    brand: { ground: '#0b0c0e', ink: '#f4f4f2', accent: '#d4f54a' },
    icon: '/apps/pullbox/icon.png',
    openSource: { license: 'MIT' },
    links: [
      { label: 'Download', href: 'https://github.com/isaacismaelx14/pullbox/releases/latest' },
      { label: 'Source', href: 'https://github.com/isaacismaelx14/pullbox' },
    ],
    started: 'September 2026',
    story: [
      'Pullbox exists to get media onto your own machine and keep it tidy afterwards. Everything runs locally: only the download itself and optional metadata lookups ever touch the network.',
      'The repo started as a scaffold in September 2026. The real app landed in December: one queue for links, magnets and torrents, music metadata, a song or clip picker and onboarding. Releases followed fast, and 0.3 added in-app updates.',
      'Version 0.3.1 is out today for macOS, Windows and Linux.',
    ],
    features: [
      { icon: 'download-simple', title: 'Any link', body: 'YouTube, Instagram, TikTok, X and Pinterest, with format, resolution and time range.' },
      { icon: 'magnet', title: 'Torrents too', body: 'Magnets and torrents share the same queue, with seeding off by default.' },
      { icon: 'music-notes', title: 'A real music library', body: 'Proper file tags, metadata lookups and synced lyrics.' },
      { icon: 'film-strip', title: 'Smaller files', body: 'H.265 compression on the hardware encoder.' },
      { icon: 'folders', title: 'Sorted for you', body: 'Music, Movies, Video, Images and Archives, each in its place.' },
      { icon: 'shield-check', title: 'Verified tools', body: 'Fetches its own yt-dlp and ffmpeg and checks their checksums.' },
    ],
    stack: ['Tauri 2', 'Rust', 'Next.js 16', 'React 19', 'Tailwind 4', 'yt-dlp', 'ffmpeg'],
    screenshots: [
      { src: '/apps/pullbox/01-download.png', alt: 'Paste a link and pick what to keep.', width: 2560, height: 1720 },
      { src: '/apps/pullbox/02-versions.png', alt: 'Choosing between the song and the clip.', width: 2560, height: 1720 },
      { src: '/apps/pullbox/03-music.png', alt: 'The music library with tags and lyrics.', width: 2560, height: 1720 },
    ],
    featured: true,
  },
  {
    slug: 'kreds',
    name: 'Kreds',
    tagline: 'The leaderboard for your engineering team.',
    summary:
      'Turns merged pull requests, reviews and closed issues into a live leaderboard that rewards helping others ship.',
    es: { tagline: 'El leaderboard de tu equipo de ingeniería.', summary: 'Convierte pull requests fusionados, revisiones e issues cerrados en un leaderboard en vivo que premia ayudar a otros a entregar.' },
    seo: { headline: 'Open-source GitHub leaderboard for engineering teams', category: 'DeveloperApplication' },
    kind: 'Web app',
    platforms: ['Web', 'Self-hosted'],
    status: 'In development',
    brand: { ground: '#08090b', ink: '#eceef2', accent: '#5ee9a4', glyph: 'kreds' },
    icon: '/apps/kreds/icon.svg',
    openSource: { license: 'AGPL-3.0' },
    links: [
      { label: 'Website', href: 'https://kreds.sh' },
      { label: 'Source', href: 'https://github.com/zitdevs/kreds' },
    ],
    started: 'August 2026',
    story: [
      'Standups and dashboards rarely show who actually holds a team together. Kreds starts from one opinion: the highest-leverage engineering work is helping other people ship.',
      'It launched publicly on August 21, 2026 as a landing page and an AGPL repo. By November it had an API, a personal dashboard, a public global leaderboard and its own economy, written down as a versioned set of rules.',
      'The app is in active development. Screenshots land with the first app release.',
    ],
    features: [
      { icon: 'git-pull-request', title: 'Points for real work', body: 'Merged PRs, reviews and resolved issues all count.' },
      { icon: 'coins', title: 'KRED', body: 'A currency with a fixed supply and a double-entry ledger.' },
      { icon: 'handshake', title: 'Reviews pay', body: 'Reviewers earn. Self reviews, bot reviews and late reviews do not.' },
      { icon: 'trophy', title: 'Leaderboards', body: 'A live one for your team and a public global one.' },
      { icon: 'github-logo', title: 'Hands off your code', body: 'Reads GitHub events through a GitHub App, nothing more.' },
      { icon: 'hard-drives', title: 'Self-host it', body: 'Runs on Docker. No license key, no phone-home.' },
    ],
    stack: ['NestJS', 'Next.js 16', 'React 19', 'Tailwind 4', 'Postgres', 'Redis', 'Docker'],
    screenshots: [],
    featured: true,
  },
  {
    slug: 'pianuma',
    name: 'Pianuma',
    tagline: 'Piano for everyone.',
    summary:
      'Piano lessons with a 3D keyboard and hands that show which finger plays each note. Plug in a MIDI keyboard and it checks what you play.',
    es: { tagline: 'Piano para todos.', summary: 'Clases de piano con un teclado 3D y manos que muestran qué dedo toca cada nota. Con un teclado MIDI conectado, revisa lo que tocas.' },
    seo: { headline: 'Learn piano online with a 3D keyboard and MIDI feedback', category: 'EducationalApplication' },
    kind: 'Web app',
    platforms: ['Web', 'MIDI on Chrome and Edge'],
    status: 'Available',
    brand: { ground: '#121418', ink: '#fbfbfa', accent: '#f2f3f0' },
    icon: '/apps/pianuma/icon.svg',
    links: [{ label: 'Website', href: 'https://learn.pianuma.com' }],
    started: 'December 2026',
    story: [
      'The idea fits in its tagline: piano for everyone. You open a browser, sit at any keyboard and start, no teacher or account needed.',
      'It began as a single reconstructed class with 3D hands on a keyboard. In December 2026 it grew into a full course: a learning path, a lesson library written in Markdown and ABC notation, and a practice plan that fits the time you have each day.',
      'Since then it has learned to listen. It checks your playing over MIDI or the microphone, shapes the 3D keyboard after your own, and now walks through a twelve-week cycle of lessons. You can practice without an account, and signing in keeps your progress across devices.',
    ],
    features: [
      { icon: 'hand-pointing', title: 'See every finger', body: 'A 3D keyboard with hands that show which finger plays each note.' },
      { icon: 'microphone', title: 'It listens', body: 'Checks what you play through a MIDI keyboard or the microphone.' },
      { icon: 'path', title: 'Your own path', body: 'Adapts to where you start and how long you can practice each day.' },
      { icon: 'music-notes-simple', title: 'Real scores', body: 'From your first notes to playing with both hands.' },
      { icon: 'vinyl-record', title: 'Compare takes', body: 'Record two takes and hear the difference.' },
      { icon: 'translate', title: 'No account needed', body: 'Sign in only to sync progress. In English and Spanish.' },
    ],
    stack: ['React', 'Vite', 'Three.js', 'Web MIDI', 'Bun', 'Hono', 'Postgres', 'Railway'],
    screenshots: [
      { src: '/apps/pianuma/home.png', alt: 'The home screen with a playable keyboard and a lesson from each level.', width: 1512, height: 949 },
    ],
    featured: true,
  },
  {
    slug: 'savenly',
    name: 'Savenly',
    tagline: 'Your money, with direction.',
    summary: 'Budgets, bills, debts and savings goals in one place, without linking a bank account.',
    es: { tagline: 'Tu dinero, con dirección.', summary: 'Presupuestos, facturas, deudas y metas de ahorro en un solo lugar, sin conectar una cuenta bancaria.' },
    seo: { headline: 'Personal finance app for budgets, bills, debts and savings', category: 'FinanceApplication' },
    kind: 'Web app',
    platforms: ['Web', 'Mobile web'],
    status: 'In development',
    brand: { ground: '#142d24', ink: '#f7f8f5', accent: '#a8e6b5', glyph: 'savenly' },
    icon: '/apps/savenly/icon.svg',
    links: [{ label: 'Website', href: 'https://savenly.com' }],
    started: 'February 2026',
    story: [
      'Managing money should not feel like a second job. Savenly is a private budgeting app for Spanish and English speakers: no bank login, no data sales, you stay in control.',
      'Real work started in February 2026 with auth, categories, recurring bills and budgets. By November it handled income in any currency, a mobile-first quick add and a warning when the month is about to fall short.',
      'It is in active development, with an MCP connector so assistants can work with your finances.',
    ],
    features: [
      { icon: 'receipt', title: 'Every expense', body: 'Log expenses and payments by category.' },
      { icon: 'chart-pie-slice', title: 'Budgets that fit', body: 'Monthly budgets, with a recommended one you can apply in one tap.' },
      { icon: 'calendar-check', title: 'Bills on time', body: 'Recurring bills and their payments in one place.' },
      { icon: 'piggy-bank', title: 'Savings goals', body: 'Track each goal and every contribution to it.' },
      { icon: 'credit-card', title: 'Debts, tracked', body: 'Cards and informal debts, with their payments.' },
      { icon: 'currency-circle-dollar', title: 'Any currency', body: 'Income in any currency, with the conversion recorded.' },
    ],
    stack: ['Hono', 'Prisma', 'Postgres', 'React 19', 'Vite', 'Tailwind 4', 'Astro'],
    screenshots: [],
  },
  {
    slug: 'minerelay',
    name: 'MineRelay',
    tagline: 'Sync Minecraft mods. Set up once.',
    summary:
      'Keeps every player on a server with the same Minecraft Java mods, shaders and configs, then opens their launcher.',
    es: { tagline: 'Sincroniza mods de Minecraft. Configúralo una vez.', summary: 'Mantiene a cada jugador de un servidor con los mismos mods, shaders y configuraciones de Minecraft Java, y luego abre su launcher.' },
    seo: { headline: 'Minecraft mod sync for servers and players', category: 'GameApplication' },
    kind: 'Desktop app',
    platforms: ['macOS', 'Windows'],
    status: 'In development',
    brand: { ground: '#101a13', ink: '#eef5ef', accent: '#52c97a', glyph: 'relay' },
    icon: '/apps/minerelay-icon.png',
    sourceAvailable: { license: 'Source-available' },
    links: [{ label: 'Source', href: 'https://github.com/isaacismaelx14/minerelay' }],
    started: 'February 2026',
    story: [
      'Getting a group of friends onto a modded server usually means a shared folder and a lot of "which version do you have?". MineRelay syncs one managed profile to every player instead. It is not a launcher: it prepares the instance and opens the one you already use.',
      'It was built in a two-week sprint between February 28 and March 12, 2026: 175 commits, a launcher, an admin web UI, an API and a server-side mod, each released on its own.',
      'The launcher is at 0.6.3. Microsoft sign-in is the next big piece.',
    ],
    features: [
      { icon: 'arrows-clockwise', title: 'Exact sync', body: 'A lockfile plan to add, remove, update or keep each file, with checksums.' },
      { icon: 'arrow-counter-clockwise', title: 'Safe updates', body: 'Downloads are staged and roll back if anything fails.' },
      { icon: 'rocket-launch', title: 'Your launcher', body: 'Detects the Official, Prism and MultiMC launchers.' },
      { icon: 'browser', title: 'Admin web UI', body: 'Manage server profiles from the browser.' },
      { icon: 'lock-key', title: 'Straight to the server', body: 'A server-lock mod connects players to the right server.' },
    ],
    stack: ['Tauri 2', 'React', 'TypeScript', 'NestJS', 'Prisma', 'Postgres', 'Fabric'],
    screenshots: [],
  },
  {
    slug: 'fiestik',
    name: 'Fiestik',
    tagline: 'Infrastructure for Dominican nightlife.',
    summary:
      'Tickets, door entry and verified age for venues and events, replacing WhatsApp, cash and memory.',
    es: { tagline: 'Infraestructura para la vida nocturna dominicana.', summary: 'Entradas, control de acceso y verificación de edad para locales y eventos, en lugar de WhatsApp, efectivo y memoria.' },
    seo: { headline: 'Event ticketing and door entry for Dominican nightlife', category: 'BusinessApplication' },
    kind: 'Web + mobile',
    platforms: ['Web', 'iOS', 'Android'],
    status: 'In development',
    brand: { ground: '#160d33', ink: '#f5f2ff', accent: '#8f6bff', glyph: 'ticket' },
    icon: '/apps/fiestik/icon.svg',
    links: [{ label: 'Website', href: 'https://fiestik.com' }],
    started: 'July 2026',
    story: [
      'Nightlife in the Dominican Republic runs on WhatsApp, cash and memory. Owners do not know real attendance, who got in free or who keeps coming back, and age checks are a glance at an ID in the dark.',
      'Fiestik started in July 2026 with a pilot plan for Santiago. By September the first wave was built: event pages, card checkout, QR tickets and a business admin. A founder-run pilot event followed on October 3.',
      'October added door sales and a hardened staff scanner. The long-term bet is a verified identity people can reuse across venues.',
    ],
    features: [
      { icon: 'ticket', title: 'Event pages', body: 'Public pages with card checkout and QR tickets.' },
      { icon: 'tag', title: 'Discount links', body: 'Shareable links that apply a discount.' },
      { icon: 'chart-line-up', title: 'Business dashboard', body: 'Orders, refunds, payouts and analytics.' },
      { icon: 'qr-code', title: 'Staff app', body: 'Shift codes and a QR scanner for check-in.' },
      { icon: 'storefront', title: 'Door sales', body: 'Sell at the door, with reports per seller.' },
    ],
    stack: ['Hono', 'Stripe', 'gRPC', 'Postgres', 'Next.js', 'React', 'Expo', 'Astro'],
    screenshots: [],
  },
  {
    slug: 'gpilot',
    name: 'Gpilot',
    tagline: 'Commits and pull requests on autopilot.',
    summary: 'Creates commits and pull requests that follow a structured Git branching workflow.',
    es: { tagline: 'Commits y pull requests en piloto automático.', summary: 'Crea commits y pull requests que siguen un flujo de ramas de Git estructurado.' },
    seo: { headline: 'CLI for commits and pull requests with a Git branching workflow', category: 'DeveloperApplication' },
    kind: 'CLI',
    platforms: ['macOS', 'Windows', 'Linux'],
    status: 'In development',
    brand: { ground: '#1a140b', ink: '#faf5ec', accent: '#e8a54b', glyph: 'branch' },
    links: [],
    started: 'April 2026',
    story: [
      'Every team has a Git workflow, and almost nobody follows it the same way twice. Gpilot encodes the workflow once and then creates the branches, commits and pull requests for you.',
      'It was reset to a fresh 0.1.0 baseline in April 2026, with the branch flow described as config.',
      'The source is private for now.',
    ],
    features: [
      { icon: 'git-commit', title: 'Commit to PR', body: 'gpilot commit, push and publish take you to an open pull request.' },
      { icon: 'git-branch', title: 'Branch flow', body: 'init sets up the branching flow for a repo.' },
      { icon: 'arrow-fat-line-up', title: 'Version bumps', body: 'update-version handles the bump for you.' },
      { icon: 'sign-in', title: 'GitHub sign-in', body: 'Authenticate from the terminal.' },
      { icon: 'arrows-clockwise', title: 'Self-updating', body: 'Keeps itself up to date.' },
    ],
    stack: ['Go', 'Cobra', 'go-github'],
    screenshots: [],
  },
  {
    slug: 'devsweep',
    name: 'Devsweep',
    tagline: 'Reclaim developer disk space, safely.',
    summary:
      'A menu bar app and CLI that find the disk space dev work leaves behind, from stale worktrees to old Node versions, and clean it without risking your work.',
    es: { tagline: 'Recupera espacio de desarrollo, con seguridad.', summary: 'Una app de barra de menú y un CLI que encuentran el espacio que deja el desarrollo, desde worktrees viejos hasta versiones de Node sin uso, y lo limpian sin arriesgar tu trabajo.' },
    seo: { headline: 'Mac menu bar app to safely clean developer disk space', category: 'DeveloperApplication' },
    kind: 'Mac app',
    platforms: ['macOS 26+', 'Apple silicon'],
    status: 'Available',
    brand: { ground: '#0b0f24', ink: '#f2f4fb', accent: '#7d8cff', glyph: 'sweep' },
    icon: '/apps/devsweep/icon.png',
    openSource: { license: 'MIT' },
    links: [
      { label: 'Download', href: 'https://github.com/isaacismaelx14/devsweep/releases/latest' },
      { label: 'Source', href: 'https://github.com/isaacismaelx14/devsweep' },
    ],
    started: 'December 2026',
    story: [
      'Worktrees, node_modules, caches and old toolchains pile up until the disk is full, and deleting them by hand is how you lose uncommitted work. devsweep is built around safety first.',
      'Scanning never changes anything. Cleaning runs a dry run first, re-checks every item right before acting, and uses each tool\u2019s own command, so git worktrees go through git and keep their branches.',
      'It started on December 12, 2026 as a Go CLI. Two days later it had a native menu bar app on top, talking to the CLI only through a documented JSON contract so other platforms can follow.',
      'The first public release, 0.6, shipped that same night: signed builds, a Homebrew formula for the CLI and a cask for the app, and updates through Sparkle and devsweep update. It is at 0.6.1 today.',
    ],
    features: [
      { icon: 'broom', title: 'Finds the junk', body: 'Idle git worktrees, node_modules, tool caches, pnpm stores and unused nvm Node versions.' },
      { icon: 'traffic-signal', title: 'Safe, keep or review', body: 'Each item comes with the evidence behind its verdict: git status, open processes, pins and idle time.' },
      { icon: 'eye', title: 'Dry run first', body: 'Nothing is removed until you review the plan and confirm.' },
      { icon: 'terminal-window', title: 'Native cleanup', body: 'git worktree remove, pnpm store prune, nvm uninstall, npm, uv, brew and Xcode, each with its own command.' },
      { icon: 'hard-drives', title: 'Honest numbers', body: 'Counts space by inode, so hardlinks are not counted twice.' },
      { icon: 'app-window', title: 'Lives in the menu bar', body: 'A native SwiftUI app with Liquid Glass, live progress and notifications.' },
    ],
    stack: ['Go', 'Swift', 'SwiftUI', 'Standard library only'],
    screenshots: [
      { src: '/apps/devsweep/overview.png', alt: 'Reclaimable space by kind, with the largest safe items.', width: 2480, height: 1560 },
      { src: '/apps/devsweep/inspector.png', alt: 'Each worktree with its verdict and the evidence behind it.', width: 2480, height: 1560 },
      { src: '/apps/devsweep/clean.png', alt: 'The dry run shows exactly what each item will run before you confirm.', width: 2480, height: 1560 },
    ],
  },
];
