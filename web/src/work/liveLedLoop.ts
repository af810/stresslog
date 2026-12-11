import {getBleSnapshot,setStressLed} from '../data/ble/pressureBleClient';
import {getSettings} from '../data/settings';
import {readPopulationSnapshot} from '../domain/populationStress';
/** Physical alerts consume only a fresh, eligible measured estimate, never demo values. */
export function startLiveLedLoop(){let busy=false;async function tick(){if(busy||getBleSnapshot().connectionState.status!=='connected')return;busy=true;try{const s=await readPopulationSnapshot(AbortSignal.timeout(4000));const r=s.current;await setStressLed(Boolean(r&&Math.abs(Date.now()-r.observation.at)<=15000&&r.assessment.stressScore!==null&&r.assessment.stressScore>=getSettings().stressThreshold));}catch{await setStressLed(false);}finally{busy=false;}}setInterval(()=>void tick(),5000);void tick();}
