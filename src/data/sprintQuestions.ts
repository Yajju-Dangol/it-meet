export type RarityId = 'common' | 'rare' | 'super' | 'epic' | 'mythic'

export type SprintAnswer = {
  /** Canonical display title for the answer. */
  name: string
  /** Extra spellings, abbreviations and product names that also count. */
  aliases?: string[]
}

export type SprintPrompt = {
  id: number
  category: string
  prompt: string
  /** One example valid (usually niche) answer shown when a guess is not recognized. */
  hint: string
  answers: Record<RarityId, SprintAnswer[]>
}

export type SprintMatch = {
  answer: SprintAnswer
  tier: RarityId
  /** The canonical title or alias that matched the guess. */
  matchedText: string
  /** True when the guess only matched through the light typo tolerance. */
  typo: boolean
}

export const RARITY_ORDER: RarityId[] = ['common', 'rare', 'super', 'epic', 'mythic']

/**
 * Open-ended "niche answer" prompt bank.
 * Any valid answer in a prompt's lists scores; the rarer the answer tier,
 * the farther the penguin sprints. Every tier carries aliases so matching
 * feels smart, and every prompt has a generous set of entries.
 */
export const SPRINT_PROMPTS: SprintPrompt[] = [
  {
    id: 1,
    category: 'Programming languages',
    prompt: 'Name a programming language.',
    hint: 'Elixir, Haskell or Fortran',
    answers: {
      common: [
        { name: 'Python', aliases: ['python3', 'python 3', 'py'] },
        { name: 'JavaScript', aliases: ['js', 'java script', 'ecmascript'] },
        { name: 'Java' },
        { name: 'C++', aliases: ['cpp', 'c plus plus'] },
        { name: 'C', aliases: ['c language'] },
        { name: 'C#', aliases: ['csharp', 'c sharp'] },
        { name: 'PHP' },
      ],
      rare: [
        { name: 'Ruby' },
        { name: 'Go', aliases: ['golang'] },
        { name: 'TypeScript', aliases: ['ts'] },
        { name: 'Swift' },
        { name: 'Kotlin' },
        { name: 'Rust' },
        { name: 'R' },
      ],
      super: [
        { name: 'Elixir' },
        { name: 'Haskell' },
        { name: 'Scala' },
        { name: 'Dart' },
        { name: 'Lua' },
        { name: 'Perl' },
      ],
      epic: [
        { name: 'Clojure' },
        { name: 'Erlang' },
        { name: 'OCaml', aliases: ['objective caml'] },
        { name: 'Zig' },
        { name: 'Nim' },
        { name: 'Crystal' },
        { name: 'Assembly', aliases: ['asm', 'assembler', 'x86 assembly'] },
        { name: 'Lisp', aliases: ['common lisp'] },
      ],
      mythic: [
        { name: 'Fortran' },
        { name: 'COBOL' },
        { name: 'WebAssembly', aliases: ['wasm', 'web asm'] },
        { name: 'Brainfuck', aliases: ['brainf', 'brainf*ck', 'bf'] },
        { name: 'APL' },
        { name: 'Forth' },
        { name: 'Prolog' },
        { name: 'Malbolge' },
        { name: 'Smalltalk' },
      ],
    },
  },
  {
    id: 2,
    category: 'Web browsers',
    prompt: 'Name a web browser.',
    hint: 'Brave, Lynx or Vivaldi',
    answers: {
      common: [
        { name: 'Chrome', aliases: ['google chrome', 'chrome browser'] },
        { name: 'Safari', aliases: ['apple safari', 'safari browser'] },
        { name: 'Microsoft Edge', aliases: ['edge', 'edge browser', 'ms edge'] },
        {
          name: 'Internet Explorer',
          aliases: ['ie', 'explorer', 'msie', 'internet explorer browser'],
        },
      ],
      rare: [
        { name: 'Firefox', aliases: ['mozilla firefox', 'firefox browser'] },
        { name: 'Opera', aliases: ['opera browser'] },
        { name: 'Samsung Internet', aliases: ['samsung browser'] },
        { name: 'UC Browser', aliases: ['uc'] },
        { name: 'Maxthon', aliases: ['maxthon browser'] },
      ],
      super: [
        { name: 'Brave', aliases: ['brave browser'] },
        { name: 'Vivaldi', aliases: ['vivaldi browser'] },
        { name: 'Arc', aliases: ['arc browser'] },
        { name: 'Tor Browser', aliases: ['tor', 'onion browser'] },
        { name: 'DuckDuckGo Browser', aliases: ['duckduckgo', 'duck duck go', 'ddg'] },
      ],
      epic: [
        { name: 'LibreWolf' },
        { name: 'Waterfox' },
        { name: 'Pale Moon', aliases: ['palemoon'] },
        { name: 'Floorp' },
        { name: 'Midori', aliases: ['midori browser'] },
        { name: 'Falkon' },
      ],
      mythic: [
        { name: 'Lynx', aliases: ['lynx browser'] },
        { name: 'w3m' },
        { name: 'Netscape Navigator', aliases: ['netscape', 'netscape browser'] },
        { name: 'NCSA Mosaic', aliases: ['mosaic', 'mosaic browser'] },
        { name: 'Dillo' },
        { name: 'NetSurf', aliases: ['net surf'] },
        { name: 'Konqueror' },
      ],
    },
  },
  {
    id: 3,
    category: 'File extensions',
    prompt: 'Name a file extension.',
    hint: '.parquet, .webp or .qoi',
    answers: {
      common: [
        { name: '.txt', aliases: ['txt', 'text', 'text file'] },
        { name: '.jpg', aliases: ['jpg', 'jpeg', 'jpeg image'] },
        { name: '.png', aliases: ['png', 'png image'] },
        { name: '.pdf', aliases: ['pdf'] },
        { name: '.mp4', aliases: ['mp4'] },
        { name: '.zip', aliases: ['zip', 'zip file'] },
        { name: '.docx', aliases: ['docx', 'doc', 'word document'] },
        { name: '.exe', aliases: ['exe', 'executable'] },
      ],
      rare: [
        { name: '.gif', aliases: ['gif'] },
        { name: '.mp3', aliases: ['mp3'] },
        { name: '.svg', aliases: ['svg'] },
        { name: '.json', aliases: ['json'] },
        { name: '.html', aliases: ['html', 'htm'] },
        { name: '.csv', aliases: ['csv'] },
        { name: '.md', aliases: ['md', 'markdown'] },
        { name: '.flac', aliases: ['flac'] },
      ],
      super: [
        { name: '.webp', aliases: ['webp'] },
        { name: '.woff2', aliases: ['woff2', 'woff'] },
        { name: '.yaml', aliases: ['yaml', 'yml'] },
        { name: '.toml', aliases: ['toml'] },
        { name: '.webm', aliases: ['webm'] },
        { name: '.parquet', aliases: ['parquet'] },
        { name: '.avif', aliases: ['avif'] },
        { name: '.sqlite', aliases: ['sqlite', 'sqlite3', 'db'] },
      ],
      epic: [
        { name: '.wasm', aliases: ['wasm', 'webassembly'] },
        { name: '.avro', aliases: ['avro'] },
        { name: '.feather', aliases: ['feather'] },
        { name: '.heic', aliases: ['heic', 'heif'] },
        { name: '.zst', aliases: ['zst', 'zstd', 'zstandard'] },
        { name: '.opus', aliases: ['opus'] },
        { name: '.tar', aliases: ['tar', 'tar archive'] },
      ],
      mythic: [
        { name: '.jxl', aliases: ['jxl', 'jpeg xl'] },
        { name: '.qoi', aliases: ['qoi'] },
        { name: '.bpg', aliases: ['bpg'] },
        { name: '.pkl', aliases: ['pkl', 'pickle'] },
        { name: '.h5', aliases: ['h5', 'hdf5'] },
        { name: '.dng', aliases: ['dng', 'digital negative'] },
        { name: '.arw', aliases: ['arw', 'sony raw'] },
      ],
    },
  },
  {
    id: 4,
    category: 'Social & messaging apps',
    prompt: 'Name a social or messaging app.',
    hint: 'Signal, Bluesky or ICQ',
    answers: {
      common: [
        { name: 'WhatsApp', aliases: ['whats app', 'wa'] },
        { name: 'Instagram', aliases: ['insta', 'ig'] },
        { name: 'Facebook', aliases: ['fb', 'facebook app'] },
        { name: 'Messenger', aliases: ['facebook messenger', 'fb messenger'] },
        { name: 'TikTok', aliases: ['tik tok'] },
        { name: 'Snapchat', aliases: ['snap'] },
        { name: 'X', aliases: ['twitter', 'twitter x', 'x app'] },
      ],
      rare: [
        { name: 'Telegram', aliases: ['telegram messenger'] },
        { name: 'Discord', aliases: ['discord app'] },
        { name: 'Reddit', aliases: ['reddit app'] },
        { name: 'LinkedIn', aliases: ['linked in'] },
        { name: 'Pinterest' },
        { name: 'WeChat', aliases: ['we chat'] },
        { name: 'Viber' },
        { name: 'LINE', aliases: ['line app'] },
      ],
      super: [
        { name: 'Signal', aliases: ['signal messenger', 'signal app'] },
        { name: 'Bluesky', aliases: ['bsky'] },
        { name: 'Mastodon' },
        { name: 'Matrix', aliases: ['element', 'element app'] },
        { name: 'Session', aliases: ['session messenger'] },
        { name: 'SimpleX', aliases: ['simplex', 'simplex chat'] },
      ],
      epic: [
        { name: 'Mattermost' },
        { name: 'Zulip' },
        { name: 'Rocket.Chat', aliases: ['rocket chat', 'rocketchat'] },
        { name: 'Delta Chat', aliases: ['delta', 'deltachat'] },
        { name: 'Briar' },
        { name: 'Revolt', aliases: ['revolt chat'] },
      ],
      mythic: [
        { name: 'ICQ' },
        { name: 'AIM', aliases: ['aol instant messenger', 'aol messenger'] },
        { name: 'MSN Messenger', aliases: ['msn', 'windows live messenger'] },
        { name: 'IRC', aliases: ['internet relay chat'] },
        { name: 'XMPP', aliases: ['jabber'] },
        { name: 'BBM', aliases: ['blackberry messenger'] },
        { name: 'Orkut' },
        { name: 'Tox', aliases: ['tox chat'] },
      ],
    },
  },
  {
    id: 5,
    category: 'Computer hardware',
    prompt: 'Name a computer component or peripheral.',
    hint: 'Trackball, Sound Blaster or Stream Deck',
    answers: {
      common: [
        { name: 'Keyboard', aliases: ['keyboard peripheral'] },
        { name: 'Mouse', aliases: ['computer mouse'] },
        { name: 'Monitor', aliases: ['screen', 'display'] },
        { name: 'CPU', aliases: ['processor', 'central processing unit'] },
        { name: 'GPU', aliases: ['graphics card', 'video card', 'graphics processing unit'] },
        { name: 'RAM', aliases: ['memory', 'system memory'] },
        { name: 'Hard Drive', aliases: ['hdd', 'hard disk', 'hard disk drive'] },
        { name: 'Power Supply', aliases: ['psu', 'power supply unit'] },
        { name: 'Printer', aliases: ['inkjet printer'] },
        { name: 'Webcam', aliases: ['web cam'] },
        { name: 'Microphone', aliases: ['mic'] },
        { name: 'Headphones', aliases: ['headset'] },
      ],
      rare: [
        { name: 'SSD', aliases: ['solid state drive'] },
        { name: 'Motherboard', aliases: ['mobo', 'mainboard'] },
        { name: 'Trackpad', aliases: ['touchpad'] },
        { name: 'Joystick' },
        { name: 'Scanner', aliases: ['document scanner'] },
        { name: 'Sound Card', aliases: ['audio card'] },
        { name: 'VR Headset', aliases: ['vr', 'virtual reality headset', 'oculus', 'meta quest'] },
        { name: 'Modem', aliases: ['dial up modem'] },
        { name: 'Touchscreen', aliases: ['touch screen'] },
      ],
      super: [
        { name: 'NVMe Drive', aliases: ['nvme', 'nvme ssd'] },
        { name: 'DAC', aliases: ['digital to analog converter'] },
        { name: 'UPS', aliases: ['uninterruptible power supply'] },
        { name: 'NAS', aliases: ['network attached storage'] },
        { name: 'Trackball', aliases: ['trackball mouse'] },
        { name: 'KVM Switch', aliases: ['kvm'] },
        { name: 'Graphics Tablet', aliases: ['drawing tablet', 'pen tablet'] },
        { name: 'RAID Controller', aliases: ['raid card'] },
      ],
      epic: [
        { name: 'Capture Card', aliases: ['video capture card'] },
        { name: 'Stream Deck', aliases: ['elgato stream deck'] },
        { name: 'MIDI Controller', aliases: ['midi keyboard', 'midi'] },
        { name: 'FPGA', aliases: ['field programmable gate array'] },
        { name: 'NIC', aliases: ['network interface card', 'network card', 'ethernet card'] },
        { name: 'Plotter', aliases: ['pen plotter'] },
      ],
      mythic: [
        { name: 'Floppy Drive', aliases: ['floppy disk', 'floppy', 'floppy drive'] },
        { name: 'Tape Drive', aliases: ['magnetic tape', 'tape drive'] },
        { name: 'Light Pen', aliases: ['lightpen'] },
        { name: 'Punch Card Reader', aliases: ['punch card', 'punched card', 'punch card reader'] },
        { name: 'Sound Blaster', aliases: ['soundblaster', 'creative sound blaster'] },
        { name: 'Bubble Memory', aliases: ['bubble memory device'] },
      ],
    },
  },
  {
    id: 6,
    category: 'Tech companies',
    prompt: 'Name a tech company.',
    hint: 'Bell Labs, NeXT or ASML',
    answers: {
      common: [
        { name: 'Google', aliases: ['google llc'] },
        { name: 'Apple', aliases: ['apple inc'] },
        { name: 'Microsoft', aliases: ['microsoft corporation'] },
        { name: 'Amazon' },
        { name: 'Meta', aliases: ['facebook', 'meta platforms'] },
        { name: 'Samsung', aliases: ['samsung electronics'] },
        { name: 'Sony' },
        { name: 'Intel' },
        { name: 'IBM', aliases: ['international business machines'] },
        { name: 'NVIDIA', aliases: ['nvidia corporation'] },
      ],
      rare: [
        { name: 'Netflix' },
        { name: 'Adobe', aliases: ['adobe systems'] },
        { name: 'Oracle' },
        { name: 'Cisco', aliases: ['cisco systems'] },
        { name: 'OpenAI', aliases: ['open ai'] },
        { name: 'Dell', aliases: ['dell technologies'] },
        { name: 'HP', aliases: ['hewlett packard', 'hpe'] },
        { name: 'Uber' },
        { name: 'Tesla' },
        { name: 'Spotify' },
      ],
      super: [
        { name: 'Anthropic' },
        { name: 'DeepMind', aliases: ['google deepmind'] },
        { name: 'Hugging Face', aliases: ['huggingface'] },
        { name: 'Stripe' },
        { name: 'Cloudflare' },
        { name: 'Vercel' },
        { name: 'Datadog' },
        { name: 'Figma' },
        { name: 'Shopify' },
      ],
      epic: [
        { name: 'ASML' },
        {
          name: 'TSMC',
          aliases: ['taiwan semiconductor', 'taiwan semiconductor manufacturing company'],
        },
        { name: 'Arm', aliases: ['arm holdings'] },
        { name: 'Palantir' },
        { name: 'Mistral AI', aliases: ['mistral'] },
        { name: 'DeepSeek', aliases: ['deep seek'] },
        { name: 'Scale AI', aliases: ['scale'] },
        { name: 'Snowflake', aliases: ['snowflake computing'] },
        { name: 'Xerox', aliases: ['xerox corporation'] },
      ],
      mythic: [
        { name: 'Bell Labs', aliases: ['bell laboratories', 'nokia bell labs'] },
        { name: 'Fairchild Semiconductor', aliases: ['fairchild'] },
        { name: 'Xerox PARC', aliases: ['parc', 'palo alto research center'] },
        { name: 'Sun Microsystems', aliases: ['sun microsystems', 'sun'] },
        {
          name: 'Digital Equipment Corporation',
          aliases: ['dec', 'digital equipment corp', 'digital equipment'],
        },
        { name: 'Silicon Graphics', aliases: ['sgi'] },
        { name: 'NeXT', aliases: ['next computer', 'next inc'] },
        { name: 'Commodore', aliases: ['commodore international', 'commodore 64'] },
        { name: 'Atari' },
      ],
    },
  },
  {
    id: 7,
    category: 'Keyboard shortcuts & keys',
    prompt: 'Name a keyboard shortcut or key.',
    hint: 'AltGr, SysRq or REISUB',
    answers: {
      common: [
        { name: 'Ctrl+C', aliases: ['control c', 'copy'] },
        { name: 'Ctrl+V', aliases: ['control v', 'paste'] },
        { name: 'Ctrl+Z', aliases: ['control z', 'undo'] },
        { name: 'Ctrl+S', aliases: ['control s', 'save'] },
        { name: 'Ctrl+A', aliases: ['control a', 'select all'] },
        { name: 'Enter', aliases: ['return', 'return key'] },
        { name: 'Shift', aliases: ['shift key'] },
        { name: 'Tab', aliases: ['tab key'] },
        { name: 'Spacebar', aliases: ['space bar', 'space', 'space key'] },
        { name: 'Backspace', aliases: ['back space', 'backspace key'] },
        { name: 'Caps Lock', aliases: ['capslock', 'caps lock key'] },
        { name: 'Esc', aliases: ['escape', 'escape key'] },
      ],
      rare: [
        { name: 'Alt+Tab', aliases: ['alt tab'] },
        { name: 'Ctrl+F', aliases: ['control f', 'find'] },
        { name: 'Ctrl+P', aliases: ['control p', 'print'] },
        { name: 'Ctrl+Alt+Delete', aliases: ['ctrl alt del', 'control alt delete'] },
        { name: 'F5', aliases: ['refresh'] },
        { name: 'PrtSc', aliases: ['print screen', 'prtscn', 'printscreen'] },
        { name: 'Windows Key', aliases: ['win key', 'windows key', 'super key'] },
        { name: 'Ctrl+Shift+T', aliases: ['control shift t', 'reopen closed tab'] },
        { name: 'Insert', aliases: ['insert key'] },
        { name: 'Delete', aliases: ['delete key', 'del'] },
        { name: 'F2', aliases: ['rename'] },
      ],
      super: [
        { name: 'Ctrl+Shift+Esc', aliases: ['control shift esc', 'task manager'] },
        { name: 'Alt+F4', aliases: ['alt f4', 'close window'] },
        { name: 'Win+L', aliases: ['windows l', 'lock screen'] },
        { name: 'Win+Shift+S', aliases: ['windows shift s', 'snipping tool'] },
        { name: 'Ctrl+Shift+N', aliases: ['control shift n', 'incognito', 'private window'] },
        { name: 'Ctrl+Shift+I', aliases: ['control shift i', 'devtools', 'inspect element'] },
        { name: 'Ctrl+Shift+P', aliases: ['control shift p', 'command palette'] },
        { name: 'F11', aliases: ['fullscreen'] },
      ],
      epic: [
        { name: 'Ctrl+Alt+F1', aliases: ['control alt f1', 'tty'] },
        { name: 'Alt+SysRq+REISUB', aliases: ['reisub', 'magic sysrq'] },
        { name: 'Win+Ctrl+Shift+B', aliases: ['reset graphics driver'] },
        { name: 'Ctrl+Shift+U', aliases: ['control shift u', 'unicode input'] },
      ],
      mythic: [
        { name: 'Scroll Lock', aliases: ['scrolllock', 'scroll lock key'] },
        { name: 'Pause/Break', aliases: ['pause break', 'pause', 'break key'] },
        { name: 'SysRq', aliases: ['system request', 'sysrq key'] },
        { name: 'Compose Key', aliases: ['compose'] },
        { name: 'AltGr', aliases: ['alt gr', 'altgraph'] },
        { name: 'C-x C-s', aliases: ['emacs save', 'ctrl x ctrl s'] },
        { name: 'Menu Key', aliases: ['context menu key', 'apps key'] },
        { name: 'Hyper Key', aliases: ['hyper'] },
      ],
    },
  },
  {
    id: 8,
    category: 'Operating systems',
    prompt: 'Name an operating system.',
    hint: 'TempleOS, Haiku or Plan 9',
    answers: {
      common: [
        {
          name: 'Windows',
          aliases: ['microsoft windows', 'win', 'windows 11', 'windows 10', 'windows 7'],
        },
        { name: 'macOS', aliases: ['mac os', 'osx', 'os x', 'macos x', 'mac os x'] },
        { name: 'Android', aliases: ['android os'] },
        { name: 'iOS', aliases: ['ios os'] },
        { name: 'Linux', aliases: ['gnu linux'] },
        { name: 'Ubuntu', aliases: ['ubuntu linux'] },
      ],
      rare: [
        { name: 'ChromeOS', aliases: ['chrome os', 'chromium os'] },
        { name: 'Fedora', aliases: ['fedora linux'] },
        { name: 'Debian', aliases: ['debian linux'] },
        { name: 'Arch Linux', aliases: ['arch', 'archlinux'] },
        { name: 'Linux Mint', aliases: ['mint', 'mint linux'] },
        { name: 'Kali Linux', aliases: ['kali'] },
        { name: 'Red Hat Enterprise Linux', aliases: ['red hat', 'rhel'] },
        { name: 'CentOS', aliases: ['centos stream'] },
      ],
      super: [
        { name: 'FreeBSD', aliases: ['free bsd'] },
        { name: 'Manjaro', aliases: ['manjaro linux'] },
        { name: 'Pop!_OS', aliases: ['pop os', 'popos', 'pop os linux'] },
        { name: 'elementary OS', aliases: ['elementary', 'elementaryos'] },
        { name: 'openSUSE', aliases: ['opensuse', 'suse'] },
        { name: 'Gentoo', aliases: ['gentoo linux'] },
        { name: 'NixOS', aliases: ['nix os'] },
        { name: 'Raspberry Pi OS', aliases: ['raspbian', 'raspberry pi os', 'raspberry os'] },
      ],
      epic: [
        { name: 'Haiku', aliases: ['haiku os'] },
        { name: 'ReactOS', aliases: ['react os'] },
        { name: 'Qubes OS', aliases: ['qubes'] },
        { name: 'SerenityOS', aliases: ['serenity os', 'serenity'] },
        { name: 'Void Linux', aliases: ['void'] },
        { name: 'Alpine Linux', aliases: ['alpine'] },
        { name: 'Solus', aliases: ['solus os'] },
        { name: 'MX Linux', aliases: ['mx linux'] },
      ],
      mythic: [
        { name: 'TempleOS', aliases: ['temple os', 'templeos'] },
        { name: 'MenuetOS', aliases: ['menuet os', 'menuet'] },
        { name: 'KolibriOS', aliases: ['kolibri os', 'kolibri'] },
        { name: 'Redox OS', aliases: ['redox'] },
        { name: 'Plan 9', aliases: ['plan9', 'plan 9 from bell labs'] },
        { name: 'MINIX', aliases: ['minix 3'] },
        { name: 'OS/2', aliases: ['os 2', 'os2', 'os 2 warp'] },
        { name: 'BeOS', aliases: ['be os', 'beos'] },
        { name: 'DragonFly BSD', aliases: ['dragonfly bsd', 'dragonfly'] },
        { name: 'GNU Hurd', aliases: ['hurd'] },
      ],
    },
  },
  {
    id: 9,
    category: 'Code editors & IDEs',
    prompt: 'Name a code editor or IDE.',
    hint: 'Helix, Kakoune or TECO',
    answers: {
      common: [
        {
          name: 'VS Code',
          aliases: ['visual studio code', 'vs code', 'vscode', 'vsc', 'vs code editor'],
        },
        { name: 'Visual Studio', aliases: ['vs', 'microsoft visual studio'] },
        { name: 'IntelliJ IDEA', aliases: ['intellij', 'idea', 'intellij idea'] },
        { name: 'PyCharm' },
        { name: 'Sublime Text', aliases: ['sublime', 'sublimetext'] },
        { name: 'Vim', aliases: ['gvim', 'vim editor'] },
        { name: 'Xcode', aliases: ['x code'] },
        { name: 'Eclipse', aliases: ['eclipse ide'] },
        { name: 'Android Studio', aliases: ['android studio ide'] },
        { name: 'Notepad', aliases: ['windows notepad'] },
      ],
      rare: [
        { name: 'NeoVim', aliases: ['nvim', 'neovim'] },
        { name: 'Emacs', aliases: ['gnu emacs'] },
        { name: 'Atom', aliases: ['atom editor'] },
        { name: 'WebStorm' },
        { name: 'CLion' },
        { name: 'GoLand' },
        { name: 'Rider', aliases: ['jetbrains rider', 'rider ide'] },
        { name: 'Nano', aliases: ['gnu nano', 'nano editor'] },
        { name: 'Notepad++', aliases: ['notepad plus plus', 'notepadplusplus', 'npp'] },
        { name: 'Brackets', aliases: ['brackets editor'] },
        { name: 'Geany', aliases: ['geany ide'] },
        { name: 'Kate', aliases: ['kate editor'] },
      ],
      super: [
        { name: 'Helix', aliases: ['helix editor', 'hx'] },
        { name: 'Zed', aliases: ['zed editor'] },
        { name: 'Fleet', aliases: ['jetbrains fleet'] },
        { name: 'Lapce', aliases: ['lapce editor'] },
        { name: 'Micro', aliases: ['micro editor'] },
        { name: 'Cursor', aliases: ['cursor ai', 'cursor editor'] },
        { name: 'Windsurf', aliases: ['windsurf ide'] },
      ],
      epic: [
        { name: 'Kakoune', aliases: ['kak', 'kakoune editor'] },
        { name: 'Light Table', aliases: ['lighttable'] },
        { name: 'TextMate' },
        { name: 'BBEdit' },
        { name: 'Bluefish', aliases: ['bluefish editor'] },
        { name: 'GNOME Builder', aliases: ['gnome builder'] },
        { name: 'Qt Creator', aliases: ['qtcreator', 'qt creator ide'] },
      ],
      mythic: [
        { name: 'TECO', aliases: ['teco editor'] },
        { name: 'Acme', aliases: ['acme editor', 'plan 9 acme'] },
        { name: 'Sam', aliases: ['sam editor'] },
        { name: 'GNU ed', aliases: ['ed', 'ed editor', 'gnu ed'] },
        { name: 'Brief', aliases: ['brief editor'] },
        { name: 'SlickEdit', aliases: ['slick edit', 'slickedit'] },
        { name: 'Epsilon', aliases: ['epsilon editor', 'lugaru epsilon'] },
      ],
    },
  },
]

