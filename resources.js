'use strict';
const $=i=>document.getElementById(i),mg=$('mm').getContext('2d');
const C=420,R=120,S=22,N=8,W=(N-1)*C+R,PI=Math.PI,DX=[1,0,-1,0],DY=[0,1,0,-1];
const rnd=(a,b)=>a+Math.random()*(b-a),ri=n=>Math.floor(Math.random()*n),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ad=a=>((a+3*PI)%(2*PI))-PI,rc=()=>'hsl('+ri(360)+',45%,45%)';
/* ---- сцена ---- */
const ren=new THREE.WebGLRenderer({canvas:$('c'),antialias:true}),sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(65,1,2,3000);
function rs(){ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',rs);rs();
const sky=new THREE.Color(0x88bbee);sc.background=sky;sc.fog=new THREE.Fog(0x88bbee,500,2200);
const hemi=new THREE.HemisphereLight(0xffffff,0x445566,.9);sc.add(hemi);
const M=c=>new THREE.MeshLambertMaterial({color:c}),BX=new THREE.BoxGeometry(1,1,1),SPH=new THREE.SphereGeometry(3.2,8,6);
function box(x,y,z,w,h,d,m){const o=new THREE.Mesh(BX,m);o.scale.set(w,h,d);o.position.set(x,y+h/2,z);sc.add(o);return o}
const pb=(p,c,w,h,d,x,y,z)=>{const b=new THREE.Mesh(BX,c.isMaterial?c:M(c));b.scale.set(w,h,d);b.position.set(x,y,z);p.add(b);return b};
function label(t){const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.font='bold 44px sans-serif';x.textAlign='center';x.lineWidth=8;x.strokeStyle='#000';x.fillStyle='#fff';x.strokeText(t,256,62);x.fillText(t,256,62);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true}));s.scale.set(120,22.5,1);return s}
const wc=document.createElement('canvas');wc.width=wc.height=64;{const x=wc.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,64,64);x.fillStyle='#3b4a63';for(let a=0;a<2;a++)for(let b=0;b<2;b++)x.fillRect(6+a*32,6+b*32,20,20)}
const WT=new THREE.CanvasTexture(wc);WT.wrapS=WT.wrapT=THREE.RepeatWrapping;
function bld(x,z,w,d,h,col){const t=WT.clone();t.needsUpdate=true;t.repeat.set((w+d)/128,h/32);return box(x,1.5,z,w,h,d,new THREE.MeshLambertMaterial({color:col,map:t}))}
/* ---- данные города ---- */
const HS=[{n:'Вилла в Голливуде',p:250000,r:900},{n:'Бунгало в Санта-Монике',p:90000,r:350},{n:'Пентхаус в Даунтауне',p:180000,r:700},{n:'Квартира в Ист-Л.А.',p:40000,r:160},{n:'Особняк в Беверли-Хиллз',p:400000,r:1500}];
const BL={};[[1,1,'tune'],[5,4,'tune'],[2,3,'shop'],[4,1,'shop'],[3,5,'gun'],[3,2,'job'],[0,0,'house',0],[2,5,'house',1],[5,1,'house',2],[6,3,'house',3],[4,5,'house',4]].forEach(([i,j,t,h])=>BL[i+','+j]={t,h});
[[3,3],[0,3],[6,1]].forEach(([i,j])=>BL[i+','+j]={t:'park'});
const LBL={tune:'Тюнинг',shop:'Магазин 24/7',gun:'Оружейный магазин',job:'Центр занятости'},IC={tune:'🔧',shop:'🛒',gun:'🔫',job:'💼',house:'🏠'},SCL={tune:0xe67e22,shop:0x2e86de,gun:0x556b2f,job:0x607d8b,house:0xeeeeee};
const MK=[];
function solid(x,y){if(x<0||y<0||x>W||y>W)return 1;const i=x/C|0,j=y/C|0,mx=x-i*C,my=y-j*C;if(mx>R+S&&mx<C-S&&my>R+S&&my<C-S){const b=BL[i+','+j];return !(b&&b.t=='park')}return 0}
const district=(x,y)=>[['Голливуд','Вайнвуд','Даунтаун'],['Беверли-Хиллз','Центральный Л.А.','Ист-Л.А.'],['Санта-Моника','Венис-Бич','Лонг-Бич']][Math.min(2,y/W*3|0)][Math.min(2,x/W*3|0)];
/* ---- постройка ---- */
{const oc=new THREE.Mesh(new THREE.PlaneGeometry(12000,12000),new THREE.MeshBasicMaterial({color:0x1a6faa}));oc.rotation.x=-PI/2;oc.position.set(W/2,-2.5,W/2);sc.add(oc);
 box(W/2,-3,W/2,W,3,W,M(0x8a8a8a));const RD=M(0x333333),YL=new THREE.MeshBasicMaterial({color:0xecc94b}),SW=M(0x9a9a9a),TR=M(0x6b4423),GR=M(0x2b6b33);
 for(let i=0;i<N;i++){box(i*C+60,0,W/2,R,.4,W,RD);box(W/2,0,i*C+60,W,.5,R,RD);box(i*C+60,.45,W/2,2,.2,W,YL);box(W/2,.55,i*C+60,W,.2,2,YL)}
 for(let i=0;i<N-1;i++)for(let j=0;j<N-1;j++){const b=BL[i+','+j],bw=C-R,cx=i*C+R+bw/2,cz=j*C+R+bw/2,iw=bw-2*S;box(cx,0,cz,bw,1.5,bw,SW);
  if(b&&b.t=='park'){box(cx,1.5,cz,iw,.5,iw,M(0x3f8a45));for(let q=0;q<9;q++){const tx=cx+(q%3-1)*iw/3.2,tz=cz+((q/3|0)-1)*iw/3.2;box(tx,2,tz,4,12,4,TR);const t=new THREE.Mesh(new THREE.ConeGeometry(14,28,7),GR);t.position.set(tx,28,tz);sc.add(t)}}
  else if(b){bld(cx,cz,iw-10,iw-10,b.t=='house'?30:48,SCL[b.t]);MK.push({x:cx,y:j*C+R+S/2,t:b.t,h:b.h,n:b.t=='house'?HS[b.h].n:LBL[b.t]})}
  else{const w=iw/2-6;[0,1].forEach(a=>[0,1].forEach(c=>bld(i*C+R+S+a*iw/2+3+w/2,j*C+R+S+c*iw/2+3+w/2,w,w,rnd(30,110)*(i>=4&&j<=2?2.5:1),'hsl('+ri(360)+',14%,'+(38+ri(32))+'%)')))}}
 MK.forEach(m=>{m.beam=new THREE.Mesh(new THREE.CylinderGeometry(9,9,90,12),new THREE.MeshBasicMaterial({color:0xffdd00,transparent:true,opacity:.4}));m.beam.position.set(m.x,45,m.y);sc.add(m.beam);const l=label(IC[m.t]+' '+m.n);l.position.set(m.x,105,m.y);sc.add(l)})}
