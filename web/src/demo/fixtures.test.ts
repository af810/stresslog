import { describe, expect, it } from 'vitest';
import { buildDemoHistory, DEMO_SCORES } from './fixtures';
import { storageScope } from './mode';

describe('isolated UI demo', () => {
  it('keeps normal storage unless the demo is explicitly enabled', () => {
    const normal = storageScope('?tab=home');
    expect(normal.demo).toBe(false);
    expect(storageScope('?demo=0')).toEqual(normal);
    const demo = storageScope('?demo=1&tab=home');
    expect(demo.demo).toBe(true);
    expect(demo.database).not.toBe(normal.database);
    expect(demo.settings).not.toBe(normal.settings);
  });

  it.each([new Date(2026, 11, 12, 0, 0, 1), new Date(2026, 11, 12, 18, 30)])('provides past-only daily history, varied scores and grip examples at %s', date => {
    const now = date.getTime();
    const data = buildDemoHistory(now);
    expect(data.readings).toHaveLength(30 * 48);
    expect(new Set(data.readings.map(r => new Date(r.timestamp).toDateString())).size).toBe(30);
    expect(data.readings.every(r => r.timestamp <= now && r.source === 'mock' && r.heartRate === null && r.hrvRmssd === null)).toBe(true);
    expect(data.readings.every(r => r.stressScore >= 0 && r.stressScore <= 100)).toBe(true);
    expect(data.moments.some(m => m.gripped)).toBe(true);
    expect(data.moments.some(m => m.gripped === false)).toBe(true);
    expect(data.grips.every(g => g.timestamp <= now)).toBe(true);
    expect(DEMO_SCORES.some(s => s < 40)).toBe(true);
    expect(DEMO_SCORES.some(s => s >= 70)).toBe(true);
  });
});
