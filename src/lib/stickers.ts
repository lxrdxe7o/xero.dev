export type StickerShape = 'wide' | 'tall' | 'draft';

export type StickerDraft = {
  title: string;
  tag: string;
  tease: string;
};

export type StickerDefinition = {
  src: string;
  width: number;
  height: number;
  shape: StickerShape;
  label: string;
  href?: string;
  draft?: StickerDraft;
};

export type StickerId =
  | 'arch'
  | 'btw'
  | 'clear-vinyl'
  | 'clock'
  | 'deaddrop'
  | 'dhaka-bangla'
  | 'dotfiles'
  | 'draft-shell'
  | 'draft-deaddrop'
  | 'glow'
  | 'hachi'
  | 'hyprland'
  | 'kuro'
  | 'mikeneko'
  | 'neovim'
  | 'shiro'
  | 'tora'
  | 'xero-shell';

/**
 * Sticker plates carried over from the previous Lid edition. Repo stickers keep
 * their original destination; non-link stickers remain purely decorative.
 */
export const STICKERS: Record<StickerId, StickerDefinition> = {
  arch: {
    src: '/assets/plates/sticker-arch.png',
    width: 516,
    height: 276,
    shape: 'wide',
    label: 'Arch Linux',
  },
  btw: {
    src: '/assets/plates/sticker-btw.png',
    width: 360,
    height: 228,
    shape: 'wide',
    label: 'Arch BTW',
  },
  'clear-vinyl': {
    src: '/assets/plates/sticker-clear-vinyl.png',
    width: 360,
    height: 335,
    shape: 'tall',
    label: 'Xero clear vinyl',
  },
  clock: {
    src: '/assets/plates/sticker-clock.png',
    width: 360,
    height: 360,
    shape: 'tall',
    label: 'Dhaka clock',
  },
  deaddrop: {
    src: '/assets/plates/sticker-deaddrop.png',
    width: 570,
    height: 264,
    shape: 'wide',
    label: 'DeadDrop',
    href: 'https://github.com/lxrdxe7o/DeadDrop',
  },
  'dhaka-bangla': {
    src: '/assets/plates/sticker-dhaka-bangla.png',
    width: 345,
    height: 240,
    shape: 'wide',
    label: 'Dhaka, Bangladesh',
  },
  dotfiles: {
    src: '/assets/plates/sticker-dotfiles.png',
    width: 444,
    height: 156,
    shape: 'wide',
    label: 'dotfiles',
    href: 'https://github.com/lxrdxe7o/dotfiles',
  },
  'draft-shell': {
    src: '/assets/plates/sticker-draft-rust-plate.png',
    width: 515,
    height: 315,
    shape: 'draft',
    label: 'Draft preview: Wayland Shell in QML',
    draft: {
      title: 'Wayland Shell\nin QML',
      tag: 'COMING SOON',
      tease: 'DRAFT // LAB-005',
    },
  },
  'draft-deaddrop': {
    src: '/assets/plates/sticker-draft-docker-plate.png',
    width: 515,
    height: 305,
    shape: 'draft',
    label: 'Draft preview: DeadDrop Encryption',
    draft: {
      title: 'DeadDrop\nEncryption',
      tag: 'COMING SOON',
      tease: 'DRAFT // LAB-006',
    },
  },
  glow: {
    src: '/assets/plates/sticker-glow.png',
    width: 435,
    height: 345,
    shape: 'tall',
    label: 'Phosphor glow cat',
  },
  hachi: {
    src: '/assets/plates/sticker-hachi.png',
    width: 408,
    height: 222,
    shape: 'wide',
    label: 'hachi',
    href: 'https://github.com/lxrdxe7o/hachi',
  },
  hyprland: {
    src: '/assets/plates/sticker-hyprland.png',
    width: 558,
    height: 192,
    shape: 'wide',
    label: 'Hyprland',
  },
  kuro: {
    src: '/assets/plates/sticker-kuro.png',
    width: 372,
    height: 324,
    shape: 'tall',
    label: 'kuro-nekoo-215',
    href: 'https://github.com/lxrdxe7o/kuro-nekoo-215',
  },
  mikeneko: {
    src: '/assets/plates/sticker-mikeneko.png',
    width: 288,
    height: 312,
    shape: 'tall',
    label: 'mikeneko',
    href: 'https://github.com/lxrdxe7o/mikeneko',
  },
  neovim: {
    src: '/assets/plates/sticker-neovim.png',
    width: 387,
    height: 192,
    shape: 'wide',
    label: 'Neovim',
  },
  shiro: {
    src: '/assets/plates/sticker-shiro.png',
    width: 378,
    height: 306,
    shape: 'tall',
    label: 'shiro-nekoo-115',
    href: 'https://github.com/lxrdxe7o/shiro-nekoo-115',
  },
  tora: {
    src: '/assets/plates/sticker-tora.png',
    width: 354,
    height: 324,
    shape: 'tall',
    label: 'tora-neko-311',
    href: 'https://github.com/lxrdxe7o/tora-neko-311',
  },
  'xero-shell': {
    src: '/assets/plates/sticker-xero-shell.png',
    width: 366,
    height: 324,
    shape: 'tall',
    label: 'xero-shell',
    href: 'https://github.com/lxrdxe7o/xero-shell',
  },
};