const wpm=new THREE.Mesh(new THREE.CylinderGeometry(10,10,160,12),new THREE.MeshBasicMaterial({color:0xff33ff,transparent:true,opacity:.45}));sc.add(wpm);
/* ---- состояние ---- */
const cars=[],peds=[],keys={},H={};
let P={x:3*C+60,y:3*C+90,a:0,hp:100,ar:0,money:5000,car:null,col:'#fa0',gun:1,ammo:24,ph:0,sp:0,hurt:0,cr:0},own=[],job=null,wp=null,menuOn=0,clock=9*60,joy={x:0,y:0},cy=0,drag=0,wanted=0,wt=0,seeing=0,dead=0,dT=0,sh=0,aimT=0,spT=0,trT=0;
try{const s=JSON.parse(localStorage.lsm5);P.money=s.m;own=s.h;P.col=s.c;P.hp=s.hp>0?s.hp:100;P.gun=s.g;P.ammo=s.am;P.ar=s.ar||0}catch(e){}
const save=()=>localStorage.lsm5=JSON.stringify({m:P.money,h:own,c:P.col,hp:P.hp,g:P.gun,am:P.ammo,ar:P.ar});
function toast(t){const e=$('toast');e.textContent=t;e.style.opacity=1;clearTimeout(e.t);e.t=setTimeout(()=>e.style.opacity=0,2200)}
function big(t,cls,ms){const e=$('big');e.textContent=t;e.className=cls;e.style.opacity=1;clearTimeout(e.t);e.t=setTimeout(()=>e.style.opacity=0,ms||2600)}
const spend=n=>P.money>=n?(P.money-=n,1):(toast('Не хватает денег'),0);
function dmg(d){if(dead)return;if(P.ar>0){const a=Math.min(P.ar,d);P.ar-=a;d-=a}P.hp-=d}
function addWanted(n){n=Math.min(5,n);if(n>wanted){wanted=n;wt=0;toast('★ Розыск: '+n)}}
/* ---- люди ---- */
const SK=[0xf1c27d,0xe0ac69,0xc68642,0x8d5524,0xffdbac];
function human(sh_,pa,sk){const g=new THREE.Group();g.L=[];g.A=[];g.body=pb(g,sh_,4,10,8,0,15,0);const hd=new THREE.Mesh(SPH,M(sk));hd.position.y=24;g.add(hd);
 for(const z of[-2,2]){const p=new THREE.Group();p.position.set(0,10,z);pb(p,pa,3.4,9,3.4,0,-4.5,0);g.add(p);g.L.push(p)}
 for(const z of[-5.4,5.4]){const p=new THREE.Group();p.position.set(0,19,z);pb(p,sh_,2.8,8,2.8,0,-4,0);g.add(p);g.A.push(p)}
 g.gunm=pb(g.A[1],0x111111,1.8,5,1.8,0,-9,0);g.gunm.visible=false;sc.add(g);return g}
