// A robot plays the story (it moves at random, shoots and eats): node tools/blackpine/play.js [seconds] [chapter to start at, 0 to 19]
const {run,start}=require('./lib.js');
const MAX=+process.argv[2]||95, FROM=+process.argv[3]||0;
run(async p=>{await start(p);
await p.evaluate(from=>{const B=__bp,{G,A,Q,R,UI,L}=B;window.LOG=[];window.stat={t:0,downs:0};const __lv=__bp.D?1:[1,1,2,4,5,7,8,9,10,11,12,14,15,16,17,18,19,20,22,24][from];const S=G.S;if(from){Q.giveUp();S.story=from;S.cars=['dart','kaido'];S.car='kaido';S.cash=5000;S.gear.coat=R.make(from>13?"vest":"road",S.lv=__lv,2);S.gear.hat=R.make("helmet",S.lv,2);S.gear.gun=R.make(from>13?"lmg":"rifle",S.lv,2);S.gear.boots=R.make("hikers",S.lv,2)}
 B.W.finish; window.solve=()=>{const m=window.__mini;if(G.mode!=='mini'||!m)return;if(m.ok&&m.ok())m.tap();}; 
 window.fix=()=>{for(const e of document.querySelectorAll('#sheet:not([hidden]) [data-c]')){e.click();return}};
 window.prep=()=>{const D=B.Q.active();const lv=D&&!D.job?D.def.lv:S.lv;while(S.lv<lv-0)A.exp(R.need(S.lv));while(S.pts>0){const ks=Object.keys(R.SKILL);let ok=0;for(let i=0;i<60&&!ok;i++)ok=R.learn(S,R.pickOf(ks)).ok;if(!ok)break}
  for(const s of ['gun','side','melee','hat','coat','gloves','boots','charm','pack']){const t=s==='side'?'gun':s;const l=S.bag.filter(i=>({gun:1}[t]?!!R.gunOf(i,G.T)&&__bp.base(i).s==='gun':__bp.base(i).s===t)&&i.l<=S.lv+3).sort((a,b)=>R.power(b,S)-R.power(a,S))[0];if(l&&(!S.gear[s]||R.power(l,S)>R.power(S.gear[s],S)))R.equip(S,l,s)}
  for(const i of [...S.bag])if(S.bag.length>10)R.scrapIt(S,i);for(const a of ['light','heavy','shell'])if(R.have(S,a)<80)S.stuff[a]=150;if(R.have(S,'band')<4)S.stuff.band=5;if(R.have(S,'pick')<3)S.stuff.pick=5;A.refresh()};
 let jt=0;window.tickBot=(dt)=>{const me=G.me,q=Q.active();if(G.mode!=='play')return;if(!q){if(!G.S.on){LOG.push('accept '+S.story+' lv'+S.lv+' $'+S.cash+' t'+Math.round(S.play));Q.accept();prep()}return}const s=q.s,pos=q.pos;stat.step=q.def.n+':'+q.i+':'+s.k;
  const tele=(x,z)=>{if(me.car){me.car.x=x;me.car.z=z;me.car.vx=me.car.vz=0}me.x=x;me.z=z};
  const foes=G.foes.filter(f=>f.hp>0&&f.hunt);G.fire=foes.length||s.k==='hunt'||G.cars.some(c=>c.ai==='chase'||c.ai==='cop')?1:0;
  if(me.hp<me.max*.45&&!me.band)A.useIt(R.have(S,'kit')?'kit':'band');
  jt-=dt;if(jt<0){for(const a of ['light','heavy','shell'])if(R.have(S,a)<40)S.stuff[a]=90;jt=.8;G.joy.x=Math.random()*2-1;G.joy.y=Math.random()*2-1;if(foes.length&&Math.random()<.35)A.rollNow()}
  if(s.k==='car'&&!me.car)A.enter(q.car);else if(s.car&&s.k==='go'&&!me.car){A.enter(A.call())}else if(s.k==='sit'&&!me.car)A.enter(A.call());
  if(s.k==='go'){const d=Math.hypot(pos.x-me.x,pos.z-me.z);if(s.chase?q.t>12:1)if(d>s.r)tele(pos.x+s.r*.5,pos.z)}
  if(['camp','blow'].includes(s.k)){if(me.car)A.leave();const d=Math.hypot(pos.x-me.x,pos.z-me.z);if(d>(s.at==='prison'?60:120))tele(pos.x+(s.at==='prison'?30:75),pos.z);else if(!foes.length&&G.foes.some(f=>f.tag==='q'&&f.hp>0)){const f=G.foes.find(f=>f.tag==='q'&&f.hp>0);if(Math.random()<dt*.8)tele(f.x+22,f.z+22)}if(s.k==='blow'&&!foes.length){G.fire=1;const t=G.spots.find(t=>t.tank&&!t.done);if(t&&Math.random()<dt)tele(t.x+30,t.z)}}
  if(s.k==='lose'){if(me.car)A.leave();G.fire=0;const c=G.foes.filter(f=>f.F.cop&&f.hp>0);let ax=0,az=0;for(const f of c){const d=Math.hypot(me.x-f.x,me.z-f.z)||1;ax+=(me.x-f.x)/d/d;az+=(me.z-f.z)/d/d}if(c.length)G.cy=Math.atan2(ax,az);G.joy.x=0;G.joy.y=1;if(!stat.ls){stat.ls=1}stat.lose=(stat.lose||0)+dt;if(c.some(f=>Math.hypot(f.x-me.x,f.z-me.z)<26)&&Math.random()<.02)A.rollNow()}
  if(['hold','waves'].includes(s.k)){if(me.car)A.leave();if(Math.hypot(pos.x-me.x,pos.z-me.z)>s.r*.6)tele(pos.x+6,pos.z+4)}
  if(s.k==='take'){if(me.car)A.leave();const t=s.spots?q.spots[0]:pos;if(Math.hypot(t.x-me.x,t.z-me.z)>3)tele(t.x,t.z);G.joy.x=G.joy.y=0;if(!s.spots&&!me.gather&&G.near)G.near.f()}
  if(s.k==='jail'){tele(pos.x,pos.z);G.joy.x=G.joy.y=0;if(!me.gather&&G.near)G.near.f()}
  if(s.k==='race'){if(!me.car)A.enter(A.call());else if(Math.random()<dt*.6)tele(pos.x,pos.z)}
  if(s.k==='hunt'){if(!me.car)A.enter(A.call());const c=q.car;if(c&&Math.hypot(c.x-me.x,c.z-me.z)>45)tele(c.x-Math.sin(c.a)*25,c.z-Math.cos(c.a)*25);me.car.a=c.a}
 }},FROM);
await p.addScriptTag({type:'module',content:'import * as D from "/games/blackpine/data.js";window.__bp.base=i=>D.BASE[i.b];window.__bp.D=D;'});await p.waitForTimeout(200);
const t0=Date.now();let last='',same=0;while(Date.now()-t0<MAX*1000){const r=await p.evaluate(()=>{const B=__bp,G=B.G;if(G.mode==='mini'){const t=performance.now();return 'mini'}if(G.mode==='menu'){const dn=document.querySelector('#sheet h3');if(dn&&/clinic/.test(dn.textContent)){stat.downs++;LOG.push('DOWN at '+stat.step+' lv'+G.S.lv);}fix();prep();return 'menu'}const a=performance.now();let n=0;while(performance.now()-a<400&&G.mode==='play'){tickBot(1/30);B.A.step(1/30);B.W.begin();n++}return stat.step+' '+n});
 if(r==='mini'){await p.evaluate(()=>new Promise(r=>{const i=setInterval(()=>{solve();if(__bp.G.mode!=='mini'){clearInterval(i);r()}},8);setTimeout(()=>{clearInterval(i);r()},9000)}))}
 const k=r.split(' ').slice(0,-1).join(' ');if(k===last){if(++same===40){console.log('STUCK?',r,await p.evaluate(()=>{const G=__bp.G;return JSON.stringify({x:G.me.x|0,z:G.me.z|0,stars:G.stars,cool:G.cool,foes:G.foes.filter(f=>f.hp>0).map(f=>[f.k,f.tag,f.x|0,f.z|0,f.hp|0,f.hunt]).slice(0,8),ammo:JSON.stringify(G.S.stuff)+JSON.stringify(G.me.mag)+G.S.gear.gun.b,tanks:G.spots.map(t=>[t.x|0,t.z|0,t.hp|0]),mode:G.mode,near:G.near&&G.near.t})}))}}else{same=0;last=k}
 if(await p.evaluate(()=>__bp.G.S.story>=20))break}
console.log((await p.evaluate(()=>LOG)).join('\n'));console.log(await p.evaluate(()=>JSON.stringify({s:__bp.G.S.story,lv:__bp.G.S.lv,cash:__bp.G.S.cash,n:__bp.G.S.n,play:__bp.G.S.play|0,downs:stat.downs,step:stat.step})));});
