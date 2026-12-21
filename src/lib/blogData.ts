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
    content: `# KrakenVim: My Pure-Lua NeoVim Setup, Zero to IDE

KrakenVim is my from-scratch Neovim configuration — now documented as a full field manual at **[KrakenVim Underground Press](https://lxrdxe7o.github.io/KrakenVim-Press/)**. It is pure Lua, built on [lazy.nvim](https://github.com/folke/lazy.nvim), and tuned to feel like a complete IDE without giving up Neovim's speed.

The source lives at [github.com/lxrdxe7o/KrakenVim](https://github.com/lxrdxe7o/KrakenVim). For setup walkthroughs, every keymap, and per-domain reference pages, start at the **[documentation site](https://lxrdxe7o.github.io/KrakenVim-Press/)**.

> **Field manual:** [Quick Start](https://lxrdxe7o.github.io/KrakenVim-Press/docs/quick-start) · [Configuration](https://lxrdxe7o.github.io/KrakenVim-Press/docs/configuration) · [Languages](https://lxrdxe7o.github.io/KrakenVim-Press/docs/languages) · [Keybinds](https://lxrdxe7o.github.io/KrakenVim-Press/docs/keybinds) · [Plugins](https://lxrdxe7o.github.io/KrakenVim-Press/docs/plugins) · [Themes & Dashboard](https://lxrdxe7o.github.io/KrakenVim-Press/docs/themes-and-dashboard) · [Performance](https://lxrdxe7o.github.io/KrakenVim-Press/docs/perf) · [Troubleshooting](https://lxrdxe7o.github.io/KrakenVim-Press/docs/troubleshooting)

---

At a Glance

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

Why Startup Stays Under 100ms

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

Requirements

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

Architecture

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

Dashboard & UI

The UI is built around Snacks for the dashboard, notifier, big-file handling, and smooth scrolling. The dashboard image is rendered through Chafa:

\`\`\`bash
chafa --format=symbols --size=80x20 --colors=full
\`\`\`

Cycle artwork with \`[leader]An\` (next), \`[leader]Ap\` (previous), \`[leader]Ar\` (random), and \`[leader]Ai\` (show name). The last choice is stored in \`.nvim_state/last_image.txt\`. Drop a \`jpg\`, \`jpeg\`, \`png\`, \`gif\`, or \`webp\` into \`img/\`, or set \`header_mode = 'ascii'\` in \`lua/plugins/ui.lua\` to use the ASCII headers instead.

The rest of the shell includes Neo-tree, bufferline, lualine, noice, dressing, which-key, neoscroll, and indent-blankline. Jump back to the dashboard with \`[leader]h\` or \`[leader]Ah\`. See the [Themes & Dashboard dossier](https://lxrdxe7o.github.io/KrakenVim-Press/docs/themes-and-dashboard).

---

Languages: LSP, Formatting & Completion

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

Debugging with DAP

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

Plugin Catalog: 81 Plugins, 9 Domains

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

Keymaps: 232 Verified Maps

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

Theme System: 15 Configured Themes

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

Troubleshooting Cheat Sheet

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

KrakenVim Press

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
    date: '2026-12-19',
    tags: ['rust', 'ratatui', 'spotify', 'cli'],
    content: `# nullwave: A Spotify TUI Built on the Official Soloist Daemon

