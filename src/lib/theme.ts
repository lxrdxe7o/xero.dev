'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

function subscribeTheme(onStoreChange: () => void): () => void {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener('xero-theme-change', onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener('xero-theme-change', onStoreChange);
  };
}

function getThemeSnapshot(): boolean {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

function getServerThemeSnapshot(): boolean {
  return false;
}

export function useLidTheme(): { isDark: boolean; toggleTheme: () => void } {
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const toggleTheme = () => {
    const nextDark =
      document.documentElement.getAttribute('data-theme') !== 'dark';
    if (nextDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
      try {
        localStorage.setItem('theme', 'dark');
      } catch {}
    } else {
      document.documentElement.removeAttribute('data-theme');
      try {
        localStorage.setItem('theme', 'light');
      } catch {}
    }
    window.dispatchEvent(new Event('xero-theme-change'));
  };

  return { isDark, toggleTheme };
}

let dhakaFormatter: Intl.DateTimeFormat | null = null;

export function formatDhakaClock(): string {
  if (!dhakaFormatter) {
    dhakaFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Dhaka',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  }
  return `DHAKA ${dhakaFormatter.format(new Date())} BST`;
}

export function useDhakaClock(): string {
  const [clockText, setClockText] = useState('DHAKA --:-- BST');

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setClockText(formatDhakaClock());
    });
    const timer = window.setInterval(() => {
      setClockText(formatDhakaClock());
    }, 30000);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(timer);
    };
  }, []);

  return clockText;
}
