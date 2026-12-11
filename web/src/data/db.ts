import Dexie, { type EntityTable } from 'dexie';
import { appScope } from '../demo/mode';
import type { Baseline, StressMoment, StressReading } from './types';

// Android版 Room の stresslog.db に対応する IndexedDB スキーマ
class StressLogDatabase extends Dexie {
  gripEvents!: EntityTable<{id?:number;timestamp:number;rawAdc:number;ledAcknowledged:boolean},'id'>;
  stressReadings!: EntityTable<StressReading, 'id'>;
  stressMoments!: EntityTable<StressMoment, 'id'>;
  baselines!: EntityTable<Baseline, 'id'>;

  constructor() {
    super(appScope.database);
    this.version(1).stores({
      stressReadings: '++id, timestamp',
      stressMoments: '++id, timestamp, trigger',
      baselines: 'id',
    });
    this.version(2).stores({stressReadings:'++id, timestamp',stressMoments:'++id, timestamp, trigger',baselines:'id',gripEvents:'++id, timestamp'});
  }
}

export const db = new StressLogDatabase();
