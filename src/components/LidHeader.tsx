'use client';

import { useDhakaClock, useLidTheme } from '@/lib/theme';
import DymoButton, { type DymoCutVariant } from './DymoButton';
import styles from './LidHeader.module.css';

interface LidHeaderProps {
  sectionTag?: string;
  pathname: string;
}

export default function LidHeader({ sectionTag, pathname }: LidHeaderProps) {
  const { isDark, toggleTheme } = useLidTheme();
  const clockText = useDhakaClock();

  const navItems: Array<{
    label: string;
    href: string;
    active: boolean;
    cutVariant: DymoCutVariant;
  }> = [
    { label: 'HOME', href: '/', active: pathname === '/', cutVariant: 'a' },
    { label: 'LAB', href: '/lab', active: pathname.startsWith('/lab'), cutVariant: 'b' },
    { label: 'ABOUT', href: '/about', active: pathname.startsWith('/about'), cutVariant: 'c' },
    { label: 'CONTACT', href: '/contact', active: pathname.startsWith('/contact'), cutVariant: 'd' },
  ];

  return (
    <header className={styles.wrapper}>
      <div className={styles.textureLayer} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.leftCluster}>
          <a href="/" className={styles.logo}>
            lxrdxe7o.dev
          </a>
          <div className={styles.metaCluster}>
            {sectionTag ? <span className={styles.sectionTag}>{sectionTag}</span> : null}
            <span className={`${styles.clockTag} tabular-nums`}>{clockText}</span>
          </div>
        </div>

        <nav className={styles.navList} aria-label="Primary navigation">
          {navItems.map((item, idx) => (
            <div key={item.href} className={styles.navSlot}>
              <DymoButton
                label={item.label}
                href={item.href}
                size="header"
                cutVariant={item.cutVariant}
                active={item.active}
                staggerIndex={idx}
              />
            </div>
          ))}
          <div className={styles.navSlot}>
            <DymoButton
              variant="red"
              size="header"
              cutVariant="e"
              staggerIndex={4}
              toggleConfig={{ isDark }}
              onClick={toggleTheme}
              ariaLabel="Toggle dark anodized lid theme"
            />
          </div>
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