const anim=(g,ph,am,aim)=>{const s=Math.sin(ph)*am;g.L[0].rotation.z=s;g.L[1].rotation.z=-s;g.A[0].rotation.z=-s;g.A[1].rotation.z=aim?1.45:s};
/* ---- машины ---- */
const MODELS=[['Седан',5.6,'#c33',[1,1,1]],['Купе',6.4,0,[1,.9,1]],['Внедорожник',5,0,[1,1.3,1.05]],['Спорткар',7.6,0,[1.05,.8,1]],['Пикап',5.2,0,[1.1,1.15,1.05]]];
function mkCar(c,s){const g=new THREE.Group();c.bm=M(c.col);pb(g,c.bm,40,6,18,0,6.5,0);pb(g,c.bm,22,6,15.6,-4,12,0);pb(g,new THREE.MeshLambertMaterial({color:0x223344,transparent:true,opacity:.7}),23,4,15.8,-4,12.5,0);
 const Y=new THREE.MeshBasicMaterial({color:0xffee99}),RD=new THREE.MeshBasicMaterial({color:0xff2020});
 [-6,6].forEach(z=>{pb(g,Y,.8,2.2,3.4,20.2,7.2,z);pb(g,RD,.8,2.2,3.4,-20.2,7.2,z)});
 c.wh=[];for(const x of[-12.5,12.5])for(const z of[-9.4,9.4]){const p=new THREE.Group();p.position.set(x,4.2,z);pb(p,0x111111,8,8,3,0,0,0);g.add(p);c.wh.push(p)}
 c.sp=pb(g,0x111111,3,1.2,18,-19.5,13.5,0);c.ne=pb(g,new THREE.MeshBasicMaterial({color:0x00ffff}),36,.6,17,0,1.2,0);
 c.hd=new THREE.Mesh(SPH,M(SK[ri(5)]));c.hd.scale.setScalar(.85);c.hd.position.set(1,15,-4);g.add(c.hd);
 if(c.cop){pb(g,0x111111,16,6.2,18.3,0,6.5,0);c.lr=pb(g,new THREE.MeshBasicMaterial({color:0xff0000}),3,1.6,6,-4,16,-4);c.lb=pb(g,new THREE.MeshBasicMaterial({color:0x0044ff}),3,1.6,6,-4,16,4)}
 g.scale.set(...s);sc.add(g);c.g=g}
function newCar(x,y,a,ai,m,cop){m=m||MODELS[ri(MODELS.length)];const c={x,y,a,v:0,sv:0,wr:0,max:m[1],col:m[2]||rc(),ai,cop:!!cop,t:{eng:0,sp:0,ne:0},cs:rnd(2,3.4),dir:0,ni:0,nj:0,w:0,av:0,sd:1};mkCar(c,m[3]);return c}
function rmCar(c){sc.remove(c.g);const i=cars.indexOf(c);if(i>=0)cars.splice(i,1)}
function turn(c){const o=[];for(let d=0;d<4;d++){if((d+2)%4==c.dir&&Math.random()<.97)continue;const a=c.ni+DX[d],b=c.nj+DY[d];if(a>=0&&b>=0&&a<N&&b<N)o.push(d)}
 const d=o.includes(c.dir)&&Math.random()<.6?c.dir:o[ri(o.length)],tx=c.ni*C+60,ty=c.nj*C+60;c.dir=d;c.ni+=DX[d];c.nj+=DY[d];
 if(d%2==0){c.x=tx;c.y=ty+(d?-16:16)}else{c.y=ty;c.x=tx+(d==1?-16:16)}}
function spawnAI(){const c=newCar(0,0,0,1);c.ni=ri(N);c.nj=ri(N);c.x=c.ni*C+60;c.y=c.nj*C+60;turn(c);c.a=c.dir*PI/2;cars.push(c)}
function aiUpd(c,k){const dx=DX[c.dir],dy=DY[c.dir];let sp=c.cs,bl=0;
 if(c.w<150){const T=[...cars,...(P.car?[]:[P]),...peds.filter(p=>!p.dead)];for(const o of T){if(o===c)continue;const rx=o.x-c.x,ry=o.y-c.y,ah=rx*dx+ry*dy;if(ah>0&&ah<55&&Math.abs(-rx*dy+ry*dx)<20){bl=1;break}}}
 if(bl){sp=0;c.w+=k}else if(c.w>=150){c.w+=k;if(c.w>230)c.w=0}else c.w=0;
 c.sv=sp;c.x+=dx*sp*k;c.y+=dy*sp*k;if((c.ni*C+60-c.x)*dx+(c.nj*C+60-c.y)*dy<=0)turn(c);c.a+=ad(c.dir*PI/2-c.a)*.15*k}
