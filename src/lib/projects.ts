export interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  stack: string;
  updatedAt: string;
  url: string;
  docsUrl?: string;
  kind: "sys" | "sec" | "tool" | "cat";
  stickerPlate: string;
  dioramaBadge: string;
}

export const projects: ProjectItem[] = [
  {
    id: "PRJ-001",
    slug: "hachi",
    name: "hachi",
    tagline:
      "60 FPS ASUS Linux control center with hardware controls and live system telemetry",
    stack: "rust · ratatui · asusd",
    updatedAt: "2026-12-17",
    url: "https://github.com/lxrdxe7o/hachi",
    kind: "sys",
    stickerPlate: "/assets/plates/sticker-hachi.png",
    dioramaBadge: "/meander/assets/editorial/prj-hachi.webp",
  },
  {
    id: "PRJ-002",
    slug: "nullwave-cli",
    name: "nullwave-cli",
    tagline:
      "Single-binary Spotify TUI and scriptable CLI powered by Spotify's Soloist daemon",
    stack: "rust · ratatui · spotify",
    updatedAt: "2026-12-14",
    url: "https://github.com/lxrdxe7o/nullwave-cli",
    kind: "tool",
    stickerPlate: "/assets/plates/sticker-draft-rust-plate.png",
    dioramaBadge: "/meander/assets/editorial/prj-nullwave.webp",
  },
  {
    id: "PRJ-003",
    slug: "krakenvim",
    name: "KrakenVim",
    tagline:
      "Pure-Lua Neovim IDE — 81 plugins, 232 keymaps, 93.54ms cold boot",
    stack: "lua · neovim · lazy.nvim",
    updatedAt: "2026-11-28",
    url: "https://github.com/lxrdxe7o/KrakenVim",
    docsUrl: "https://lxrdxe7o.github.io/KrakenVim-Press/",
    kind: "tool",
    stickerPlate: "/assets/plates/sticker-neovim.png",
    dioramaBadge: "/meander/assets/editorial/prj-krakenvim.webp",
  },
  {
    id: "PRJ-004",
    slug: "dotfiles",
    name: "dotfiles",
    tagline:
      "GNU Stow-managed Arch Linux and Hyprland developer environment",
    stack: "arch · hyprland · gnu-stow",
    updatedAt: "2026-07-31",
    url: "https://github.com/lxrdxe7o/dotfiles",
    kind: "sys",
    stickerPlate: "/assets/plates/sticker-dotfiles.png",
    dioramaBadge: "/meander/assets/editorial/prj-dotfiles.webp",
  },
  {
    id: "PRJ-005",
    slug: "xero-shell",
    name: "xero-shell",
    tagline:
      "Golden Noir Wayland desktop shell for Hyprland, built with pure QML",
    stack: "qml · quickshell · wayland",
    updatedAt: "2026-01-17",
    url: "https://github.com/lxrdxe7o/xero-shell",
    kind: "sys",
    stickerPlate: "/assets/plates/sticker-xero-shell.png",
    dioramaBadge: "/meander/assets/editorial/prj-xero-shell.webp",
  },
  {
    id: "PRJ-006",
    slug: "deaddrop",
    name: "DeadDrop",
    tagline:
      "Ephemeral file-sharing service with client-side ChaCha20-Poly1305 encryption",
    stack: "typescript · cpp/wasm · python",
    updatedAt: "2026-01-15",
    url: "https://github.com/lxrdxe7o/DeadDrop",
    kind: "sec",
    stickerPlate: "/assets/plates/sticker-deaddrop.png",
    dioramaBadge: "/meander/assets/editorial/prj-deaddrop.webp",
  },
];
