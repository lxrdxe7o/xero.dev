'use client';

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import styles from './DymoButton.module.css';

export type DymoCutVariant = 'a' | 'b' | 'c' | 'd' | 'e';

export interface DymoToggleConfig {
  isDark: boolean;
  lightLabel?: string;
  darkLabel?: string;
}

export interface DymoButtonProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'black' | 'red';
  size?: 'hero' | 'header';
  cutVariant?: DymoCutVariant;
  active?: boolean;
  staggerIndex?: number;
  toggleConfig?: DymoToggleConfig;
  ariaLabel?: string;
  className?: string;
}

type CustomCSSVars = CSSProperties & {
  '--stagger'?: number;
  '--char-i'?: number;
};

function renderEmbossedWord(word: string) {
  return (
    <span className={styles.embossWord} aria-hidden="true">
      {Array.from(word).map((char, idx) => (
        <span
          key={`${idx}-${char}`}
          className={styles.embossChar}
          style={{ '--char-i': idx } as CustomCSSVars}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}

const CUT_CLASS: Record<DymoCutVariant, string> = {
  a: styles.cutA,
  b: styles.cutB,
  c: styles.cutC,
  d: styles.cutD,
  e: styles.cutE,
};

export default function DymoButton({
  label = '',
  href,
  onClick,
  variant = 'black',
  size = 'header',
  cutVariant = 'a',
  active = false,
  staggerIndex = 0,
  toggleConfig,
  ariaLabel,
  className,
}: DymoButtonProps) {
  const [recoiling, setRecoiling] = useState(false);
  const recoilTimerRef = useRef<number | null>(null);
  const pointerFrameRef = useRef<number | null>(null);
  const pointerRef = useRef<{
    el: HTMLElement;
    clientX: number;
    clientY: number;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (recoilTimerRef.current !== null) {
        window.clearTimeout(recoilTimerRef.current);
      }
      if (pointerFrameRef.current !== null) {
        window.cancelAnimationFrame(pointerFrameRef.current);
      }
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    pointerRef.current = {
      el: event.currentTarget,
      clientX: event.clientX,
      clientY: event.clientY,
    };
    // Coalesce high-frequency pointer events to one style write per frame.
    if (pointerFrameRef.current !== null) return;
    pointerFrameRef.current = window.requestAnimationFrame(() => {
      pointerFrameRef.current = null;
      const pending = pointerRef.current;
      if (!pending) return;
      const { el, clientX, clientY } = pending;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const ny = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));

      el.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
      el.style.setProperty('--tilt-x', `${((0.5 - ny) * 6).toFixed(2)}deg`);
      el.style.setProperty('--tilt-y', `${((nx - 0.5) * 9).toFixed(2)}deg`);
    });
  };

  const resetPointerVars = (el: HTMLElement) => {
    if (pointerFrameRef.current !== null) {
      window.cancelAnimationFrame(pointerFrameRef.current);
      pointerFrameRef.current = null;
    }
    pointerRef.current = null;
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '28%');
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
  };

  const handleButtonClick = () => {
    if (toggleConfig) {
      setRecoiling(false);
      window.requestAnimationFrame(() => {
        setRecoiling(true);
      });
      if (recoilTimerRef.current !== null) {
        window.clearTimeout(recoilTimerRef.current);
      }
      recoilTimerRef.current = window.setTimeout(() => {
        setRecoiling(false);
        recoilTimerRef.current = null;
      }, 260);
    }
    onClick?.();
  };

  const lightLabel = toggleConfig?.lightLabel ?? 'DARK';
  const darkLabel = toggleConfig?.darkLabel ?? 'LIGHT';
  const isDark = toggleConfig?.isDark ?? false;
  const accessibleText = toggleConfig ? (isDark ? darkLabel : lightLabel) : label;

  const rootClassName = [
    styles.root,
    size === 'hero' ? styles.sizeHero : styles.sizeHeader,
    variant === 'red' ? styles.variantRed : styles.variantBlack,
    active ? styles.isActive : '',
    toggleConfig ? styles.isToggle : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const rootStyle: CustomCSSVars = {
    '--stagger': staggerIndex,
  };

  const innerTape = (
    <>
      <span className={styles.shadow} aria-hidden="true" />
      <span className={styles.peelUnder} aria-hidden="true" />
      <span
        className={styles.strip}
        data-recoil={recoiling ? 'true' : undefined}
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget && recoiling) {
            setRecoiling(false);
          }
        }}
      >
        <span className={`${styles.surface} ${CUT_CLASS[cutVariant]}`}>
          <span className={styles.crimpLeft} aria-hidden="true">
            {active ? <span className={styles.activeTab} /> : null}
          </span>
          <span className={styles.sheen} aria-hidden="true" />
          <span className={styles.content}>
            {toggleConfig ? (
              <>
                <span
                  className={`${styles.togglePip} ${isDark ? styles.togglePipOn : ''}`}
                  aria-hidden="true"
                />
                <span className="sr-only">{accessibleText}</span>
                <span className={styles.reelViewport} aria-hidden="true">
                  <span
                    className={styles.reelTrack}
                    data-dark={isDark ? 'true' : 'false'}
                  >
                    <span className={styles.reelRow}>{renderEmbossedWord(lightLabel)}</span>
                    <span className={styles.reelRow}>{renderEmbossedWord(darkLabel)}</span>
                  </span>
                </span>
              </>
            ) : (
              <>
                <span className="sr-only">{accessibleText}</span>
                {renderEmbossedWord(label)}
              </>
            )}
          </span>
          <span className={styles.peelTab} aria-hidden="true" />
        </span>
      </span>
    </>
  );

  if (href) {
    if (href.startsWith('#')) {
      return (
        <a
          href={href}
          className={rootClassName}
          style={rootStyle}
          aria-label={ariaLabel}
          aria-current={active ? 'page' : undefined}
          onPointerMove={handlePointerMove}
          onPointerLeave={(e) => resetPointerVars(e.currentTarget)}
          onBlur={(e) => resetPointerVars(e.currentTarget)}
        >
          {innerTape}
        </a>
      );
    }

    return (
      <a
        href={href}
        className={rootClassName}
        style={rootStyle}
        aria-label={ariaLabel}
        aria-current={active ? 'page' : undefined}
        onPointerMove={handlePointerMove}
        onPointerLeave={(e) => resetPointerVars(e.currentTarget)}
        onBlur={(e) => resetPointerVars(e.currentTarget)}
      >
        {innerTape}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={handleButtonClick}
      className={rootClassName}
      style={rootStyle}
      aria-label={ariaLabel}
      aria-pressed={toggleConfig ? isDark : undefined}
      onPointerMove={handlePointerMove}
      onPointerLeave={(e) => resetPointerVars(e.currentTarget)}
      onBlur={(e) => resetPointerVars(e.currentTarget)}
    >
      {innerTape}
    </button>
  );
}
