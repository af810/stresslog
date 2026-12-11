export const LED_GRIP_COOLDOWN_MS=10*60_000;
/** Pressure thresholds match the existing firmware. Accumulation only runs while lit. */
export class LedGripPolicy {
 lit=false;until=0;heldMs=0;private previousAt:number|null=null;private previousPressed=false;private gestureMs=0;private gestureRecorded=false;
 constructor(until=0){this.until=until;}
 allowed(enabled:boolean,now:number){return !enabled||now>=this.until;}
 commanded(on:boolean){if(on!==this.lit){this.heldMs=0;this.previousAt=null;}this.lit=on;}
 disconnect(){this.commanded(false);this.previousAt=null;this.previousPressed=false;this.gestureMs=0;this.gestureRecorded=false;}
 acknowledge(now:number){this.lit=false;this.heldMs=0;this.until=now+LED_GRIP_COOLDOWN_MS;}
 pressure(raw:number,now:number){
  const elapsed=this.previousAt===null?0:now-this.previousAt,dt=elapsed>0&&elapsed<=250?elapsed:0,pressed=raw>=700;
  if(!pressed){this.gestureMs=0;this.gestureRecorded=false;}
  if(pressed&&this.previousPressed){this.gestureMs+=dt;if(this.lit)this.heldMs+=dt;}
  const grip=pressed&&!this.gestureRecorded&&this.gestureMs>=300;if(grip)this.gestureRecorded=true;
  const acknowledged=this.lit&&this.heldMs>=3000;
  if(acknowledged)this.acknowledge(now);
  this.previousAt=now;this.previousPressed=pressed;return {grip,acknowledged};
 }
}
