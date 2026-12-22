import { useEffect, useRef, useState } from "react";
import { mountMeander } from "@/lib/meander-engine.js";
import type { MeanderInstance, MeanderSection } from "@/lib/meander-engine";
import { projects } from "@/lib/projects";
import { blogPosts } from "@/lib/blogData";
import { useDhakaClock } from "@/lib/theme";
import styles from "./MeanderPortfolio.module.css";

const SECTIONS: MeanderSection[] = [
  {
    id: "lid",
    label: "The Lid",
    still: "/meander/assets/lid.webp",
    clip: "/meander/assets/vid/lid.mp4",
    clipWebm: "/meander/assets/vid/lid.webm",
    accent: "var(--meander-accent-lid)",
    scroll: 1.5,
    linger: 0.28,
    badge: "00 // HOME",
    eyebrow: "DHAKA // ARCH & HYPRLAND WORKSHOP",
    title: "Hey, I'm xero.",
    body: "Linux enthusiast in Dhaka building Rust terminal tools, Hyprland setups, and reproducible field guides.",
    tags: ["Arch Linux", "Rust", "Dhaka"],
    cards: [
      { label: "About xero", meta: "Specs & stack", href: "/about", badge: "SPEC" },
      { label: "Contact", meta: "Email & GitHub", href: "/contact", badge: "PING" },
    ],
  },
  {
    id: "hyprland",
    label: "Hyprland",
    still: "/meander/assets/hyprland.webp",
    clip: "/meander/assets/vid/hyprland.mp4",
    clipWebm: "/meander/assets/vid/hyprland.webm",
    accent: "var(--meander-accent-hyprland)",
    scroll: 1.35,
    badge: "WAYLAND",
    eyebrow: "DOTFILES & XERO-SHELL",
    title: "Tiled Wayland from bare metal.",
    body: "GNU Stow-managed Arch + Hyprland dotfiles paired with xero-shell, a golden-noir desktop shell in pure QML.",
    tags: ["Hyprland", "GNU Stow", "QML"],
    cards: [
      {
        label: "dotfiles",
        meta: "arch · hyprland · gnu-stow",
        href: "https://github.com/lxrdxe7o/dotfiles",
        badge: "PRJ-004",
        external: true,
      },
      {
        label: "xero-shell",
        meta: "qml · quickshell · wayland",
        href: "https://github.com/lxrdxe7o/xero-shell",
        badge: "PRJ-005",
        external: true,
      },
      {
        label: "Arch + Hyprland Guide",
        meta: "12 min read",
        href: "/lab/arch-linux-hyprland-dotfiles",
        badge: "LAB-002",
      },
    ],
  },
  {
    id: "krakenvim",
    label: "KrakenVim",
    still: "/meander/assets/krakenvim.webp",
    clip: "/meander/assets/vid/krakenvim.mp4",
    clipWebm: "/meander/assets/vid/krakenvim.webm",
    accent: "var(--meander-accent-krakenvim)",
    scroll: 1.35,
    badge: "93.54ms BOOT",
    eyebrow: "KRAKENVIM // PURE-LUA IDE",
    title: "81 plugins, 93.54ms cold boot.",
    body: "A handcrafted pure-Lua Neovim setup with 232 keymaps, documented end-to-end in KrakenVim Press.",
    tags: ["Neovim", "Lua", "lazy.nvim"],
    cards: [
      {
        label: "KrakenVim",
        meta: "lua · neovim · lazy.nvim",
        href: "https://github.com/lxrdxe7o/KrakenVim",
        badge: "PRJ-003",
        external: true,
      },
      {
        label: "KrakenVim Press",
        meta: "Full field manual",
        href: "https://lxrdxe7o.github.io/KrakenVim-Press/",
        badge: "DOCS",
        external: true,
      },
      {
        label: "Zero to IDE Guide",
        meta: "18 min read",
        href: "/lab/my-neovim-setup",
        badge: "LAB-001",
      },
    ],
  },
  {
    id: "rustbench",
    label: "Rust Tools",
    still: "/meander/assets/rustbench.webp",
    clip: "/meander/assets/vid/rustbench.mp4",
    clipWebm: "/meander/assets/vid/rustbench.webm",
    accent: "var(--meander-accent-rustbench)",
    scroll: 1.4,
    badge: "RATATUI",
    eyebrow: "HACHI & NULLWAVE-CLI",
    title: "Fast Rust tools for the terminal.",
    body: "60 FPS ASUS Linux hardware telemetry in hachi alongside nullwave-cli, a single-binary Spotify TUI.",
    tags: ["Rust", "Ratatui", "asusd"],
    cards: [
      {
        label: "hachi",
        meta: "rust · ratatui · asusd",
        href: "https://github.com/lxrdxe7o/hachi",
        badge: "PRJ-001",
        external: true,
      },
      {
        label: "Hachi Guide",
        meta: "ASUS Linux control",
        href: "/lab/hachi-asus-linux-tui",
        badge: "LAB-004",
      },
      {
        label: "nullwave-cli",
        meta: "rust · ratatui · spotify",
        href: "https://github.com/lxrdxe7o/nullwave-cli",
        badge: "PRJ-002",
        external: true,
      },
      {
        label: "Nullwave Guide",
        meta: "Soloist TUI & CLI",
        href: "/lab/nullwave-cli-spotify-tui",
        badge: "LAB-003",
      },
    ],
  },
  {
    id: "finale",
    label: "The Lab",
    still: "/meander/assets/finale.webp",
    clip: "/meander/assets/vid/finale.mp4",
    clipWebm: "/meander/assets/vid/finale.webm",
    accent: "var(--meander-accent-finale)",
    scroll: 1.65,
    linger: 0.32,
    badge: "ARCHIVE",
    eyebrow: "DEADDROP & THE LAB",
    title: "Read the guides, steal the configs.",
    body: "Client-side encrypted DeadDrop, open dotfiles, and step-by-step Linux guides ready to clone or run.",
    tags: ["DeadDrop", "Open Source", "The Lab"],
    cards: [
      {
        label: "DeadDrop",
        meta: "ChaCha20-Poly1305 E2EE",
        href: "https://github.com/lxrdxe7o/DeadDrop",
        badge: "PRJ-006",
        external: true,
      },
      {
        label: "All Published Guides",
        meta: "4 guides in The Lab",
        href: "/lab",
        badge: "THE LAB",
      },
    ],
    cta: {
      primary: { label: "Explore The Lab", href: "/lab" },
      secondary: {
        label: "GitHub · lxrdxe7o",
        href: "https://github.com/lxrdxe7o",
      },
    },
  },
];