// Backwards-friendly alias for any code that still refers to the old name.
export const SPRINT_QUESTIONS = SPRINT_PROMPTS

const LEADING_ARTICLE = /^(?:a|an|the)\s+/

/**
 * Normalizes a free-text guess so spelling variations match cleanly:
 * lowercase, trim, strip accents, turn punctuation/hyphens/pluses into spaces,
 * collapse whitespace, and drop a leading article (a, an, the).
 */
export function normalizeGuess(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/\+/g, ' plus ')
    .replace(/#/g, ' sharp ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(LEADING_ARTICLE, '')
    .replace(/\s+/g, ' ')
}

/**
 * True when two normalized strings are at most one edit apart
 * (one insertion, deletion or substitution). Used only for words of 5+ chars.
 */
function withinOneEdit(a: string, b: string): boolean {
  if (a === b) return true
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  let j = 0
  let edits = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++
      j++
      continue
    }
    edits++
    if (edits > 1) return false
    if (a.length > b.length) i++
    else if (b.length > a.length) j++
    else {
      i++
      j++
    }
  }
  if (i < a.length || j < b.length) edits++
  return edits <= 1
}

/**
 * Finds the tiered answer a guess refers to. Exact normalized matches against
 * canonical names and aliases are tried first; then a light typo pass
 * (Levenshtein distance <= 1 for 5+ character words) catches small misspellings.
 */
export function matchSprintAnswer(prompt: SprintPrompt, rawGuess: string): SprintMatch | null {
  const guess = normalizeGuess(rawGuess)
  if (!guess) return null

  for (const tier of RARITY_ORDER) {
    for (const answer of prompt.answers[tier]) {
      const candidates = [answer.name, ...(answer.aliases ?? [])]
      for (const candidate of candidates) {
        if (normalizeGuess(candidate) === guess) {
          return { answer, tier, matchedText: candidate, typo: false }
        }
      }
    }
  }

  if (guess.length < 5) return null

  for (const tier of RARITY_ORDER) {
    for (const answer of prompt.answers[tier]) {
      const candidates = [answer.name, ...(answer.aliases ?? [])]
      for (const candidate of candidates) {
        const normalized = normalizeGuess(candidate)
        if (normalized.length >= 5 && withinOneEdit(guess, normalized)) {
          return { answer, tier, matchedText: candidate, typo: true }
        }
      }
    }
  }

  return null
}
