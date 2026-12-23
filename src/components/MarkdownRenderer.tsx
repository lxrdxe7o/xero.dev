'use client';

import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import { slugifyHeading } from '@/lib/slugify';
import { CheckIcon } from './Icons';
import styles from './MarkdownRenderer.module.css';

interface MarkdownRendererProps {
  content: string;
}

function extractNodeText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractNodeText).join('');
  }
  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode };
    return extractNodeText(props.children);
  }
  return '';
}

function CodePlate({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);

  let detectedLang = 'TEXT';
  let rawCode = '';

  const childArray = React.Children.toArray(children);
  const firstCodeChild = childArray[0];
  if (React.isValidElement(firstCodeChild)) {
    const childProps = firstCodeChild.props as {
      className?: string;
      children?: React.ReactNode;
    };
    const match = /language-([a-zA-Z0-9_-]+)/.exec(childProps.className || '');
    if (match) {
      detectedLang = match[1].toUpperCase();
    }
    rawCode = extractNodeText(childProps.children).replace(/\n$/, '');
  } else {
    const match = /language-([a-zA-Z0-9_-]+)/.exec(className || '');
    if (match) {
      detectedLang = match[1].toUpperCase();
    }
    rawCode = extractNodeText(children).replace(/\n$/, '');
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <div className={styles.codePlate}>
      <div className={styles.codeHeader}>
        <span className={styles.langTag}>{detectedLang}</span>
        <button
          type="button"
          onClick={handleCopy}
          className={`${styles.copyDymo} ${copied ? styles.copyDymoCopied : ''}`}
          aria-label={`Copy ${detectedLang} code block`}
        >
          {copied ? (
            <>
              COPIED <CheckIcon size={11} />
            </>
          ) : (
            'COPY'
          )}
        </button>
      </div>
      <pre className={styles.codeBlock} tabIndex={0}>
        {children}
      </pre>
    </div>
  );
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  return (
    <div className={styles.prose}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight, rehypeRaw]}
        components={{
          h1: ({ children, ...props }) => (
            <h1 className={styles.heading1} {...props}>
              {children}
            </h1>
          ),
          h2: ({ children, ...props }) => {
            const id = slugifyHeading(extractNodeText(children));
            return (
              <h2 id={id} className={styles.heading2} {...props}>
                {children}
              </h2>
            );
          },
          h3: ({ children, ...props }) => {
            const id = slugifyHeading(extractNodeText(children));
            return (
              <h3 id={id} className={styles.heading3} {...props}>
                {children}
              </h3>
            );
          },
          pre: ({ children }) => <CodePlate>{children}</CodePlate>,
          code: ({ className, children, ...props }) => {
            const isInline = !className;
            return isInline ? (
              <code className={styles.inlineCode} {...props}>
                {children}
              </code>
            ) : (
              <code className={className} {...props}>
                {children}
              </code>
            );
          },
          a: ({ href, children, ...props }) => (
            <a
              href={href}
              className={styles.link}
              target={href?.startsWith('http') ? '_blank' : undefined}
              rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
              {...props}
            >
              {children}
            </a>
          ),
          table: ({ children, ...props }) => (
            <div
              className={styles.tableWrapper}
              tabIndex={0}
              role="region"
              aria-label="Scrollable table"
            >
              <table className={styles.table} {...props}>
                {children}
              </table>
            </div>
          ),
          blockquote: ({ children, ...props }) => (
            <blockquote className={styles.blockquote} {...props}>
              {children}
            </blockquote>
          ),
          ul: ({ children, ...props }) => (
            <ul className={styles.unorderedList} {...props}>
              {children}
            </ul>
          ),
          ol: ({ children, ...props }) => (
            <ol className={styles.orderedList} {...props}>
              {children}
            </ol>
          ),
          hr: (props) => <hr className={styles.hr} {...props} />,
          img: ({ src, alt, ...props }) => (
            <figure className={styles.figure}>
              <img src={src} alt={alt || ''} className={styles.image} {...props} />
              {alt ? <figcaption className={styles.figcaption}>{alt}</figcaption> : null}
            </figure>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
