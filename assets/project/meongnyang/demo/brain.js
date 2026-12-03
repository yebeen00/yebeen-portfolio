// 화면과 분리된 펫 상태 로직. 우선순위: 들기 > 쓰다듬기 > 공놀이 > 집중 > 따라가기 > 나머지
(function(root){
const BATH=10,FLUFFY=120,BITE=1.1,BITES=4;
class Brain{
 constructor(o={}){Object.assign(this,{x:600,alt:0,vy:0,dir:1,w:1440,houseX:100,size:160,state:'idle',t:0,until:4,quiet:0,rnd:Math.random,follow:false,focus:false,drag:false,petT:0,petHold:0,cursorX:0,ball:null,ballPhase:null,napUntil:0,snack:null,bathT:0,shakeT:0,fluffyT:0},o)}
 get min(){return this.size*.6}get max(){return this.w-this.size*.6}
 clamp(x){return Math.max(this.min,Math.min(this.max,x))}
 get door(){return this.clamp(this.houseX)}
 set(s,d=0){if(this.state!==s){this.state=s;this.t=0}this.until=d}
 touch(){this.quiet=0;if(this.state==='nap'||this.state==='goHome')this.set('idle',4)}
 rub(dt){this.quiet=0;this.petT+=dt;if(this.petT>=.6){this.petHold=1}}
 rubStop(){this.petT=0}
 grab(){this.touch();this.drag=true;this.ball=null}
 drop(){this.drag=false;this.vy=0}
 goHome(){this.follow=false;this.set('goHome')}
 throwBall(x,y,vx,vy){this.touch();this.ball={x,y,vx,vy};this.ballPhase='chase'}
 giveSnack(kind){if(this.bathT>0)return false;this.touch();this.ball=null;this.ballPhase=null;let d=this.dir;const far=this.size*1.1;if(this.clamp(this.x+d*far)!==this.x+d*far)d=-d;this.dir=d;this.snack={kind,x:this.clamp(this.x+d*far),y:this.size,vy:0,bites:0};return true}
 startBath(){if(this.bathT>0)return false;this.touch();this.snack=null;this.ball=null;this.ballPhase=null;this.fluffyT=0;this.bathT=BATH;return true}
 get foam(){return this.bathT<=0?0:Math.min(1,(BATH-this.bathT)/1.8,this.bathT/1.2)}
 setFocus(on){this.focus=on;this.touch();this.set('idle',4)}
 resize(w){this.w=w;this.x=this.clamp(this.x);this.houseX=Math.max(this.size,Math.min(w-this.size,this.houseX))}
 walk(to,sp,dt){const d=this.clamp(to)-this.x;if(Math.abs(d)<6)return true;this.dir=d>0?1:-1;const m=Math.min(Math.abs(d),sp*dt);this.x+=this.dir*m;return false}
 step(dt){this.t+=dt;this.quiet+=dt;this.petHold=Math.max(0,this.petHold-dt);this.fluffyT=Math.max(0,this.fluffyT-dt);const sn=this.snack;if(sn&&sn.y>0){sn.vy+=1500*dt;sn.y=Math.max(0,sn.y-sn.vy*dt)}const k=this.size/160;
  const b=this.ball;if(b&&this.ballPhase!=='carry'){b.vy-=1500*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y<0){b.y=0;b.vy=Math.abs(b.vy)>90?-b.vy*.55:0;b.vx*=.8}if(b.y===0)b.vx*=Math.max(0,1-2*dt);if(b.x<20||b.x>this.w-20){b.x=Math.max(20,Math.min(this.w-20,b.x));b.vx*=-.6}}
  if(this.drag){this.set('drag');return}
  if(this.alt>0){this.vy+=1800*dt;this.alt=Math.max(0,this.alt-this.vy*dt);this.set('fall');if(!this.alt)this.set('idle',3);return}
  if(this.bathT>0){this.quiet=0;this.petHold=0;this.bathT-=dt;this.set('bath');if(this.bathT<=0){this.bathT=0;this.shakeT=1.4;this.fluffyT=FLUFFY}return}
  if(this.shakeT>0){this.shakeT-=dt;this.set('shake');if(this.shakeT<=0)this.set('idle',4);return}
  if(sn&&sn.y<=0){this.quiet=0;const s=sn.x>=this.x?1:-1,to=sn.x-s*this.size*.6;if(this.state!=='eat'){if(this.walk(to,120*k,dt)||Math.abs(this.clamp(to)-this.x)<6){this.dir=s;this.set('eat')}else this.set('run')}else{this.dir=s;sn.bites=Math.floor(this.t/BITE);if(sn.bites>=BITES){this.snack=null;this.petHold=1.5}}return}
  if(this.petHold>0){this.set('pet');return}
  if(['pet','drag','eat','bath','shake'].includes(this.state))this.set('idle',3);
  if(b){if(this.ballPhase==='chase'){this.set('run');if(this.walk(b.x,210*k,dt)&&b.y<60*k||Math.abs(this.clamp(b.x)-this.x)<14*k&&b.y<60*k){this.ballPhase='carry';this.carryTo=this.clamp(this.cursorX)}}
   else{this.set('run');b.y=0;b.x=this.x+this.dir*62*k;if(this.walk(this.carryTo,150*k,dt)){this.ball=null;this.ballPhase=null;this.petHold=1.4}}return}
  if(this.focus){const to=this.clamp(this.houseX+this.size*1.6);if(this.state==='sit'&&this.t>.1&&Math.abs(to-this.x)<10)return;this.walk(to,90*k,dt)?this.set('sit'):this.set('walk');return}
  if(this.follow){if(Math.abs(this.clamp(this.cursorX)-this.x)>90*k){this.set('run');this.walk(this.cursorX,180*k,dt)}else this.set('idle',3);return}
  if(this.state==='nap'){if(this.t>180){this.quiet=0;this.set('idle',4)}return}
  if(this.state==='goHome'){if(this.walk(this.door,90*k,dt))this.set('nap');return}
  if(this.quiet>300){this.goHome();return}
  if(this.state==='walk'||this.state==='run'){if(this.target==null||this.walk(this.target,75*k,dt)){this.target=null;this.set('idle',4+this.rnd()*8)}return}
  if(this.t>this.until){if(this.state!=='sit'&&this.rnd()<.35)this.set('sit',10+this.rnd()*20);else{this.target=this.min+this.rnd()*(this.max-this.min);this.set('walk')}}}
}
if(typeof module!=='undefined')module.exports={Brain};else root.Brain=Brain})(this);
