import {describe,it,expect} from 'vitest';
import {LedGripPolicy,LED_GRIP_COOLDOWN_MS} from './ledGripPolicy';
describe('LED grip cycle',()=>{
 it('starts ten-minute suppression only after a lit LED is acknowledged by three seconds of grip',()=>{const p=new LedGripPolicy();for(let t=0;t<=4000;t+=100)p.pressure(900,t);expect(p.until).toBe(0);p.commanded(true);let count=0;for(let t=5000;t<=8000;t+=100)if(p.pressure(900,t).acknowledged)count++;expect(count).toBe(1);expect(p.lit).toBe(false);expect(p.until).toBe(8000+LED_GRIP_COOLDOWN_MS);expect(p.allowed(true,p.until-1)).toBe(false);expect(p.allowed(true,p.until)).toBe(true);expect(p.allowed(false,8001)).toBe(true);});
 it('does not accumulate a notification gap or restart the timer for continued pressure',()=>{const p=new LedGripPolicy();p.commanded(true);p.pressure(900,0);p.pressure(900,10000);expect(p.heldMs).toBe(0);for(let t=10100;t<=13100;t+=100)p.pressure(900,t);const deadline=p.until;for(let t=13200;t<=16000;t+=100)p.pressure(900,t);expect(p.until).toBe(deadline);});
 it('records separate gestures after release and retains cooldown across a reconnect',()=>{const p=new LedGripPolicy(600000);let n=0;for(let t=0;t<=1000;t+=100)if(p.pressure(900,t).grip)n++;p.pressure(0,1100);for(let t=1200;t<=1700;t+=100)if(p.pressure(900,t).grip)n++;expect(n).toBe(2);p.disconnect();expect(p.allowed(true,10000)).toBe(false);});
});
