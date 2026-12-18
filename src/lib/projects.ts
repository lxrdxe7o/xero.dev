export interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  stack: string;
  date: string;
  url: string;
  kind: "sys" | "sec" | "tool" | "cat";
  stickerPlate: string;
}

export const projects: ProjectItem[] = [
  {
    id: "PRJ-001",
    slug: "xero-shell",
    name: "xero-shell",
    tagline: "Arch dotfiles, Hyprland widgets & shell workflow scripts",
    stack: "qml · shell · hyprland",
    date: "2026-01-19",
    url: "https://github.com/lxrdxe7o/xero-shell",
    kind: "sys",
    stickerPlate: "/assets/plates/sticker-xero-shell.png",
  },
  {
    id: "PRJ-002",
    slug: "krakenvim",
    name: "KrakenVim",
    tagline:
      "Modular Neovim IDE configuration with LSP, DAP & 15+ colorschemes",
    stack: "lua · neovim · lazy",
    date: "2026-01-15",
    url: "https://github.com/lxrdxe7o/KrakenVim",
    kind: "tool",
    stickerPlate: "/assets/plates/sticker-neovim.png",
  },
  {
    id: "PRJ-003",
    slug: "deaddrop",
    name: "DeadDrop",
    tagline:
      "Ephemeral encrypted peer file transfer utility for local networks",
    stack: "rust · crypto · cli",
    date: "2026-01-09",
    url: "https://github.com/lxrdxe7o/DeadDrop",
    kind: "sec",
    stickerPlate: "/assets/plates/sticker-deaddrop.png",
  },
  {
    id: "PRJ-004",
    slug: "hachi",
    name: "hachi",
    tagline:
      "Minimalist container & environment companion named after a stripey cat",
    stack: "docker · go · linux",
    date: "2025-12-18",
    url: "https://github.com/lxrdxe7o/hachi",
    kind: "tool",
    stickerPlate: "/assets/plates/sticker-hachi.png",
  },
  {
    id: "PRJ-005",
    slug: "dotfiles",
    name: "dotfiles",
    tagline: "Arch Linux + Hyprland + Waybar + Rofi system configuration repo",
    stack: "arch · hyprland · zsh",
    date: "2026-01-18",
    url: "https://github.com/lxrdxe7o/dotfiles",
    kind: "sys",
    stickerPlate: "/assets/plates/sticker-dotfiles.png",
  },
  {
    id: "PRJ-006",
    slug: "shiro-nekoo-115",
    name: "shiro-nekoo-115",
    tagline: "White pixel-cat workspace experiment and dotfiles sandbox",
    stack: "css · html · linux",
    date: "2025-11-12",
    url: "https://github.com/lxrdxe7o/shiro-nekoo-115",
    kind: "cat",
    stickerPlate: "/assets/plates/sticker-shiro.png",
  },
  {
    id: "PRJ-007",
    slug: "tora-neko-311",
    name: "tora-neko-311",
    tagline: "Orange tabby cat repository for small scripts and quick hacks",
    stack: "shell · python · git",
    date: "2025-10-08",
    url: "https://github.com/lxrdxe7o/tora-neko-311",
    kind: "cat",
    stickerPlate: "/assets/plates/sticker-tora.png",
  },
  {
    id: "PRJ-008",
    slug: "kuro-nekoo-215",
    name: "kuro-nekoo-215",
    tagline: "Black pixel-cat playground for terminal & shader prototypes",
    stack: "typescript · neovim",
    date: "2025-09-21",
    url: "https://github.com/lxrdxe7o/kuro-nekoo-215",
    kind: "cat",
    stickerPlate: "/assets/plates/sticker-kuro.png",
  },
  {
    id: "PRJ-009",
    slug: "mikeneko",
    name: "mikeneko",
    tagline: "Calico cat config lab for Wayland & keyboard experimentation",
    stack: "hyprland · wayland",
    date: "2025-08-14",
    url: "https://github.com/lxrdxe7o/mikeneko",
    kind: "cat",
    stickerPlate: "/assets/plates/sticker-mikeneko.png",
  },
];
