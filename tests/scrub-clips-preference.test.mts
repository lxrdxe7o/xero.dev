import assert from 'node:assert/strict';
import test from 'node:test';
import {
  readScrubClipsPreference,
  writeScrubClipsPreference,
} from '../src/lib/scrubClipsPreference.mts';

function createStorage() {
  const values = new Map<string, string>();
  return {
    getItem(key: string) {
      return values.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      values.set(key, value);
    },
  };
}

test('uses the system default when no scrub preference has been saved', () => {
  assert.equal(readScrubClipsPreference(createStorage()), null);
});

test('retains the selected scrub setting for a later page load', () => {
  const storage = createStorage();
  writeScrubClipsPreference(storage, true);
  assert.equal(readScrubClipsPreference(storage), true);

  writeScrubClipsPreference(storage, false);
  assert.equal(readScrubClipsPreference(storage), false);
});
