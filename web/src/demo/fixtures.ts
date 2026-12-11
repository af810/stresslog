import type { StressMoment, StressReading } from '../data/types';
import { shiftDay, startOfDay } from '../util/dates';

export const DEMO_SCORES = [24, 32, 48, 61, 76, 88, 81, 65, 46, 29];

export function demoReading(timestamp: number, score: number): StressReading {
  return { timestamp, stressScore: score, hrvRmssd: null, heartRate: null, baselineHrv: null, source: 'mock' };
}

/** Deliberately synthetic UI fixtures, with no simulated biometric measurements. */
export function buildDemoHistory(now: number) {
  const readings: StressReading[] = [];
  const moments: StressMoment[] = [];
  const grips: { timestamp: number; rawAdc: number; ledAcknowledged: boolean }[] = [];
  for (let daysBack = 29; daysBack >= 0; daysBack--) {
    const day = shiftDay(startOfDay(now), -daysBack);
    const end = Math.min(now, shiftDay(day, 1) - 1);
    for (let i = 0; i < 48; i++) {
      const timestamp = Math.floor(day + (end - day) * i / 47);
      const score = Math.round(48 + 22 * Math.sin(i / 5 + daysBack / 3) + 12 * Math.cos(i / 2));
      readings.push(demoReading(timestamp, score));
      if ([18, 30, 42].includes(i)) {
        const gripped = i === 30;
        moments.push({
          timestamp, stressScore: score, trigger: 'AUTO', note: '画面確認用のテスト記録',
          tags: ['テスト'], hrBefore: null, hrAfter: null,
          appliedSuggestion: '少し休憩して、ゆっくり過ごしましょう。',
          gripped, gripStrength: gripped ? 'MEDIUM' : null, gripRawAdcAvg: gripped ? 2200 : null,
        });
        if (gripped) grips.push({ timestamp, rawAdc: 2200, ledAcknowledged: true });
      }
    }
  }
  return { readings, moments, grips };
}
