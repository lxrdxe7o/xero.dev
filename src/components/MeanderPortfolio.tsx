import type { MeanderSection } from '@/lib/meander-engine';
import MeanderWorldShell from './MeanderWorldShell';

const BRAND = { name: 'lxrdxe7o.dev', href: '#top' };
const TOP_CTA = { label: 'Read The Lab', href: '/lab' };

const SECTIONS: MeanderSection[] = [
  {
    id: 'lid',
    label: 'The Lid',
    still: '/meander/assets/lid.webp',
    clip: '/meander/assets/vid/lid.mp4',
    clipWebm: '/meander/assets/vid/lid.webm',
    accent: 'var(--meander-accent-lid)',
    scroll: 1.5,
    linger: 0.28,
    badge: '00 // HOME',
    eyebrow: 'DHAKA // ARCH & HYPRLAND WORKSHOP',
    title: "Hey, I'm xero.",
    body: 'Linux enthusiast in Dhaka building Rust terminal tools, Hyprland setups, and reproducible field guides.',
    tags: ['Arch Linux', 'Rust', 'Dhaka'],
    cards: [
      { label: 'About xero', meta: 'Specs & stack', href: '/about', badge: 'SPEC' },
      { label: 'Contact', meta: 'Email & GitHub', href: '/contact', badge: 'PING' },
    ],
  },
  {
    id: 'hyprland',
    label: 'Hyprland',
    still: '/meander/assets/hyprland.webp',
    clip: '/meander/assets/vid/hyprland.mp4',
    clipWebm: '/meander/assets/vid/hyprland.webm',
    accent: 'var(--meander-accent-hyprland)',
    scroll: 1.35,
    badge: 'WAYLAND',
    eyebrow: 'DOTFILES & XERO-SHELL',
    title: 'Tiled Wayland from bare metal.',
    body: 'GNU Stow-managed Arch + Hyprland dotfiles paired with xero-shell, a golden-noir desktop shell in pure QML.',
    tags: ['Hyprland', 'GNU Stow', 'QML'],
    cards: [
      {
        label: 'dotfiles',
        meta: 'arch · hyprland · gnu-stow',
        href: 'https://github.com/lxrdxe7o/dotfiles',
        badge: 'PRJ-004',
        external: true,
      },
      {
        label: 'xero-shell',
        meta: 'qml · quickshell · wayland',
        href: 'https://github.com/lxrdxe7o/xero-shell',
        badge: 'PRJ-005',
        external: true,
      },
      {
        label: 'Arch + Hyprland Guide',
        meta: '12 min read',
        href: '/lab/arch-linux-hyprland-dotfiles',
        badge: 'LAB-002',
      },
    ],
  },
  {
    id: 'krakenvim',
    label: 'KrakenVim',
    still: '/meander/assets/krakenvim.webp',
    clip: '/meander/assets/vid/krakenvim.mp4',
    clipWebm: '/meander/assets/vid/krakenvim.webm',
    accent: 'var(--meander-accent-krakenvim)',
    scroll: 1.35,
    badge: '93.54ms BOOT',
    eyebrow: 'KRAKENVIM // PURE-LUA IDE',
    title: '81 plugins, 93.54ms cold boot.',
    body: 'A handcrafted pure-Lua Neovim setup with 232 keymaps, documented end-to-end in KrakenVim Press.',
    tags: ['Neovim', 'Lua', 'lazy.nvim'],
    cards: [
      {
        label: 'KrakenVim',
        meta: 'lua · neovim · lazy.nvim',
        href: 'https://github.com/lxrdxe7o/KrakenVim',
        badge: 'PRJ-003',
        external: true,
      },
      {
        label: 'KrakenVim Press',
        meta: 'Full field manual',
        href: 'https://lxrdxe7o.github.io/KrakenVim-Press/',
        badge: 'DOCS',
        external: true,
      },
      {
        label: 'Zero to IDE Guide',
        meta: '18 min read',
        href: '/lab/my-neovim-setup',
        badge: 'LAB-001',
      },
    ],
  },
  {
    id: 'rustbench',
    label: 'Rust Tools',
    still: '/meander/assets/rustbench.webp',
    clip: '/meander/assets/vid/rustbench.mp4',
    clipWebm: '/meander/assets/vid/rustbench.webm',
    accent: 'var(--meander-accent-rustbench)',
    scroll: 1.4,
    badge: 'RATATUI',
    eyebrow: 'HACHI & NULLWAVE-CLI',
    title: 'Fast Rust tools for the terminal.',
    body: '60 FPS ASUS Linux hardware telemetry in hachi alongside nullwave-cli, a single-binary Spotify TUI.',
    tags: ['Rust', 'Ratatui', 'asusd'],
    cards: [
      {
        label: 'hachi',
        meta: 'rust · ratatui · asusd',
        href: 'https://github.com/lxrdxe7o/hachi',
        badge: 'PRJ-001',
        external: true,
      },
      {
        label: 'Hachi Guide',
        meta: 'ASUS Linux control',
        href: '/lab/hachi-asus-linux-tui',
        badge: 'LAB-004',
      },
      {
        label: 'nullwave-cli',
        meta: 'rust · ratatui · spotify',
        href: 'https://github.com/lxrdxe7o/nullwave-cli',
        badge: 'PRJ-002',
        external: true,
      },
      {
        label: 'Nullwave Guide',
        meta: 'Soloist TUI & CLI',
        href: '/lab/nullwave-cli-spotify-tui',
        badge: 'LAB-003',
      },
    ],
  },
  {
    id: 'finale',
    label: 'The Lab',
    still: '/meander/assets/finale.webp',
    clip: '/meander/assets/vid/finale.mp4',
    clipWebm: '/meander/assets/vid/finale.webm',
    accent: 'var(--meander-accent-finale)',
    scroll: 1.65,
    linger: 0.32,
    badge: 'ARCHIVE',
    eyebrow: 'DEADDROP & THE LAB',
    title: 'Read the guides, steal the configs.',
    body: 'Client-side encrypted DeadDrop, open dotfiles, and step-by-step Linux guides ready to clone or run.',
    tags: ['DeadDrop', 'Open Source', 'The Lab'],
    cards: [
      {
        label: 'DeadDrop',
        meta: 'ChaCha20-Poly1305 E2EE',
        href: 'https://github.com/lxrdxe7o/DeadDrop',
        badge: 'PRJ-006',
        external: true,
      },
      {
        label: 'All Published Guides',
        meta: '4 guides in The Lab',
        href: '/lab',
        badge: 'THE LAB',
      },
    ],
    cta: {
      primary: { label: 'Explore The Lab', href: '/lab' },
      secondary: {
        label: 'GitHub · lxrdxe7o',
        href: 'https://github.com/lxrdxe7o',
      },
    },
  },
];

const CONNECTORS = [
  '/meander/assets/vid/conn1.mp4',
  '/meander/assets/vid/conn2.mp4',
  '/meander/assets/vid/conn3.mp4',
  '/meander/assets/vid/conn4.mp4',
];

const CONNECTORS_WEBM = [
  '/meander/assets/vid/conn1.webm',
  '/meander/assets/vid/conn2.webm',
  '/meander/assets/vid/conn3.webm',
  '/meander/assets/vid/conn4.webm',
];

const CONNECTOR_STILLS = [
  '/meander/assets/conn1.webp',
  '/meander/assets/conn2.webp',
  '/meander/assets/conn3.webp',
  '/meander/assets/conn4.webp',
];

export default function MeanderPortfolio() {
  return (
    <MeanderWorldShell
      activeRoute="/"
      brand={BRAND}
      cta={TOP_CTA}
      hint="scroll to fly in"
      diveScroll={1.5}
      connScroll={1.0}
      crossfade={0.14}
      sections={SECTIONS}
      connectors={CONNECTORS}
      connectorsWebm={CONNECTORS_WEBM}
      connectorStills={CONNECTOR_STILLS}
    />
  );
}