function moveCar(c,k){const co=Math.cos(c.a),si=Math.sin(c.a),nx=c.x+co*c.v*k,ny=c.y+si*c.v*k;
 if(solid(nx+co*20,ny+si*20)||solid(nx,ny)){if(c===P.car&&Math.abs(c.v)>4){dmg(Math.abs(c.v)*3);toast('💥 Авария!')}c.v*=-.3}else{c.x=nx;c.y=ny}c.sv=c.v}
function copUpd(c,k){if(!wanted)return;const dx=P.x-c.x,dy=P.y-c.y,d=Math.hypot(dx,dy);let st;
 if(c.av>0){c.av-=k;st=c.sd*.07}else{const ah=da=>solid(c.x+Math.cos(c.a+da)*55,c.y+Math.sin(c.a+da)*55);
  if(ah(0)||ah(.3)||ah(-.3)){c.sd=!ah(.8)?1:-1;c.av=35;st=c.sd*.07}else st=cl(ad(Math.atan2(dy,dx)-c.a),-.06,.06)}
 c.v+=((d<40?0:c.av>0?2.6:5.4)-c.v)*.04*k;c.a+=st*k*cl(Math.abs(c.v)/2,0,1);moveCar(c,k);
 if(d<80&&!dead){if(Math.random()<.02*k){tracerTo(c.x,c.y);}dmg(.05*k)}if(P.car&&d<32){dmg(.1*k);P.car.v*=Math.pow(.985,k)}
 if(!P.car&&d<28&&!dead){dmg(.15*k)}}
function spawnCop(){for(let t=0;t<8;t++){const ni=cl(Math.round((P.x-60)/C)+ri(7)-3,0,N-1),nj=cl(Math.round((P.y-60)/C)+ri(7)-3,0,N-1),x=ni*C+76,y=nj*C+60,d=Math.hypot(x-P.x,y-P.y);if(d<260||d>700)continue;cars.push(newCar(x,y,rnd(0,7),0,['Полиция',5.4,'#e9e9e9',[1.02,1,1.02]],1));return}}
function law(k){if(!wanted)return;spT-=k;const cc=cars.filter(c=>c.cop).length;if(cc<Math.min(6,wanted*2)&&spT<=0){spawnCop();spT=150}
 seeing=cars.some(c=>c.cop&&Math.hypot(c.x-P.x,c.y-P.y)<240);if(seeing)wt=0;else{wt+=k;if(wt>700){wanted--;wt=0;if(!wanted){P.cr=0;cars.filter(c=>c.cop).forEach(rmCar);toast('Розыск снят')}}}
 cars.filter(c=>c.cop&&Math.hypot(c.x-P.x,c.y-P.y)>900).forEach(rmCar)}
/* ---- прохожие ---- */
function respawn(p){do{p.x=rnd(0,W);p.y=rnd(0,W)}while(solid(p.x,p.y));p.f=0;p.dead=0;p.cash=0}
function newPed(){const p={a:rnd(0,7),s:rnd(.4,.9),t:0,f:0,ph:rnd(0,6),dead:0,dt:0,cash:0};p.g=human(rc(),rc(),SK[ri(5)]);respawn(p);return p}
function killPed(p,by){if(p.dead)return;p.dead=1;p.dt=600;p.cash=5+ri(60);if(by){P.cr++;addWanted(1+(P.cr/3|0))}}
function pedUpd(p,k){if(p.dead){p.dt-=k;if(p.cash&&!dead&&Math.hypot(p.x-P.x,p.y-P.y)<20){P.money+=p.cash;toast('+$'+p.cash);p.cash=0}if(p.dt<0)respawn(p);return}
 p.t-=k;if(p.t<0){p.a+=rnd(-1,1);p.t=rnd(60,200)}const s=(p.f>0?2.8:p.s)*k;p.f-=k;const nx=p.x+Math.cos(p.a)*s,ny=p.y+Math.sin(p.a)*s;
 if(solid(nx,ny))p.a+=PI/2+rnd(0,1);else{p.x=nx;p.y=ny;p.ph+=s*.35}
 for(const c of cars)if(Math.abs(c.sv)>1&&Math.hypot(c.x-p.x,c.y-p.y)<20){killPed(p,c===P.car);break}}
