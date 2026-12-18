export interface RelatedRepo {
  name: string;
  url: string;
  plate: string;
  tagline: string;
  docsUrl?: string;
  docsLabel?: string;
  docsDescription?: string;
}

export interface BlogPost {
  assetId: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  content: string;
  readingTime: number;
  isDraft: boolean;
  relatedRepo?: RelatedRepo;
}

export const blogPosts: BlogPost[] = [
  {
    assetId: 'LAB-002',
    slug: 'arch-linux-hyprland-dotfiles',
    title: "The Complete Guide to Setting Up Xero's Dotfiles on Arch Linux",
    excerpt: 'A deep dive into a modern, aesthetic Hyprland-based Arch Linux development environment, covering directory structure, configuration files, and step-by-step installation.',
    date: '2026-01-18',
    tags: ['arch-linux', 'hyprland', 'dotfiles', 'linux'],
    isDraft: false,
    relatedRepo: {
      name: 'dotfiles',
      url: 'https://github.com/lxrdxe7o/dotfiles',
      plate: '/assets/plates/sticker-dotfiles.png',
      tagline: 'Full Arch Linux + Hyprland + Waybar configuration repository',
    },
    content: `# The Complete Guide to Setting Up Xero's Dotfiles on Arch Linux

Setting up a new Linux environment can be a daunting task, especially when aiming for a polished, efficient, and aesthetically pleasing workflow. This guide walks you through **Xero's Dotfiles**, a comprehensive Hyprland-based configuration for Arch Linux.

This configuration is based on [JaKooLit's Hyprland-Dots](https://github.com/JaKooLit/Hyprland-Dots), featuring custom modifications for improved stability, performance, and a cleaner developer workflow.

---

## What's Included?

| Component          | Application                     |
| :----------------- | :------------------------------ |
| **Window Manager** | Hyprland                        |
| **Terminal**       | Kitty, Ghostty                  |
| **Shell**          | Zsh (Oh-My-Zsh + Powerlevel10k) |
| **Bar**            | Waybar                          |
| **Launcher**       | Rofi (Wayland fork)             |
| **Notifications**  | SwayNC                          |
| **File Manager**   | Thunar                          |
| **Wallpaper**      | swww + wallust                  |
| **Lock Screen**    | Hyprlock                        |
| **Idle Daemon**    | Hypridle                        |
| **Multiplexer**    | Tmux                            |
| **Editor**         | Neovim                          |

---

## Directory Structure

\`\`\`
dotfiles/
├── .config/
│   ├── hypr/            # Hyprland window manager
│   ├── waybar/          # Status bar
│   ├── rofi/            # Application launcher
│   ├── kitty/           # Primary terminal emulator
│   ├── ghostty/         # Alternative terminal
│   ├── swaync/          # Notification center
│   ├── tmux/            # Terminal multiplexer
│   └── ...              # More configs
├── .zshrc               # Zsh configuration
├── .zprofile            # Zsh login profile
└── README.md
\`\`\`

---

## Installation

### Step 1: Install Dependencies

\`\`\`bash
sudo pacman -S --needed hyprland hypridle hyprlock xdg-desktop-portal-hyprland \\
    wl-clipboard cliphist grim slurp swappy pipewire pipewire-pulse wireplumber \\
    pamixer playerctl swaync waybar rofi-wayland jq polkit-gnome \\
    network-manager-applet blueman brightnessctl thunar kitty kvantum qt5ct qt6ct \\
    nwg-look nwg-displays ttf-jetbrains-mono-nerd ttf-meslo-nerd otf-font-awesome \\
    zsh fzf zoxide atuin lsd lazygit tmux neovim papirus-icon-theme stow

# AUR packages
yay -S --needed swww wallust pokemon-colorscripts-git bibata-cursor-theme
\`\`\`

### Step 2: Clone & Apply

\`\`\`bash
git clone https://github.com/lxrdxe7o/dotfiles.git ~/dotfiles
cd ~/dotfiles
stow .
\`\`\`

### Step 3: Configure Zsh

\`\`\`bash
chsh -s $(which zsh)
sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"

# Powerlevel10k
git clone --depth=1 https://github.com/romkatv/powerlevel10k.git \\
    \${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/themes/powerlevel10k

# Plugins
git clone https://github.com/z-shell/F-Sy-H.git \${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/plugins/F-Sy-H
git clone https://github.com/zsh-users/zsh-autosuggestions \${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/plugins/zsh-autosuggestions
\`\`\`

### Step 4: Reboot

\`\`\`bash
reboot
\`\`\`

---

## Essential Keybindings

| Keybinding            | Action                   |
| :-------------------- | :----------------------- |
| \`SUPER + Return\`      | Open Terminal            |
| \`SUPER + Q\`           | Close Window             |
| \`SUPER + D\`           | App Launcher (Rofi)      |
| \`SUPER + E\`           | File Manager             |
| \`SUPER + 1-0\`         | Switch Workspace         |
| \`SUPER + SHIFT + 1-0\` | Move Window to Workspace |
| \`SUPER + SPACE\`       | Toggle Floating Mode     |
| \`SUPER + SHIFT + S\`   | Screenshot (Area)        |
| \`SUPER + W\`           | Wallpaper Selector       |
| \`SUPER + CTRL + L\`    | Lock Screen              |

---

## Troubleshooting

### NVIDIA Users
Add to \`~/.config/hypr/UserConfigs/ENVariables.conf\`:
\`\`\`conf
env = LIBVA_DRIVER_NAME,nvidia
env = __GLX_VENDOR_LIBRARY_NAME,nvidia
env = NVD_BACKEND,direct
\`\`\`

### Audio Issues
\`\`\`bash
systemctl --user restart pipewire pipewire-pulse wireplumber
\`\`\`

Happy ricing!`,
    readingTime: 12
  },
  {
    assetId: 'LAB-001',
    slug: 'my-neovim-setup',
    title: 'KrakenVim: My Pure-Lua NeoVim Setup, Zero to IDE',
    excerpt: 'A tour of KrakenVim — a pure-Lua Neovim IDE with 81 lazy-loaded plugins, 232 keymaps, 14 language servers, DAP debugging for six languages, 15 themes, and a 93.54ms cold boot, fully documented at KrakenVim Press.',
    date: '2026-01-15',
    tags: ['neovim', 'productivity', 'tools', 'lua'],
    isDraft: false,
    relatedRepo: {
      name: 'KrakenVim',
      url: 'https://github.com/lxrdxe7o/KrakenVim',
      plate: '/assets/plates/sticker-neovim.png',
      tagline: 'Pure-Lua Neovim IDE · 81 plugins · 232 keymaps · 93.54ms cold boot',
      docsUrl: 'https://lxrdxe7o.github.io/KrakenVim-Press/',
      docsLabel: 'KrakenVim Press',
      docsDescription: 'Quick start, configuration, languages, keybinds, plugins, themes, performance & troubleshooting',
    },
    content: `# 🐙 KrakenVim: My Pure-Lua NeoVim Setup, Zero to IDE

KrakenVim is my from-scratch Neovim configuration — now documented as a full field manual at **[KrakenVim Underground Press](https://lxrdxe7o.github.io/KrakenVim-Press/)**. It is pure Lua, built on [lazy.nvim](https://github.com/folke/lazy.nvim), and tuned to feel like a complete IDE without giving up Neovim's speed.

The source lives at [github.com/lxrdxe7o/KrakenVim](https://github.com/lxrdxe7o/KrakenVim). For setup walkthroughs, every keymap, and per-domain reference pages, start at the **[documentation site](https://lxrdxe7o.github.io/KrakenVim-Press/)**.

> **Field manual:** [Quick Start](https://lxrdxe7o.github.io/KrakenVim-Press/docs/quick-start) · [Configuration](https://lxrdxe7o.github.io/KrakenVim-Press/docs/configuration) · [Languages](https://lxrdxe7o.github.io/KrakenVim-Press/docs/languages) · [Keybinds](https://lxrdxe7o.github.io/KrakenVim-Press/docs/keybinds) · [Plugins](https://lxrdxe7o.github.io/KrakenVim-Press/docs/plugins) · [Themes & Dashboard](https://lxrdxe7o.github.io/KrakenVim-Press/docs/themes-and-dashboard) · [Performance](https://lxrdxe7o.github.io/KrakenVim-Press/docs/perf) · [Troubleshooting](https://lxrdxe7o.github.io/KrakenVim-Press/docs/troubleshooting)

---

## 📊 At a Glance

| Metric | Value |
| :--- | :--- |
| **Measured cold boot** | **93.54ms** to Snacks dashboard paint |
| **Managed plugins** | **81** across 9 domain files (10 active at first paint) |
| **Keymaps** | **232** verified across 17 clusters |
| **Codebase** | **4,031 Lua LOC**, 0 Vimscript, MIT licensed |
| **LSP** | 14 language servers installed via Mason |
| **Debugging** | 4 debug adapters covering 6 languages |
| **Themes** | 15 configured, roughly 70 variants in the picker |
| **Treesitter** | 35 grammars installed on first launch |
| **Minimum Neovim** | 0.10.0 |

The headline number comes from a cold start to the Snacks dashboard: \`:Lazy\` reports 82 plugins because lazy.nvim includes itself, while 10 of the 81 managed plugins are active at first paint. The other 71 wait for \`InsertEnter\`, commands, filetypes, or key presses.

---

## ⚡ Why Startup Stays Under 100ms

Four levers keep the boot at 93.54ms:

- **Compiled bytecode cache** — \`performance.cache.enabled = true\` lets lazy.nvim load cached chunks.
- **Trimmed runtime** — 10 built-in plugins are disabled: \`gzip\`, \`netrwPlugin\`, \`tarPlugin\`, \`tohtml\`, \`zipPlugin\`, \`tutor\`, \`rplugin\`, \`matchit\`, \`matchparen\`, and \`spellfile\`.
- **One eager theme** — Bamboo loads at startup; the other 13 theme plugins are lazy.
- **Conditional Obsidian setup** — Obsidian loads only when \`~/vaults/personal\` or \`~/vaults/work\` exists.

Profiling tools are documented in the [performance dossier](https://lxrdxe7o.github.io/KrakenVim-Press/docs/perf):

\`\`\`bash
nvim --startuptime /tmp/nvim.log +q
\`\`\`

Then inspect \`:Lazy profile\` and \`:Lazy health\` inside Neovim.

---

## 📦 Requirements

| Requirement | Minimum | Purpose |
| :--- | :--- | :--- |
| **Neovim** | 0.10.0 | Modern Lua APIs |
| **Git** | 2.19+ | Plugin management |
| **Node.js** | 16+ | LSP servers and tooling |
| **Nerd Font** | JetBrainsMono recommended | Icons and glyphs |
| **ripgrep / fd / fzf** | Native binaries on \`PATH\` | Fast picking and search |
| **chafa** | Current version | Dashboard image rendering |
| **lazygit / yazi** | Optional | Git TUI and file manager |

### Install Dependencies

**Arch Linux**

\`\`\`bash
sudo pacman -S neovim git nodejs npm ripgrep fd fzf lazygit yazi chafa make gcc
\`\`\`

**Ubuntu / Debian**

\`\`\`bash
sudo apt install neovim git nodejs npm ripgrep fd-find fzf chafa build-essential
\`\`\`

On Debian-based systems, \`fd-find\` installs the binary as \`fdfind\`; symlink it to \`fd\` on your \`PATH\`. macOS (Homebrew) and Windows (PowerShell) instructions live in the [Quick Start guide](https://lxrdxe7o.github.io/KrakenVim-Press/docs/quick-start).

### Deploy

\`\`\`bash
mv ~/.config/nvim ~/.config/nvim.bak.$(date +%s)
git clone https://github.com/lxrdxe7o/KrakenVim.git ~/.config/nvim
nvim
\`\`\`

The first launch takes 1–2 minutes while lazy.nvim bootstraps plugins, Treesitter installs 35 grammars, and Mason installs its tools. Verify everything with:

\`\`\`vim
:checkhealth krakenvim
:Lazy health
:Mason
:LspInfo
\`\`\`

---

## 🗂️ Architecture

KrakenVim keeps a small, explicit layout:

\`\`\`text
~/.config/nvim/
├── init.lua                    # Leader keys, lazy bootstrap, theme restore
├── ftplugin/java.lua           # Java/jdtls setup
├── img/                        # 5 dashboard images (asuka, calico, cat-pix, eiko, neko-ban2)
├── ascii/headers/              # ASCII dashboard art
└── lua/
    ├── config/
    │   ├── options.lua
    │   ├── keymaps.lua
    │   ├── autocmds.lua
    │   └── colorscheme.lua     # Theme picker + persistence
    ├── plugins/
    │   ├── ai.lua
    │   ├── colorscheme.lua
    │   ├── completion.lua
    │   ├── dap.lua
    │   ├── editor.lua
    │   ├── extras.lua
    │   ├── lsp.lua
    │   ├── tools.lua
    │   └── ui.lua
    ├── utils/img_manager.lua
    └── krakenvim/health.lua    # :checkhealth krakenvim
\`\`\`

lazy.nvim auto-imports the nine domain files in \`lua/plugins/\`. To add your own plugin, drop it into \`lua/plugins/custom.lua\` with an explicit lazy trigger (\`cmd\`, \`event\`, \`ft\`, or \`keys\`) so it does not affect startup. Full option details are in the [configuration dossier](https://lxrdxe7o.github.io/KrakenVim-Press/docs/configuration).

- **Leader:** Space
- **Local leader:** \`,\`
- **Core options:** \`relativenumber\` + \`number\`, 2-space \`expandtab\`, \`ignorecase\` + \`smartcase\`, \`undofile\` (no swap/backup), \`clipboard=unnamedplus\`, \`scrolloff=8\`, \`sidescrolloff=8\`, \`timeoutlen=300\`, \`updatetime=250\`.

---

## 🎨 Dashboard & UI

The UI is built around Snacks for the dashboard, notifier, big-file handling, and smooth scrolling. The dashboard image is rendered through Chafa:

\`\`\`bash
chafa --format=symbols --size=80x20 --colors=full
\`\`\`

Cycle artwork with \`[leader]An\` (next), \`[leader]Ap\` (previous), \`[leader]Ar\` (random), and \`[leader]Ai\` (show name). The last choice is stored in \`.nvim_state/last_image.txt\`. Drop a \`jpg\`, \`jpeg\`, \`png\`, \`gif\`, or \`webp\` into \`img/\`, or set \`header_mode = 'ascii'\` in \`lua/plugins/ui.lua\` to use the ASCII headers instead.

The rest of the shell includes Neo-tree, bufferline, lualine, noice, dressing, which-key, neoscroll, and indent-blankline. Jump back to the dashboard with \`[leader]h\` or \`[leader]Ah\`. See the [Themes & Dashboard dossier](https://lxrdxe7o.github.io/KrakenVim-Press/docs/themes-and-dashboard).

---

## 🧠 Languages: LSP, Formatting & Completion

Mason installs the language-server set automatically. The [languages dossier](https://lxrdxe7o.github.io/KrakenVim-Press/docs/languages) covers the full matrix: Lua, JavaScript/TypeScript, Python, Rust (via rustaceanvim), Go, Java (via \`ftplugin/java.lua\`), C/C++, web (HTML, CSS, Tailwind, Svelte, Emmet), data/config (JSON, YAML, TOML), and Bash.

- **Formatting:** [conform.nvim](https://github.com/stevearc/conform.nvim) runs on \`BufWritePre\` with a 1000ms timeout and LSP fallback. Configured formatters include \`stylua\`, \`prettierd\`/\`prettier\`, \`black\` + \`isort\`, \`rustfmt\`, \`gofumpt\` + \`goimports\`, \`google-java-format\`, \`clang-format\`, \`shfmt\`, \`taplo\`, and \`sql_formatter\`. Mason installs 15 formatter/linter tools.
- **Linting:** [nvim-lint](https://github.com/mfussenegger/nvim-lint) runs on \`BufEnter\`, \`BufWritePost\`, and \`InsertLeave\` inside a \`pcall\`: \`eslint_d\`, \`ruff\`, \`cargo check\`, \`golangci-lint\`, \`clang-tidy\`, and \`shellcheck\`.
- **Inlay hints:** enabled automatically on LSP attach.
- **Completion:** [nvim-cmp](https://github.com/hrsh7th/nvim-cmp) activates on \`InsertEnter\` with priorities: Copilot (1000), LSP (900), LuaSnip (750), emoji (700), buffer (500), path (250), rendered with \`lspkind\`.

### AI Workflow

[claudecode.nvim](https://github.com/coder/claudecode.nvim) bridges to Claude Code over WebSocket and opens a right-hand 40% Snacks terminal split.

| Key | Action |
| :--- | :--- |
| \`[leader]ac\` / \`[C-,]\` | Toggle Claude Code |
| \`[leader]af\` | Focus the Claude pane |
| \`[leader]ar\` | Resume conversation |
| \`[leader]aC\` | Continue |
| \`[leader]am\` | Select model |
| \`[leader]ab\` | Add current buffer as context |
| \`[leader]as\` | Send visual selection |
| \`[leader]aa\` | Accept diff |
| \`[leader]ad\` | Deny diff |

GitHub Copilot suggestions require \`:Copilot auth\` and appear ahead of the LSP source.

---

## 🐛 Debugging with DAP

\`nvim-dap\`, \`nvim-dap-ui\`, and \`nvim-dap-virtual-text\` provide breakpoints, inline values, and a full debugger UI for Python, JavaScript/TypeScript, Go, Rust, C/C++, and Java:

| Language | Adapter | Launch / Attach Support |
| :--- | :--- | :--- |
| **Python** | \`debugpy\` | File, args, Django, Flask, attach, automatic venv/conda detection |
| **JavaScript / TypeScript** | \`js-debug-adapter\` | Node launch/attach, Jest, Mocha, Chrome on \`localhost:3000\` |
| **Go** | \`delve\` | File, package, workspace, tests, attach by PID |
| **Rust / C / C++** | \`codelldb\` | Cargo auto-discovery of \`target/debug\`, executable, attach |
| **Java** | \`java-debug-adapter\` + \`java-test\` | JUnit runners and hot reload |

| Key | Action |
| :--- | :--- |
| \`[leader]du\` | Toggle DAP UI |
| \`[leader]de\` | Evaluate expression |
| \`[leader]db\` / \`[leader]dB\` | Toggle / conditional breakpoint |
| \`[leader]dL\` | Log point |
| \`[leader]dc\` | Continue |
| \`[leader]dC\` | Run to cursor |
| \`[leader]di\` / \`[leader]do\` / \`[leader]dO\` | Step into / over / out |
| \`[leader]dp\` | Pause |
| \`[leader]dt\` | Terminate |
| \`[leader]dr\` | Toggle REPL |
| \`[leader]dl\` | Run last configuration |
| \`[leader]ds\` | Session info |
| \`[leader]dw\` | Widgets |
| \`F5\` / \`F9\` / \`F10\` / \`F11\` / \`S-F11\` | Continue / breakpoint / over / into / out |

---

## 🔌 Plugin Catalog: 81 Plugins, 9 Domains

| Domain | Count | Highlights |
| :--- | :---: | :--- |
| **editor** | 15 | mini.ai, mini.bracketed, mini.move, mini.surround, todo-comments, which-key, neoscroll, gitsigns, indent-blankline, better-escape, nui, Comment, plenary, neo-tree, nvim-treesitter |
| **ui** | 6 | bufferline, noice, snacks, lualine, devicons, dressing |
| **lsp** | 10 | mason, mason-lspconfig, nvim-lspconfig, conform, nvim-lint, rustaceanvim, nvim-jdtls, fidget, lsp_signature, schemastore |
| **completion** | 12 | nvim-cmp, LuaSnip, copilot.lua, copilot-cmp, lspkind and sources |
| **dap** | 5 | nvim-dap, nvim-dap-ui, nvim-dap-virtual-text, mason-nvim-dap, nvim-nio |
| **tools** | 11 | fzf-lua, lazygit, yazi, toggleterm, trouble, live-server, markdown-preview, render-markdown, overseer, compiler.nvim, telescope.nvim (dormant compiler dependency only) |
| **ai** | 1 | claudecode.nvim |
| **extras** | 7 | obsidian, pomo, typr, volt, nvim-notify, cord.nvim, vim-wakatime |
| **colorscheme** | 14 | 13 lazy-loaded theme plugins + Habamax built in |

**fzf-lua is the picker.** Telescope is kept only as a dormant dependency for \`compiler.nvim\`, not as the UI. Browse the full catalog at the [plugins dossier](https://lxrdxe7o.github.io/KrakenVim-Press/docs/plugins).

---

## ⌨️ Keymaps: 232 Verified Maps

There are 232 keymaps across 17 clusters. The complete ledger is in the **[keybinds dossier](https://lxrdxe7o.github.io/KrakenVim-Press/docs/keybinds)** — here are the daily drivers.

### Find & Pickers (\`[leader]f\`)

| Key | Action |
| :--- | :--- |
| \`[leader]ff\` / \`[leader]fF\` | Find files / all files |
| \`[leader]fg\` / \`[leader]fW\` | Live grep / grep WORD |
| \`[leader]fb\` | Buffers |
| \`[leader]f/\` / \`[leader]/\` | Search in buffer |
| \`[leader]fw\` | Word under cursor |
| \`[leader]fo\` / \`[leader]fr\` | Recent files / registers |
| \`[leader]fh\` / \`[leader]fk\` | Help / keymaps |
| \`[leader]fm\` / \`[leader]fC\` | Marks / commands |
| \`[leader]fd\` / \`[leader]fD\` | Diagnostics / workspace diagnostics |
| \`[leader]fc\` / \`[leader]fT\` | Colorschemes / todos |
| \`[leader]fs\` | Document symbols |

### LSP & Diagnostics

| Key | Action |
| :--- | :--- |
| \`gd\` / \`gD\` / \`gi\` / \`gy\` | Definition / declaration / implementation / type definition |
| \`gr\` | References |
| \`K\` | Hover documentation |
| \`[leader]ca\` / \`[leader]cr\` | Code action / rename |
| \`[leader]lf\` / \`[leader]lh\` | Format / signature help |
| \`[leader]li\` / \`[leader]lI\` | LSP info / Mason info |
| \`[d\` / \`]d\` | Previous / next diagnostic |
| \`[leader]ld\` | Line diagnostics |

### Git

| Key | Action |
| :--- | :--- |
| \`[leader]gg\` / \`[leader]gf\` | Lazygit / lazygit current file |
| \`[leader]gb\` / \`[leader]gc\` / \`[leader]gC\` | Branches / commits / buffer commits |
| \`[leader]gs\` / \`[leader]gS\` | Status / stash |
| \`]h\` / \`[h\` | Next / previous hunk |
| \`[leader]ghs\` / \`[leader]ghr\` / \`[leader]ghR\` | Stage / reset / reset buffer |
| \`[leader]ghS\` / \`[leader]ghu\` | Stage buffer / undo stage hunk |
| \`[leader]ghp\` / \`[leader]ghb\` | Preview hunk / blame line |
| \`[leader]ghd\` / \`[leader]ghD\` | Diff this / diff against \`~\` |
| \`[leader]gtb\` / \`[leader]gtd\` | Line blame / deleted history |
| \`ih\` | Select hunk |

### Buffers, Windows & Explorer

| Key | Action |
| :--- | :--- |
| \`S-l\` / \`S-h\` / \`]b\` / \`[b\` | Next / previous buffer |
| \`[leader]bb\` / \`[leader]bn\` / \`[leader]bp\` | Switch / new / previous buffer |
| \`[leader]bc\` / \`[leader]bC\` / \`[leader]bs\` | Close / force close / save |
| \`[leader]bP\` / \`[leader]bo\` | Close non-pinned / close others |
| \`[C-h]\` \`[C-j]\` \`[C-k]\` \`[C-l]\` | Navigate windows |
| \`[leader]Wh\` / \`[leader]Wv\` / \`[leader]W=\` | Horizontal / vertical / equal splits |
| \`[leader]Wc\` / \`[leader]Wo\` / \`[leader]Ww\` | Close / close others / switch window |
| \`[leader]Wq\` | Save and quit |
| \`[leader]e\` / \`[leader]o\` | Neo-tree / focus explorer |
| \`[leader]-\` / \`[leader]cw\` / \`[C-up]\` | Yazi current file / cwd / resume |

Vertical and horizontal splits are mapped to \`|\` and \`-\`.

### Terminal, Trouble, Lazy & Editing

| Key | Action |
| :--- | :--- |
| \`[leader]tf\` / \`[leader]th\` / \`[leader]tv\` | ToggleTerm float / horizontal / vertical |
| \`F6\` / \`S-F6\` / \`F7\` | Compile / compiler results / terminal |
| \`[leader]xt\` / \`[leader]xT\` | Todos / todo + fix + fixme |
| \`[leader]xx\` / \`[leader]xX\` | Diagnostics / buffer diagnostics |
| \`[leader]xl\` / \`[leader]xq\` | Location list / quickfix |
| \`[leader]pp\` / \`[leader]pi\` / \`[leader]ps\` / \`[leader]pu\` | Lazy manager / install / sync / update |
| \`[leader]pc\` / \`[leader]pC\` / \`[leader]pl\` / \`[leader]pr\` | Clean / check updates / log / restore |
| \`[leader]pP\` / \`[leader]ph\` | Profile / health |
| \`[leader]w\` / \`[C-s]\` / \`[leader]q\` / \`[leader]Q\` | Save / save in N+I / quit / force quit all |
| \`jk\` / \`jj\` / \`Esc\` | Escape insert mode |
| \`[C-d]\` / \`[C-u]\` / \`n\` / \`N\` | Scroll and search, centered |
| \`[leader]y\` / \`Y\` / \`D\` / \`[leader]rw\` | Yank clipboard / line yank / delete without yank / replace word |
| \`[leader][leader]\` | Switch buffer |
| \`gcc\` / \`gc\` | Comment line / selection |
| \`[leader]ul\` / \`us\` / \`uw\` / \`uc\` | Relative numbers / spell / wrap / colorscheme |
| \`[leader]ud\` / \`un\` / \`ui\` | Diagnostics / line numbers / inlay hints |
| \`[leader]sc\` / \`sr\` / \`sn\` / \`sN\` | Clear highlight / resume search / notification history / dismiss |
| \`[leader]rr\` / \`rt\` / \`rm\` | Rust runnables / testables / expand macro |
| \`[leader]jo\` / \`jv\` / \`jc\` / \`jt\` / \`jn\` / \`jm\` / \`ju\` / \`jr\` | Java organize imports / extract variable / constant / test class / nearest test / method / update project / compile & run |
| \`[leader]On\` / \`Oo\` / \`Os\` / \`Oq\` / \`Ob\` / \`Od\` | Obsidian new / open / search / quick switch / backlinks / daily note |
| \`[leader]mp\` | Markdown preview |
| \`[leader]tp\` / \`[leader]tb\` / \`[leader]ts\` | Pomodoro / break / session |
| \`[leader]ty\` | Typr typing test |

Text objects cover functions (\`if\`/\`af\`), classes (\`ic\`/\`ac\`), parameters (\`ia\`/\`aa\`), blocks (\`io\`/\`ao\`), and calls (\`iu\`/\`au\`). mini.surround maps \`gsa\`, \`gsd\`, \`gsr\`, \`gsf\`, \`gsF\`, and \`gsh\`; mini.move uses \`Alt+hjkl\`; mini.bracketed adds \`]q\`/\`[q\`, \`]c\`/\`[c\`, \`]f\`/\`[f\`, \`]u\`/\`[u\`, and \`]y\`/\`[y\`.

---

## 🎨 Theme System: 15 Configured Themes

| Theme | Plugin / Flavor | Notes |
| :--- | :--- | :--- |
| **Bamboo** | \`ribru17/bamboo.nvim\` (\`multiplex\`) | Startup default, eager |
| **Miasma** | \`xero/miasma.nvim\` (\`dark\`) | Lazy |
| **Cyberdream** | \`scottmckendry/cyberdream.nvim\` (\`default\`) | |
| **Gruvbox** | \`ellisonleao/gruvbox.nvim\` (\`dark\`) | |
| **Catppuccin** | \`catppuccin/nvim\` (\`mocha\`) | |
| **TokyoNight** | \`folke/tokyonight.nvim\` (\`night\`) | |
| **OneDark** | \`navarasu/onedark.nvim\` (\`dark\`) | |
| **Kanagawa** | \`rebelot/kanagawa.nvim\` (\`wave\`/\`lotus\`) | |
| **Rosé Pine** | \`rose-pine/neovim\` (\`main\`) | |
| **Nightfox** | \`EdenEast/nightfox.nvim\` (\`nightfox\`) | |
| **Dracula** | \`Mofiqul/dracula.nvim\` (\`default\`) | |
| **Nord** | \`shaunsingh/nord.nvim\` (\`default\`) | |
| **Everforest** | \`sainnhe/everforest\` (\`medium\`) | |
| **Solarized Osaka** | \`craftzdog/solarized-osaka.nvim\` (\`dark\`) | |
| **Habamax** | Built-in | Zero-plugin fallback declared in \`init.lua\` |

Pick a theme with \`[leader]fc\`, \`[leader]uc\`, or \`:FzfLua colorschemes\`. The picker gives live previews: \`Enter\` saves the choice through \`require('config.colorscheme').save_colorscheme(name)\` to \`~/.local/share/nvim/colorscheme.txt\`, \`Esc\` reverts, and \`init.lua\` restores the saved theme after \`lazy.setup()\`. Around 70 colorscheme variants are installed in the picker, with transparent background support, italic comments, and LSP semantic + Treesitter highlighting.

---

## 🔧 Troubleshooting Cheat Sheet

The [troubleshooting dossier](https://lxrdxe7o.github.io/KrakenVim-Press/docs/troubleshooting) covers eight common failure modes:

| Symptom | Fix |
| :--- | :--- |
| Picker or search tools missing | Install \`ripgrep\`, \`fd\`, and \`fzf\` on \`PATH\`; on Debian symlink \`fdfind\` to \`fd\` |
| Mason install failures | Ensure \`gcc\`, \`make\`, and \`unzip\` exist, retry with \`:Mason\`, inspect \`:MasonLog\` |
| LSP not attaching | Check \`:set ft?\`, \`:LspInfo\`, then \`:LspRestart\` |
| DAP won't launch | Check \`:Mason\` adapters, activate the Python venv, run \`cargo build\` for Rust, read \`:DapShowLog\` |
| Nerd Font boxes | Install a Nerd Font (JetBrainsMono) and configure the terminal |
| Dashboard image missing | Check \`chafa\`, \`COLORTERM=truecolor\`, image files in \`img/\`, terminal width, or use \`header_mode = 'ascii'\` |
| Copilot suggestions absent | Run \`:Copilot auth\` and check \`:Copilot status\` |
| Theme resets | Make \`colorscheme.txt\` writable and reselect with \`[leader]fc\` |
| Startup over 100ms | Run \`nvim --startuptime /tmp/nvim.log +q\` and check for plugins losing their lazy trigger |

The universal first step is always \`:checkhealth krakenvim\` followed by \`:Lazy health\`.

---

## 📚 KrakenVim Press

Everything here is expanded and kept current on the documentation site:

- **[KrakenVim Underground Press](https://lxrdxe7o.github.io/KrakenVim-Press/)** — homepage and manual index
- **[Manual index](https://lxrdxe7o.github.io/KrakenVim-Press/docs)** — all eight dossiers in one place
- **[Source code](https://github.com/lxrdxe7o/KrakenVim)** — pure Lua, MIT licensed

KrakenVim grew from a personal config into a full 81-plugin, 232-keymap, 93.54ms pure-Lua IDE. Clone it, read the Press, and bend it to your own workflow.

Happy coding! 🚀`,
    readingTime: 18
  },
  {
    assetId: 'LAB-003',
    slug: 'nullwave-cli-spotify-tui',
    title: 'nullwave: A Spotify TUI Built on the Official Soloist Daemon',
    excerpt: 'A single-binary Ratatui player and scriptable CLI that pairs with Spotify through its official Soloist daemon, with local crates, cached cover art, and a persistent status-bar stream.',
    date: '2026-12-14',
    tags: ['rust', 'ratatui', 'spotify', 'cli'],
    content: 'Content coming soon...',
    readingTime: 12,
    isDraft: true,
    relatedRepo: {
      name: 'nullwave-cli',
      url: 'https://github.com/lxrdxe7o/nullwave-cli',
      plate: '/assets/plates/sticker-draft-rust-plate.png',
      tagline: 'Ratatui Spotify player and CLI powered by Spotify Soloist',
    },
  },
  {
    assetId: 'LAB-004',
    slug: 'hachi-asus-linux-tui',
    title: 'Hachi: A Rust Control Center for ASUS Linux',
    excerpt: 'Inside a six-tab Ratatui app for ASUS laptops: hardware controls, live /proc and /sys telemetry, process monitoring, networking, and a system toolbox.',
    date: '2026-12-17',
    tags: ['rust', 'ratatui', 'linux', 'asus'],
    content: 'Content coming soon...',
    readingTime: 10,
    isDraft: true,
    relatedRepo: {
      name: 'hachi',
      url: 'https://github.com/lxrdxe7o/hachi',
      plate: '/assets/plates/sticker-hachi.png',
      tagline: '60 FPS ASUS Linux terminal control center',
    },
  },
  {
    assetId: 'LAB-005',
    slug: 'xero-shell-quickshell-wayland',
    title: 'Building a Wayland Desktop Shell with Quickshell and QML',
    excerpt: 'A tour of xero-shell, a Golden Noir-themed Hyprland desktop shell with workspace, media, weather, network, battery, and notification controls.',
    date: '2026-01-17',
    tags: ['qml', 'quickshell', 'wayland', 'hyprland'],
    content: 'Content coming soon...',
    readingTime: 6,
    isDraft: true,
    relatedRepo: {
      name: 'xero-shell',
      url: 'https://github.com/lxrdxe7o/xero-shell',
      plate: '/assets/plates/sticker-xero-shell.png',
      tagline: 'Pure-QML Wayland shell for Hyprland',
    },
  },
  {
    assetId: 'LAB-006',
    slug: 'deaddrop-client-side-encryption',
    title: 'DeadDrop: Client-Side Encryption for Ephemeral File Sharing',
    excerpt: 'How DeadDrop keeps the encryption key in the URL fragment while a FastAPI service stores only encrypted files and expiring metadata.',
    date: '2026-01-15',
    tags: ['security', 'encryption', 'wasm', 'typescript'],
    content: 'Content coming soon...',
    readingTime: 15,
    isDraft: true,
    relatedRepo: {
      name: 'DeadDrop',
      url: 'https://github.com/lxrdxe7o/DeadDrop',
      plate: '/assets/plates/sticker-deaddrop.png',
      tagline: 'Ephemeral file sharing with client-side ChaCha20-Poly1305 encryption',
    },
  },
  {
    assetId: 'LAB-007',
    slug: 'xero-dev-next-to-astro',
    title: 'Moving xero.dev from Next.js to Astro',
    excerpt: 'A static-first migration that keeps the interactive React pages as Astro islands while preserving CSS Modules, metadata, theme initialization, and published Lab routes.',
    date: '2026-12-18',
    tags: ['astro', 'react', 'migration', 'ssg'],
    content: 'Content coming soon...',
    readingTime: 7,
    isDraft: true,
    relatedRepo: {
      name: 'xero.dev',
      url: 'https://github.com/lxrdxe7o/xero.dev',
      plate: '/assets/plates/sticker-clear-vinyl.png',
      tagline: 'Personal development blog and project index built with Astro and React',
    },
  }
];

export function getPublishedPosts(): BlogPost[] {
  return blogPosts.filter((post) => !post.isDraft);
}

export function getDraftPosts(): BlogPost[] {
  return blogPosts.filter((post) => post.isDraft);
}
