/* 거실 (リビング) */
HOUSE.add({
id:'living',
name:['リビング','거실'],
cam:{yaw:-.14,pitch:.3,tx:.1,ty:.92,tz:-.5},
fit:2.4,
bounds:{x:[-1.8,1.8],y:[.15,2],z:[-1.45,.9]},
/* 문장: [일본어(칩은 띄어쓰기, 한자{읽기}), ます형 마지막 칩, 한국어, 팁] */
PH:{
 tv_tsukeru:['テレビ を つける','つけます','텔레비전을 켜다'],
 tv_kesu:['テレビ を 消{け}す','消{け}します','텔레비전을 끄다'],
 channel:['チャンネル を 変{か}える','変{か}えます','채널을 돌리다',"채널을 '돌리다'는 変{か}える."],
 onryou:['音量{おんりょう} を 上{あ}げる','上{あ}げます','볼륨을 높이다',"회화에서는 ボリュームを上{あ}げる도 써요."],
 suwaru:['ソファ に 座{すわ}る','座{すわ}ります','소파에 앉다',"'~에 앉다'는 に座{すわ}る."],
 yoko:['ソファ で 横{よこ}に なる','なります','소파에 눕다',"'눕다'는 横{よこ}になる. 寝転{ねころ}ぶ도 써요."],
 aircon_tsukeru:['エアコン を つける','つけます','에어컨을 켜다'],
 aircon_kesu:['エアコン を 消{け}す','消{け}します','에어컨을 끄다'],
 curtain_akeru:['カーテン を 開{あ}ける','開{あ}けます','커튼을 열다'],
 curtain_shimeru:['カーテン を 閉{し}める','閉{し}めます','커튼을 치다',"커튼을 '치다'는 閉{し}める."],
 soujiki:['掃除機{そうじき} を かける','かけます','청소기를 돌리다',"청소기를 '돌리다'는 かける."],
 danbou_tsukeru:['床暖房{ゆかだんぼう} を つける','つけます','바닥 난방을 켜다',"한국의 온돌은 床暖房{ゆかだんぼう}. 보일러를 '틀다'도 つける."],
 danbou_kesu:['床暖房{ゆかだんぼう} を 消{け}す','消{け}します','바닥 난방을 끄다'],
 mizu_yaru:['花{はな} に 水{みず} を やる','やります','꽃에 물을 주다',"식물에 물을 '주다'는 やる. あげる도 써요."],
 tokei:['時計{とけい} を 合{あ}わせる','合{あ}わせます','시계를 맞추다',"시간을 '맞추다'는 合{あ}わせる."],
 denki_tsukeru:['電気{でんき} を つける','つけます','불을 켜다',"켜다는 つける, 켜지다는 つく."],
 denki_kesu:['電気{でんき} を 消{け}す','消{け}します','불을 끄다'],
 hosu:['洗濯物{せんたくもの} を 干{ほ}す','干{ほ}します','빨래를 널다',"빨래를 '널다'는 干{ほ}す."],
 tatamu:['洗濯物{せんたくもの} を 畳{たた}む','畳{たた}みます','빨래를 개다',"빨래를 '개다'는 畳{たた}む."],
 ocha:['お茶{ちゃ} を 入{い}れる','入{い}れます','차를 타다',"차·커피를 '타다'는 入{い}れる. 淹{い}れる라고도 써요."]
},
/* 물건 이름: [일본어, 한국어] */
W:{
 tv:['テレビ','텔레비전'],remote:['リモコン','리모컨'],sofa:['ソファ','소파'],aircon:['エアコン','에어컨'],
 curtain:['カーテン','커튼'],vacuum:['掃除機{そうじき}','청소기'],heater:['床暖房{ゆかだんぼう}','바닥 난방'],
 plant:['植木鉢{うえきばち}','화분'],clock:['時計{とけい}','시계'],light:['電気{でんき}','불, 전등'],
 rack:['物干{ものほ}し','빨래 건조대'],tea:['お茶{ちゃ}','차']
},
make(E){
const {T,PI,M,rbox,V2,add,grp,L1,flat,part,parts,cv,C,MAT,TEX,rnd,lerp,clamp,at,spawn,puff,sparkle,cyc,anim,burst,blip,tone}=E,R=E.root;
const {PINK,MINT,YEL,SKY,LAV}=C,mWood=MAT.wood,RM=E.RM;
const RW=4.2,RD=3.2,BZ=-RD/2;
const V=(x,y,z)=>new T.Vector3(x,y,z),UP=V(0,1,0),tmp=V(0,0,0),tmp2=V(0,0,0);
const ex=(dt,r)=>1-Math.exp(-dt*r);
const sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const angL=(a,b,k)=>{const d=((b-a+PI)%(2*PI)+2*PI)%(2*PI)-PI;return a+d*k};
const dot=(x,cx,cy,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()};
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
const heartP=(x,cx,cy,s,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(cx,cy+s*.9);x.bezierCurveTo(cx-s*1.3,cy+s*.1,cx-s*.9,cy-s*.95,cx,cy-s*.35);x.bezierCurveTo(cx+s*.9,cy-s*.95,cx+s*1.3,cy+s*.1,cx,cy+s*.9);x.fill()};
const star4=(x,cx,cy,s,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(cx,cy-s);x.quadraticCurveTo(cx,cy,cx+s,cy);x.quadraticCurveTo(cx,cy,cx,cy+s);x.quadraticCurveTo(cx,cy,cx-s,cy);x.quadraticCurveTo(cx,cy,cx,cy-s);x.fill()};
/* 누르기 쉬운 투명 영역 */
const hit=(par,w,h,d,x,y,z)=>{const m=add(par,new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({visible:false}),x,y,z);m.castShadow=m.receiveShadow=false;return m};
const glowM=(c,tex)=>{const m=M(c,{emissive:0xffffff,emissiveMap:tex,emissiveIntensity:0,roughness:.3});m.userData.glow=true;return m};
const rod=(par,a,b,r,m)=>{const d=b.clone().sub(a),L=d.length(),o=add(par,new T.CylinderGeometry(r,r,L,8),m);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(UP,d.normalize());return o};
/* 아래로 매달린 물건이 통통 튀며 나타나고 사라지는 스프링 */
const spring=(o,t,dt)=>{const tg=t>=o.at?o.on:1-o.on;o.v+=(tg-o.L)*140*dt;o.v*=Math.exp(-11*dt);o.L+=o.v*dt;if(Math.abs(tg-o.L)<.002&&Math.abs(o.v)<.01){o.L=tg;o.v=0}o.g.scale.setScalar(Math.max(.001,o.L));o.g.visible=o.L>.01};

/* 텍스처 */
const skyT=cv(256,296,(x,w,h)=>{
  const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9fd6ff');g.addColorStop(.7,'#ddf2ff');g.addColorStop(1,'#f4fbff');x.fillStyle=g;x.fillRect(0,0,w,h);
  [[62,58,1],[196,96,.75]].forEach(c=>[[0,0,22],[21,-9,18],[40,2,16],[-19,4,14]].forEach(p=>dot(x,c[0]+p[0]*c[2],c[1]+p[1]*c[2],p[2]*c[2],'#fff')));
  [[6,156,48,'#e9defa'],[62,124,54,'#fde3eb'],[126,170,40,'#ddf2ea'],[172,138,58,'#f6e8d6'],[236,178,30,'#e9defa']].forEach(b=>{
    x.fillStyle=b[3];x.fillRect(b[0],b[1],b[2],h-b[1]);x.fillStyle='rgba(255,255,255,.85)';
    for(let yy=b[1]+10;yy<h-24;yy+=14)for(let xx=b[0]+6;xx<b[0]+b[2]-8;xx+=11)x.fillRect(xx,yy,5,7)});
  for(let i=0;i<12;i++)dot(x,i*24+6,h-12+Math.sin(i*1.7)*5,18,i%2?'#9fdcb0':'#b8e9c4');
});
const curT=cv(128,256,(x,w,h)=>{
  x.fillStyle='#d2f3e8';x.fillRect(0,0,w,h);
  for(let i=0;i<w;i++){const s=Math.sin(i/w*PI*8);x.fillStyle=s>0?`rgba(255,255,255,${(s*.3).toFixed(3)})`:`rgba(60,140,115,${(-s*.05).toFixed(3)})`;x.fillRect(i,0,1,h)}
  for(let j=0;j<15;j++)for(let i=0;i<4;i++)dot(x,i*32+(j%2)*16+8,j*16+8,2.6,'rgba(255,255,255,.85)');
  x.fillStyle='#fff';x.fillRect(0,h-12,w,12);for(let i=0;i<w;i+=16){x.beginPath();x.arc(i+8,h-12,8,PI,0);x.fill()}
  x.fillStyle='rgba(255,255,255,.6)';x.fillRect(0,0,w,6);
});
const rugT=cv(256,256,(x,w)=>{
  x.fillStyle='#ffdbe6';x.fillRect(0,0,w,w);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=7;
  for(let r=118;r>10;r-=24){x.beginPath();x.arc(128,128,r,0,7);x.stroke()}
  for(let i=0;i<9;i++){const a=i/9*PI*2;heartP(x,128+Math.cos(a)*84,128+Math.sin(a)*84,6,'rgba(255,170,195,.9)')}
  for(let i=0;i<1500;i++){x.fillStyle=`rgba(255,255,255,${(Math.random()*.3).toFixed(2)})`;x.fillRect(Math.random()*w,Math.random()*w,2,2)}
});
const warmT=cv(128,128,(x,w)=>{const g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(255,160,100,.95)');g.addColorStop(.65,'rgba(255,185,130,.6)');g.addColorStop(1,'rgba(255,200,160,0)');x.fillStyle=g;x.fillRect(0,0,w,w)});
const heatT=cv(64,64,x=>{x.strokeStyle='rgba(255,140,80,.85)';x.lineWidth=4;x.lineCap='round';for(let k=0;k<3;k++){x.beginPath();for(let y=56;y>=8;y-=3)x.lineTo(16+k*16+5*Math.sin(y*.25+k),y);x.stroke()}});
const clockT=cv(256,256,(x)=>{
  x.fillStyle='#fffaf2';x.fillRect(0,0,256,256);
  for(let i=0;i<60;i++){const a=i/60*PI*2,l=i%5?8:16;x.strokeStyle=i%5?'#ddd2ec':'#b9a6d6';x.lineWidth=i%5?3:6;x.beginPath();x.moveTo(128+Math.sin(a)*(118-l),128-Math.cos(a)*(118-l));x.lineTo(128+Math.sin(a)*118,128-Math.cos(a)*118);x.stroke()}
  x.fillStyle='#ff8fab';x.font='bold 36px sans-serif';x.textAlign='center';x.textBaseline='middle';
  [12,3,6,9].forEach((n,i)=>{const a=i*PI/2;x.fillText(n,128+Math.sin(a)*80,131-Math.cos(a)*80)});
  dot(x,96,170,9,'rgba(255,179,198,.5)');dot(x,160,170,9,'rgba(255,179,198,.5)');
});
const fanT=cv(128,128,(x)=>{x.fillStyle='#eef7ff';x.fillRect(0,0,128,128);x.fillStyle='#b5ddff';for(let i=0;i<5;i++){x.save();x.translate(64,64);x.rotate(i*PI*2/5);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(42,-32,56,8);x.quadraticCurveTo(30,8,0,0);x.fill();x.restore()}dot(x,64,64,11,'#fff')});
const acDT=cv(64,32,(x)=>{x.fillStyle='#2e2a3a';x.fillRect(0,0,64,32);x.fillStyle='#9fe0ff';x.font='bold 22px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('24',38,17);star4(x,12,16,7,'#9fe0ff')});
const hDT=cv(128,84,(x,w)=>{
  x.fillStyle='#2e2a3a';x.fillRect(0,0,w,84);x.fillStyle='#ff9a5a';x.beginPath();x.moveTo(26,12);x.quadraticCurveTo(44,34,39,50);x.quadraticCurveTo(35,63,26,63);x.quadraticCurveTo(13,63,13,49);x.quadraticCurveTo(14,34,26,12);x.fill();
  dot(x,26,51,6,'#ffd27a');x.fillStyle='#ffb070';x.font='bold 40px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('26',86,38);
  x.strokeStyle='#ff9a5a';x.lineWidth=3;x.beginPath();for(let i=0;i<=w-20;i+=4)x.lineTo(10+i,74+2.5*Math.sin(i*.3));x.stroke();
});
const buntT=cv(512,96,(x,w,h)=>{
  x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.moveTo(0,10);x.quadraticCurveTo(w/2,46,w,10);x.stroke();
  const cs=['#ffb3c6','#a8e6d2','#ffe08a','#a8dcff','#c9b8ff'];
  for(let i=0;i<9;i++){const u=(i+.5)/9,px=u*w,py=10+36*4*u*(1-u)*.9;x.fillStyle=cs[i%5];x.beginPath();x.moveTo(px-22,py);x.lineTo(px+22,py);x.lineTo(px,py+40);x.closePath();x.fill();dot(x,px,py+14,4,'rgba(255,255,255,.8)')}
});
const picA=cv(128,160,(x,w,h)=>{x.fillStyle='#fff0f4';x.fillRect(0,0,w,h);dot(x,88,50,18,'#ffd66e');x.fillStyle='#c9b8ff';x.beginPath();x.moveTo(0,h);x.lineTo(46,70);x.lineTo(92,h);x.fill();x.fillStyle='#a8e6d2';x.beginPath();x.moveTo(40,h);x.lineTo(92,92);x.lineTo(w+20,h);x.fill()});
const picB=cv(128,128,(x,w,h)=>{x.fillStyle='#eaf6ff';x.fillRect(0,0,w,h);heartP(x,64,62,30,'#ff9fb7');dot(x,30,30,6,'#ffe08a');dot(x,100,96,5,'#a8e6d2')});
const picC=cv(160,128,(x,w,h)=>{x.fillStyle='#fffbe8';x.fillRect(0,0,w,h);[['#ffb3c6',40],['#a8dcff',80],['#c9b8ff',120]].forEach((c,i)=>{x.fillStyle='#7fd69b';x.fillRect(c[1]-2,60,4,50);dot(x,c[1],56-i*6,16,c[0]);dot(x,c[1],56-i*6,6,'#fff3a0')})});
/* TV 화면 (움직이는 캔버스) */
const tvC=document.createElement('canvas');tvC.width=256;tvC.height=144;
const tvX=tvC.getContext('2d'),tvT=new T.CanvasTexture(tvC);tvT.minFilter=T.LinearFilter;tvT.generateMipmaps=false;
const CH=[0xa8dcff,0x6fc4f5,0xff9fb7,0xffd27a,0x8f7fff];

/* 방 */
E.shell({w:RW,d:RD,h:2.6,lowH:.95,
  low:{t:'stripe',bg:'#ffe4ed',c2:'#fff2f6',size:.36,em:0x3a3a3a},
  up:{t:'dots',bg:'#ebe2ff',dot:'#ffffff',size:.34,em:0x303030},
  trim:0xffffff,skirt:0xffffff,
  floor:{t:'wood',bg:'#f7dcb6',c2:'#f1d1a5',size:1.1,em:0x262626,rough:.55},
  base:0xe2d2ef});
flat(add(R,new T.PlaneGeometry(1.7,.32),new T.MeshBasicMaterial({map:buntT,transparent:true,depthWrite:false}),-.75,2.3,BZ+.004));
const frame=(x,y,z,ry,w,h,tex,fc)=>{const g=grp(R,x,y,z);g.rotation.y=ry;flat(add(g,new T.PlaneGeometry(w,h),M(fc,{roughness:.4}),0,0,.004));flat(add(g,new T.PlaneGeometry(w-.06,h-.06),M(0xffffff,{map:tex,roughness:.6}),0,0,.008))};
frame(RW/2-.002,1.52,-.02,-PI/2,.34,.42,picA,0xffffff);
frame(RW/2-.002,1.44,.46,-PI/2,.3,.3,picB,0xffd3df);
frame(-RW/2+.002,1.5,-.35,PI/2,.42,.34,picC,0xffffff);

/* 러그 + 바닥 난방 */
const RG=[.55,.05],rugM=M(0xffffff,{map:rugT,roughness:1,emissive:0x000000});
flat(add(R,new T.CylinderGeometry(1,1,.024,56),rugM,RG[0],.012,RG[1]));
flat(add(R,new T.TorusGeometry(1,.026,8,72),M(0xfff4f7,{roughness:1}),RG[0],.022,RG[1],PI/2));
const warm=L1(add(R,new T.PlaneGeometry(RW-.04,RD-.04),new T.MeshBasicMaterial({map:warmT,transparent:true,opacity:0,depthWrite:false}),0,.004,0,-PI/2));warm.visible=false;
{
  const g=grp(R,.12,.024,.6);g.rotation.y=.35;
  add(g,rbox(.44,.07,.44,.05),M(YEL,{roughness:.95}),0,.035,0);
  add(g,new T.SphereGeometry(.022,10,8),M(0xffffff,{roughness:.9}),0,.07,0);
}

/* 스탠드 에어컨 */
let acFlap,acFan,acRing,acDisp;
{
  const g=part('aircon',-1.76,0,-1.42),wh=M(0xfdfcff,{roughness:.3,envMap:E.envTex,envMapIntensity:.25});
  add(g,rbox(.42,.05,.3,.02),M(LAV,{roughness:.5}),0,.025,0);
  add(g,rbox(.44,1.68,.32,.1),wh,0,.89,0);
  add(g,rbox(.36,.74,.02,.06),M(0xdcefff,{roughness:.35}),0,.5,.162);
  [[-.1,.5],[0,.5],[.1,.5]].forEach(p=>add(g,rbox(.05,.5,.012,.012),M(0xc6e3fb,{roughness:.4}),p[0],p[1],.172));
  acDisp=add(g,new T.PlaneGeometry(.13,.065),glowM(0x2e2a3a,acDT),0,.99,.162);
  acRing=add(g,new T.TorusGeometry(.125,.022,12,40),M(0xffffff,{roughness:.3,emissive:0x000000}),0,1.42,.16);acRing.material.userData.glow=true;
  acFan=add(g,new T.CircleGeometry(.118,32),M(0xffffff,{map:fanT,roughness:.5}),0,1.42,.163);
  add(g,rbox(.3,.05,.012,.012),M(0x8a86a6),0,1.18,.158);
  acFlap=grp(g,0,1.21,.168);add(acFlap,rbox(.32,.065,.016,.008),wh,0,-.032,0);
  add(g,new T.SphereGeometry(.018,10,8),M(0xff9fb7,{roughness:.3}),.15,1.62,.15);
}

/* TV장과 TV */
{
  const w=M(0xfdfbff,{roughness:.35});
  add(R,rbox(1.26,.32,.4,.05),w,-.8,.23,-1.39);
  [[-.56,-.15],[.56,-.15],[-.56,.15],[.56,.15]].forEach(p=>add(R,new T.CylinderGeometry(.025,.02,.07,10),mWood,-.8+p[0],.035,-1.39+p[1]));
  [[-.3,0xffc9d6],[.3,0xc5f0e2]].forEach(d=>{add(R,rbox(.56,.2,.02,.04),M(d[1],{roughness:.45}),-.8+d[0],.23,-1.185);add(R,new T.SphereGeometry(.022,12,10),M(0xffffff,{roughness:.3}),-.8+d[0],.23,-1.17)});
}
let pic,tvGlow,tvLed;
{
  const g=part('tv',-.8,.39,-1.44);
  add(g,rbox(.34,.02,.16,.008),M(0xf3eeff,{roughness:.35}),0,.01,0);
  add(g,rbox(.07,.1,.04,.015),M(0xf3eeff,{roughness:.35}),0,.07,-.01);
  add(g,rbox(1.02,.62,.09,.04),M(0xf1ebff,{roughness:.3,envMap:E.envTex,envMapIntensity:.2}),0,.43,0);
  add(g,new T.PlaneGeometry(.94,.54),M(0x2b2840,{roughness:.15,envMap:E.envTex,envMapIntensity:.6}),0,.43,.046);
  pic=add(g,new T.PlaneGeometry(.92,.52),new T.MeshBasicMaterial({map:tvT}),0,.43,.048);pic.visible=false;
  tvLed=add(g,new T.SphereGeometry(.011,10,8),new T.MeshBasicMaterial({color:0xff8fab}),.45,.145,.046);
  [-1,1].forEach(s=>add(g,new T.SphereGeometry(.03,12,10),M(PINK,{roughness:.35}),s*.47,.75,-.01));
  tvGlow=L1(add(g,new T.PlaneGeometry(1.7,1.05),new T.MeshBasicMaterial({map:TEX.soft,color:CH[0],transparent:true,opacity:0,depthWrite:false}),0,.45,-.15));tvGlow.visible=false;
}

/* 벽시계 */
let hH,hM,hS;
{
  const g=part('clock',-.8,1.8,-1.585);
  add(g,new T.TorusGeometry(.2,.036,14,48),M(MINT,{roughness:.35}),0,0,.02);
  flat(add(g,new T.CircleGeometry(.2,48),M(0xffffff,{map:clockT,roughness:.5}),0,0,.012));
  const hm=M(0x6a5a7a,{roughness:.4});
  hH=grp(g,0,0,.03);add(hH,rbox(.024,.12,.008,.004),hm,0,.045,0);
  hM=grp(g,0,0,.036);add(hM,rbox(.016,.17,.008,.004),hm,0,.07,0);
  hS=grp(g,0,0,.042);add(hS,new T.BoxGeometry(.006,.17,.004),M(0xff8fab),0,.06,0);
  add(g,new T.SphereGeometry(.018,12,10),M(0xff8fab,{roughness:.3}),0,0,.046);
  [-1,1].forEach(s=>add(g,new T.SphereGeometry(.03,12,10),M(PINK,{roughness:.35}),s*.17,.17,.03));
  add(g,new T.SphereGeometry(.026,12,10),M(YEL,{roughness:.35}),0,.235,.03);
}

/* 창문과 커튼 */
const WX=1.2,WY=1.37,WW=1.3,WH=1.5;
{
  flat(add(R,new T.PlaneGeometry(WW,WH),new T.MeshBasicMaterial({map:skyT}),WX,WY,BZ+.003));
  const fm=M(0xffffff,{roughness:.35});
  add(R,rbox(WW+.1,.07,.06,.02),fm,WX,WY+WH/2,BZ+.02);add(R,rbox(WW+.1,.07,.06,.02),fm,WX,WY-WH/2,BZ+.02);
  add(R,rbox(.07,WH,.06,.02),fm,WX-WW/2,WY,BZ+.02);add(R,rbox(.07,WH,.06,.02),fm,WX+WW/2,WY,BZ+.02);
  add(R,rbox(.05,WH,.05,.02),fm,WX,WY,BZ+.03);
  add(R,rbox(WW+.2,.04,.12,.015),fm,WX,WY-WH/2-.03,BZ+.06);
  flat(add(R,new T.PlaneGeometry(WW,WH),M(0xffffff,{transparent:true,opacity:.1,roughness:.05,envMap:E.envTex}),WX,WY,BZ+.024));
}
let curL,curR;
{
  const g=part('curtain',0,0,0);parts.curtain.driven=true;
  const cy=2.3,cz=BZ+.08,W=.82,H=2.22;
  add(g,new T.CylinderGeometry(.018,.018,1.72,12),M(0xffffff,{roughness:.3}),WX,cy,cz,0,0,PI/2);
  [WX-.86,WX+.86].forEach(x=>add(g,new T.SphereGeometry(.036,14,12),M(PINK,{roughness:.3}),x,cy,cz));
  const geo=new T.PlaneGeometry(W,H,32,1),pa=geo.attributes.position;
  for(let i=0;i<pa.count;i++)pa.setZ(i,.028*Math.sin((pa.getX(i)/W+.5)*PI*8));
  geo.computeVertexNormals();
  const cm=M(0xffffff,{map:curT,roughness:.9,side:T.DoubleSide});
  curL=grp(g,WX-.8,cy-.02,cz+.03);add(curL,geo,cm,W/2,-H/2,0);
  curR=grp(g,WX+.8,cy-.02,cz+.04);add(curR,geo,cm,-W/2,-H/2,0);
}

/* 빨래 건조대 */
const CL=[],ST=[];
{
  const g=part('rack',1.2,0,-1.1);
  const bm=M(0xffffff,{roughness:.3}),lm=M(0xd6cbf7,{roughness:.35}),bar=new T.CylinderGeometry(.01,.01,1.04,8);
  [-.08,0,.08].forEach(z=>add(g,bar,bm,0,.92,z,0,0,PI/2));
  [1,-1].forEach(s=>{[[.19,.87],[.28,.83],[.37,.78]].forEach(p=>add(g,bar,bm,0,p[1],s*p[0],0,0,PI/2));[-.52,.52].forEach(x=>rod(g,V(x,.92,s*.1),V(x,.775,s*.38),.011,lm))});
  [-.52,.52].forEach(x=>{rod(g,V(x,0,-.27),V(x,.93,.1),.013,lm);rod(g,V(x,0,.27),V(x,.93,-.1),.013,lm);rod(g,V(x,.92,-.1),V(x,.92,.1),.012,lm)});
  [-1,1].forEach(s=>add(g,bar,lm,0,.2,s*.19,0,0,PI/2));
  hit(g,1.06,.9,.66,0,.5,0);
  const ts=new T.Shape();
  ts.moveTo(-.05,0);ts.lineTo(-.12,0);ts.lineTo(-.2,-.07);ts.lineTo(-.155,-.13);ts.lineTo(-.115,-.1);ts.lineTo(-.115,-.33);ts.lineTo(.115,-.33);ts.lineTo(.115,-.1);ts.lineTo(.155,-.13);ts.lineTo(.2,-.07);ts.lineTo(.12,0);ts.lineTo(.05,0);ts.quadraticCurveTo(0,-.05,-.05,0);
  const tee=new T.ExtrudeGeometry(ts,{depth:.01,bevelEnabled:true,bevelThickness:.006,bevelSize:.006,bevelSegments:2});tee.translate(0,0,-.005);
  const ss=new T.Shape();
  ss.moveTo(-.03,0);ss.lineTo(.03,0);ss.lineTo(.03,-.11);ss.lineTo(.06,-.11);ss.quadraticCurveTo(.085,-.11,.085,-.135);ss.quadraticCurveTo(.085,-.16,.06,-.16);ss.lineTo(-.005,-.16);ss.quadraticCurveTo(-.03,-.16,-.03,-.135);ss.lineTo(-.03,0);
  const sock=new T.ExtrudeGeometry(ss,{depth:.01,bevelEnabled:true,bevelThickness:.005,bevelSize:.005,bevelSegments:2});sock.translate(0,0,-.005);
  const hang=(x,y,z,fn)=>{const h=grp(g,x,y,z);fn(h);CL.push({g:h,L:1,v:0,on:1,at:-9})};
  hang(.22,.92,.09,h=>add(h,tee,M(SKY,{roughness:.85}),0,0,0));
  hang(-.3,.92,-.07,h=>add(h,rbox(.22,.28,.012,.006),M(LAV,{roughness:.95}),0,-.13,0));
  hang(-.27,.78,.385,h=>{add(h,tee,M(0xff9fb7,{roughness:.85}),0,0,0);add(h,new T.SphereGeometry(.025,10,8),M(0xffffff,{roughness:.6}),0,-.18,.012).scale.z=.3});
  hang(.08,.83,.295,h=>{add(h,rbox(.26,.36,.014,.007),M(MINT,{roughness:.95}),0,-.17,0);add(h,rbox(.262,.035,.016,.006),M(0xffffff,{roughness:.95}),0,-.29,0)});
  hang(.37,.78,.385,h=>{const m=M(YEL,{roughness:.85});add(h,sock,m,-.045,0,0);add(h,sock,m,.04,.01,0)});
  /* 소파 위에 갠 빨래 (탭은 소파로) */
  const sg=grp(R,1.56,.42,.27);sg.rotation.y=.15;
  [[0xff9fb7,0],[MINT,.05],[SKY,.1]].forEach(c=>{const h=grp(sg,0,c[1],0);add(h,rbox(.26,.05,.2,.02),M(c[0],{roughness:.9}),0,.025,0);ST.push({g:h,L:0,v:0,on:0,at:-9})});
  {const h=grp(sg,.02,.15,0),m=M(YEL,{roughness:.9});add(h,new T.SphereGeometry(.035,12,10),m,-.035,.03,0);add(h,new T.SphereGeometry(.035,12,10),m,.035,.03,0);ST.push({g:h,L:0,v:0,on:0,at:-9})}
  L1(sg);ST.forEach(o=>{o.g.scale.setScalar(.001);o.g.visible=false});
}

/* 소파 */
let cushG,pilH;
{
  const g=part('sofa',1.71,0,.2);g.rotation.y=-PI/2;
  const fr=M(0xffab94,{roughness:.8}),cu=M(0xffc4b0,{roughness:.9});
  [[-.56,-.3],[.56,-.3],[-.56,.3],[.56,.3]].forEach(p=>add(g,new T.CylinderGeometry(.025,.02,.08,12),mWood,p[0],.04,p[1]));
  add(g,rbox(1.3,.2,.78,.07),fr,0,.18,0);
  add(g,rbox(1.3,.56,.2,.09),fr,0,.56,-.29);
  [-1,1].forEach(s=>add(g,rbox(.17,.44,.8,.08),fr,s*.565,.42,0));
  cushG=grp(g,0,.28,0);
  [-1,1].forEach(s=>{add(cushG,rbox(.49,.14,.58,.06),cu,s*.245,.07,.07);add(cushG,rbox(.47,.36,.14,.07),cu,s*.245,.3,-.14,-.15)});
  const hs=new T.Shape();
  hs.moveTo(0,-.12);hs.bezierCurveTo(-.05,-.07,-.16,-.02,-.16,.05);hs.bezierCurveTo(-.16,.11,-.11,.14,-.07,.14);hs.bezierCurveTo(-.03,.14,0,.11,0,.08);
  hs.bezierCurveTo(0,.11,.03,.14,.07,.14);hs.bezierCurveTo(.11,.14,.16,.11,.16,.05);hs.bezierCurveTo(.16,-.02,.05,-.07,0,-.12);
  const hg=new T.ExtrudeGeometry(hs,{depth:.04,bevelEnabled:true,bevelThickness:.03,bevelSize:.024,bevelSegments:4,curveSegments:10});hg.center();
  pilH=grp(cushG,-.28,.27,-.03);add(pilH,hg,M(0xffb3c6,{roughness:.85}),0,0,0);
  const py=grp(cushG,.3,.25,-.05);py.rotation.set(-.22,0,.12);add(py,rbox(.24,.24,.09,.08),M(YEL,{roughness:.85}),0,0,0);
  add(py,new T.SphereGeometry(.018,10,8),M(0xffffff,{roughness:.8}),0,0,.05);
}

/* 좌식 테이블 + 차 + 리모컨 */
const TB=[.8,.2],TY=.3525;
{
  add(R,new T.CylinderGeometry(.4,.4,.045,40),M(0xfff6ec,{roughness:.45}),TB[0],.33,TB[1]);
  add(R,new T.CylinderGeometry(.405,.405,.02,40),M(0xffd3df,{roughness:.5}),TB[0],.3,TB[1]);
  for(let i=0;i<4;i++){const a=i*PI/2+PI/4;add(R,new T.CylinderGeometry(.026,.02,.3,10),mWood,TB[0]+Math.cos(a)*.26,.15,TB[1]+Math.sin(a)*.26)}
}
let pot,stream;
const cups=[],TIP=V(.17,.165,0),CUPP=[V(.27,0,-.1),V(.25,0,.18)],POUR=[];
{
  const g=part('tea',.62,TY,.1);
  pot=grp(g,0,0,0);
  const pm=M(0xffffff,{roughness:.25,envMap:E.envTex,envMapIntensity:.3}),pk=M(PINK,{roughness:.35});
  add(pot,new T.SphereGeometry(.1,24,18),pm,0,.085,0).scale.set(1,.82,1);
  add(pot,new T.CylinderGeometry(.062,.07,.02,24),pk,0,.158,0);
  add(pot,new T.SphereGeometry(.022,12,10),pk,0,.182,0);
  add(pot,new T.CylinderGeometry(.012,.022,.13,12),pm,.12,.12,0,0,0,-.85);
  add(pot,new T.TorusGeometry(.05,.012,8,20,PI),pk,-.1,.09,0,0,0,PI/2);
  [[.06,.07,.06],[-.02,.06,.08],[.03,.1,-.08]].forEach(p=>add(pot,new T.SphereGeometry(.014,8,6),pk,p[0],p[1],p[2]));
  const cupGeo=new T.LatheGeometry(V2([[.001,0],[.033,0],[.036,.006],[.045,.065],[.041,.067],[.032,.01],[.001,.01]]),24);
  const sauc=new T.CylinderGeometry(.066,.056,.012,24),cupM=M(0xffffff,{roughness:.25,side:T.DoubleSide}),teaG=new T.CircleGeometry(1,20);
  CUPP.forEach((c,i)=>{
    const cg=grp(g,c.x,0,c.z);
    add(cg,sauc,M(i?MINT:LAV,{roughness:.4}),0,.006,0);
    add(cg,cupGeo,cupM,0,.012,0);
    add(cg,new T.TorusGeometry(.02,.006,6,14,PI),M(PINK,{roughness:.4}),.046,.045,0,0,0,-PI/2);
    const tea=L1(add(cg,teaG,M(0xd99a55,{roughness:.15}),0,.03,0,-PI/2));tea.visible=false;
    cups.push(tea);
  });
  const th=-.75,c=Math.cos(th),s=Math.sin(th),rx=TIP.x*c-TIP.y*s,ry=TIP.x*s+TIP.y*c;
  CUPP.forEach(p=>POUR.push(V(p.x-rx,.14-ry,p.z)));
  stream=L1(add(g,new T.CylinderGeometry(.008,.008,1,8,1,true),new T.MeshBasicMaterial({map:TEX.stripe,color:0xe8a860,transparent:true,opacity:.9,depthWrite:false,side:T.DoubleSide}),0,0,0));stream.visible=false;
  hit(g,.5,.22,.52,.12,.1,.04);
}
{
  const g=part('remote',.6,TY,.42);g.rotation.y=1.05;
  add(g,rbox(.075,.028,.23,.016),M(LAV,{roughness:.4}),0,.014,0);
  add(g,new T.SphereGeometry(.013,10,8),M(0xff6f91,{roughness:.3}),0,.03,-.085);
  add(g,new T.CylinderGeometry(.022,.022,.008,16),M(0xffffff,{roughness:.4}),0,.03,-.025);
  [[-.018,.035],[.018,.035],[-.018,.07],[.018,.07]].forEach(p=>add(g,new T.CylinderGeometry(.008,.008,.008,10),M(p[1]>.05?MINT:YEL,{roughness:.4}),p[0],.03,p[1]));
  hit(g,.15,.08,.3,0,.03,0);
}

/* 스탠드 조명 */
let shade,bulb,lampGlow,pl;
const LP=[1.85,-.66];
{
  const g=part('light',LP[0],0,LP[1]);
  add(g,new T.CylinderGeometry(.13,.15,.035,28),M(0xffffff,{roughness:.35}),0,.0175,0);
  add(g,new T.CylinderGeometry(.014,.014,1.36,10),M(0xffffff,{roughness:.3}),0,.7,0);
  shade=add(g,new T.LatheGeometry(V2([[.001,.24],[.07,.235],[.14,.2],[.195,.13],[.22,.05],[.225,0],[.215,-.006]]),32),M(0xffe9a6,{roughness:.5,side:T.DoubleSide,emissive:0x000000}),0,1.34,0);shade.material.userData.glow=true;
  bulb=add(g,new T.SphereGeometry(.06,16,12),M(0xffffff,{emissive:0xffe2a8,emissiveIntensity:1}),0,1.37,0);bulb.material.userData.glow=true;
  add(g,new T.CylinderGeometry(.006,.006,.12,6),M(0xff9fb7),.09,1.3,0);
  add(g,new T.SphereGeometry(.016,10,8),M(0xff9fb7,{roughness:.3}),.09,1.23,0);
  lampGlow=new T.Sprite(new T.SpriteMaterial({map:TEX.soft,color:0xffc070,transparent:true,opacity:.5,depthWrite:false}));
  lampGlow.position.set(-.04,1.3,0);lampGlow.scale.set(.62,.62,1);g.add(lampGlow);L1(lampGlow);
  pl=new T.PointLight(0xffcf8f,.75,3.4,2);pl.position.set(LP[0],1.32,LP[1]);R.add(pl);
}

/* 바닥 난방 조절기 */
let hDisp,hGlow;
{
  const g=part('heater',.14,1.6,BZ+.002);
  add(g,rbox(.26,.34,.03,.03),M(0xffffff,{roughness:.35}),0,0,.015);
  hDisp=add(g,new T.PlaneGeometry(.2,.13),glowM(0x2e2a3a,hDT),0,.065,.032);
  [[-.07,0xffb3c6],[0,0xa8dcff],[.07,0xffc48a]].forEach(b=>add(g,new T.CylinderGeometry(.024,.024,.012,16),M(b[1],{roughness:.4}),b[0],-.08,.032,PI/2));
  hGlow=L1(add(g,new T.PlaneGeometry(.8,.8),new T.MeshBasicMaterial({map:TEX.soft,color:0xffa060,transparent:true,opacity:0,depthWrite:false}),0,0,.004));hGlow.visible=false;
}

/* 화분 + 물뿌리개 */
let growG,canG;
const FL=[],CAN0=V(.36,0,.15),CAN1=V(.42,.345,.03),CTIP=V(-.215,.215,0);
{
  const g=part('plant',.14,0,-1.4);
  add(g,new T.CylinderGeometry(.155,.115,.27,28),M(0xffc9b0,{roughness:.45}),0,.135,0);
  add(g,new T.TorusGeometry(.152,.018,8,28),M(0xffffff,{roughness:.4}),0,.27,0,PI/2);
  add(g,new T.CylinderGeometry(.14,.14,.01,24),M(0x9a7058,{roughness:1}),0,.258,0);
  [-1,1].forEach(s=>add(g,new T.SphereGeometry(.014,8,6),M(0x6a5a7a),s*.045,.17,.14));
  add(g,new T.SphereGeometry(.02,8,6),M(0xff9fb7),-.085,.15,.122).scale.z=.4;add(g,new T.SphereGeometry(.02,8,6),M(0xff9fb7),.085,.15,.122).scale.z=.4;
  growG=grp(g,0,.26,0);
  add(growG,new T.CylinderGeometry(.013,.018,.62,8),M(0xb08a68,{roughness:.8}),0,.31,0);
  const lg=new T.SphereGeometry(.1,14,10),l1=M(0x7fd69b,{roughness:.6}),l2=M(0x62c487,{roughness:.6});
  [[.26,0],[.32,2.1],[.38,4.2],[.46,1.1],[.53,3.2],[.6,5.3],[.66,.4],[.71,2.6],[.75,4.6]].forEach((a,i)=>{
    const h=grp(growG,0,a[0],0);h.rotation.y=a[1];const lf=add(h,lg,i%2?l2:l1,.1,.04,0,0,0,.45);lf.scale.set(1.1,.26,.7)});
  add(growG,lg,l1,0,.84,0).scale.set(.55,.95,.26);
  const fs=new T.Shape();
  for(let i=0;i<=60;i++){const a=i/60*PI*2,r=.05*(.55+.45*Math.abs(Math.cos(a*2.5)));i?fs.lineTo(Math.cos(a)*r,Math.sin(a)*r):fs.moveTo(Math.cos(a)*r,Math.sin(a)*r)}
  const fg=new T.ExtrudeGeometry(fs,{depth:.008,bevelEnabled:true,bevelThickness:.005,bevelSize:.005,bevelSegments:2});fg.center();
  const fc=new T.SphereGeometry(.016,10,8);
  [[.13,.48,.12,0xff8fab],[-.12,.56,.1,0xffb3c6],[.03,.68,.13,0xff9fb7]].forEach(f=>{
    const h=grp(growG,f[0],f[1],f[2]);h.rotation.set(-.3,f[0]*2,0);add(h,fg,M(f[3],{roughness:.5}),0,0,0);add(h,fc,M(YEL,{roughness:.4}),0,0,.012);
    h.scale.setScalar(.001);h.visible=false;FL.push({g:h,L:0,v:0,on:0,at:-9})});
  canG=grp(g,CAN0.x,CAN0.y,CAN0.z);
  const cm=M(0x9fd8ff,{roughness:.35});
  add(canG,new T.CylinderGeometry(.07,.082,.14,22),cm,0,.07,0);
  add(canG,new T.TorusGeometry(.071,.01,8,24),M(0xffffff,{roughness:.4}),0,.14,0,PI/2);
  add(canG,new T.CylinderGeometry(.011,.017,.21,10),cm,-.13,.125,0,0,0,.75);
  add(canG,new T.CylinderGeometry(.028,.018,.03,14),M(0xffffff,{roughness:.4}),-.2,.205,0,0,0,.75);
  add(canG,new T.TorusGeometry(.055,.012,8,16,PI),M(0xffe08a,{roughness:.4}),.02,.14,0);
  add(canG,new T.SphereGeometry(.018,10,8),M(0xffb3c6,{roughness:.4}),.06,.07,.07);
}

/* 무선 청소기 */
let vStick;
const VH=[-1.84,-.62],DU=[];
const vPath=(p,o)=>{const a=p*PI*2;o.x=VH[0]+.46*(1-Math.cos(a));o.z=VH[1]-.3*Math.sin(a);o.y=0;return o};
{
  const g=part('vacuum',VH[0],0,VH[1]);parts.vacuum.driven=true;
  const mm=M(MINT,{roughness:.35}),wm=M(0xffffff,{roughness:.3});
  add(g,rbox(.3,.05,.13,.025),mm,0,.025,0);
  add(g,rbox(.3,.022,.03,.01),M(0xff9fb7,{roughness:.4}),0,.02,.066);
  add(g,new T.SphereGeometry(.032,12,10),wm,0,.06,-.03);
  vStick=grp(g,0,.06,-.03);vStick.rotation.z=.15;
  add(vStick,new T.CylinderGeometry(.016,.016,.62,10),M(LAV,{roughness:.3}),0,.31,0);
  add(vStick,new T.CylinderGeometry(.056,.056,.17,20),M(0xe6f4ff,{transparent:true,opacity:.8,roughness:.1}),0,.66,.035);
  add(vStick,rbox(.11,.12,.11,.04),mm,0,.8,.035);
  add(vStick,new T.SphereGeometry(.02,10,8),M(0xff9fb7,{roughness:.3}),0,.82,.095);
  add(vStick,rbox(.042,.2,.048,.02),wm,0,.96,-.005);
  add(vStick,new T.SphereGeometry(.03,12,10),M(0xff9fb7,{roughness:.35}),0,1.07,-.005);
  hit(g,.32,1.05,.22,-.06,.53,0);
  const dm=M(0xd9d0e3,{roughness:1});
  [.27,.5,.73].forEach(p=>{const q=vPath(p,V()),m=L1(add(R,new T.SphereGeometry(.03,10,8),dm,q.x+.04,.025,q.z));m.scale.y=.75;DU.push({g:m,x:q.x+.04,z:q.z,L:1,v:0,on:1,at:-9,cT:-99})});
}

/* 상태와 동작 */
const tzo=new Date().getTimezoneOffset();
const realTM=()=>(((Date.now()/60000-tzo)%1440)+1440)%1440;
const st={tv:0,tvL:0,ch:0,chT:-9,volT:-9,vol:4,sofaT:-9,lie:0,lieL:0,ac:0,acL:0,close:0,closeL:0,vacT:-9,heat:0,heatL:0,
  waterT:-9,grew:1,grow:0,growL:1,clkT:-9,offFrom:-97,offTo:-97,light:1,lightL:1,teaT:-9,teaN:0,teaCup:0,cup:[0,0],cup0:0,warm:[-99,-99]};
function curOff(t){const p=(t-st.clkT)/1.8;return p<1?lerp(st.offFrom,st.offTo,1-Math.pow(1-clamp(p,0,1),3)):st.offTo}

function drawTV(t){
  const x=tvX,w=256,h=144;let g;
  switch(st.ch){
    case 0:{g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8fd3ff');g.addColorStop(1,'#e8f7ff');x.fillStyle=g;x.fillRect(0,0,w,h);
      const sy=36+4*Math.sin(t*2);dot(x,200,sy,20,'#ffd66e');dot(x,193,sy-3,2.6,'#6b5560');dot(x,207,sy-3,2.6,'#6b5560');dot(x,188,sy+6,3.5,'#ffab9a');dot(x,212,sy+6,3.5,'#ffab9a');
      for(let i=0;i<2;i++){const cx=((t*14+i*150)%330)-40,cy=40+i*24;dot(x,cx,cy,13,'#fff');dot(x,cx+15,cy-5,15,'#fff');dot(x,cx+31,cy+1,11,'#fff')}
      x.fillStyle='#9fe0a8';x.beginPath();x.ellipse(70,h+30,130,70,0,0,7);x.fill();x.fillStyle='#7fd395';x.beginPath();x.ellipse(214,h+40,120,80,0,0,7);x.fill();
      for(let i=0;i<6;i++)dot(x,30+i*38,h-22+(i%2)*8,4,i%2?'#ff9fb7':'#fff3a0');break}
    case 1:{g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8fe0ff');g.addColorStop(1,'#3f9be0');x.fillStyle=g;x.fillRect(0,0,w,h);
      x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=3;for(let j=0;j<3;j++){x.beginPath();for(let i=0;i<=w;i+=8)x.lineTo(i,20+j*14+3*Math.sin(i*.08+t*2+j));x.stroke()}
      x.fillStyle='#ffe7a8';x.fillRect(0,h-14,w,14);x.fillStyle='#7fd69b';for(let i=0;i<4;i++){x.beginPath();x.ellipse(30+i*64,h-22,6,16+4*Math.sin(t*2+i),.2*Math.sin(t+i),0,7);x.fill()}
      const fx=((t*45)%340)-50,fy=82+8*Math.sin(t*2.4);x.fillStyle='#ff9fb7';x.beginPath();x.ellipse(fx,fy,24,15,0,0,7);x.fill();x.beginPath();x.moveTo(fx-18,fy);x.lineTo(fx-40,fy-13);x.lineTo(fx-40,fy+13);x.fill();dot(x,fx+12,fy-4,3.2,'#4a3b52');
      x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=2;for(let i=0;i<5;i++){x.beginPath();x.arc(30+i*48+6*Math.sin(t+i),h-((t*30+i*37)%h),4+i%3,0,7);x.stroke()}break}
    case 2:{g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ffd6e0');g.addColorStop(1,'#ff9fb7');x.fillStyle=g;x.fillRect(0,0,w,h);
      ['#ff6f91','#ffffff','#ff8fab'].forEach((c,i)=>heartP(x,60+i*68,72+8*Math.sin(t*2+i*2),26*(1+.12*Math.sin(t*5+i)),c));
      for(let i=0;i<6;i++)star4(x,(i*47+20)%w,18+(i*31)%110,3+3*(.5+.5*Math.sin(t*4+i*1.3)),'#fff8c8');break}
    case 3:{x.fillStyle='#fff1c4';x.fillRect(0,0,w,h);
      for(let i=0;i<16;i++){x.fillStyle=i%2?'#ffb3c6':'#fff';x.fillRect(i*16,h-26,16,13);x.fillStyle=i%2?'#fff':'#ffb3c6';x.fillRect(i*16,h-13,16,13)}
      x.fillStyle='#ff9f80';rr(x,88,60,80,50,16);x.fill();x.fillStyle='#ffc4a8';rr(x,82,52,92,12,6);x.fill();dot(x,128,48,7,'#ff8a6a');
      x.fillStyle='#ff8a6a';x.fillRect(74,72,14,8);x.fillRect(168,72,14,8);dot(x,114,84,3,'#6b5560');dot(x,142,84,3,'#6b5560');dot(x,107,92,4,'#ffd0c0');dot(x,149,92,4,'#ffd0c0');
      x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=4;x.lineCap='round';for(let k=0;k<3;k++){x.globalAlpha=.5+.5*Math.sin(t*3+k);x.beginPath();for(let y=42;y>8;y-=3)x.lineTo(104+k*24+5*Math.sin(y*.25+t*4+k),y);x.stroke()}x.globalAlpha=1;break}
    default:{g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2b2d6b');g.addColorStop(1,'#6c5aa8');x.fillStyle=g;x.fillRect(0,0,w,h);
      dot(x,196,42,20,'#fff3b0');dot(x,206,35,18,'#30326f');
      for(let i=0;i<12;i++)star4(x,(i*53+17)%240+8,(i*37+11)%92+8,2+2.5*(.5+.5*Math.sin(t*3+i*1.7)),'#fff8c8');
      x.fillStyle='#3f3a7a';x.beginPath();x.ellipse(90,h+20,150,50,0,0,7);x.fill()}
  }
  const cp=t-st.chT;
  if(cp<.35){x.globalAlpha=1-cp/.35;x.fillStyle='#fff';x.fillRect(0,0,w,h);for(let i=0;i<160;i++){const v=140+Math.random()*115|0;x.fillStyle=`rgb(${v},${v},${v+12})`;x.fillRect(Math.random()*w,Math.random()*h,9,4)}x.globalAlpha=1}
  const vp=t-st.volT;
  if(vp<2.2){x.globalAlpha=vp>1.9?(2.2-vp)/.3:1;x.fillStyle='rgba(60,45,80,.72)';rr(x,40,108,176,26,13);x.fill();
    x.fillStyle='#fff';x.fillRect(52,116,6,10);x.beginPath();x.moveTo(57,116);x.lineTo(66,110);x.lineTo(66,132);x.lineTo(57,126);x.fill();
    for(let i=0;i<8;i++){x.fillStyle=i<st.vol?'#a8e6d2':'rgba(255,255,255,.3)';rr(x,76+i*16,115,12,12,3);x.fill()}x.globalAlpha=1}
  tvT.needsUpdate=true;
}
drawTV(0);

function act(k,t){
  let id=null;
  switch(k){
    case 'tv':st.tv^=1;if(st.tv){st.chT=t;drawTV(t)}id=st.tv?'tv_tsukeru':'tv_kesu';blip(st.tv?3:0,0,st.tv?520:380);break;
    case 'remote':
      anim(k,'hop',.4);sparkle(at(k,0,.05,-.13),4,.05);blip(6,0,900);id=cyc(k,['channel','onryou']);
      if(!st.tv){st.tv=1;st.chT=t}
      if(id==='channel'){st.ch=(st.ch+1)%5;st.chT=t;burst('bandpass',3200,1500,.25,.06)}
      else{st.vol=st.vol>=8?3:st.vol+1;st.volT=t;
        for(let i=0;i<7;i++){const s=i%2?1:-1;spawn(TEX.note,at('tv',s*(.52+Math.random()*.1),.45+Math.random()*.25,.05),V(s*(.08+Math.random()*.1),.22+Math.random()*.15,.12),.1,1.7,.2)}
        [0,4,7].forEach((n,i)=>tone(523*Math.pow(2,n/12),i*.12,.25,'triangle',.04+st.vol*.012))}
      drawTV(t);break;
    case 'sofa':st.sofaT=t;id=cyc(k,['suwaru','yoko']);st.lie=id==='yoko'?1:0;burst('lowpass',700,180,.4,.16);
      if(st.lie)for(let i=0;i<3;i++)spawn(TEX.z,at(k,-.3+i*.09,.7+i*.06,.1),V(.02,.16,0),.09+i*.025,2.4,.3);
      else puff(at(k,0,.45,.2),4,TEX.soft,V(0,.12,0),.1,.8,1);
      return {k,id,still:true};
    case 'aircon':st.ac^=1;id=st.ac?'aircon_tsukeru':'aircon_kesu';tone(1568,0,.12,'sine',.12);if(st.ac)tone(2093,.15,.16,'sine',.12);break;
    case 'curtain':st.close^=1;id=st.close?'curtain_shimeru':'curtain_akeru';burst('bandpass',1500,700,.7,.08);break;
    case 'vacuum':if(t-st.vacT>2.9){st.vacT=t;burst('bandpass',650,1100,2.8,.15)}id='soujiki';break;
    case 'heater':st.heat^=1;id=st.heat?'danbou_tsukeru':'danbou_kesu';blip(st.heat?3:0,0,700);if(st.heat)blip(5,.12,700);break;
    case 'plant':if(t-st.waterT>2.3){st.waterT=t;st.grew=0;setTimeout(()=>burst('bandpass',2600,1300,1,.07),450)}id='mizu_yaru';return {k,id,still:true};
    case 'clock':{anim(k,'ring',.8);const co=curOff(t);let d=((-co)%720+720)%720;if(d<180)d+=720;st.offFrom=co;st.offTo=co+d;st.clkT=t;
      for(let i=0;i<10;i++)tone(2400,i*.13,.03,'square',.03);tone(1320,1.8,.6,'sine',.14);tone(1760,1.95,.7,'sine',.12);id='tokei'}break;
    case 'light':st.light^=1;id=st.light?'denki_tsukeru':'denki_kesu';blip(st.light?4:1,0,620);break;
    case 'rack':anim(k,'shake',.5);id=cyc(k,['tatamu','hosu']);
      if(id==='tatamu'){CL.forEach((o,i)=>{o.on=0;o.at=t+i*.12});ST.forEach((o,i)=>{o.on=1;o.at=t+.6+i*.2;blip(i,.6+i*.2,480)})}
      else{ST.forEach((o,i)=>{o.on=0;o.at=t+(3-i)*.05});CL.forEach((o,i)=>{o.on=1;o.at=t+.25+i*.28;blip(i+2,.25+i*.28,520)})}
      break;
    case 'tea':if(t-st.teaT>2.5){st.teaT=t;st.teaCup=st.teaN%2;st.teaN++;if(st.cup[st.teaCup]>.5)st.cup[st.teaCup]=0;st.cup0=st.cup[st.teaCup];setTimeout(()=>burst('bandpass',1500,800,.9,.07),550)}id='ocha';return {k,id,still:true};
  }
  return id;
}

let tvAcc=-9,acAcc=0,heatAcc=0,vacAcc=0,dropAcc=0,steamAcc=0;
const H0=new T.Color(0xfff8f2),HN=new T.Color(0xdcd4ff),S0=new T.Color(0xfff1e6),SN=new T.Color(0xc6c0ff),gc=new T.Color();
function update(t,dt){
  const RMm=RM.matches,e5=ex(dt,5);
  /* 조명 · 커튼 */
  st.lightL=lerp(st.lightL,st.light,ex(dt,5));st.closeL=lerp(st.closeL,st.close,ex(dt,3.2));
  const Lk=st.lightL,Ck=st.closeL;
  E.setLight(.6*(.7+.3*Lk)*(1-.08*Ck),.48*(.48+.52*Lk)*(1-.3*Ck));
  E.hemi.color.copy(H0).lerp(HN,(1-Lk)*.8);E.sun.color.copy(S0).lerp(SN,(1-Lk)*.6);
  shade.material.emissive.setRGB(.6*Lk,.45*Lk,.2*Lk);bulb.material.emissiveIntensity=Lk;
  lampGlow.material.opacity=.5*Lk;lampGlow.visible=Lk>.02;pl.intensity=.75*Lk;
  const cw=.3+.7*Ck;curL.scale.x=cw;curR.scale.x=cw;
  /* TV */
  st.tvL=lerp(st.tvL,st.tv,ex(dt,st.tv?6:10));
  const tl=st.tvL;pic.visible=tl>.01;pic.scale.set(.15+.85*Math.min(1,tl*1.4),Math.max(.01,tl*tl),1);
  gc.setHex(CH[st.ch]);tvGlow.material.color.lerp(gc,ex(dt,4));tvGlow.material.opacity=.6*tl;tvGlow.visible=tl>.01;
  tvLed.material.color.setHex(st.tv?0x7fe0b0:0xff8fab);
  if(tl>.01&&t-tvAcc>.08){tvAcc=t;drawTV(t)}
  /* 에어컨 */
  st.acL=lerp(st.acL,st.ac,ex(dt,3));const al=st.acL;
  acFlap.rotation.x=-al*(1+.15*Math.sin(t*1.3));acFan.rotation.z-=dt*9*al;
  acRing.material.emissive.setRGB(.45*al,.8*al,al);acDisp.material.emissiveIntensity=al;
  if(st.ac&&!RMm){acAcc+=dt;if(acAcc>.07){acAcc=0;const r=Math.random()<.5;spawn(TEX.snow,at('aircon',rnd(r?.2:.28),r?1.42+rnd(.15):1.17,.24),V(rnd(.3),-.06+rnd(.08),.5+Math.random()*.3),.075,2,.8,.02)}}
  /* 바닥 난방 */
  st.heatL=lerp(st.heatL,st.heat,ex(dt,st.heat?1.6:2.6));const hl=st.heatL;
  hDisp.material.emissiveIntensity=hl;hGlow.material.opacity=.8*hl;hGlow.visible=hl>.01;
  warm.material.opacity=.3*hl;warm.visible=hl>.01;rugM.emissive.setRGB(.34*hl,.12*hl,.05*hl);
  if(st.heat&&!RMm){heatAcc+=dt;if(heatAcc>.15){heatAcc=0;spawn(heatT,V(-1.5+Math.random()*2.9,.05,-1.05+Math.random()*1.55),V(0,.16,0),.16,1.8,.3)}}
  /* 청소기 */
  const vg=parts.vacuum.g,vp=(t-st.vacT)/2.8;
  if(vp>=0&&vp<1){
    const e=sm(0,1,vp);vPath(e,tmp);vPath(Math.min(1,e+.02),tmp2);
    vg.position.set(tmp.x,.003*Math.sin(t*70),tmp.z);
    const dx=tmp2.x-tmp.x,dz=tmp2.z-tmp.z;if(dx*dx+dz*dz>1e-9)vg.rotation.y=angL(vg.rotation.y,Math.atan2(dx,dz),ex(dt,12));
    vStick.rotation.z=lerp(vStick.rotation.z,0,ex(dt,8));vStick.rotation.x=lerp(vStick.rotation.x,-.38,ex(dt,8));
    vacAcc+=dt;if(vacAcc>.07&&!RMm){vacAcc=0;spawn(TEX.star,V(tmp.x+rnd(.18),.05,tmp.z+rnd(.18)),V(0,.07,0),.05,.8)}
    DU.forEach(d=>{if(d.on&&Math.hypot(d.x-tmp.x,d.z-tmp.z)<.2){d.on=0;d.at=t;d.cT=t;sparkle(V(d.x,.07,d.z),4,.1)}});
  }else{
    vg.position.set(lerp(vg.position.x,VH[0],e5),0,lerp(vg.position.z,VH[1],e5));
    vg.rotation.y=angL(vg.rotation.y,0,e5);vStick.rotation.z=lerp(vStick.rotation.z,.15,e5);vStick.rotation.x=lerp(vStick.rotation.x,0,e5);
  }
  DU.forEach(d=>{if(!d.on&&t-d.cT>25){d.on=1;d.at=t}spring(d,t,dt);d.g.scale.y*=.75});
  /* 화분 */
  const wp=(t-st.waterT)/2.2;
  if(wp>=0&&wp<1){
    const m=sm(0,.25,wp)*(1-sm(.8,1,wp)),t2=sm(.2,.38,wp)*(1-sm(.66,.8,wp));
    canG.position.lerpVectors(CAN0,CAN1,m);canG.rotation.z=.62*t2;
    if(t2>.7&&!RMm){dropAcc+=dt;if(dropAcc>.03){dropAcc=0;canG.updateMatrixWorld(true);spawn(TEX.drop,canG.localToWorld(tmp.copy(CTIP)),V(-.2+rnd(.14),-.15,rnd(.14)),.035,.5,0,2.2)}}
    if(wp>.62&&!st.grew){st.grew=1;st.grow++;
      if(st.grow<=3){const f=FL[st.grow-1];f.on=1;f.at=t;sparkle(at('plant',0,.85,.1),6,.3);tone(1046,0,.3,'sine',.1);tone(1318,.1,.35,'sine',.1)}
      else{for(let i=0;i<4;i++)spawn(TEX.heart,at('plant',rnd(.3),.95,.12),V(rnd(.1),.2,0),.08,1.4,.3);tone(1175,0,.3,'sine',.1)}}
  }else{canG.position.copy(CAN0);canG.rotation.z=0}
  st.growL=lerp(st.growL,1+.05*Math.min(st.grow,3),ex(dt,2.5));growG.scale.setScalar(st.growL);
  FL.forEach(f=>spring(f,t,dt));
  /* 시계 */
  const cp=(t-st.clkT)/1.8,TM=realTM()+curOff(t);
  hM.rotation.z=-TM/60*PI*2;hH.rotation.z=-TM/720*PI*2;
  hS.rotation.z=cp<1?hM.rotation.z*3:-Math.floor((Date.now()/1000)%60)/60*PI*2;
  /* 소파 */
  const sp=(t-st.sofaT)/.6;
  if(sp>=0&&sp<1){const s=Math.sin(PI*sp)*(1-sp*.4);cushG.scale.set(1+.05*s,1-.2*s,1+.05*s)}else cushG.scale.set(1,1,1);
  st.lieL=lerp(st.lieL,st.lie,ex(dt,5));const lk=st.lieL;
  pilH.position.set(lerp(-.28,-.36,lk),lerp(.27,.2,lk),lerp(-.03,.1,lk));pilH.rotation.set(lerp(-.25,-1.35,lk),0,lerp(0,.3,lk));
  /* 빨래 */
  CL.forEach(o=>spring(o,t,dt));ST.forEach(o=>spring(o,t,dt));
  /* 차 */
  const tp=(t-st.teaT)/2.4,ci=st.teaCup;
  if(tp>=0&&tp<1){
    const m=sm(0,.22,tp)*(1-sm(.82,1,tp)),t3=sm(.18,.36,tp)*(1-sm(.7,.84,tp)),P=POUR[ci];
    pot.position.set(P.x*m,P.y*m,P.z*m);const th=-.75*t3;pot.rotation.z=th;
    if(t3>.85){
      st.cup[ci]=Math.max(st.cup0,sm(.36,.7,tp));st.warm[ci]=t;
      const c=Math.cos(th),s=Math.sin(th),tx=pot.position.x+TIP.x*c-TIP.y*s,ty=pot.position.y+TIP.x*s+TIP.y*c,ly=.024+.046*st.cup[ci],L=Math.max(.01,ty-ly);
      stream.visible=true;stream.scale.y=L;stream.position.set(tx,ly+L/2,pot.position.z);TEX.stripe.offset.y-=dt*2.2;
    }else stream.visible=false;
  }else{pot.position.set(0,0,0);pot.rotation.z=0;stream.visible=false}
  cups.forEach((c,i)=>{const lv=st.cup[i];c.visible=lv>.02;const hh=.012+.046*lv,r=.032+.009*(hh-.01)/.056;c.position.y=.012+hh;c.scale.set(r,r,1)});
  steamAcc+=dt;
  if(steamAcc>.3&&!RMm){steamAcc=0;for(let i=0;i<2;i++)if(st.cup[i]>.5&&t-st.warm[i]<12)puff(at('tea',CUPP[i].x,.1,CUPP[i].z),1,TEX.soft,V(0,.12,0),.05,1.8,1.5)}
}

return{act,update,
  fix:{sofa:[1.72,.98,.2],tea:[.75,.6,.12],rack:[1.2,1.02,-1.02],curtain:[WX-.62,1.98,BZ+.14]}};
}
});
