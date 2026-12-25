import { afterEach, expect, it, vi } from 'vitest';
import type { SimInput } from '@/components/missions/sim/contract';
import { createFx, W } from '@/components/missions/sim/fx';
import { singleStep } from './aarch64-playground';

type Drawn = { text: string; left: number; right: number; y: number };

const CHAR = 8.4; // one character of 14px JetBrains Mono

// Plays a whole round and hands back every frame's instructions. It retires
// whatever is in the slot, so the round speeds up the way it does for a person.
function play(seed: number, veteran: boolean): Drawn[][] {
  let n = seed;
  vi.spyOn(Math, 'random').mockImplementation(() => {
    n = (n * 1103515245 + 12345) % 2147483648;
    return n / 2147483648;
  });
  const game = singleStep(createFx(() => true), veteran);
  const frames: Drawn[][] = [];
  let pressed: string[] = [];
  for (let t = 0; t < 20 * 60; t++) {
    const input: SimInput = { held: false, pressed, tap: null, down: [], cursor: null };
    game.update(1 / 60, input);
    const frame: Drawn[] = [];
    const ctx = new Proxy({} as CanvasRenderingContext2D, {
      get: (_, key) => {
        if (key === 'measureText') return (s: string) => ({ width: s.length * CHAR });
        if (key === 'fillText')
          return (text: string, left: number, y: number) =>
            frame.push({ text, left, right: left + text.length * CHAR, y });
        return () => {};
      },
      set: () => true,
    });
    game.draw(ctx);
    const instructions = frame.filter((d) => /^[A-Z.]+ (X\d|loop|done|retry)/.test(d.text));
    frames.push(instructions);
    const inSlot = instructions.some((d) => Math.abs((d.left + d.right) / 2 - W / 2) < 6);
    pressed = inSlot ? ['Enter'] : [];
  }
  return frames;
}

afterEach(() => vi.restoreAllMocks());

it.each([
  ['normal', false],
  ['veteran', true],
])('never prints one instruction over another (%s)', (_, veteran) => {
  for (const seed of [1, 7, 42, 355, 1234]) {
    for (const frame of play(seed, veteran as boolean)) {
      const row = [...frame].sort((a, b) => a.y - b.y || a.left - b.left);
      for (let i = 1; i < row.length; i++) {
        if (row[i].y !== row[i - 1].y) continue;
        expect(row[i].left, `${row[i - 1].text} | ${row[i].text}`).toBeGreaterThan(row[i - 1].right);
      }
    }
  }
});