Most terminal Spotify clients are impressive feats of reverse engineering. They speak unofficial protocols, bundle audio backends, scrape credentials, or reimplement chunks of the Spotify client. \`nullwave\` takes the opposite path: it is a lean Ratatui player and scriptable CLI built exclusively around **Spotify Soloist**, Spotify's own headless Connect receiver and local WebSocket daemon.

That constraint shapes everything. There is no \`librespot\`, no OAuth redirect server, no Tokio runtime, and no second background daemon. \`nullwave\` is one synchronous Rust binary that pairs through normal Spotify Connect, renders native terminal cover art, derives its accent color from the current album, and gets out of the way when you are not using it.

The source lives at [github.com/lxrdxe7o/nullwave-cli](https://github.com/lxrdxe7o/nullwave-cli). This post walks through the architecture, the four views, the local crate library, the CLI surface, and the efficiency decisions that make the whole thing feel smaller than it looks.

---

## At a Glance

| Metric | Value |
| :--- | :--- |
| **Language** | Rust 2024, version 0.1.0 |
| **Codebase** | ~20.4k lines across 29 Rust source and test files |
| **Tests** | 138 unit, integration, protocol, and Ratatui render tests |
| **TUI stack** | \`ratatui\` 0.30 + \`crossterm\` 0.29 |
| **Terminal images** | \`ratatui-image\` 12 + \`image\` 0.25 (JPEG/PNG only) |
| **WebSocket** | \`tungstenite\` 0.30, plain local \`ws://\` |
| **HTTP** | \`ureq\` 3 + \`rustls\` for cover art |
| **CLI** | \`clap\` 4 with derived subcommands |
| **Config** | \`serde\` + \`toml\` + \`directories\` 6 |
| **Runtime** | \`std::thread\` + \`std::sync::mpsc\`, no async runtime |
| **Release profile** | \`opt-level = "z"\`, LTO, one codegen unit, stripped, \`panic = "abort"\` |

The dependency list is deliberately short. \`cargo tree\` stays readable, clean builds stay fast, and the release binary is optimized for size rather than for pulling in an ecosystem of async infrastructure it does not need.

---

## The Gap nullwave Fills

Terminal music players tend to fall into two camps.

On one side are full media hubs such as \`spotatui\`: desktop GUI, YouTube, Subsonic, Navidrome, Qobuz, Apple Music, local decoders, plugin runtimes, and a bundled Spotify backend. They are powerful, but they are no longer small, and their Spotify integration is not official.

On the other side is \`soloist ctl\`, Spotify's own companion CLI. Soloist is lightweight, official, supports lossless playback, and exposes a clean local WebSocket protocol. But \`soloist ctl\` is a one-shot command tool. It has no interactive TUI, no album art, no queue browser, no bookmarks, and no persistent status stream for your bar.

\`nullwave\` sits exactly between those poles:

- **Official Spotify Connect pairing** through Soloist's ZeroConf flow.
- **One personal Soloist API key**, not a Web API client ID and OAuth dance.
- **A real TUI** with four layouts, cover art, and adaptive color.
- **A scriptable CLI** that works with the TUI open or closed.
- **A local bookmark library** because Soloist intentionally has no search or saved-library API.

The tradeoff is honest: Soloist exposes playback control, URI playback, queueing, live state, and an 80-track queue view. It does not expose catalog search, playlist editing, or Liked Songs. \`nullwave\` does not pretend otherwise. It makes the available surface excellent instead of burying it under features that require a different API.

---

## Architecture: Four Threads, Zero Async

The entire runtime is built from standard threads and channels. No Tokio, no \`async\`/\`await\`, no \`select!\`, no cancellation trees.

\`\`\`text
┌──────────────────────────────────────────────────────────────┐
│                        main UI thread                        │
│  Terminal · AppState · ViewMode · ColorMorph · PostRenderHook │
└───────────────┬──────────────────────────────┬───────────────┘
                │ AppEvent                     │ SoloistCommand
                │                              ▼
┌───────────────┴──────────────┐   ┌───────────────────────────┐
│        input thread          │   │     Soloist WS thread     │
│  blocking crossterm::read()  │   │  tungstenite + reconnect  │
└──────────────────────────────┘   └─────────────┬─────────────┘
                                                  │ ws://127.0.0.1
                                                  ▼
                                          Spotify Soloist

┌──────────────────────────────────────────────────────────────┐
│                    background asset worker                   │
│  ureq fetch · image decode · palette extraction · LRU cache  │
└──────────────────────────────────────────────────────────────┘
\`\`\`

The main thread owns the terminal, application state, the active view, the color interpolator, and an optional post-render hook reserved for future effects. Everything else communicates through channels:

1. **Input thread** blocks on \`crossterm::event::read()\` and forwards keys and resize events. There is no polling.
2. **Soloist WebSocket thread** connects to the local daemon, parses inbound events, drains outbound commands, and reconnects with capped exponential backoff from 250 ms to 5 seconds.
3. **Asset worker** fetches cover URLs over HTTPS, decodes JPEG/PNG, extracts a readable accent color, prepares the terminal graphics protocol state, and sends the result back keyed by track URI. Stale responses from skipped tracks are dropped cleanly.
4. **Main UI thread** renders, applies events, and decides how long to wait for the next one.

That last decision is the heart of the efficiency story.

### Adaptive frame pacing

Most TUIs either run a fixed frame loop or redraw on every tick. \`nullwave\` computes its next wait timeout from the current state:

- **16 ms** while a color morph or view transition is active, which is roughly 60 FPS.
- **80 ms** while playback is active, which is 12.5 FPS and enough for smooth Braille motion and one-second timer updates.
- **Blocking \`recv()\`** when paused, idle, unpaired, or fully settled, which means **zero wakeups per second** and effectively zero CPU.

The tests pin this behavior down. A paused, settled player must return \`None\` from \`compute_wait_timeout\`, and a toast deadline must schedule exactly one wakeup rather than spinning until it expires. The result is a player that disappears from \`top\` when the music is paused, without sacrificing animation quality when something is actually moving.

---

## Talking to Soloist

Soloist is a local WebSocket server with no authentication, no TLS, and no Origin check. \`nullwave\` treats that as a security boundary, not an invitation.

### Discovery and daemon lifecycle

On startup, \`nullwave\` looks for a running Soloist endpoint through its data directory's \`ws.addr\` and \`ws.port\` files. If nothing is listening, it can spawn \`soloist\` itself, bound strictly to loopback:

\`\`\`toml
[soloist]
device_name = "nullwave"
ws_addr = "127.0.0.1:0"   # OS-assigned free port
persist_daemon = true
\`\`\`

\`127.0.0.1:0\` lets the OS pick a free port, avoiding collisions with other services. The daemon writes a PID file, and \`nullwave\` verifies the process identity before stopping it. On Windows, the spawn path uses \`CREATE_NO_WINDOW\`; on Unix, the child is detached into its own process group. If the configured address is not loopback, \`nullwave\` refuses to spawn a local daemon.

For remote playback, you can run Soloist on another machine and forward its loopback port over SSH:

\`\`\`bash
ssh -N -L 4242:127.0.0.1:4242 user@audio-host
nullwave --ws 127.0.0.1:4242
\`\`\`

The same override can be set with \`NULLWAVE_WS=127.0.0.1:4242\`. In remote mode, \`nullwave\` attaches to the forwarded endpoint instead of spawning anything locally.

### API key and pairing

Soloist requires a Spotify Premium account and a personal Soloist API key. There are two ways to provide it:

\`\`\`bash
# Environment variable: nothing written to disk
export SOLOIST_API_KEY="your-personal-soloist-key"

# Or the interactive setup wizard, which writes a 0600 config on Unix
nullwave init
\`\`\`

The environment variable always wins over \`soloist.api_key\` in \`config.toml\`. Secrets are redacted from error output, and the setup wizard avoids echoing them back.

Pairing itself uses the normal Spotify Connect device picker. Launch \`nullwave\`, open Spotify on your phone or desktop on the same network, choose the \`nullwave\` device, and playback state, queue, and artwork appear automatically.

### The 90-day Soloist build limit

Official Soloist binaries expire 90 days after their build date. \`nullwave\` checks \`soloist --version\` automatically, recognizes the exit code \`10\` expiry signal, and surfaces a warning in the Signal and Deck headers within 14 days of expiration. When the build is already expired, it refuses to spawn a new daemon with a clear error instead of failing somewhere deep in the WebSocket layer.

### Protocol coverage

The client speaks Soloist's JSON command envelope:

| Command | Purpose |
| :--- | :--- |
| \`play\` | Resume, or play a specific Spotify URI |
| \`pause\` | Pause playback |
| \`skip_next\` / \`skip_prev\` | Move through the queue |
| \`seek\` | Seek to an absolute position in milliseconds |
| \`set_volume\` | Set volume from 0 to 100 |
| \`set_shuffle\` | Toggle shuffle |
| \`set_repeat\` | Set \`off\`, \`context\`, or \`track\` |
| \`add_to_queue\` | Append a track URI |
| \`get_queue\` | Request the upcoming queue |
| \`activate\` / \`deactivate\` | Claim or release the Connect device |

Inbound events include authentication state, playback state, track changes, position sync, device changes, context changes, and queue changes. The serde layer is deliberately forgiving: null fields, missing fields, numeric volumes, and string-or-null enums all deserialize into sensible defaults instead of crashing the UI.

---

## Four Views, One Visual Language

Press \`v\` to cycle views, or launch directly with \`--view signal|deck|sleeve|strip\` or \`--strip\`. Each view uses the same borderless, hairline-driven visual system rather than stacking boxes inside boxes.

### Signal

The default view is the signature player. It has a one-line telemetry header, bracketed cover art, track and context metadata, three panel tabs, and a live Braille scrubber. The scrubber oscillates while playing and flatlines when paused, giving the interface a quiet physical rhythm without an audio tap.

The three panels are:

- **Up Next** — the upcoming queue.
- **History** — recently played tracks.
- **Crates** — your local bookmarks.

### Deck

Deck is the hardware-rack view: tabular queue indices, track durations, and a deterministic Braille waveform keyed to the current track URI. The waveform is not an FFT of the audio, because Soloist exposes no PCM tap. It is a stable visual fingerprint derived from the track identity, which means the same song always draws the same shape and the display never lies about analyzing audio it cannot hear.

### Sleeve

Sleeve is the focused listening view: centered artwork, generous negative space, a whispered next-up preview, and a clean progress rail. It is the view for leaving on a second monitor or a small dedicated display.

### Strip

Strip is a one-to-four-row ticker with a status line and hairline progress bar. It activates automatically whenever the terminal drops below 56×12, and it can be forced with \`--strip\`. At very narrow widths, telemetry drops away gracefully rather than truncating into noise.

---

## Cover Art, Caching, and Color

Album art is fetched from Spotify's public CDN URLs, which Soloist includes in its entity envelopes. No OAuth token is needed for the image itself.

### Native graphics with a safe fallback

\`ui.art_protocol\` controls rendering:

- \`auto\` probes the terminal for Kitty, Ghostty, WezTerm, iTerm2, and Sixel support.
- \`kitty\`, \`sixel\`, \`iterm2\`, and \`halfblocks\` can be pinned explicitly.
- If probing fails, the renderer falls back to Unicode halfblocks instead of showing a broken image.

The cover cache is a 64-file LRU on disk, keyed by an FNV-1a hash of the cover URL. Fetches are capped at 10 MB, images are capped at 4096 pixels per dimension, and decode allocations are bounded, so a malicious or malformed image cannot quietly exhaust memory.

### Adaptive accents

The palette extractor samples the artwork into coarse buckets, scores candidate colors, and clamps the winner into a readable range of luminance and saturation. The accent is then interpolated over 200 ms whenever the track changes, so the interface shifts color with the album instead of snapping.

Press \`t\` to cycle theme modes:

- **Adaptive** — full RGB accent derived from the cover.
- **ANSI** — the nearest of the terminal's 16 colors.
- **Mono** — white accent, no album color at all.

\`ui.transparent = true\` is the default, which leaves the terminal background and compositor blur intact. Opaque mode is available when you want a self-contained canvas.

---

## Local Crates

Soloist has no library browsing, so \`nullwave\` ships a small local bookmark store in \`crates.toml\` beside \`config.toml\`.

\`\`\`bash
# Bookmark the currently playing track with tags
nullwave crate add --tag synth --tag night

# Bookmark the active album or playlist context
nullwave crate add --context --name "Late Night Coding" --tag focus

# Bookmark any Spotify URL or URI offline
nullwave crate add "https://open.spotify.com/album/6R0ynY7ELXiVWq321y0634" --tag ambient

# Search and play
nullwave crate list --tag focus
nullwave crate play "Late Night"
\`\`\`

The store normalizes \`open.spotify.com\` URLs and \`spotify:\` URIs, validates entity IDs, merges tags on duplicate entries, and supports fuzzy matching across titles, artists, and tags. Inside the TUI, press \`b\` to bookmark the current track or context, \`/\` to open the Quick Palette, and \`1\`/\`2\`/\`3\` to switch between queue, history, and crates.

The Quick Palette searches all three panels at once. It also accepts a pasted Spotify URI, which makes it the fastest path from a link in a chat window to playback in the terminal.

---

## The Scriptable CLI

Every control in the TUI is also a one-shot command. Pass \`--spawn\` on \`play\` or \`crate play\` to start a daemon if needed, or run \`nullwave daemon up\` first.

\`\`\`bash
nullwave play "https://open.spotify.com/track/4ziqqoW1o3P5EhNqK6CPb1" --spawn
nullwave toggle
nullwave next
nullwave seek +15s
nullwave vol +5
nullwave shuffle on
nullwave repeat context
nullwave queue --limit 10
nullwave now --format "{icon} {title} — {artist} [{elapsed}/{duration}]"
nullwave daemon status
\`\`\`

The parsers are friendlier than raw milliseconds:

- Seek accepts \`1:30\`, \`90s\`, \`90000ms\`, \`+15s\`, and \`-10s\`, then clamps the result to the track duration.
- Volume accepts absolute \`0..100\`, \`+N\`, and \`-N\`, then clamps to the valid range.
- \`shuffle\` accepts on/off-style values, and \`repeat\` cycles through \`off\`, \`context\`, and \`track\`.

\`now\` and \`watch --format\` support these placeholders:

\`{title}\`, \`{artist}\`, \`{album}\`, \`{status}\`, \`{icon}\`, \`{elapsed}\`, \`{remaining}\`, \`{duration}\`, \`{volume}\`, \`{uri}\`.

### Waybar

\`nullwave watch --json\` maintains a persistent, reconnecting WebSocket stream and emits deduplicated JSON with \`text\`, \`tooltip\`, \`class\`, \`alt\`, \`status\`, \`title\`, \`artist\`, \`album\`, \`uri\`, \`volume\`, \`is_active\`, \`elapsed_ms\`, and \`duration_ms\`.

\`\`\`jsonc
"custom/spotify": {
  "exec": "nullwave watch --json",
  "return-type": "json",
  "on-click": "nullwave toggle",
  "on-scroll-up": "nullwave next",
  "on-scroll-down": "nullwave prev"
}
\`\`\`

The deduplication matters. Waybar does not need a new JSON object every 80 ms just because the progress timer moved. \`nullwave\` only emits when the rendered payload actually changes, and timer-based formats schedule their next tick precisely.

### tmux

\`\`\`tmux
set -g status-interval 5
set -g status-right '#(nullwave now --format "{icon} {title} — {artist}")  %H:%M'
\`\`\`

Because Soloist supports multiple concurrent WebSocket clients, the TUI, a Waybar stream, tmux polling, and one-shot commands can all run against the same daemon without a middleware bridge.

---

## Configuration

| Platform | Config and crates directory |
| :--- | :--- |
| **Linux** | \`$XDG_CONFIG_HOME/nullwave/\` (\`~/.config/nullwave/\`) |
| **macOS** | \`~/Library/Application Support/nullwave/\` (or \`$XDG_CONFIG_HOME/nullwave/\` if absolute) |
| **Windows** | \`%APPDATA%\\nullwave\\config\\\` |

\`--config <PATH>\` or \`NULLWAVE_CONFIG\` overrides \`config.toml\` and places \`crates.toml\` beside it. The cover cache, \`soloist.log\`, and \`soloist.pid\` stay in the OS cache, state, and runtime directories.

\`\`\`toml
[soloist]
device_name = "nullwave"
ws_addr = "127.0.0.1:0"
persist_daemon = true
# binary = "/path/to/soloist"
# data_dir = "/path/to/soloist/data"
# extra_args = []

[ui]
default_view = "signal"   # signal | deck | sleeve | strip
theme = "adaptive"        # adaptive | ansi | mono
art_protocol = "auto"     # auto | kitty | sixel | iterm2 | halfblocks
transparent = true
\`\`\`

The config loader is tolerant of partial and empty TOML. Missing fields fall back to sensible defaults, and unknown fields do not break startup. Writes go through a unique temporary file and an atomic rename, so an interrupted save cannot leave a half-written config.

---

## Testing a Terminal App Without a Terminal

The repository has 138 tests, and a meaningful chunk of them exercise real I/O rather than pure functions.

- A **mock Soloist server** runs on an ephemeral TCP port and speaks the same JSON protocol as the real daemon.
- Integration tests cover pairing, queue fetches, seek and volume parsing, shuffle and repeat commands, daemon activation, crate bookmarks, broken pipes, and watch-stream recovery after a daemon restart on a new port.
- Render tests use Ratatui's \`TestBackend\` to assert that Signal, Deck, Sleeve, and Strip produce the expected text at multiple terminal sizes.
- Pacing tests pin the 16 ms, 80 ms, and blocking states so an innocent refactor cannot reintroduce a busy loop.
- Discovery tests verify that stale \`ws.port\` files are ignored and that reconnection finds a restarted daemon on a new port.

That mix is important for a program whose main output is a terminal buffer. Unit tests alone would miss layout regressions, and manual testing alone would miss the reconnect and expiry edge cases.

---

## What nullwave Deliberately Does Not Do

The design document is explicit about anti-goals, and that discipline is visible in the code:

- No YouTube, Subsonic, Qobuz, Apple Music, or local-file backends.
- No embedded \`librespot\`.
- No desktop GUI.
- No Lua or WASM plugin runtime.
- No MCP or AI agent layer.
- No audio-loopback FFT.
- No unconditional 60 FPS spin loop.
- No opaque background that fights transparent terminals.
- No border around every widget.

These are not missing features waiting to be bolted on. They are boundaries that keep the binary small and the codebase readable end to end.

---

## Roadmap

The v1 code already leaves seams for the next round:

- **\`tachyonfx\` post-render animations** through the \`PostRenderHook\` trait.
- **Synced lyrics** from \`lrclib.net\`, driven by Soloist's interpolated playback clock.
- **Podcast-tuned UX** with episode-aware scrub intervals, speed toggles, and show-note formatting.
- **Discord Rich Presence** as an optional lightweight IPC publisher.

Each of those fits the synchronous architecture. None of them requires a second daemon or an async rewrite.

---

## Getting Started

\`\`\`bash
git clone https://github.com/lxrdxe7o/nullwave-cli.git
cd nullwave-cli
cargo install --path .
nullwave init
nullwave
\`\`\`

If Soloist is already running, \`nullwave\` attaches to it. If not, it starts a loopback daemon, waits for the WebSocket endpoint, and shows the pairing card. Open Spotify, pick the device, and you are in.

The appeal is not that \`nullwave\` does more than other terminal players. It is that it does a smaller set of things with fewer moving parts: one official daemon, one synchronous binary, four views, a local bookmark file, and a status stream that stays quiet until something changes. In a terminal, that restraint is the feature.
`,
    readingTime: 14,
    isDraft: false,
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
    excerpt: 'A deep dive into Hachi, a 60 FPS Ratatui control center for ASUS laptops on Linux: pure-Rust D-Bus hardware control, /proc and /sys telemetry, audio FFT visualization, process monitoring, system diagnostics, and a scriptable headless CLI.',
    date: '2026-12-19',
    tags: ['rust', 'ratatui', 'linux', 'asus'],
    isDraft: false,
    relatedRepo: {
      name: 'hachi',
      url: 'https://github.com/lxrdxe7o/hachi',
      plate: '/assets/plates/sticker-hachi.png',
      tagline: '60 FPS ASUS Linux terminal control center',
    },
    readingTime: 16,
    content: `# Hachi: A Rust Control Center for ASUS Linux

Hachi is a **60 FPS terminal control center for ASUS laptops on Linux**. It combines direct D-Bus hardware integration, native \`/proc\` and \`/sys\` telemetry, and optional system CLI tools inside an animated six-tab [Ratatui](https://ratatui.rs/) interface.

The source lives at [github.com/lxrdxe7o/hachi](https://github.com/lxrdxe7o/hachi). It is a single Rust binary (v0.1.0, MIT licensed) that runs comfortably over SSH, inside tmux, or on a bare TTY — and still gives you power profiles, fan curves, GPU switching, Wi-Fi scanning, process control, and a diagnostic report from the keyboard.

Built with Tokio actors and pure-Rust \`zbus\`, Hachi never blocks its render loop on slow commands. Optional tools are detected at startup on \`PATH\`, and missing integrations are reported in the UI instead of crashing the app.

---

At a Glance

| Metric | Value |
| :--- | :--- |
| **Language** | Rust 2021, version 0.1.0 |
| **License** | MIT |
| **Codebase** | ~49.8k lines across 33 Rust source files |
| **Tests** | 57 unit, parser, and Ratatui \`TestBackend\` render tests |
| **TUI stack** | \`ratatui\` 0.29 + \`crossterm\` 0.28 |
| **Effects** | \`tachyonfx\` 0.9 + custom 60 FPS spring engine |
| **Async runtime** | \`tokio\` 1 (multi-threaded) |
| **D-Bus** | \`zbus\` 5 (pure Rust, tokio feature, no libdbus) |
| **Errors** | \`thiserror\` 2 + \`anyhow\` 1 |
| **Themes** | 8 built-in palettes + custom TOML themes |
| **Ambient modes** | Sakura, CyberRain, Embers, Off |

The release profile turns on full LTO, \`codegen-units = 1\`, and \`panic = "abort"\` for a small, fast binary.

---

Why Hachi Exists

ASUS laptops on Linux have a great ecosystem — \`asusd\`, \`asusctl\`, \`supergfxctl\`, \`asus-linux.org\` — but the controls are spread across several CLIs, sysfs nodes, and daemons. Checking thermals, switching GPU mode, capping the battery charge limit, finding the process pinning the dGPU, or scanning Wi-Fi usually means juggling three terminals.

Hachi pulls that into one coherent terminal workspace:

- **Hardware** through \`asusd\` D-Bus and UPower, not by scraping \`nvidia-smi\` or editing sysfs by hand.
- **Telemetry** directly from \`/proc\` and \`/sys\`, with a 90-frame rolling history for sparklines and plots.
- **Optional tools** (\`nmcli\`, \`bluetoothctl\`, \`wpctl\`, \`pactl\`, \`fastfetch\`, \`journalctl\`, \`ss\`, \`ip\`, \`ping\`, package managers) via async actors with timeouts.
- **Everything else** — process tree, system diagnostics, Nerd Font Studio, custom themes — built into the same keyboard-driven TUI.

If you do not own an ASUS laptop, \`hachi --demo\` launches a fully interactive hardware simulation so you can explore every tab without touching real hardware.

---

Architecture

Hachi follows a strict actor-based design. The UI thread owns \`App\` and never awaits D-Bus, CLI tools, or filesystem scanning; background actors broadcast state updates over channels, and the event loop batches input plus frame pacing with \`tokio::select!\`.

\`\`\`text
src/
├── main.rs              # Tokio event loop, terminal lifecycle, panic hook, sync output
├── app.rs               # Application state, input handling, modals, command palette
├── cli.rs               # Argument parser + headless subcommand execution
├── cli_tools.rs         # Async CLI integration actor (wpctl, nmcli, bluetoothctl, ...)
├── config.rs            # Persistent appearance preferences (~/.config/hachi/config.conf)
├── daemon.rs            # ASUS D-Bus + UPower hardware actor
├── telemetry.rs         # Async /proc and /sys telemetry poller
├── processes.rs         # /proc scanner, tree/filter/sort engine, signals, priority
├── toolbox.rs           # System info, disks, health, journal, network, updates actor
├── fonts.rs             # Nerd Font catalog, Fontconfig discovery, terminal config writer
├── audio_fft.rs         # Live audio capture, 256-point FFT, MPRIS2 D-Bus media state
├── diagnostics.rs       # Alert evaluation, Markdown/JSON reports, OSC 8 / OSC 52 helpers
├── demo.rs              # Live hardware simulation engine for --demo
├── error.rs             # Typed application errors
├── tests.rs             # Unit, parser, CLI, and full render-matrix tests
└── ui/
    ├── animation.rs     # Springs, easing, smooth rendering primitives
    ├── theme.rs         # 8 palettes, custom TOML themes, density, keycap/badge styles
    ├── icons.rs         # Unified Nerd / Unicode / ASCII glyph packs
    ├── effects.rs       # TachyonFX transitions + ambient particle engine
    ├── header_art.rs    # Animated Cyber / Katana / Minimal header artwork
    ├── font_modal.rs    # Interactive Nerd Font Studio & typography preview
    ├── widgets.rs       # Header, tabs, BatteryKatana, fan curve graph, palette, help
    ├── audio_viz.rs     # Spectrum, waveform, waterfall, goniometer, fader widgets
    ├── telemetry_graph.rs / mem_net_graph.rs / storage_graph.rs / wifi_graph.rs
    ├── chassis.rs       # Laptop chassis blueprint visualization
    └── views_*.rs       # Per-tab views: hardware, media_net, system, processes, toolbox
\`\`\`

### Background Actors

Seven actor handles are spawned at startup (skipped in demo mode):

| Actor | Responsibility |
| :--- | :--- |
| \`DaemonHandle\` | \`asusd\` and UPower D-Bus proxies, hardware intents |
| \`TelemetryHandle\` | \`/proc\` + \`/sys\` polling and 90-frame history ring |
| \`CliToolsHandle\` | \`pactl\`/\`wpctl\`, \`nmcli\`, \`bluetoothctl\`, \`supergfxctl\`, \`tuned-adm\`, \`rfkill\`, \`upower\` |
| \`ProcessHandle\` | \`/proc\` process scanning, detail reads, signals, nice/ionice |
| \`ToolboxHandle\` | fastfetch, disks, systemd health, journal, updates, net diagnostics |
| \`FontsHandle\` | Fontconfig discovery, terminal config updates, Nerd Font installs |
| \`AudioFftHandle\` | \`parec\`/\`pw-cat\` capture, FFT spectrum, MPRIS2 media state |

The main loop places a frame-timer sleep and Crossterm's \`EventStream\` into a single \`tokio::select!\`. Rendering wraps each frame in terminal **synchronized output** sequences to prevent flicker, and a panic hook restores raw mode, leaves the alternate screen, and disables mouse capture even on a crash. Frame pacing is adaptive: an \`IDLE\` mode stops redrawing unless actor updates arrive, while active animations and key presses run at the full 60 FPS target. Mouse movement is processed without forcing a redraw.

---

The Six Tabs

| Tab | Key | Capabilities |
| :--- | :--- | :--- |
| **Overview** | \`1\` | Power profiles, AC/battery auto-profile cycling, battery charge limiter, one-shot 100% charge, editable CPU/GPU fan curves, live fan telemetry |
| **Hardware** | \`2\` | Display and keyboard backlight, GPU mode, CPU scaling/governor/EPP, tuned profiles, Aura RGB controls, \`hwmon\` sensor and fan matrix |
| **Media & Net** | \`3\` | PipeWire/PulseAudio deck with audio visualizers, sink selection, mute, MPRIS2 transport, Wi-Fi scanning/connecting, Bluetooth, RFKill |
| **System** | \`4\` | Braille CPU/temperature plots, up to 24 per-core bars, memory/swap and network sparklines, storage graphs, systemd service monitor, CLI backend matrix, inline Appearance and quick actions |
| **Processes** | \`5\` | Process table and tree, live filtering, sorting, per-core CPU and memory columns, pause/follow, inspection graphs, signals, nice and ionice |
| **Toolbox** | \`6\` | Fastfetch/system info, disk usage, systemd health, journal filtering, package update sources, network routes, ping tests, listening sockets |

Two extra ergonomics show up across the UI: **panel zoom** lets you focus a single panel full-screen, and **zen mode** strips the chrome for a distraction-free telemetry view. System views also include a time-machine scrubber for rewinding through the rolling telemetry history.

---

Hardware Control Through D-Bus

Hachi's hardware actor talks to ASUS Linux daemons over D-Bus with pure-Rust \`zbus\` proxies:

- \`xyz.ljones.Platform\` — platform profile choice/set, AC and battery auto profiles, charge control end threshold, one-shot full charge, and \`asusd\` version discovery.
- \`xyz.ljones.Backlight\` — primary display brightness.
- \`org.freedesktop.UPower.KbdBacklight\` — keyboard backlight brightness.
- UPower — battery presence, capacity, health, power draw, and AC state.

A few details worth knowing:

- **Power profiles** are available as Quiet, Balanced, Performance, and Low Power. Hachi handles the \`asusd\` 6.x mapping correctly: \`0=Balanced, 1=Performance, 2=Quiet, 3=LowPower\`, with a fallback for older \`asusd\` versions where \`3\` meant Quiet.
- **Auto-profile cycling** can switch the platform profile automatically on AC versus battery, with independent profiles and enabled flags.
- **Charge limiting** clamps the end threshold and offers a one-shot \`100%\` full-charge trigger when you know you are travelling.
- **Fan curves** are editable point-by-point with four presets — Silent, Balanced, Aggressive, and Max — plus custom curves, target switching between CPU and GPU, and live tachometer feedback. Points are validated and pushed to \`asusd\` via \`asusctl\`.
- **GPU modes** are managed through \`supergfxctl\`: Integrated, Hybrid, AsusMuxDgpu (dedicated), VFIO, and status queries. On battery, Hachi also surfaces **dGPU wake culprits** — the processes keeping the discrete GPU awake — and lets you kill them from the UI.
- **Aura RGB** (keyboard/chassis lighting on supported models) supports effect modes, speeds, link modes, color presets, and a thermal link mode that shifts the lighting color with CPU temperature.
- **Backlights and CPU scaling** expose display/keyboard brightness, governors, EPP hints, and tuned profiles through \`cli_tools\`.

When \`asusd\` is unavailable, Hachi falls back gracefully: the dashboard still renders telemetry and reports the disconnected hardware backend instead of failing.

---

Telemetry from /proc and /sys

The telemetry actor polls Linux's native interfaces and keeps a rolling history of 90 frames for charts and scrub-back inspection. Every snapshot includes:

- **CPU** — aggregate and per-core usage, average and max frequency, governor, EPP, available governors, and package power from Intel RAPL energy counters.
- **Memory** — detailed \`/proc/meminfo\` breakdown, pressure stall information (PSI), swap usage, and per-process totals.
- **Thermals and fans** — \`hwmon\` sensor matrix (CPU, NVMe, Wi-Fi, board sensors), fan RPM sensors, primary fan speed.
- **Battery** — percent, status, power draw in watts, health/capacity, cycle count, time estimates, and AC source.
- **Storage and network** — disk I/O from \`/proc/diskstats\` with per-device throughput graphs, throughput in KB/s, packets per second, errors, link speed, and all interfaces.
- **System** — load average, uptime, kernel, hostname, product and board names, and detected GPU model.

The **System** tab turns that stream into braille-dot CPU and temperature plots, per-core bar meters (up to 24 cores), memory/swap sparklines, network and storage graphs, a systemd service monitor, and an availability matrix showing which CLI backends are installed.

---

Media, Audio FFT, and Networking

The **Media & Net** tab is more than a volume slider. It includes an in-app audio lab:

- **Audio backend** — PipeWire or PulseAudio through \`wpctl\` / \`pactl\`, with sink selection, volume sliders with dB readouts, mute toggles, source selection, stream meters, and default-device management.
- **Live audio analysis** — \`AudioFftHandle\` captures audio via \`parec\` or \`pw-cat\` and computes a **256-point FFT** with **20 spectrum bands**, **64 waveform samples**, RMS/peak levels, and a **32-row waterfall history**.
- **Visualizers** — mirrored spline spectrum, LED EQ, oscilloscope waveform, phase goniometer, waterfall heatmap, ridge cascade, and a vertical master rack. Ballistics smoothing keeps the meters readable instead of jittering.
- **MPRIS2 media control** — Hachi queries session D-Bus directly for active players, track metadata, position, and length, with play/pause, next/previous, seek, and player cycling. The demo mode seeds a "spotify" player for testing.
- **Wi-Fi** — \`nmcli\` scanning with band filters (2.4/5/6 GHz), signal history graphs, security badges, passphrase entry, and connect/disconnect actions.
- **Bluetooth** — \`bluetoothctl\` power and device list, connect/disconnect, and device status.
- **RFKill** — radio device listing with soft/hard block state and toggles.

---

Process Monitoring

The **Processes** tab reads \`/proc\` directly and builds a fast, interactive process explorer:

- **Table and tree views** with branch collapse, subtree CPU/memory aggregation, and a live filter (press \`/\` or \`f\` to filter, \`Delete\` to clear).
- **Sorting and columns** — CPU, memory percent, per-core CPU breakdown, PID, name, user, state, and command line; reverse sort and a "mine only" filter.
- **Sampling controls** — pause sampling, follow a PID, and freeze the snapshot for inspection.
- **Inspection** — per-process detail panel with CPU/memory history graphs, command line, executable path, status, I/O counters, and priority info.
- **Signals** — send SIGTERM with \`t\`, SIGKILL with \`K\`, or open a signal picker with \`s\`.
- **Priority editing** — adjust **nice** values and **ionice** class/level from the UI, with validation and error reporting.
- **Row caching** — rendered rows are cached and invalidated on state changes so large process tables stay smooth at 60 FPS.

The parser handles tricky \`/proc/<pid>/stat\` fields with spaces and parentheses in process names, plus status, I/O, and \`/etc/passwd\` UID mapping.

---

Toolbox and Diagnostics

The **Toolbox** tab is the "what is wrong with this machine?" screen:

- **System information** — \`fastfetch\` integration with fallback static host details.
- **Disks** — \`df\` usage per filesystem, sortable, with warning thresholds.
- **Systemd health** — failed units, filtered journal errors and warnings via \`journalctl\`.
- **Package updates** — checks \`dnf\`, \`checkupdates\` (Arch), \`apt\`, and \`flatpak\` and reports pending updates per source.
- **Network diagnostics** — interface list and routes via \`ip\`, listening sockets via \`ss\`, and LAN/WAN \`ping\` tests with live results.
- **Diagnostic alerts** — the \`diagnostics\` module evaluates live state and raises actionable alerts:
  - **Critical**: CPU at ≥88°C in Performance mode or with fan curves disabled → "Cool Down" remediation.
  - **Warning**: battery drain ≥28 W while on battery in Performance → one-key switch to Quiet.
  - **Warning**: dGPU awake on battery with named wake culprits → jump to the dGPU panel.
  - **Info**: battery wear below 85% health with a ≥95% charge ceiling → one-key 80% limit.
  - **Warning**: failed systemd units, or any filesystem ≥90% full.
- **Exportable snapshots** — generate Markdown or JSON diagnostic reports directly from the TUI or CLI, including hardware state, telemetry, tool availability, and alerts. The TUI copies diagnostics via **OSC 52** clipboard escape sequences and renders clickable **OSC 8** hyperlinks.

---

Headless CLI and Status Bars

Hachi is also a scriptable CLI. Launching with no arguments opens the TUI; everything else runs headless with clean exit codes:

\`\`\`bash
# Status line in four formats
hachi status
hachi status --json
hachi status --waybar
hachi status --tmux
hachi status --plain --no-color

# Poll continuously for a status bar or script
hachi watch --interval 2 --count 10 --waybar

# Hardware controls
hachi profile quiet | balanced | performance | next
hachi limit 80
hachi fan silent | balanced | aggressive | max | auto | custom
hachi gpu status | integrated | hybrid | dedicated | vfio

# Diagnostics and customization
hachi export --md --out hachi-report.md
hachi export --json
hachi themes
hachi completions bash   # or zsh / fish
\`\`\`

Useful launch overrides for the TUI:

| Flag | Effect |
| :--- | :--- |
| \`--demo\` | Launch the live hardware sandbox |
| \`--tab <1-6\\|name>\` | Start on a specific tab |
| \`--theme <name>\` | Select a built-in or custom theme |
| \`--no-fx\` / \`--reduced-motion\` | Disable ambient particles or snap springs immediately |
| \`--density compact\\|spacious\` | Pick layout density |
| \`--no-color\` | Monochrome / ANSI-friendly rendering |
| \`--perf-hud\` | Show frame timing and pacing telemetry |

The \`--waybar\` and \`--tmux\` formats emit compact colored segments with profile-aware classes, so Hachi doubles as a status-bar daemon without a second process.

\`--demo\` runs a complete in-memory simulation (\`DemoSim\`): CPU/temperature/fan curves react to time and a 12-second stress trigger, telemetry history fills in, and synthetic Wi-Fi networks, Bluetooth devices, services, processes, disks, and MPRIS playback let you exercise every modal and view on any Linux machine.

---

The Visual System

Hachi is a terminal app that takes its "Ronin cyberpunk" identity seriously.

### Themes

Eight built-in palettes cycle with \`t\`:

1. **Ronin** (default) — deep ink and cyber accents
2. **Golden Hachi**
3. **Sakura Dusk**
4. **Emerald Matrix**
5. **Tokyo Night**
6. **Catppuccin Mocha**
7. **Kanagawa**
8. **Native ANSI-16**

You can also drop \`.toml\` files into \`~/.config/hachi/themes/\` to define **custom themes** — palette colors parsed into Ratatui RGB values, selectable from the theme cycler and CLI. A transparent background mode and a monochrome/no-color mode are toggles in the Appearance panel or launch flags.

### Motion and effects

- **60 FPS spring engine** with configurable stiffness/damping for smooth gauge and selection motion.
- **TachyonFX transitions** for boot cascade, tab slides, profile surges, focus glints, modal opens, action pulses, and profile glitches.
- **Ambient particles** — Sakura petals, CyberRain, Embers, or Off — driven by a resize-aware ambient engine that interacts with thermal state.
- **Reduced-motion mode** snaps springs immediately and skips particle/effect work.
- **Header artwork** — Cyber, Katana, and Minimal logo styles with an animated banner.
- **Glyph packs** — Nerd Font, Unicode, and ASCII fallbacks so the UI stays readable over any terminal or font setup.
- **Density** — Compact and Spacious layouts.
- **Widgets** — BatteryKatana segmented charge gauge, braille fan-curve graph, keycap hints, which-key popup, fuzzy command palette, toasts, and modal dialogs.

### Nerd Font Studio

Press \`f\` on most tabs to open the **Nerd Font Studio**:

- Detects installed terminals (Ghostty, Kitty, Alacritty, WezTerm, Foot, GNOME/Ptyxis) and their current fonts.
- Queries Fontconfig for available monospace families and merges them with a curated catalog of 24 Nerd Fonts.
- Edits terminal configs in place for **Ghostty**, **Kitty**, **Alacritty**, **WezTerm**, **Foot**, and **GNOME/Ptyxis**, preserving symlinked dotfiles.
- Installs missing Nerd Fonts directly from \`ryanoasis/nerd-fonts\` in a background actor.
- Adjusts font size and cycles the target backend.

Appearance preferences persist to \`$XDG_CONFIG_HOME/hachi/config.conf\` (or \`~/.config/hachi/config.conf\`), written atomically through a temporary file and preserving symlinks.

---

Keybindings

| Key | Action |
| :--- | :--- |
| \`1\`–\`6\` / \`[\` / \`]\` | Switch tabs |
| \`Tab\` / \`Shift+Tab\` / \`H\` / \`L\` | Cycle panels |
| \`j\` / \`k\` / \`↑\` / \`↓\` | Navigate or scroll |
| \`←\` / \`→\` / \`h\` / \`l\` | Adjust sliders or edit controls |
| \`Enter\` / \`Space\` | Confirm, toggle, or edit |
| \`:\` / \`Ctrl+P\` | Open command palette |
| \`f\` | Open Nerd Font Studio (Tabs 1–4, 6) |
| \`s\` / \`t\` / \`d\` / \`m\` | Cycle ambient effect / theme / density / reduced motion |
| \`r\` | Refresh hardware and CLI backends |
| \`a\` / \`b\` | Cycle AC / battery auto-profiles (Overview) |
| \`o\` | One-shot 100% charge (Overview) |
| \`c\` / \`p\` / \`e\` | Fan curve target / preset / enable toggle |
| \`R\` | Rescan Wi-Fi networks |
| \`/\` or \`f\` / \`Delete\` | Filter processes / clear filter |
| \`e\` / \`Space\` / \`A\` | Process tree / collapse branch / subtree aggregation |
| \`r\` / \`c\` / \`M\` / \`u\` | Reverse sort / per-core CPU / memory % / mine-only |
| \`p\` / \`F\` / \`Enter\` | Pause sampling / follow PID / inspect process |
| \`t\` / \`K\` / \`s\` / \`n\` | SIGTERM / SIGKILL / signal picker / edit priority |
| \`u\` / \`p\` / \`e\` | Check updates / ping LAN & WAN / health filter |
| \`?\` / \`Esc\` | Help / close modal or cancel |
| \`q\` / \`Ctrl+C\` | Quit |

The palette is fuzzy-searched and backed by a command registry, so nearly every action is also reachable without memorizing a key.

---

Installation

### Prerequisites

- Linux
- Stable Rust toolchain
- \`asusd\` / \`asusctl\` for ASUS hardware controls
- \`supergfxctl\` for GPU mode switching
- A terminal with mouse and alternate-screen support

Optional tools are auto-detected on \`PATH\`: \`pactl\`, \`wpctl\`, \`nmcli\`, \`bluetoothctl\`, \`tuned-adm\`, \`rfkill\`, \`upower\`, \`systemctl\`, \`brightnessctl\`, \`fastfetch\`, \`df\`, \`journalctl\`, \`ss\`, \`ip\`, \`ping\`, \`dnf\`, \`checkupdates\`, \`apt\`, and \`flatpak\`.

### Build from Source

\`\`\`bash
git clone https://github.com/lxrdxe7o/hachi.git
cd hachi
cargo build --release
./target/release/hachi
\`\`\`

Or for development:

\`\`\`bash
cargo run
cargo run -- --demo
\`\`\`

ASUS hardware support comes from [asus-linux.org](https://asus-linux.org/); install \`asusd\`, \`asusctl\`, and \`supergfxctl\` according to your distro before expecting hardware controls to light up. Hachi itself still runs without them — the hardware backend simply reports disconnected and optional integrations show as unavailable.

---

Testing and Development

The test suite is unusually thorough for a TUI project: 57 tests cover D-Bus and CLI parsers, \`/proc\` parsing edge cases, fan curve validation, config round-trips, terminal config writers, audio FFT ballistics, theme TOML parsing, demo pacing, and full **Ratatui \`TestBackend\` render matrices** across tabs, modals, themes, densities, glyph packs, and terminal sizes.

\`\`\`bash
cargo test
cargo fmt --check
cargo clippy --all-targets --all-features -- -D warnings
\`\`\`

Contributions follow two hard rules: preserve the actor-based architecture, and keep every CLI integration non-blocking with a timeout and clean degradation when a tool is absent or inaccessible.

---

Links

- **Repository:** [github.com/lxrdxe7o/hachi](https://github.com/lxrdxe7o/hachi)
- **License:** MIT
- **Related:** [ASUS Linux](https://asus-linux.org/) · [Ratatui](https://ratatui.rs/) · [TachyonFX](https://github.com/joshka/tachyonfx)

Hachi is the terminal companion I wanted for an ASUS laptop on Linux: one keypress away from the fan curve, one palette search away from the failing service, and fast enough to feel native at 60 FPS. Clone it, try \`--demo\`, and bend it to your own machine.`,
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
