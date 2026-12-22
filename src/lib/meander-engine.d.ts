export interface MeanderBrand {
  name: string;
  href?: string;
}

export interface MeanderLink {
  label: string;
  href: string;
}

export interface MeanderSectionCta {
  primary?: MeanderLink;
  secondary?: MeanderLink;
}

export interface MeanderCard {
  label: string;
  meta?: string;
  href: string;
  badge?: string;
  external?: boolean;
}

export interface MeanderSection {
  id: string;
  label: string;
  still: string;
  stillMobile?: string;
  clip: string;
  clipWebm?: string;
  clipMobile?: string;
  accent?: string;
  scroll?: number;
  linger?: number;
  eyebrow?: string;
  badge?: string;
  title?: string;
  body?: string;
  tags?: string[];
  cards?: MeanderCard[];
  cta?: MeanderSectionCta;
}

export interface MeanderState {
  activeIndex: number;
  progress: number;
  osReducedMotion: boolean;
  motionOverride: boolean;
}

export interface MeanderConfig {
  mode?: 'full' | 'prelude';
  brand?: MeanderBrand;
  cta?: MeanderLink;
  hint?: string;
  nav?: boolean;
  atmosphere?: boolean;
  particles?: boolean;
  diveScroll?: number;
  connScroll?: number;
  crossfade?: number;
  sections: MeanderSection[];
  connectors?: Array<string | null>;
  connectorsWebm?: Array<string | null>;
  connectorStills?: Array<string | null>;
  connectorsMobile?: Array<string | null>;
  onStateChange?: (state: MeanderState) => void;
}

export interface MeanderInstance {
  destroy(): void;
  jumpTo(index: number): void;
  layout(): void;
  setMotionOverride(enabled: boolean): void;
}

export function mountMeander(
  container: HTMLElement,
  config: MeanderConfig,
): MeanderInstance;
