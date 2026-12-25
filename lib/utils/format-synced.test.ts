import { describe, it, expect } from 'vitest';

import { formatSynced } from './format-synced';

describe('formatSynced', () => {
  it("gives the time in Calgary, whatever the server's time zone is", () => {
    // Noon UTC in July is six in the morning in Calgary.
    expect(formatSynced('2026-07-06T12:00:00.000Z')).toMatch(/^Jul 6, 2026, 6:00\sAM$/);
  });

  it('gives a placeholder for something that is not a date', () => {
    expect(formatSynced('not-a-date')).toBe('Unknown');
  });
});