/* ---- стрельба ---- */
const trg=new THREE.BufferGeometry();trg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));
const trl=new THREE.Line(trg,new THREE.LineBasicMaterial({color:0xffee66}));trl.frustumCulled=false;trl.visible=false;sc.add(trl);
function tracer(x1,y1,z1,x2,y2,z2){trg.attributes.position.array.set([x1,y1,z1,x2,y2,z2]);trg.attributes.position.needsUpdate=true;trl.visible=true;trT=4}
function tracerTo(x,y){tracer(x,12,y,P.x,12,P.y)}
function shoot(){if(P.car||dead||!P.gun||menuOn||sh>0)return;if(P.ammo<=0){toast('Нет патронов');sh=30;return}
 sh=16;P.ammo--;aimT=30;let best=null,bd=170;
 for(const t of peds){if(t.dead)continue;const dx=t.x-P.x,dy=t.y-P.y,d=Math.hypot(dx,dy);if(d<bd&&Math.abs(ad(Math.atan2(dy,dx)-P.a))<.8){bd=d;best=t}}
 let ex=P.x+Math.cos(P.a)*150,ey=P.y+Math.sin(P.a)*150;if(best){P.a=Math.atan2(best.y-P.y,best.x-P.x);ex=best.x;ey=best.y;killPed(best,1)}
 tracer(P.x+Math.cos(P.a)*6,18,P.y+Math.sin(P.a)*6,ex,15,ey);peds.forEach(p=>{if(!p.dead&&Math.hypot(p.x-P.x,p.y-P.y)<200){p.f=240;p.a=Math.atan2(p.y-P.y,p.x-P.x)+rnd(-.5,.5)}})}
/* ---- старт ---- */
const pm=human(P.col,'#2a3a5a',SK[0]);const mine=newCar(P.x+60,P.y,0,0);mine.col='#e22';mine.max=6.2;cars.push(mine);
for(let i=0;i<26;i++)spawnAI();for(let i=0;i<14;i++){const k=ri(N),t=ri(N-1)*C+R+25+rnd(0,C-R-50),sd=Math.random()<.5?-44:44;cars.push(Math.random()<.5?newCar(t,k*C+60+sd,0,0):newCar(k*C+60+sd,t,PI/2,0))}
for(let i=0;i<45;i++)peds.push(newPed());
/* ---- ввод ---- */
addEventListener('keydown',e=>{keys[e.code]=1;if(e.code=='KeyE')act();if(e.code=='KeyF')carToggle();if(e.code=='KeyP')menuOn?closeMenu():phone();if(e.code=='Escape')closeMenu()});
addEventListener('keyup',e=>keys[e.code]=0);
const bind=(id,f,hk)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();f&&f();if(hk)H[hk]=1});b.addEventListener('pointerup',()=>{if(hk)H[hk]=0});b.addEventListener('pointerleave',()=>{if(hk)H[hk]=0})};
bind('bE',act);bind('bF',carToggle);bind('bP',()=>menuOn?closeMenu():phone());bind('bB',0,'b');bind('bS',0,'f');
const jb=$('joy'),kn=$('knob');
function jm(e){const r=jb.getBoundingClientRect();let x=(e.clientX-r.left-65)/45,y=(e.clientY-r.top-65)/45,l=Math.hypot(x,y);if(l>1){x/=l;y/=l}joy.x=x;joy.y=y;kn.style.left=45+x*45+'px';kn.style.top=45+y*45+'px'}
jb.addEventListener('pointerdown',e=>{jb.setPointerCapture(e.pointerId);jm(e)});jb.addEventListener('pointermove',e=>{if(e.buttons||e.pressure)jm(e)});
jb.addEventListener('pointerup',()=>{joy.x=joy.y=0;kn.style.left=kn.style.top='45px'});
const cvs=$('c');let lx=0;cvs.addEventListener('pointerdown',e=>{drag=1;lx=e.clientX;cvs.setPointerCapture(e.pointerId)});
cvs.addEventListener('pointermove',e=>{if(drag){cy+=(e.clientX-lx)*.006;lx=e.clientX}});cvs.addEventListener('pointerup',()=>drag=0);
const joyOn=()=>Math.abs(joy.x)+Math.abs(joy.y)>.1;
function inp(){let x=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),y=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);if(joyOn()){x=joy.x;y=joy.y}return[x,y]}
/* ---- действия и меню ---- */
function carToggle(){if(menuOn||dead)return;
 if(P.car){const c=P.car;P.car=null;c.sv=0;P.x=c.x+Math.cos(c.a+PI/2)*30;P.y=c.y+Math.sin(c.a+PI/2)*30;if(solid(P.x,P.y)){P.x=c.x;P.y=c.y}return}
 let b=null,bd=60;for(const c of cars){if(c.cop)continue;const d=Math.hypot(c.x-P.x,c.y-P.y);if(d<bd){bd=d;b=c}}
 if(b){if(b.ai){b.ai=false;toast('Вы угнали машину!');if(Math.random()<.4)addWanted(1)}b.v=0;P.car=b}}
