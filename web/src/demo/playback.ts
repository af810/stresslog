import { useSyncExternalStore } from 'react';
import { db } from '../data/db';
import { isDemo } from './mode';
import { buildDemoHistory, demoReading, DEMO_SCORES } from './fixtures';

let snapshot = { ready: false, playing: true, score: 24, error: '' };
const listeners = new Set<() => void>();
let step = 0;
let started = false;
let writing = false;

function update(patch: Partial<typeof snapshot>) {
  snapshot = { ...snapshot, ...patch };
  listeners.forEach(listener => listener());
}

export function useDemoPlayback() {
  return useSyncExternalStore(listener => { listeners.add(listener); return () => { listeners.delete(listener); }; }, () => snapshot);
}

export async function setDemoScore(score: number) {
  if (!isDemo || writing || !snapshot.ready) return;
  writing = true;
  try {
    await db.stressReadings.add(demoReading(Date.now(), score));
    update({ score, error: '' });
  } catch { update({ error: 'テスト値を保存できませんでした。' }); }
  finally { writing = false; }
}

export function toggleDemoPlayback() {
  update({ playing: !snapshot.playing });
}

export async function simulateDemoGrip() {
  if (!isDemo || !snapshot.ready) return;
  try {
    const timestamp = Date.now();
    await db.transaction('rw', db.gripEvents, db.stressMoments, async () => {
      await db.gripEvents.add({ timestamp, rawAdc: 2200, ledAcknowledged: false });
      await db.stressMoments.add({
        timestamp, stressScore: snapshot.score, trigger: 'MANUAL', note: '握り動作のテスト',
        tags: ['テスト'], hrBefore: null, hrAfter: null, appliedSuggestion: null,
        gripped: true, gripStrength: 'MEDIUM', gripRawAdcAvg: 2200,
      });
    });
    update({ error: '' });
  } catch { update({ error: 'テストの握り記録を保存できませんでした。' }); }
}

export async function startDemoPlayback() {
  if (!isDemo || started) return;
  started = true;
  try {
    await db.transaction('rw', db.stressReadings, db.stressMoments, db.gripEvents, async () => {
      if (await db.stressReadings.count()) return;
      const data = buildDemoHistory(Date.now());
      await db.stressReadings.bulkAdd(data.readings);
      await db.stressMoments.bulkAdd(data.moments);
      await db.gripEvents.bulkAdd(data.grips);
    });
    update({ ready: true });
    await setDemoScore(24);
    window.setInterval(() => {
      if (!snapshot.playing || document.visibilityState !== 'visible') return;
      step = (step + 1) % DEMO_SCORES.length;
      void setDemoScore(DEMO_SCORES[step]);
    }, 5000);
  } catch { update({ playing: false, error: 'テストデータを準備できませんでした。ブラウザの保存設定を確認してください。' }); }
}
