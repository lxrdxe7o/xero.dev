'use client';

import { useDhakaClock } from '@/lib/theme';

export default function DhakaClock({ className = 'tabular-nums' }: { className?: string }) {
  const clockText = useDhakaClock();
  return <span className={className}>{clockText}</span>;
}
