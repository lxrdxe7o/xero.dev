'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useDhakaClock, useLidTheme } from '@/lib/theme';
import styles from './LidHeader.module.css';

interface LidHeaderProps {
  sectionTag?: string;
}

export default function LidHeader({ sectionTag }: LidHeaderProps) {
  const pathname = usePathname();
  const { isDark, toggleTheme } = useLidTheme();
  const clockText = useDhakaClock();

  const navItems = [
    { label: 'HOME', href: '/', active: pathname === '/' },
    { label: 'LAB', href: '/lab', active: pathname.startsWith('/lab') },
    { label: 'ABOUT', href: '/about', active: pathname.startsWith('/about') },
    { label: 'CONTACT', href: '/contact', active: pathname.startsWith('/contact') },
  ];

  return (
    <header className={styles.wrapper}>
      <div className={styles.textureLayer} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.leftCluster}>
          <Link href="/" className={styles.logo}>
            lxrdxe7o.dev
          </Link>
          <div className={styles.metaCluster}>
            {sectionTag ? <span className={styles.sectionTag}>{sectionTag}</span> : null}
            <span className={`${styles.clockTag} tabular-nums`}>{clockText}</span>
          </div>
        </div>

        <nav className={styles.navList} aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.dymo} ${item.active ? styles.dymoActive : ''}`}
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={toggleTheme}
            className={`${styles.dymo} ${styles.dymoRed}`}
            aria-pressed={isDark}
            aria-label="Toggle dark anodized lid theme"
          >
            {isDark ? 'LIGHT' : 'DARK'}
          </button>
        </nav>
      </div>
      <div className={styles.hingeRim} aria-hidden="true">
        <img
          src="/assets/plates/lid-hinge-rim.png"
          alt=""
          className={styles.hingeImg}
        />
      </div>
    </header>
  );
}
