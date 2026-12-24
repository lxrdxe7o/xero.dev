export interface ScrubberCallbacks {
  onFirstDraw?: () => void;
  onError?: (error?: unknown) => void;
}

export interface Scrubber {
  canvas: HTMLCanvasElement;
  maxFrame: number;
  scrub(target: number): void;
  park(): void;
  destroy(): void;
}

export function canUseWebCodecs(): boolean;
export function parseMp4Video(buffer: ArrayBuffer): unknown | null;
export function createScrubber(
  buffer: ArrayBuffer,
  callbacks?: ScrubberCallbacks
): Promise<Scrubber | null>;
