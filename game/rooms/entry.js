/* 현관 (玄関) */
HOUSE.add({
id:'entry',
name:['玄関{げんかん}','현관'],
cam:{yaw:-.16,pitch:.26,tx:.15,ty:1.12,tz:-.65},
fit:2.8,
bounds:{x:[-1.8,1.8],y:[.15,2.1],z:[-1.5,.9]},
/* 문장: [일본어(칩은 띄어쓰기, 한자{읽기}), ます형 마지막 칩, 한국어, 팁] */
PH:{
 door_akeru:['ドア を 開{あ}ける','開{あ}けます','문을 열다'],
 door_shimeru:['ドア を 閉{し}める','閉{し}めます','문을 닫다'],
 bango:['暗証番号{あんしょうばんごう} を 押{お}す','押{お}します','비밀번호를 누르다',"비밀번호는 暗証番号{あんしょうばんごう}. パスワード는 주로 컴퓨터에 써요."],
 kagi_kakeru:['鍵{かぎ} を かける','かけます','문을 잠그다',"문을 '잠그다'는 鍵{かぎ}をかける. 閉{し}める는 '닫다'예요."],
 kagi_akeru:['鍵{かぎ} を 開{あ}ける','開{あ}けます','잠긴 문을 열다'],
 kutsu_nugu:['靴{くつ} を 脱{ぬ}ぐ','脱{ぬ}ぎます','신발을 벗다'],
 kutsu_haku:['靴{くつ} を 履{は}く','履{は}きます','신발을 신다','신발·양말·바지는 履{は}く.'],
 soroeru:['靴{くつ} を そろえる','そろえます','신발을 가지런히 놓다',"일본에서는 벗은 신발 앞코를 문 쪽으로 そろえる 게 예의예요."],
 shimau:['靴{くつ} を 靴箱{くつばこ} に しまう','しまいます','신발을 신발장에 넣다',"'넣어 두다·정리하다'는 しまう."],
 kasa_sasu:['傘{かさ} を さす','さします','우산을 쓰다',"우산을 '쓰다'는 さす."],
 kasa_tojiru:['傘{かさ} を 閉{と}じる','閉{と}じます','우산을 접다',"우산을 '접다'는 閉{と}じる. 작게 접을 땐 畳{たた}む."],
 hakikaeru:['スリッパ に 履{は}き替{か}える','履{は}き替{か}えます','슬리퍼로 갈아신다'],
 kutsubera:['靴{くつ}べら を 使{つか}う','使{つか}います','구둣주걱을 쓰다'],
 naru:['インターホン が 鳴{な}る','鳴{な}ります','인터폰이 울리다'],
 deru:['インターホン に 出{で}る','出{で}ます','인터폰을 받다',"전화·인터폰을 '받다'는 보통 出{で}る."],
 todoku:['荷物{にもつ} が 届{とど}く','届{とど}きます','택배가 오다',"택배는 荷物{にもつ} 또는 宅配便{たくはいびん}."],
 uketoru:['荷物{にもつ} を 受{う}け取{と}る','受{う}け取{と}ります','택배를 받다'],
 tsuku:['電気{でんき} が つく','つきます','불이 켜지다',"'켜지다'는 つく, '켜다'는 つける."],
 kieru:['電気{でんき} が 消{き}える','消{き}えます','불이 꺼지다',"'꺼지다'는 消{き}える, '끄다'는 消{け}す."],
 agaru:['家{いえ} に 上{あ}がる','上{あ}がります','집에 들어가다',"현관에서 집 안으로 들어갈 땐 上{あ}がる. 손님은 「お邪魔{じゃま}します」."]
},
/* 물건 이름: [일본어, 한국어, 팁] */
W:{
 door:['ドア','현관문'],lock:['ドアロック','도어락','電子錠{でんしじょう}라고도 해요.'],key:['鍵{かぎ}','열쇠'],
 shoes:['靴{くつ}','신발'],shoebox:['靴箱{くつばこ}','신발장','下駄箱{げたばこ}라고도 해요.'],umbrella:['傘{かさ}','우산'],
 slippers:['スリッパ','슬리퍼'],shoehorn:['靴{くつ}べら','구둣주걱'],intercom:['インターホン','인터폰'],
 package:['荷物{にもつ}','택배'],light:['電気{でんき}','불, 전등','현관 센서등은 センサーライト.'],
 step:['玄関{げんかん}','현관','현관 턱을 넘어 집 안으로 들어가요.']
},
make(E){
const {T,PI,M,rbox,V2,add,grp,L1,flat,part,parts,plant,cv,C,MAT,TEX,rnd,lerp,clamp,at,anim,blip,tone,burst,sparkle,puff}=E,R=E.root;
const {MINT,YEL,SKY,LAV}=C,mChr=MAT.chr,mWood=MAT.wood;
const RW=4.2,ZB=-1.6,ZS=-.3,FH=.15,LH=.9;                          // 뒷벽 z, 현관 턱 z, 마루 높이, 징두리 높이
const HX0=-.78,HX1=.22,HT=2.12,DXc=(HX0+HX1)/2,WT=.18;              // 문 구멍
const SX0=.52,SX1=1.74,SW=SX1-SX0,SXc=(SX0+SX1)/2,SD=.42;           // 신발장
const UX=-1.8,UZ=-1.33,KX=-1.26,KY=1.5,LY=2.4;
const CX0=HX0-.6,CX1=HX1+.6,CZ=-2.85,CH=2.32,CW=CX1-CX0,CD=ZB-CZ,CXc=(CX0+CX1)/2,CZc=(ZB+CZ)/2;
const ghost=new T.MeshBasicMaterial({visible:false});
const hit=(g,w,h,d,x,y,z)=>add(g,new T.BoxGeometry(w,h,d),ghost,x,y,z);
const glow=m=>{m.userData.glow=true;return m};
const setPick=(o,on)=>o.traverse(c=>{if(c.isMesh)c.layers.set(on?0:1)});
const ease=p=>p<=0?0:p>=1?1:p*p*(3-2*p);
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
const addM=map=>new T.MeshBasicMaterial({map,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending});

/* 텍스처 */
const warmT=cv(128,128,(x,w)=>{const q=x.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,226,160,1)');q.addColorStop(.45,'rgba(255,220,150,.45)');q.addColorStop(1,'rgba(255,214,140,0)');x.fillStyle=q;x.fillRect(0,0,w,w)});
const beamT=cv(64,128,(x,w,h)=>{let q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(255,250,228,1)');q.addColorStop(1,'rgba(255,250,228,0)');x.fillStyle=q;x.fillRect(0,0,w,h);
  x.globalCompositeOperation='destination-in';q=x.createLinearGradient(0,0,w,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.25,'rgba(0,0,0,1)');q.addColorStop(.75,'rgba(0,0,0,1)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,w,h)});
const umbT=(a,b)=>cv(256,64,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?b:a;x.fillRect(i*w/8,0,w/8+1,h)}x.fillStyle='rgba(255,255,255,.95)';for(let i=0;i<8;i++){x.beginPath();x.arc(i*w/8+w/16,h*.5,5,0,7);x.fill()}x.fillStyle='#fff';x.fillRect(0,0,w,7)});
const mirT=cv(128,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#f6fcff');g.addColorStop(1,'#bfdff0');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.moveTo(30,0);x.lineTo(56,0);x.lineTo(0,70);x.lineTo(0,40);x.fill();x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.moveTo(80,0);x.lineTo(90,0);x.lineTo(20,128);x.lineTo(10,128);x.fill()});
const padT=(bg,open)=>cv(64,64,x=>{x.fillStyle=bg;x.beginPath();x.arc(32,32,31,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=6;x.lineCap='round';x.beginPath();
  if(open){x.moveTo(23,30);x.lineTo(23,16);x.arc(32,16,9,PI,0);x.lineTo(41,19)}else{x.moveTo(23,30);x.lineTo(23,24);x.arc(32,24,9,PI,0);x.lineTo(41,30)}x.stroke();
  x.fillStyle='#fff';rr(x,18,29,28,21,5);x.fill();x.fillStyle=bg;x.beginPath();x.arc(32,37,3.5,0,7);x.fill();x.fillRect(30.5,37,3,7)});
const lockedT=padT('#ff6f8e',0),openT=padT('#3fc98a',1);
const skyT=cv(256,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8fd2ff');g.addColorStop(1,'#e6f7ff');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#fff';[[40,40,16],[58,34,14],[76,42,12],[170,70,12],[188,62,16],[206,72,11]].forEach(c=>{x.beginPath();x.arc(c[0],c[1],c[2],0,7);x.fill()});x.fillStyle='#bfe6c8';x.beginPath();x.moveTo(0,h);x.quadraticCurveTo(60,h-38,130,h-14);x.quadraticCurveTo(200,h-44,256,h-20);x.lineTo(256,h);x.fill()});
const lblT=cv(96,64,(x,w,h)=>{x.fillStyle='#fff';rr(x,0,0,w,h,10);x.fill();x.fillStyle='#4a3b52';for(let i=0;i<14;i++)x.fillRect(10+i*4,36,i%3?2:3,18);x.fillStyle='#ff8fab';x.beginPath();x.arc(76,22,10,0,7);x.fill();x.fillStyle='#c9b8ff';x.fillRect(10,12,40,6);x.fillRect(10,22,28,6)});
/* 인터폰 화면 */
const scC=document.createElement('canvas');scC.width=256;scC.height=192;const scT=new T.CanvasTexture(scC);
function scr(s,f){
  const x=scC.getContext('2d'),w=256,h=192;
  if(s===0){x.fillStyle='#463e5c';x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.09)';x.beginPath();x.moveTo(50,0);x.lineTo(120,0);x.lineTo(40,h);x.lineTo(0,h);x.lineTo(0,70);x.fill()}
  else if(s===1){
    x.fillStyle=f?'#ffe69a':'#ffd3df';x.fillRect(0,0,w,h);x.fillStyle=x.strokeStyle='#ff7096';
    x.beginPath();x.moveTo(128,44);x.bezierCurveTo(94,44,98,86,92,118);x.lineTo(80,136);x.lineTo(176,136);x.lineTo(164,118);x.bezierCurveTo(158,86,162,44,128,44);x.fill();
    x.beginPath();x.arc(128,146,13,0,7);x.fill();x.beginPath();x.arc(128,40,8,0,7);x.fill();
    x.lineWidth=8;x.lineCap='round';for(let i=0;i<(f?2:1);i++){x.beginPath();x.arc(128,94,70+i*22,-.45,.45);x.stroke();x.beginPath();x.arc(128,94,70+i*22,PI-.45,PI+.45);x.stroke()}
  }else if(s===2){
    const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#cdeeff');g.addColorStop(1,'#efe6ff');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='#7f9fd6';rr(x,70,114,116,100,40);x.fill();
    x.fillStyle='#ffe1cc';x.beginPath();x.arc(128,84,32,0,7);x.fill();
    x.fillStyle='#ff8fab';x.beginPath();x.arc(128,76,33,PI,0);x.fill();rr(x,128,68,50,11,5);x.fill();
    x.fillStyle='#4a3b52';x.beginPath();x.arc(117,92,3.5,0,7);x.fill();x.beginPath();x.arc(139,92,3.5,0,7);x.fill();
    x.fillStyle='#ffb3c6';x.beginPath();x.arc(110,101,5,0,7);x.fill();x.beginPath();x.arc(146,101,5,0,7);x.fill();
    x.fillStyle='#e6b98a';rr(x,90,126,76,54,6);x.fill();x.fillStyle='#fff4dd';x.fillRect(122,126,12,54);
  }else{
    x.fillStyle='#d4f5e8';x.fillRect(0,0,w,h);x.fillStyle='#e6b98a';rr(x,74,72,108,84,8);x.fill();x.fillStyle='#d3a273';x.fillRect(74,72,108,16);x.fillStyle='#fff4dd';x.fillRect(120,72,16,84);
    x.fillStyle='#ff7f9e';x.beginPath();x.moveTo(128,62);x.bezierCurveTo(104,44,106,20,118,20);x.bezierCurveTo(124,20,128,26,128,30);x.bezierCurveTo(128,26,132,20,138,20);x.bezierCurveTo(150,20,152,44,128,62);x.fill();
  }
  scT.needsUpdate=true;
}
scr(0,0);

/* 방: 벽 + 바닥(현관 타일) */
const UPS={t:'dots',bg:'#fff6e8',dot:'#bdebdb',size:.34,em:0x2a2a2a},LOS={t:'stripe',bg:'#d5f3e8',c2:'#c7eee0',size:.2,em:0x4a4a4a};
E.shell({w:RW,d:3.2,h:2.6,lowH:LH,low:LOS,up:UPS,trim:0xffc2d1,skirt:null,
  floor:{t:'tile',bg:'#e5d9cc',gr:'#f8f3ec',alt:'#dccfc2',size:1.2,em:0x222222,rough:.7},base:0xe8c8d6});
/* 뒷벽은 문 구멍을 내서 다시 만든다 */
for(const m of R.children.slice())if(m.isMesh&&!m.rotation.x&&!m.rotation.y&&Math.abs(m.position.z-ZB)<.01){R.remove(m);m.geometry.dispose();if(m.material.map)m.material.map.dispose();m.material.dispose()}
const wp=(sp,x0,x1,y0,y1,yb)=>{const w=x1-x0,h=y1-y0,u=sp.size,m=E.matOf(sp,w,h);m.map.offset.set(((x0+RW/2)/u)%1,((y0-yb)/u)%1);flat(add(R,new T.PlaneGeometry(w,h),m,(x0+x1)/2,(y0+y1)/2,ZB))};
wp(UPS,-RW/2,HX0,LH,2.6,LH);wp(UPS,HX1,RW/2,LH,2.6,LH);wp(UPS,HX0,HX1,HT,2.6,LH);
wp(LOS,-RW/2,HX0,0,LH,0);wp(LOS,HX1,RW/2,0,LH,0);
{const tm=M(0xffc2d1,{roughness:.4,emissive:0x2a1a20});[[-RW/2,HX0],[HX1,RW/2]].forEach(a=>flat(add(R,new T.PlaneGeometry(a[1]-a[0],.07),tm,(a[0]+a[1])/2,LH,ZB+.003)))}

/* 마루(올라선 바닥)와 현관 턱 */
{
  const z0=ZS+.095,d=1.6-z0;
  add(R,new T.BoxGeometry(RW-.004,FH-.003,d),M(0xf0d2ad,{roughness:.6}),0,(FH-.003)/2,z0+d/2);
  flat(add(R,new T.PlaneGeometry(RW-.004,d),E.matOf({t:'wood',bg:'#f7e2c4',c2:'#f2d8b6',size:1.1,em:0x262626},RW,d),0,FH,z0+d/2,-PI/2));
}
const stG=part('step',0,0,ZS);
add(stG,rbox(RW-.012,FH+.004,.1,.024),M(0xecc090,{roughness:.45}),0,(FH+.004)/2,.05);

/* 바깥 복도 (문 너머): 그림자 없이 환하게 */
{
  const ns=m=>{m.castShadow=m.receiveShadow=false;return m};
  ns(add(R,new T.PlaneGeometry(CW,CD),E.matOf({t:'tile',bg:'#ece8f3',gr:'#fbfaff',size:.6,em:0x6a6a6a},CW,CD),CXc,0,CZc,-PI/2));
  const wm=M(0xfff1d6,{roughness:.6,emissive:0x5a554c});
  ns(add(R,new T.PlaneGeometry(CW,CH),wm,CXc,CH/2,CZ));
  ns(add(R,new T.PlaneGeometry(CD,CH),wm,CX0,CH/2,CZc,0,PI/2));
  ns(add(R,new T.PlaneGeometry(CD,CH),wm,CX1,CH/2,CZc,0,-PI/2));
  ns(add(R,new T.PlaneGeometry(CW,CD),M(0xffffff,{emissive:0x6a6a6a}),CXc,CH,CZc,PI/2));
  ns(add(R,new T.CircleGeometry(.17,28),new T.MeshBasicMaterial({color:0xfffbea}),CXc,CH-.004,CZc,PI/2));
  const z1=ZB-.012,z2=CZ-.02;
  ns(add(R,rbox(CW+.06,.05,z1-z2,.02),M(0xe8c8d6),CXc,CH+.025,(z1+z2)/2));
  ns(add(R,rbox(CW+.06,.16,z1-z2-.02,.03),M(0xe8c8d6),CXc,-.081,(z1+z2)/2-.01));
  /* 복도 창문: 하늘과 난간 */
  const ww=CW-.3,wh=1.05,wy=1.45;
  ns(add(R,new T.PlaneGeometry(ww,wh),new T.MeshBasicMaterial({map:skyT}),CXc,wy,CZ+.004));
  const fm=M(0xffffff,{roughness:.4,emissive:0x444444});
  ns(add(R,rbox(ww+.08,.06,.05,.02),fm,CXc,wy+wh/2+.02,CZ+.02));ns(add(R,rbox(ww+.12,.06,.1,.02),fm,CXc,wy-wh/2-.02,CZ+.04));
  ns(add(R,rbox(.05,wh+.08,.05,.02),fm,CXc-ww/2-.02,wy,CZ+.02));ns(add(R,rbox(.05,wh+.08,.05,.02),fm,CXc+ww/2+.02,wy,CZ+.02));
  ns(add(R,rbox(.03,wh,.03,.01),fm,CXc,wy,CZ+.02));
  ns(add(R,rbox(ww,.03,.03,.01),M(0xa8dcff,{roughness:.4,emissive:0x334455}),CXc,wy-wh/2+.28,CZ+.03));
  for(let i=0;i<9;i++)ns(add(R,new T.BoxGeometry(.015,.26,.015),M(0xa8dcff,{roughness:.4,emissive:0x334455}),CXc-ww/2+.1+i*(ww-.2)/8,wy-wh/2+.14,CZ+.03));
  plant(R,CX1-.22,0,CZ+.22,1.8,MINT).traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=false});
}

/* 문틀 */
{
  const cm=M(0xfffaf6,{roughness:.4,emissive:0x262626}),jm=M(0xf6f0f3,{roughness:.5,emissive:0x1a1a1a});
  add(R,rbox(.1,HT+.07,.05,.02),cm,HX0-.04,(HT+.07)/2,ZB+.02);
  add(R,rbox(.1,HT+.07,.05,.02),cm,HX1+.04,(HT+.07)/2,ZB+.02);
  add(R,rbox(HX1-HX0+.18,.1,.05,.02),cm,DXc,HT+.04,ZB+.022);
  add(R,new T.BoxGeometry(.02,HT,WT),jm,HX0+.01,HT/2,ZB-WT/2);
  add(R,new T.BoxGeometry(.02,HT,WT),jm,HX1-.01,HT/2,ZB-WT/2);
  add(R,new T.BoxGeometry(HX1-HX0,.02,WT),jm,DXc,HT-.01,ZB-WT/2);
  add(R,rbox(HX1-HX0+.06,.024,WT+.08,.008),M(0xd8d2dd,{roughness:.3}),DXc,.012,ZB-WT/2+.03);
}
/* 바깥 빛 */
const beam=(()=>{const g=new T.PlaneGeometry(1,1.25),p=g.attributes.position;p.setX(0,-.46);p.setX(1,.46);p.setX(2,-.9);p.setX(3,.9);
  const m=L1(add(R,g,addM(beamT),DXc,.005,ZB+.625,-PI/2));m.material.color.setHex(0xfff6dc);return m})();

/* 현관문: 바깥쪽으로 열림 */
const doorG=part('door',HX0+.025,.026,ZB-.1),doorFace=[];parts.door.driven=true;
{
  const dm=M(0x8fcdf6,{roughness:.85,envMap:E.envTex,envMapIntensity:.45}),im=M(0xb4e0fc,{roughness:.85,envMap:E.envTex,envMapIntensity:.4});
  doorFace.push(add(doorG,rbox(.95,2.07,.05,.02),dm,.475,1.035,0),add(doorG,rbox(.5,.64,.014,.03),im,.39,1.46,.026),add(doorG,rbox(.5,.72,.014,.03),im,.39,.56,.026));
  add(doorG,new T.CylinderGeometry(.024,.024,.02,16),mChr,.39,1.9,.03,PI/2);
  add(doorG,new T.CylinderGeometry(.012,.012,.022,12),M(0x4a3b52),.39,1.9,.033,PI/2);
  add(doorG,rbox(.32,.065,.065,.02),M(0xfbfbfc,{roughness:.35}),.3,1.99,.055);
  [.3,1.0,1.75].forEach(y=>add(doorG,new T.CylinderGeometry(.012,.012,.09,10),mChr,.005,y,.026));
  add(doorG,new T.CylinderGeometry(.04,.04,.02,20),mChr,.82,.88,.035,PI/2);
  add(doorG,new T.CylinderGeometry(.013,.013,.04,10),mChr,.82,.88,.055,PI/2);
  add(doorG,new T.SphereGeometry(.044,20,16),M(0xff9fb7,{roughness:.3}),.82,.88,.085);
}
/* 도어락 */
const btns=[];let lockIcon;
{
  const g=part('lock',.82,1.18,.03,doorG);
  add(g,rbox(.16,.36,.035,.03),M(0xfffaf4,{roughness:.35}),0,0,0);
  add(g,rbox(.12,.18,.012,.014),M(0x5b5272,{roughness:.15,metalness:.2}),0,-.03,.019);
  const bg=new T.CylinderGeometry(.0115,.0115,.008,14);
  for(let r=0;r<4;r++)for(let c=0;c<3;c++)btns.push(add(g,bg,glow(M(0xddd6f0,{roughness:.4})),(c-1)*.034,.03-r*.034,.027,PI/2));
  lockIcon=add(g,new T.PlaneGeometry(.064,.064),new T.MeshBasicMaterial({map:lockedT,transparent:true}),0,.122,.019);
}

/* 센서등 */
const pl=new T.PointLight(0xffd19a,0,3.6,2);pl.position.set(DXc+.5,2.3,-.3);R.add(pl);
let dome;
{
  const g=part('light',DXc,LY,ZB);
  add(g,new T.CylinderGeometry(.16,.16,.025,32),M(0xfbfbfc,{roughness:.4}),0,0,.0125,PI/2);
  add(g,new T.TorusGeometry(.148,.012,8,40),M(0xffb3c6,{roughness:.4}),0,0,.026);
  dome=add(g,new T.SphereGeometry(.135,28,14,0,PI*2,0,PI/2),glow(M(0xfffaf0,{roughness:.3,emissive:0xffd88a,emissiveIntensity:0})),0,0,.025,PI/2);
  dome.scale.y=.62;
  add(g,new T.CylinderGeometry(.034,.034,.012,20),M(0xfbfbfc,{roughness:.4}),0,-.19,.006,PI/2);
  add(g,new T.SphereGeometry(.024,14,10),M(0x6e6488,{roughness:.15}),0,-.19,.012);
  hit(g,.36,.46,.1,0,-.05,.05);
}
const wallGlow=L1(add(R,new T.PlaneGeometry(1.4,1.1),addM(warmT),DXc,LY-.12,ZB+.008));
const floorGlow=L1(add(R,new T.PlaneGeometry(2.3,1.5),addM(warmT),DXc+.2,.006,-1.0,-PI/2));

/* 열쇠걸이와 열쇠 */
{
  const s=new T.Shape();s.moveTo(-.17,-.13);s.lineTo(.17,-.13);s.lineTo(.17,.06);s.lineTo(0,.2);s.lineTo(-.17,.06);s.closePath();
  add(R,new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:true,bevelThickness:.008,bevelSize:.01,bevelSegments:2}),mWood,KX,KY,ZB+.01);
  flat(add(R,new T.CircleGeometry(.036,24),M(MINT,{roughness:.4}),KX,KY+.06,ZB+.039));
  [[-.1,0xa8e6d2],[0,0xffb3c6],[.1,0xffe08a]].forEach(a=>{add(R,new T.CylinderGeometry(.008,.008,.05,8),mChr,KX+a[0],KY-.06,ZB+.06,PI/2);add(R,new T.SphereGeometry(.014,10,8),M(a[1],{roughness:.35}),KX+a[0],KY-.06,ZB+.085)});
  add(R,new T.TorusGeometry(.016,.004,6,16),mChr,KX+.1,KY-.085,ZB+.07);
  add(R,rbox(.06,.085,.01,.012),M(SKY,{roughness:.4}),KX+.1,KY-.15,ZB+.07);
}
{
  const g=part('key',KX,KY-.06,ZB+.072),gm=M(0xf5cf6e,{roughness:.25,metalness:.55,envMap:E.envTex});
  add(g,new T.TorusGeometry(.018,.005,8,20),mChr,0,-.016,0);
  add(g,new T.TorusGeometry(.03,.012,10,24),gm,0,-.062,0);
  add(g,rbox(.018,.11,.012,.005),gm,0,-.14,0);
  add(g,rbox(.022,.014,.012,.004),gm,.017,-.17,0);
  add(g,rbox(.016,.014,.012,.004),gm,.014,-.145,0);
  add(g,new T.CylinderGeometry(.034,.034,.01,24),M(0xff9fb7,{roughness:.4}),.062,-.058,.008,PI/2);
  add(g,new T.SphereGeometry(.011,10,8),M(0xffffff,{roughness:.4}),.062,-.058,.014);
  hit(g,.36,.4,.08,0,.06,-.03);
}

/* 우산꽂이와 우산 */
const umbM=(a,b)=>M(0xffffff,{map:umbT(a,b),side:T.DoubleSide,roughness:.55});
function umbrella(par,col,a,b){
  const g=grp(par),sh=M(0xf2f2f5,{roughness:.3,metalness:.3}),cm=M(col,{roughness:.35});
  add(g,new T.CylinderGeometry(.008,.008,.8,8),sh);
  add(g,new T.TorusGeometry(.042,.014,8,18,PI),cm,-.042,-.4,0,0,0,PI);
  add(g,new T.SphereGeometry(.0145,10,8),cm,-.084,-.4,0);
  add(g,new T.CylinderGeometry(.004,.009,.06,8),sh,0,.43,0);
  const can=add(g,new T.LatheGeometry(V2([[.001,0],[.09,-.018],[.2,-.065],[.3,-.13],[.37,-.2],[.405,-.26],[.41,-.275]]),32),umbM(a,b),0,.4,0);
  const strap=add(g,new T.TorusGeometry(.05,.01,8,18),cm,0,.12,0,PI/2);
  return{g,can,strap};
}
let pinkU;
{
  const g=part('umbrella',UX,0,UZ);
  add(g,new T.CylinderGeometry(.135,.115,.46,28,1,true),M(LAV,{roughness:.4,side:T.DoubleSide}),0,.23,0);
  add(g,new T.CylinderGeometry(.115,.115,.02,28),M(LAV,{roughness:.4}),0,.01,0);
  add(g,new T.TorusGeometry(.135,.013,8,32),M(0xffffff,{roughness:.4}),0,.46,0,PI/2);
  add(g,new T.CylinderGeometry(.1325,.1295,.07,28,1,true),M(0xffffff,{roughness:.4}),0,.32,0);
  const s=umbrella(g,0x7cc4ff,'#a8dcff','#d6efff');s.g.position.set(-.035,.43,-.03);s.g.rotation.set(-.08,0,PI-.12);s.can.scale.set(.11,1.9,.11);
  pinkU=umbrella(g,0xff8fab,'#ff9fb7','#ffd3df');
  hit(g,.32,.5,.32,0,.66,0);
}
const UC={p:[.04,.43,.02],r:[.06,PI+.1]},UO={p:[.42,1.02,.74],r:[.1,-.12]};

/* 신발장 */
const leaves=[];let led,ledGlow;
{
  const g=part('shoebox',SXc,0,ZB);parts.shoebox.driven=true;
  const wm=M(0xffffff,{roughness:.3,envMap:E.envTex,envMapIntensity:.55}),inm=M(0xfff6ea,{roughness:.6,envMap:E.envTex,envMapIntensity:.3}),kn=M(0xff9fb7,{roughness:.3});
  add(g,rbox(.03,2.12,SD,.012),wm,-SW/2+.015,1.06,SD/2);
  add(g,rbox(.03,2.12,SD,.012),wm,SW/2-.015,1.06,SD/2);
  add(g,rbox(SW+.02,.045,SD+.02,.016),wm,0,2.12,SD/2);
  add(g,new T.BoxGeometry(SW-.06,2.08,.012),inm,0,1.06,.008);
  add(g,rbox(SW-.06,.08,SD-.05,.01),M(0xffc9d6,{roughness:.5}),0,.04,(SD-.05)/2);
  const shG=new T.BoxGeometry(SW-.06,.02,SD-.04);
  [.09,.5,1.31,1.71].forEach(y=>add(g,shG,inm,0,y,(SD-.04)/2+.01));
  add(g,rbox(SW+.01,.04,SD+.03,.014),wm,0,.925,(SD+.03)/2);
  flat(add(g,new T.PlaneGeometry(SW-.06,.36),glow(M(0xd2f4e8,{roughness:.6,emissive:0x3c4a44})),0,1.125,.016));
  led=add(g,rbox(SW-.1,.012,.02,.005),glow(M(0xfff4d8,{emissive:0xffd89a,emissiveIntensity:.35})),0,1.293,SD-.06);
  ledGlow=L1(add(g,new T.PlaneGeometry(SW-.1,.34),addM(beamT),0,1.12,.02));ledGlow.material.color.setHex(0xffe2b0);
  const leaf=(side,y0,y1,mir)=>{
    const p=grp(g,side*(SW/2-.006),0,SD+.016),w=SW/2-.012,cx=-side*w/2;
    add(p,rbox(w,y1-y0,.026,.022),wm,cx,(y0+y1)/2,0);
    add(p,new T.SphereGeometry(.026,16,12),kn,-side*(w-.05),y1<1?y1-.08:y0+.08,.028);
    if(mir){add(p,rbox(.44,.6,.01,.03),M(0xffd3df,{roughness:.4}),cx,(y0+y1)/2+.03,.016);flat(add(p,new T.PlaneGeometry(.4,.56),new T.MeshBasicMaterial({map:mirT}),cx,(y0+y1)/2+.03,.022))}
    leaves.push({p,side});
  };
  leaf(-1,.085,.9);leaf(1,.085,.9);leaf(-1,1.3,2.09);leaf(1,1.3,2.09,1);
  /* 안에 든 신발들 */
  const boot=M(0xffd66e,{roughness:.4});
  [-.4,-.27].forEach(x=>{add(g,rbox(.1,.07,.19,.03),boot,x,.135,.22);add(g,rbox(.095,.26,.1,.035),boot,x,.25,.17)});
  const kid=M(MINT,{roughness:.5});
  [.2,.32].forEach(x=>add(g,rbox(.085,.06,.17,.03),kid,x,.13,.2));
  const fl=M(0xffb3c6,{roughness:.45});
  [-.36,-.24].forEach(x=>{add(g,rbox(.085,.03,.22,.03),fl,x,.525,.2);add(g,new T.SphereGeometry(.018,10,8),M(0xffffff),x,.545,.27)});
  const hl=M(LAV,{roughness:.4});
  [-.36,-.24].forEach(x=>{add(g,rbox(.075,.025,.21,.01),hl,x,1.36,.2,.38);add(g,new T.CylinderGeometry(.011,.007,.07,8),hl,x,1.355,.115)});
  add(g,rbox(.3,.14,.26,.012),M(0xffd3df,{roughness:.6}),.27,1.39,.18);
  add(g,rbox(.31,.03,.27,.01),M(0xffc0d0,{roughness:.6}),.27,1.475,.18);
  add(g,rbox(.26,.12,.24,.012),M(0xd6efff,{roughness:.6}),.27,1.55,.18);
  add(g,rbox(.4,.16,.28,.03),M(0xf0cfa6,{roughness:.8}),-.25,1.8,.18);
  add(g,rbox(.28,.12,.24,.012),M(0xfff0b8,{roughness:.6}),.25,1.78,.18);
  /* 가운데 선반 장식 */
  plant(g,-.4,.945,.21,.95,YEL);
  add(g,new T.CylinderGeometry(.035,.04,.09,16),M(0xd8f0ff,{roughness:.1,transparent:true,opacity:.85}),.32,.99,.2);
  [-.25,0,.25].forEach(a=>add(g,new T.CylinderGeometry(.003,.003,.2,5),M(0x8a6a50),.32+a*.08,1.1,.2,0,0,a));
  add(g,rbox(.22,.02,.12,.008),M(0xffd3df,{roughness:.5}),.02,.955,.25);
}

/* 운동화 */
function sneaker(par){
  const s=grp(par),w=M(0xffffff,{roughness:.55});
  add(s,rbox(.12,.03,.3,.014),w,0,.015,0);
  add(s,rbox(.11,.08,.22,.04),M(0xff9fb7,{roughness:.5}),0,.065,-.03);
  add(s,new T.SphereGeometry(.056,16,12),w,0,.045,.075).scale.set(1,.75,1.25);
  add(s,rbox(.07,.012,.09,.006),M(0x6a5a78,{roughness:.8}),0,.104,-.075);
  [0,.034].forEach(z=>add(s,rbox(.075,.01,.016,.004),M(0xfff4c0,{roughness:.5}),0,.1,-.005+z));
  add(s,rbox(.045,.05,.02,.008),M(MINT,{roughness:.5}),0,.085,-.148);
  return s;
}
const POSE={
  in:{g:[.3,0,-.64],s:[[-.08,0,.03,.14,0],[.08,0,-.03,-.1,0]]},
  messy:{g:[.3,0,-.64],s:[[-.17,0,.1,.8,0],[.1,.06,-.12,-2.2,1.45]]},
  neat:{g:[.3,0,-.68],s:[[-.072,0,0,PI,0],[.072,0,0,PI,0]]},
  worn:{g:[.28,0,-.98],s:[[-.07,0,.04,PI,0],[.07,0,-.04,PI,0]]},
  box:{g:[SXc+.28,.51,ZB+.21],s:[[-.068,0,0,0,0],[.068,0,0,0,0]]}
};
const shoeG=part('shoes',...POSE.in.g);parts.shoes.driven=true;
const shoeS=[sneaker(shoeG),sneaker(shoeG)];
const cur={g:POSE.in.g.slice(),s:POSE.in.s.map(a=>a.slice())};
const tw={to:null,from:null,t0:0,dur:1,hopG:0,hopS:0,stag:0};
let shoeAt='in';
function shoeApply(b){
  shoeG.position.set(cur.g[0],cur.g[1]+(b||0),cur.g[2]);
  for(let j=0;j<2;j++){const a=cur.s[j];shoeS[j].position.set(a[0],a[1],a[2]);shoeS[j].rotation.set(0,a[3],a[4])}
}
shoeApply();
function shoeGo(s,t,dur,hopG,hopS,stag,delay){
  tw.from={g:cur.g.slice(),s:cur.s.map(a=>a.slice())};tw.to=POSE[s];tw.t0=t+(delay||0);tw.dur=dur;tw.hopG=hopG;tw.hopS=hopS;tw.stag=stag||0;tw.land=0;shoeAt=s;
}

/* 슬리퍼 + 러그 */
flat(add(R,new T.CylinderGeometry(.44,.44,.012,40),M(0xfff0c4,{roughness:.95}),.98,FH+.006,.28));
add(R,new T.TorusGeometry(.44,.012,8,48),M(0xffffff,{roughness:.9}),.98,FH+.008,.28,PI/2);
{
  const g=part('slippers',.98,FH+.012,.26);g.rotation.y=-.1;
  const one=(x,z,ry)=>{const s=grp(g,x,0,z);s.rotation.y=ry;
    add(s,rbox(.12,.035,.27,.017),M(MINT,{roughness:.6}),0,.0175,0);
    add(s,rbox(.1,.006,.24,.003),M(0xffffff,{roughness:.7}),0,.036,0);
    add(s,new T.CylinderGeometry(.064,.064,.12,20,1,true,-PI/2,PI),M(0xffb3c6,{roughness:.6,side:T.DoubleSide}),0,.036,.05,-PI/2);
    add(s,new T.SphereGeometry(.024,12,10),M(0xffffff,{roughness:.9}),0,.1,.06);};
  one(-.085,0,.06);one(.085,-.02,-.05);
}

/* 택배 상자 */
const PA=new T.Vector3(DXc+.14,0,ZB+.5),PB=new T.Vector3(-.08,FH,.12);
const pkG=part('package',PA.x,0,PA.z);parts.package.driven=true;
{
  add(pkG,rbox(.36,.25,.3,.025),M(0xe9c294,{roughness:.75}),0,.125,0);
  add(pkG,new T.BoxGeometry(.07,.012,.31),M(0xfff3dc,{roughness:.6}),0,.251,0);
  add(pkG,new T.BoxGeometry(.07,.09,.01),M(0xfff3dc,{roughness:.6}),0,.205,.151);
  flat(add(pkG,new T.PlaneGeometry(.12,.08),new T.MeshBasicMaterial({map:lblT}),.1,.1,.152));
}

/* 인터폰 (오른쪽 벽) */
let icLed;
{
  const g=part('intercom',RW/2-.006,1.42,-.42);g.rotation.y=-PI/2;
  add(g,rbox(.25,.34,.04,.03),M(0xfbfbfc,{roughness:.35}),0,0,.02);
  add(g,rbox(.21,.165,.012,.02),M(0x4a4060,{roughness:.2}),0,.06,.04);
  add(g,new T.PlaneGeometry(.18,.135),new T.MeshBasicMaterial({map:scT}),0,.06,.0465);
  [[-.06,0xff9fb7],[0,0xa8e6d2],[.06,0xffe08a]].forEach(a=>add(g,new T.CylinderGeometry(.018,.018,.012,16),M(a[1],{roughness:.35}),a[0],-.07,.042,PI/2));
  for(let i=0;i<3;i++)add(g,rbox(.08,.008,.006,.003),M(0xd8d0e0),0,-.11-i*.016,.041);
  icLed=add(g,new T.SphereGeometry(.009,10,8),glow(M(0x9be8b8,{emissive:0x3a8a5a})),.095,.145,.04);
  g.traverse(o=>{o.castShadow=false});
}
{const g=grp(R,RW/2-.004,1.12,-.06);g.rotation.y=-PI/2;add(g,rbox(.085,.12,.016,.012),M(0xfbfbfc,{roughness:.4}),0,0,.008);add(g,rbox(.04,.065,.012,.008),M(0xffe08a,{roughness:.4}),0,0,.018);g.traverse(o=>{o.castShadow=false})}

/* 구둣주걱 (문과 신발장 사이 벽 고리) */
{
  const g=part('shoehorn',(HX1+.1+SX0)/2,1.5,ZB+.004);
  add(g,new T.CylinderGeometry(.01,.01,.05,10),mChr,0,0,.025,PI/2);
  add(g,new T.SphereGeometry(.016,10,8),M(0xa8e6d2,{roughness:.35}),0,0,.052);
  const hm=M(0xffb3c6,{roughness:.35,envMap:E.envTex,envMapIntensity:.5});
  add(g,new T.TorusGeometry(.024,.007,8,20),hm,0,-.028,.035);
  add(g,rbox(.05,.44,.014,.007),hm,0,-.27,.035);
  add(g,new T.CylinderGeometry(.045,.045,.17,16,1,true,-1.1,2.2),M(0xffb3c6,{roughness:.35,side:T.DoubleSide,envMap:E.envTex,envMapIntensity:.5}),0,-.56,-.005);
  add(g,new T.SphereGeometry(.014,10,8),M(0xffffff,{roughness:.4}),0,-.12,.044);
  hit(g,.13,.68,.07,0,-.33,.04);
}

/* 왼쪽 벽: 옷걸이 + 모자 + 가방 */
{
  const g=grp(R,-RW/2+.004,1.64,-.78);g.rotation.y=PI/2;
  add(g,rbox(.66,.07,.03,.015),mWood,0,0,.015);
  [-.22,0,.22].forEach(x=>{add(g,new T.CylinderGeometry(.01,.01,.06,8),mWood,x,-.005,.05,PI/2);add(g,new T.SphereGeometry(.018,10,8),M(0xffb3c6,{roughness:.35}),x,-.005,.08)});
  const h=grp(g,-.22,-.15,.05),st=M(0xfff0c2,{roughness:.9});
  add(h,new T.CylinderGeometry(.17,.17,.012,28),st,0,0,0,PI/2);
  add(h,new T.CylinderGeometry(.085,.095,.08,24),st,0,.02,.045,PI/2);
  add(h,new T.CylinderGeometry(.097,.097,.025,24,1,true),M(0xff9fb7,{roughness:.6,side:T.DoubleSide}),0,.02,.02,PI/2);
  const b=grp(g,.22,-.2,.03),bm=M(0xa8e6d2,{roughness:.9});
  add(b,rbox(.3,.3,.04,.03),bm,0,-.06,0);
  add(b,new T.TorusGeometry(.075,.01,8,20,PI),bm,0,.09,0);
  add(b,rbox(.13,.09,.01,.02),M(0xffd3df,{roughness:.8}),0,-.1,.022);
}
plant(R,1.82,FH,.62,2.6,0xffb3c6);

/* 상태와 동작 */
const st={locked:1,ledS:-1,open:0,closing:0,doorA:0,code:-9,codePend:0,seq:[],light:0,lightL:0,auto:0,lightT:0,
  sb:0,sbL:0,sbT:-9,umb:0,umbL:0,umbT:-9,popped:1,ic:0,icT:-9,ringAt:-9,ringN:0,scS:0,scF:0,pk:0,pkT:-9,pkVis:1,pkLand:1,
  stepT:-9,stepI:9,bounceT:-9};
const HC0=new T.Color(0xfff8f2),HCW=new T.Color(0xffe3bd);
const unlockSnd=()=>[1047,1319,1568,2093].forEach((f,i)=>tone(f,i*.07,.13,'triangle',.08));
const lockSnd=()=>[2093,1568,1319,1047].forEach((f,i)=>tone(f,i*.07,.13,'triangle',.08));
const lockFx=()=>sparkle(at('lock',0,.13,.04),4,.06);
function lightOn(t){if(!st.light){st.light=1;st.auto=1;st.lightT=t;tone(1175,.2,.15,'sine',.06)}else if(st.auto)st.lightT=t}
function ring(t){
  st.ringAt=t;st.ringN++;tone(784,0,.6,'sine',.2);tone(622,.42,.9,'sine',.2);anim('intercom','ring',.9);
  puff(at('intercom',0,.22,.06),2,TEX.note,new T.Vector3(-.2,.25,0),.08,1.3,.2);
}
function sbOpen(t){if(!st.sb)tone(330,0,.1,'triangle',.12);st.sb=1;st.sbT=t}

function act(k,t){
  let id=null;
  switch(k){
    case 'door':
      if(st.locked){st.locked=0;st.codePend=0;unlockSnd();anim('lock','press',.3);lockFx();return{k:'lock',id:'kagi_akeru'}}
      st.open^=1;
      if(st.open){id='door_akeru';lightOn(t);burst('bandpass',500,1500,.6,.12);tone(392,0,.07,'triangle',.12)}
      else{id='door_shimeru';st.closing=1;burst('bandpass',1300,400,.4,.08)}
      break;
    case 'lock':{
      const s=[];for(let i=0;i<4;i++){let d=Math.floor(Math.random()*10);if(d===9)d=10;s.push(d)}s.push(11);
      st.seq=s;st.code=t;st.codePend=1;s.forEach((d,j)=>tone(1480+d*36,j*.2,.09,'sine',.08));anim(k,'press',.3);id='bango';
    }break;
    case 'key':
      anim(k,'wig',.9);
      if(st.locked){st.locked=0;st.codePend=0;unlockSnd();id='kagi_akeru'}
      else{if(st.open){st.open=0;st.closing=1}st.locked=1;lockSnd();id='kagi_kakeru'}
      lockFx();break;
    case 'light':
      st.light^=1;st.auto=0;
      if(st.light){id='tsuku';tone(1319,0,.12,'sine',.1);sparkle(at('light',0,0,.12),6,.22)}else{id='kieru';tone(523,0,.15,'sine',.08)}
      break;
    case 'shoes':
      if(shoeAt==='box'){sbOpen(t);shoeGo('worn',t,1.05,.42,.05,.2,.3);id='kutsu_haku'}
      else if(shoeAt==='messy'){shoeGo('neat',t,.7,.08,.03,.15);id='soroeru';sparkle(new T.Vector3(cur.g[0],.18,cur.g[2]),6,.25)}
      else if(shoeAt==='neat'){shoeGo('worn',t,1,0,.08,.45);id='kutsu_haku';tone(260,.25,.08,'triangle',.12);tone(300,.7,.08,'triangle',.12)}
      else{shoeGo('messy',t,.6,.02,.24,.12);id='kutsu_nugu';tone(440,0,.08,'triangle',.1);tone(520,.08,.08,'triangle',.1)}
      break;
    case 'shoebox':
      sbOpen(t);
      if(shoeAt!=='box'){shoeGo('box',t,.95,.5,0,0,.35);id='shimau'}
      else{shoeGo('worn',t,1.05,.42,.05,.2,.3);return{k:'shoes',id:'kutsu_haku'}}
      break;
    case 'umbrella':
      st.umb^=1;st.umbT=t;st.popped=0;
      if(st.umb){id='kasa_sasu';burst('bandpass',700,2400,.45,.12)}else{id='kasa_tojiru';burst('bandpass',2000,600,.35,.08)}
      return{k,id,still:true};
    case 'slippers':anim(k,'hop',.5);id='hakikaeru';tone(330,0,.07,'triangle',.1);tone(392,.14,.07,'triangle',.1);sparkle(at(k,0,.1,0),5,.22);break;
    case 'shoehorn':anim(k,'wig',1.1);st.bounceT=t;id='kutsubera';tone(660,0,.25,'triangle',.08);tone(880,.14,.25,'triangle',.06);break;
    case 'intercom':
      if(st.ic===1){st.ic=2;st.icT=t;id='deru';[2,4,3,6].forEach((n,i)=>blip(n,i*.13,330,'triangle'))}
      else if(st.ic===2){st.ic=3;st.icT=t;st.pk=1;st.pkT=t;st.pkLand=0;anim('intercom','press',.3);return{k:'package',id:'todoku'}}
      else{st.ic=1;st.icT=t;st.ringN=0;ring(t);id='naru'}
      break;
    case 'package':
      if(st.pk===1&&t-st.pkT>.6){st.pk=2;st.pkT=t;st.pkLand=0;id='uketoru';[4,7,10].forEach((n,i)=>blip(n,i*.08))}
      else id=st.pk===2?'uketoru':'todoku';
      break;
    case 'step':st.stepT=t;st.stepI=0;[0,2,4,6,8].forEach((n,i)=>blip(n,i*.13,520));return{k,id:'agaru',still:true};
  }
  return id;
}

const bounceE=p=>{const n=7.5625,d=2.75;if(p<1/d)return n*p*p;if(p<2/d)return n*(p-=1.5/d)*p+.75;if(p<2.5/d)return n*(p-=2.25/d)*p+.9375;return n*(p-=2.625/d)*p+.984375};
function update(t,dt){
  /* 문 */
  st.doorA=lerp(st.doorA,st.open?1.15:0,1-Math.exp(-dt*(st.open?3.4:5.5)));doorG.rotation.y=st.doorA;
  if(st.closing&&st.doorA<.03){st.closing=0;tone(110,0,.22,'sine',.3);tone(1200,.02,.05,'square',.03)}
  const dl=st.doorA/1.15;beam.material.opacity=.24*dl;beam.visible=dl>.01;
  doorFace.forEach((m,i)=>{m.material.envMapIntensity=(i?.4:.45)*(1-dl)});
  /* 도어락 */
  if(st.codePend&&t-st.code>st.seq.length*.2+.15){st.codePend=0;if(st.locked){st.locked=0;unlockSnd()}lockFx()}
  const ls=st.locked?1:0;if(ls!==st.ledS){st.ledS=ls;lockIcon.material.map=ls?lockedT:openT}
  const ct=t-st.code,back=ct<0?0:ct<1.6?1:ct<2.4?1-(ct-1.6)/.8:0;let lit=-1;
  if(ct>=0&&ct<st.seq.length*.2){const j=Math.floor(ct/.2);if(ct-j*.2<.16)lit=st.seq[j]}
  for(let i=0;i<12;i++){const m=btns[i].material;if(i===lit)m.emissive.setHex(0xffc95a);else m.emissive.setRGB(.2*back,.28*back,.55*back)}
  /* 센서등 */
  if(st.light&&st.auto&&t-st.lightT>15){st.light=0;st.auto=0;tone(523,0,.12,'sine',.05)}
  st.lightL=lerp(st.lightL,st.light,1-Math.exp(-dt*(st.light?8:3)));
  const L=st.lightL;dome.material.emissiveIntensity=1.1*L;led.material.emissiveIntensity=.35+.75*L;ledGlow.material.opacity=.25+.45*L;
  wallGlow.material.opacity=.32*L;wallGlow.visible=L>.01;floorGlow.material.opacity=.16*L;floorGlow.visible=L>.01;
  pl.intensity=.22*L;E.setLight(.6+.03*L+.02*dl,.48);E.hemi.color.copy(HC0).lerp(HCW,.5*L);
  /* 신발장 */
  if(st.sb&&t-st.sbT>2.9&&!tw.to){st.sb=0;tone(220,.25,.12,'triangle',.12)}
  st.sbL=lerp(st.sbL,st.sb,1-Math.exp(-dt*(st.sb?7:5)));
  for(const l of leaves)l.p.rotation.y=l.side*1.6*st.sbL;
  /* 운동화 */
  if(tw.to){
    const p=clamp((t-tw.t0)/tw.dur,0,1),f=tw.from,o=tw.to,e=ease(p);
    for(let i=0;i<3;i++)cur.g[i]=lerp(f.g[i],o.g[i],e);
    cur.g[1]+=tw.hopG*Math.sin(PI*p);
    for(let j=0;j<2;j++){const q=clamp((p-j*tw.stag)/(1-tw.stag),0,1),eq=ease(q);for(let i=0;i<5;i++)cur.s[j][i]=lerp(f.s[j][i],o.s[j][i],eq);cur.s[j][1]+=tw.hopS*Math.sin(PI*q)}
    if(p>=1){tw.to=null;tone(shoeAt==='box'?300:150,0,.12,'sine',.18);if(shoeAt!=='box')puff(new T.Vector3(cur.g[0],.03,cur.g[2]),3,TEX.soft,new T.Vector3(0,.08,0),.1,.7,1)}
  }
  const bq=(t-st.bounceT-.3)/.4;
  shoeApply(shoeAt!=='box'&&!tw.to&&bq>0&&bq<1?.04*Math.sin(PI*bq):0);
  /* 우산 */
  const sp=dt/.85;st.umbL=st.umb?Math.min(1,st.umbL+sp):Math.max(0,st.umbL-sp);
  {
    const e=ease(st.umbL),U=pinkU,o=ease(clamp((st.umbL-.5)/.5,0,1)),pop=st.umb?Math.sin(PI*o)*.08:0;
    U.g.position.set(lerp(UC.p[0],UO.p[0],e),lerp(UC.p[1],UO.p[1],e)+.25*Math.sin(PI*e),lerp(UC.p[2],UO.p[2],e));
    U.g.rotation.set(lerp(UC.r[0],UO.r[0],e),0,lerp(UC.r[1],UO.r[1],e));
    const sx=lerp(.11,1,o)*(1+pop);U.can.scale.set(sx,lerp(1.9,1,o),sx);U.strap.visible=o<.05;
    if(st.umb&&st.umbL>=1&&!st.popped){st.popped=1;sparkle(at('umbrella',UO.p[0],UO.p[1]+.35,UO.p[2]),10,.7);tone(988,0,.12,'sine',.08)}
  }
  /* 인터폰 */
  if(st.ic===1&&t-st.ringAt>2.6&&st.ringN<3)ring(t);
  if(st.ic===3&&t-st.icT>6)st.ic=0;
  const sf=st.ic===1?Math.floor(t*4)%2:0;
  if(st.ic!==st.scS||sf!==st.scF){st.scS=st.ic;st.scF=sf;scr(st.ic,sf)}
  icLed.material.emissive.setHex(st.ic===1&&sf?0xff4f7a:0x3a8a5a);
  /* 택배 */
  if(st.pk===1){
    const p=clamp((t-st.pkT)/.75,0,1);
    pkG.position.set(PA.x,.9*(1-bounceE(p)),PA.z);pkG.rotation.set(0,-.22,0);pkG.scale.setScalar(Math.min(1,.3+p*3));
    if(!st.pkLand&&p>.37){st.pkLand=1;tone(100,0,.25,'sine',.3);puff(new T.Vector3(PA.x,.04,PA.z),4,TEX.soft,new T.Vector3(0,.1,0),.14,.8,1);sparkle(new T.Vector3(PA.x,.35,PA.z),6,.3)}
  }else if(st.pk===2){
    const a=t-st.pkT,p=clamp(a/.75,0,1),e=ease(p);
    pkG.position.set(lerp(PA.x,PB.x,e),lerp(PA.y,PB.y,e)+.38*Math.sin(PI*p),lerp(PA.z,PB.z,e));pkG.rotation.set(0,lerp(-.22,.35,e),0);
    if(!st.pkLand&&p>=1){st.pkLand=1;tone(140,0,.2,'sine',.25);sparkle(new T.Vector3(PB.x,PB.y+.3,PB.z),12,.4);puff(new T.Vector3(PB.x,PB.y+.3,PB.z),3,TEX.heart,new T.Vector3(0,.3,0),.09,1.2,.2)}
    pkG.scale.setScalar(Math.max(.001,1-clamp((a-3.6)/.4,0,1)));
    if(a>4)st.pk=0;
  }
  const pv=st.pk>0;if(pv!==st.pkVis){st.pkVis=pv;pkG.visible=pv;setPick(pkG,pv)}
  /* 현관 턱: 반짝이 발자국 */
  if(st.stepI<6&&t-st.stepT>st.stepI*.13){
    const i=st.stepI++,z=lerp(ZS-.55,ZS+.45,i/5),y=z<ZS+.05?.03:FH+.03;
    sparkle(new T.Vector3(.05+(i%2?.08:-.08),y,z),3,.06);
    if(i===5)puff(new T.Vector3(.05,FH+.15,ZS+.5),3,TEX.heart,new T.Vector3(0,.25,0),.08,1.2,.2);
  }
}

return{act,update,
  hide:k=>(k==='package'&&st.pk===0)||(k==='shoes'&&shoeAt==='box'&&!tw.to&&st.sbL<.4),
  fix:{door:[HX0+.3,1.8,ZB-.07],lock:[-.17,1.43,ZB-.05],shoehorn:[(HX1+.1+SX0)/2,1.5,ZB+.05],step:[1.62,FH+.03,ZS+.02],light:[DXc,LY+.17,ZB+.05]}};
}
});
