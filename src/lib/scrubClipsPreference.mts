type ScrubClipsStorage = Pick<Storage, 'getItem' | 'setItem'>;

const STORAGE_KEY = 'meander-flight';

export function readScrubClipsPreference(
  storage: ScrubClipsStorage
): boolean | null {
  const value = storage.getItem(STORAGE_KEY);
  if (value === 'on') return true;
  if (value === 'off') return false;
  return null;
}

export function writeScrubClipsPreference(
  storage: ScrubClipsStorage,
  enabled: boolean
): void {
  storage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
}