function act(){if(menuOn||dead)return;const m=MK.find(m=>Math.hypot(m.x-P.x,m.y-P.y)<55);m?inter(m):toast('Рядом ничего нет')}
const COLS=[['красный','#d22'],['синий','#25d'],['чёрный','#111'],['белый','#eee'],['жёлтый','#eb2'],['розовый','#e5a']];
function inter(m){
 if(m.t=='tune'){if(!P.car)return toast('Подъедьте на машине');const c=P.car;
  menu('🔧 Тюнинг',()=>[...COLS.map(o=>['🎨 '+o[0]+' — $300',()=>spend(300)&&(c.col=o[1])]),['⚙️ Двигатель ур.'+c.t.eng+' → '+(c.t.eng+1)+' — $'+1500*(c.t.eng+1),()=>c.t.eng<5?spend(1500*(c.t.eng+1))&&c.t.eng++:toast('Максимум')],
  ['🏁 Спойлер — $800',()=>!c.t.sp&&spend(800)&&(c.t.sp=1)],['💡 Неон — $1200',()=>!c.t.ne&&spend(1200)&&(c.t.ne=1)],['🔨 Лечение — $100',()=>spend(100)&&(P.hp=100)]])}
 if(m.t=='shop')menu('🛒 Магазин 24/7',()=>[['🍔 +30 HP — $20',()=>spend(20)&&(P.hp=Math.min(100,P.hp+30))],['💊 Аптечка — $80',()=>spend(80)&&(P.hp=100)]]);
 if(m.t=='gun')menu('🔫 Оружие',()=>[['Пистолет + 24 патрона — $500',()=>!P.gun?spend(500)&&(P.gun=1,P.ammo+=24):toast('Уже есть')],['Патроны +30 — $100',()=>spend(100)&&(P.ammo+=30)],['Бронежилет — $300',()=>spend(300)&&(P.ar=100)],['Одежда — случайный цвет $150',()=>spend(150)&&(P.col=COLS[ri(6)][1])]]);
 if(m.t=='job')menu('💼 Центр занятости',()=>[['🚕 Такси',()=>startJob(0)],['📦 Курьер',()=>startJob(1)],['⛔ Уволиться',endJob]]);
 if(m.t=='house'){const h=HS[m.h];menu('🏠 '+h.n,()=>own.includes(m.h)?[['😴 Поспать и сохраниться',()=>{P.hp=100;clock=480;save();toast('Сохранено')}],['Доход: $'+h.r+'/мин',null]]:[['Купить за $'+h.p+' (доход $'+h.r+'/мин)',()=>spend(h.p)&&(own.push(m.h),toast('Поздравляем!'),save())]])}}
function menu(t,f){menuOn=1;const m=$('menu'),draw=()=>{m.innerHTML='';m.style.display='block';const h=document.createElement('h3');h.textContent=t+' • $'+Math.floor(P.money);m.append(h);
 f().forEach(([s,fn])=>{const b=document.createElement('button');b.textContent=s;b.onclick=()=>{fn&&fn();if(menuOn)draw()};m.append(b)});
 const x=document.createElement('button');x.textContent='✖ Закрыть';x.className='x';x.onclick=closeMenu;m.append(x)};draw()}
function closeMenu(){menuOn=0;$('menu').style.display='none'}
function gps(t){let b=null,bd=1e9;MK.forEach(m=>{if(m.t!=t||(t=='house'&&own.includes(m.h)))return;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd){bd=d;b=m}});if(b){wp={x:b.x,y:b.y};toast('GPS: '+b.n)}}
function phone(){if(dead)return;menu('📱 Телефон',()=>[['🚕 Такси',()=>startJob(0)],['📦 Курьер',()=>startJob(1)],['⛔ Закончить работу',endJob],['📍 GPS: Тюнинг',()=>gps('tune')],['📍 GPS: Магазин',()=>gps('shop')],['📍 GPS: Оружие',()=>gps('gun')],['📍 GPS: Недвижимость',()=>gps('house')],
 ['🏠 Мои дома: '+(own.map(i=>HS[i].n).join(', ')||'нет'),null],['💾 Сохранить',()=>{save();toast('Сохранено')}],['🗑 Сброс прогресса',()=>{localStorage.removeItem('lsm5');location.reload()}]])}
/* ---- работы ---- */
const pick=()=>({x:ri(N-1)*C+R+(C-R)/2+rnd(-90,90),y:ri(N-1)*C+R+S/2});
function endJob(){job=null;wp=null}
function startJob(t){job={t,s:0,tg:pick()};wp=job.tg;toast(t?'Заберите посылку':'Такси: езжайте за пассажиром (нужна машина)')}
function jobUpd(){if(!job||dead)return;if(Math.hypot(P.x-job.tg.x,P.y-job.tg.y)<45&&(job.t?1:P.car)){
 if(job.s==0){job.s=1;job.f={x:P.x,y:P.y};job.tg=pick();wp=job.tg;toast(job.t?'Посылка у вас — доставьте':'Пассажир сел — везите')}
 else{const pay=Math.round((job.t?40:70)+Math.hypot(job.tg.x-job.f.x,job.tg.y-job.f.y)*(job.t?.12:.2)),t=job.t;P.money+=pay;big('ЗАДАНИЕ ВЫПОЛНЕНО','pass',2200);toast('+$'+pay);startJob(t)}}}
