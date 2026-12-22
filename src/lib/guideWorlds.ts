export interface GuideWorldAsset {
  slug: string;
  still: string;
  clip: string;
  accent: string;
  badge: string;
  eyebrow: string;
  label: string;
}

export const GUIDE_WORLDS: Record<string, GuideWorldAsset> = {
  'arch-linux-hyprland-dotfiles': {
    slug: 'arch-linux-hyprland-dotfiles',
    still: '/meander/assets/guides/guide-arch-hyprland.webp',
    clip: '/meander/assets/guides/vid/guide-arch-hyprland.mp4',
    accent: 'var(--meander-accent-hyprland)',
    badge: 'LAB-002 // WAYLAND',
    eyebrow: 'ARCH LINUX · HYPRLAND · GNU STOW',
    label: 'Arch + Hyprland',
  },
  'my-neovim-setup': {
    slug: 'my-neovim-setup',
    still: '/meander/assets/guides/guide-krakenvim.webp',
    clip: '/meander/assets/guides/vid/guide-krakenvim.mp4',
    accent: 'var(--meander-accent-krakenvim)',
    badge: 'LAB-001 // 93.54MS',
    eyebrow: 'PURE-LUA NEOVIM · 81 PLUGINS',
    label: 'KrakenVim',
  },
  'nullwave-cli-spotify-tui': {
    slug: 'nullwave-cli-spotify-tui',
    still: '/meander/assets/guides/guide-nullwave.webp',
    clip: '/meander/assets/guides/vid/guide-nullwave.mp4',
    accent: 'var(--meander-accent-rustbench)',
    badge: 'LAB-003 // SOLOIST',
    eyebrow: 'RUST · RATATUI · SPOTIFY TUI',
    label: 'Nullwave',
  },
  'hachi-asus-linux-tui': {
    slug: 'hachi-asus-linux-tui',
    still: '/meander/assets/guides/guide-hachi.webp',
    clip: '/meander/assets/guides/vid/guide-hachi.mp4',
    accent: 'var(--meander-accent-lid)',
    badge: 'LAB-004 // 60 FPS',
    eyebrow: 'RUST · D-BUS · ASUS LINUX',
    label: 'Hachi',
  },
};

export const DRAFT_TEASER_STILLS: Record<string, string> = {
  'xero-shell-quickshell-wayland': '/meander/assets/editorial/draft-xero-shell.webp',
  'deaddrop-client-side-encryption': '/meander/assets/editorial/draft-deaddrop.webp',
  'xero-dev-next-to-astro': '/meander/assets/editorial/draft-astro-migration.webp',
};

export function getGuideWorld(slug: string): GuideWorldAsset | undefined {
  return GUIDE_WORLDS[slug];
}
