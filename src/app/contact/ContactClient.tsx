'use client';

import { useState } from 'react';
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from '@/components/Icons';
import styles from './page.module.css';

const CONTACT_EMAIL = 'ishrak7106@gmail.com';

export default function ContactClient() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section className={styles.bumperCard} aria-label="Direct contact card">
      <div className={styles.bumperInner}>
        <h1 className={styles.title}>say hi.</h1>
        <p className={styles.lead}>
          want to talk Linux ricing, dotfiles, Neovim setups, security tooling, or a project idea?
          click the tape below to copy my email or shoot a direct message.
        </p>

        <div className={styles.actionsRow}>
          <button
            type="button"
            onClick={handleCopyEmail}
            className={`${styles.copyEmailTape} ${copied ? styles.copyEmailTapeCopied : ''}`}
            aria-label="Copy email address ishrak7106@gmail.com"
          >
            {copied ? (
              <>
                COPIED <CheckIcon size={13} />
              </>
            ) : (
              CONTACT_EMAIL
            )}
          </button>

          <a href={`mailto:${CONTACT_EMAIL}`} className={styles.mailtoCta}>
            MAILTO <ArrowRightIcon size={13} />
          </a>

          <a
            href="https://github.com/lxrdxe7o"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.githubSticker}
          >
            github.com/lxrdxe7o <ArrowUpRightIcon size={13} />
          </a>
        </div>

        <div className={styles.footerNote}>
          <span>COM-001 // HANDLE @LXRDXE7O</span>
          <span>TIMEZONE // UTC+6 (ASIA/DHAKA)</span>
        </div>
      </div>
    </section>
  );
}