setInterval(()=>{if(menuOn)return;const r=own.reduce((s,i)=>s+HS[i].r/4,0);if(r){P.money+=r;toast('🏠 Доход +$'+Math.round(r))}save()},15000);
setInterval(()=>{if(!menuOn)clock=(clock+1)%1440},1000);
/* ---- обновление ---- */
function upd(k){if(sh>0)sh-=k;if(aimT>0)aimT-=k;if(trT>0){trT-=k;if(trT<=0)trl.visible=false}
 if(!menuOn){const[ax,ay]=inp(),br=keys.Space||H.b;
  if(dead){dT+=k;if(dT>240){dead=0;P.hp=100;P.ar=0;P.x=3*C+60;P.y=3*C+90;P.money-=Math.min(P.money,300);wanted=0;P.cr=0;cars.filter(c=>c.cop).forEach(rmCar);toast('Больница: -$300')}}
  else if(P.car){const c=P.car,mx=c.max*(1+c.t.eng*.1);c.v+=-ay*.12*k;if(br)c.v*=Math.pow(.92,k);c.v*=Math.pow(.992,k);c.v=cl(c.v,-mx*.4,mx);c.a+=ax*.055*cl(c.v/2.5,-1,1)*k;moveCar(c,k);P.x=c.x;P.y=c.y;P.sp=0;
   for(const o of cars){if(o===c)continue;const d=Math.hypot(o.x-c.x,o.y-c.y);if(d<34&&d>0){const n=(34-d)*.5,px=o.x+(o.x-c.x)/d*n,py=o.y+(o.y-c.y)/d*n;if(!solid(px,py)){o.x=px;o.y=py}c.v*=.8;if(Math.abs(c.v)>3)dmg(1)}}}
  else{const f=[Math.cos(cy),Math.sin(cy)],r=[-Math.sin(cy),Math.cos(cy)];let mx=f[0]*-ay+r[0]*ax,my=f[1]*-ay+r[1]*ax;const l=Math.hypot(mx,my);if(l>1){mx/=l;my/=l}
   const run=keys.ShiftLeft||(joyOn()&&l>.85),s=(run?3.8:2.2)*Math.min(1,l)*k,nx=P.x+mx*s,ny=P.y+my*s,ox=P.x,oy=P.y;if(!solid(nx,P.y))P.x=nx;if(!solid(P.x,ny))P.y=ny;if(l>.1)P.a=Math.atan2(my,mx);
   const mv=Math.hypot(P.x-ox,P.y-oy);P.ph+=mv*.28;P.sp=mv/k;if(H.f||keys.KeyJ||keys.Space)shoot();
   P.hurt-=k;if(P.hurt<=0)for(const c of cars)if(Math.abs(c.sv)>1.5&&Math.hypot(c.x-P.x,c.y-P.y)<22){dmg(14);P.hurt=45;toast('Вас сбила машина');break}}
  cars.forEach(c=>{if(c.cop)copUpd(c,k);else if(c.ai)aiUpd(c,k);else if(c!==P.car&&Math.abs(c.v)>.05){c.v*=.9;moveCar(c,k)}c.wr-=c.sv/4.2*k});
  peds.forEach(p=>pedUpd(p,k));jobUpd();law(k);if(P.hp<=0&&!dead){dead=1;dT=0;P.car=null;big('WASTED','wasted',3500)}}
 const T=P.car||P;if(P.car&&!drag)cy+=ad(P.car.a-cy)*.04*k;const f=[Math.cos(cy),Math.sin(cy)],dist=P.car?105:60,hh=P.car?48:34;
 cam.position.set(T.x-f[0]*dist,hh,T.y-f[1]*dist);cam.lookAt(T.x+f[0]*30,10,T.y+f[1]*30)}