const CONNECTORS = [
  "/meander/assets/vid/conn1.mp4",
  "/meander/assets/vid/conn2.mp4",
  "/meander/assets/vid/conn3.mp4",
  "/meander/assets/vid/conn4.mp4",
];

const CONNECTORS_WEBM = [
  "/meander/assets/vid/conn1.webm",
  "/meander/assets/vid/conn2.webm",
  "/meander/assets/vid/conn3.webm",
  "/meander/assets/vid/conn4.webm",
];

const CONNECTOR_STILLS = [
  "/meander/assets/conn1.webp",
  "/meander/assets/conn2.webp",
  "/meander/assets/conn3.webp",
  "/meander/assets/conn4.webp",
];

export default function MeanderPortfolio() {
  const worldRef = useRef<HTMLElement | null>(null);
  const instanceRef = useRef<MeanderInstance | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const indexBtnRef = useRef<HTMLButtonElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [osReduced, setOsReduced] = useState(false);
  const [motionOverride, setMotionOverride] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const clockText = useDhakaClock();

  useEffect(() => {
    const el = worldRef.current;
    if (!el) return;

    const world = mountMeander(el, {
      brand: { name: "lxrdxe7o.dev", href: "#top" },
      cta: { label: "Read The Lab", href: "/lab" },
      hint: "scroll to fly in",
      particles: false,
      diveScroll: 1.5,
      connScroll: 1.0,
      crossfade: 0.14,
      sections: SECTIONS,
      connectors: CONNECTORS,
      connectorsWebm: CONNECTORS_WEBM,
      connectorStills: CONNECTOR_STILLS,
      onStateChange: (state) => {
        setActiveIndex(state.activeIndex);
        setOsReduced(state.osReducedMotion);
        setMotionOverride(state.motionOverride);
      },
    });
    instanceRef.current = world;

    return () => {
      instanceRef.current = null;
      world.destroy();
    };
  }, []);

  // Keyboard navigation: 1-5 jump to scene, ArrowDown/Up step scene, Escape closes drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drawerOpen) {
        e.preventDefault();
        setDrawerOpen(false);
        indexBtnRef.current?.focus();
        return;
      }
      if (drawerOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key >= "1" && e.key <= String(SECTIONS.length)) {
        e.preventDefault();
        instanceRef.current?.jumpTo(Number(e.key) - 1);
      } else if (e.key === "ArrowDown" || e.key === "j") {
        if (target?.tagName === "A" || target?.tagName === "BUTTON") return;
        e.preventDefault();
        instanceRef.current?.jumpTo(Math.min(SECTIONS.length - 1, activeIndex + 1));
      } else if (e.key === "ArrowUp" || e.key === "k") {
        if (target?.tagName === "A" || target?.tagName === "BUTTON") return;
        e.preventDefault();
        instanceRef.current?.jumpTo(Math.max(0, activeIndex - 1));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, drawerOpen]);

  // Move focus into drawer when opened
  useEffect(() => {
    if (drawerOpen) {
      closeBtnRef.current?.focus();
    }
  }, [drawerOpen]);

  const toggleMotionOverride = () => {
    instanceRef.current?.setMotionOverride(!motionOverride);
  };

  const jumpFromDrawer = (idx: number) => {
    setDrawerOpen(false);
    instanceRef.current?.jumpTo(idx);
  };

  return (
    <>
      <div id="top" />
      <main ref={worldRef} id="world" className={styles.world} />

      <div className={styles.telemetryBar}>
        <div className={styles.clockPill} aria-label="Local Dhaka time">
          <span className={styles.clockDot} aria-hidden="true" />
          <span className="tabular-nums">{clockText}</span>
          <span className={styles.kbdHint} aria-hidden="true">
            · Keys 1–5
          </span>
        </div>
        {osReduced && (
          <button
            type="button"
            className={styles.motionPill}
            onClick={toggleMotionOverride}
          >
            {motionOverride
              ? "3D flight ON · Pause"
              : "Reduced motion · Enable 3D flight"}
          </button>
        )}
      </div>

      <nav aria-label="Site routes" className={styles.siteDock}>
        <button
          ref={indexBtnRef}
          type="button"
          className={styles.dockLink}
          aria-expanded={drawerOpen}
          aria-controls="world-inventory-drawer"
          onClick={() => setDrawerOpen(true)}
        >
          Index
        </button>
        <a href="/lab" className={`${styles.dockLink} ${styles.dockLinkPrimary}`}>
          Lab
        </a>
        <a href="/about" className={styles.dockLink}>
          About
        </a>
        <a href="/contact" className={styles.dockLink}>
          Contact
        </a>
        <a
          href="https://github.com/lxrdxe7o"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.dockLink}
        >
          GitHub
        </a>
      </nav>

      {drawerOpen && (
        <div
          className={styles.drawerScrim}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setDrawerOpen(false);
              indexBtnRef.current?.focus();
            }
          }}
        >
          <aside
            id="world-inventory-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="world-inventory-title"
            className={styles.drawerPanel}
          >
            <div className={styles.drawerHeader}>
              <div>
                <h2 id="world-inventory-title" className={styles.drawerTitle}>
                  World Inventory
                </h2>
                <span className={styles.drawerSubtitle}>
                  6 repos · {blogPosts.filter((p) => !p.isDraft).length} published guides · {SECTIONS.length} scenes
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className={styles.drawerClose}
                onClick={() => {
                  setDrawerOpen(false);
                  indexBtnRef.current?.focus();
                }}
              >
                ESC
              </button>
            </div>

            <div className={styles.drawerBody}>
              <section>
                <h3 className={styles.drawerSectionTitle}>Fly to scene</h3>
                <div className={styles.sceneChips}>
                  {SECTIONS.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`${styles.sceneChip} ${
                        idx === activeIndex ? styles.sceneChipActive : ""
                      }`}
                      onClick={() => jumpFromDrawer(idx)}
                    >
                      {String(idx + 1).padStart(2, "0")} {s.label}
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <h3 className={styles.drawerSectionTitle}>Repositories</h3>
                <ul className={styles.drawerList}>
                  {projects.map((p) => (
                    <li
                      key={p.id}
                      className={`${styles.drawerItem} ${styles.drawerItemLink}`}
                    >
                      <div className={styles.drawerItemTop}>
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.drawerItemName}
                        >
                          {p.name}
                        </a>
                        <span className={styles.drawerItemBadge}>{p.id}</span>
                      </div>
                      <p className={styles.drawerItemDesc}>{p.tagline}</p>
                      <div className={styles.drawerItemMeta}>
                        <span>{p.stack}</span>
                        {p.docsUrl && (
                          <a
                            href={p.docsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.drawerInlineLink}
                          >
                            Docs ↗
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className={styles.drawerSectionTitle}>The Lab</h3>
                <ul className={styles.drawerList}>
                  {blogPosts.map((post) => (
                    <li key={post.assetId} className={styles.drawerItem}>
                      <div className={styles.drawerItemTop}>
                        {post.isDraft ? (
                          <span className={styles.drawerItemName}>
                            {post.title}
                          </span>
                        ) : (
                          <a
                            href={`/lab/${post.slug}`}
                            className={styles.drawerItemName}
                          >
                            {post.title}
                          </a>
                        )}
                        <span
                          className={`${styles.drawerItemBadge} ${
                            post.isDraft ? styles.drawerItemBadgeDraft : ""
                          }`}
                        >
                          {post.isDraft ? "DRAFT" : post.assetId}
                        </span>
                      </div>
                      <p className={styles.drawerItemDesc}>{post.excerpt}</p>
                      <div className={styles.drawerItemMeta}>
                        <span>{post.date}</span>
                        <span>{post.readingTime} min read</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