/* ---- отрисовка ---- */
function render(){const night=(1-Math.cos((clock/60-12)/24*2*PI))/2,dl=1-night;
 cars.forEach(c=>{c.g.position.set(c.x,0,c.y);c.g.rotation.y=-c.a;if(c.cc!==c.col){c.bm.color.set(c.col);c.cc=c.col}c.sp.visible=!!c.t.sp;c.ne.visible=!!c.t.ne;c.hd.visible=c.ai||c.cop||c===P.car;c.wh.forEach(w=>w.rotation.z=c.wr);
  if(c.cop){const f=(Date.now()/160|0)%2;c.lr.material.color.setHex(f?0xff0000:0x440000);c.lb.material.color.setHex(f?0x002266:0x2266ff)}});
 pm.visible=!P.car;pm.position.set(P.x,dead?4:0,P.y);pm.rotation.y=-P.a;pm.rotation.z=dead?PI/2:0;pm.gunm.visible=!!P.gun;pm.body.material.color.set(P.col);pm.A[0].children[0].material.color.set(P.col);pm.A[1].children[0].material.color.set(P.col);anim(pm,P.ph,dead?0:Math.min(.9,P.sp*.35),aimT>0);
 peds.forEach(p=>{p.g.position.set(p.x,p.dead?3:0,p.y);p.g.rotation.y=-p.a;p.g.rotation.z=p.dead?PI/2:0;anim(p.g,p.ph,p.dead?0:p.f>0?.9:.5,0)});
 MK.forEach(m=>{if(m.t=='house')m.beam.material.color.set(own.includes(m.h)?0x44ff44:0xffdd00)});wpm.visible=!!wp;if(wp)wpm.position.set(wp.x,80,wp.y);
 sky.setRGB(.02+.45*dl,.03+.7*dl,.08+.9*dl);sc.fog.color.copy(sky);hemi.intensity=.25+.65*dl;ren.render(sc,cam)}
function drawMM(){const s=.17,hd=P.car?P.car.a:P.a;mg.setTransform(1,0,0,1,0,0);mg.clearRect(0,0,130,130);mg.save();mg.beginPath();mg.arc(65,65,64,0,7);mg.clip();
 mg.fillStyle='#2a6fa3';mg.fillRect(0,0,130,130);mg.translate(65,65);mg.rotate(-PI/2-cy);mg.scale(s,s);mg.translate(-P.x,-P.y);mg.fillStyle='#555';mg.fillRect(0,0,W,W);
 mg.fillStyle='#2f6a36';for(const k in BL)if(BL[k].t=='park'){const[i,j]=k.split(',');mg.fillRect(i*C+R,j*C+R,C-R,C-R)}
 mg.fillStyle='#ccc';for(let i=0;i<N;i++){mg.fillRect(i*C,0,R,W);mg.fillRect(0,i*C,W,R)}
 MK.forEach(m=>{mg.fillStyle=m.t=='house'?'#4f4':'#fd0';mg.beginPath();mg.arc(m.x,m.y,26,0,7);mg.fill()});
 cars.forEach(c=>{if(Math.abs(c.x-P.x)<450&&Math.abs(c.y-P.y)<450){mg.fillStyle=c.cop?((Date.now()/200|0)%2?'#33f':'#f33'):'#999';mg.fillRect(c.x-14,c.y-14,28,28)}});
 if(wp){mg.fillStyle='#f3f';mg.beginPath();mg.arc(wp.x,wp.y,34,0,7);mg.fill()}
 mg.restore();mg.save();mg.translate(65,65);mg.rotate(hd-cy-PI/2);mg.fillStyle='#fff';mg.beginPath();mg.moveTo(8,0);mg.lineTo(-6,-5);mg.lineTo(-6,5);mg.fill();mg.restore()}
function hud(){const hh=String(clock/60|0).padStart(2,'0'),mm=String(clock%60).padStart(2,'0');$('money').textContent='$'+Math.floor(P.money).toLocaleString('en-US');
 let st='';for(let i=1;i<=5;i++)st+='<span style="color:'+(i<=wanted?(seeing&&Date.now()%600<300?'#fff':'#ffd400'):'#444')+'">★</span>';$('stars').innerHTML=st;
 $('info').innerHTML='🕒 '+hh+':'+mm+(P.gun?' • 🔫 '+P.ammo:'')+(P.car?'<br>🚗 '+Math.round(Math.abs(P.car.v)*18)+' км/ч':'');$('hpb').style.width=cl(P.hp,0,100)+'%';$('arb').style.width=cl(P.ar,0,100)+'%';$('zone').textContent=district(P.x,P.y);
 const m=MK.find(m=>Math.hypot(m.x-P.x,m.y-P.y)<55);let pr='';if(m)pr='<b>E</b> — '+m.n;else if(P.car)pr='<b>F</b> — выйти';else if(cars.some(c=>!c.cop&&Math.hypot(c.x-P.x,c.y-P.y)<60))pr='<b>F</b> — сесть в машину';
 if(job)pr+='<br><span style="color:#f5c542">'+(job.s==0?'Заберите':'Доставьте')+' • '+Math.round(Math.hypot(job.tg.x-P.x,job.tg.y-P.y))+' м</span>';if(wanted&&!seeing)pr+='<br><span style="color:#6af">Скройтесь от полиции</span>';$('sub').innerHTML=pr}
let last=performance.now(),fc=0;toast('Добро пожаловать в Лос-Анджелес');
(function loop(n){const k=Math.min(2.5,(n-last)/16.67);last=n;upd(k);render();drawMM();if(fc++%10==0)hud();requestAnimationFrame(loop)})(last);
