/* 방 (部屋) */
HOUSE.add({
id:'room',
name:['部屋{へや}','방'],
cam:{yaw:-.14,pitch:.3,tx:.14,ty:.92,tz:-.5},
fit:2.55,
bounds:{x:[-1.8,1.8],y:[.15,2],z:[-1.45,.9]},
/* 문장: [일본어(칩은 띄어쓰기, 한자{읽기}), ます형 마지막 칩, 한국어, 팁] */
PH:{
 futon_kakeru:['布団{ふとん} を かける','かけます','이불을 덮다',"이불을 '덮다'는 かける."],
 futon_deru:['布団{ふとん} から 出{で}る','出{で}ます','이불 밖으로 나오다',"아침에 이불에서 나오기 싫을 땐 「布団{ふとん}から出{で}たくない」."],
 neru:['ベッド で 寝{ね}る','寝{ね}ます','침대에서 자다'],
 mezamashi_kakeru:['目覚{めざ}まし を かける','かけます','알람을 맞추다',"알람을 '맞추다'는 かける. セットする도 써요."],
 mezamashi_naru:['目覚{めざ}まし が 鳴{な}る','鳴{な}ります','알람이 울리다'],
 mezamashi_tomeru:['目覚{めざ}まし を 止{と}める','止{と}めます','알람을 끄다',"알람을 '끄다'는 止{と}める."],
 stand_tsukeru:['スタンド を つける','つけます','스탠드를 켜다'],
 stand_kesu:['スタンド を 消{け}す','消{け}します','스탠드를 끄다'],
 dengen_ireru:['パソコン の 電源{でんげん} を 入{い}れる','入{い}れます','컴퓨터를 켜다',"컴퓨터를 '켜다'는 電源{でんげん}を入{い}れる. つける도 괜찮아요."],
 dengen_kiru:['パソコン の 電源{でんげん} を 切{き}る','切{き}ります','컴퓨터를 끄다',"전원을 '끄다'는 切{き}る."],
 juuden:['スマホ を 充電{じゅうでん}する','充電{じゅうでん}します','휴대폰을 충전하다',"휴대폰은 スマホ. ケータイ라고도 해요."],
 juuden_kireru:['スマホ の 充電{じゅうでん} が 切{き}れる','切{き}れます','휴대폰 배터리가 나가다',"배터리가 '나가다'는 充電{じゅうでん}が切{き}れる."],
 closet_akeru:['クローゼット を 開{あ}ける','開{あ}けます','옷장을 열다'],
 closet_shimeru:['クローゼット を 閉{し}める','閉{し}めます','옷장을 닫다'],
 fuku_kakeru:['服{ふく} を ハンガー に 掛{か}ける','掛{か}けます','옷을 옷걸이에 걸다',"옷을 '걸다'는 掛{か}ける."],
 kigaeru:['服{ふく} を 着替{きが}える','着替{きが}えます','옷을 갈아입다'],
 hon_yomu:['本{ほん} を 読{よ}む','読{よ}みます','책을 읽다'],
 hon_modosu:['本{ほん} を 本棚{ほんだな} に 戻{もど}す','戻{もど}します','책을 책장에 꽂다',"책을 '꽂다'는 戻{もど}す(제자리에 두다)나 並{なら}べる."],
 shukudai:['宿題{しゅくだい} を する','します','숙제를 하다'],
 nikki:['日記{にっき} を 書{か}く','書{か}きます','일기를 쓰다',"글을 '쓰다'는 書{か}く."],
 blind_ageru:['ブラインド を 上{あ}げる','上{あ}げます','블라인드를 올리다'],
 blind_sageru:['ブラインド を 下{さ}げる','下{さ}げます','블라인드를 내리다'],
 kashitsuki:['加湿器{かしつき} を つける','つけます','가습기를 켜다',"건조하다는 乾燥{かんそう}する."],
 daku:['ぬいぐるみ を 抱{だ}きしめる','抱{だ}きしめます','인형을 꼭 껴안다']
},
/* 물건 이름: [일본어, 한국어, 팁] */
W:{
 bed:['ベッド','침대'],futon:['布団{ふとん}','이불','침대 위 이불은 掛{か}け布団{ぶとん}이라고도 해요.'],
 alarm:['目覚{めざ}まし時計{どけい}','알람시계'],lamp:['スタンド','스탠드','電気{でんき}スタンド라고도 해요.'],
 laptop:['パソコン','컴퓨터, 노트북','노트북은 ノートパソコン.'],phone:['スマホ','휴대폰'],
 closet:['クローゼット','옷장'],hanger:['ハンガー','옷걸이'],bookshelf:['本棚{ほんだな}','책장'],desk:['机{つくえ}','책상'],
 blind:['ブラインド','블라인드'],humidifier:['加湿器{かしつき}','가습기'],plush:['ぬいぐるみ','인형','사람 모양 인형은 人形{にんぎょう}.']
},
make(E){
const {T,PI,M,rbox,V2,add,grp,L1,flat,part,parts,plant,cv,rep,C,MAT,TEX,rnd,lerp,clamp,at,spawn,puff,sparkle,cyc,anim,burst,blip,tone}=E,R=E.root;
const {PINK,MINT,YEL,SKY,LAV,PEACH,CORAL}=C,mWood=MAT.wood,mChr=MAT.chr;
const RW=4.2,RD=3.2,RH=2.6,LH=.86;
const G=m=>{m.userData.glow=true;return m};
/* 손가락으로 누르기 쉽게: 보이지 않는 터치 영역 */
const hitM=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});
const hit=(par,w,h,d,x,y,z)=>{const m=add(par,new T.BoxGeometry(w,h,d),hitM,x,y,z);m.castShadow=m.receiveShadow=false;return m};
const sm=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)};
const rr=(x,X,Y,W,H,r)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W,Y,r);x.closePath()};
const star=(x,cx,cy,r,c)=>{x.fillStyle=x.strokeStyle=c;x.lineJoin='round';x.lineWidth=r*.4;x.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.5:r;x.lineTo(cx+q*Math.cos(a),cy+q*Math.sin(a))}x.closePath();x.fill();x.stroke()};
const heart=(x,cx,cy,s,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(cx,cy+s*.9);x.bezierCurveTo(cx-s*1.3,cy,cx-s*.9,cy-s*.9,cx,cy-s*.35);x.bezierCurveTo(cx+s*.9,cy-s*.9,cx+s*1.3,cy,cx,cy+s*.9);x.fill()};

/* 텍스처 */
const paper=(w,h)=>{const t=rep(cv(128,128,(x,s)=>{x.fillStyle='#c6e6ff';x.fillRect(0,0,s,s);star(x,32,34,8,'#ffffff');star(x,96,98,8,'#ffffff');x.fillStyle='rgba(255,255,255,.95)';[[96,34],[32,98]].forEach(p=>{x.beginPath();x.arc(p[0],p[1],3.4,0,7);x.fill()})}),w/.42,h/.42);
  return M(0xffffff,{map:t,emissive:0x303030,emissiveMap:t,roughness:.75})};
const skyT=cv(160,144,(x,w,h)=>{
  const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8fd0ff');g.addColorStop(1,'#e6f6ff');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle='#fff';[[30,30,12],[46,24,15],[62,32,11],[108,50,10],[122,44,13],[136,52,9]].forEach(c=>{x.beginPath();x.arc(c[0],c[1],c[2],0,7);x.fill()});
  [[6,88,34,'#f9dce8'],[44,74,30,'#e1eafc'],[80,96,30,'#fde8cc'],[116,82,38,'#dcf3e8']].forEach(b=>{x.fillStyle=b[3];x.fillRect(b[0],b[1],b[2],h-b[1]);x.fillStyle='rgba(255,255,255,.9)';for(let yy=b[1]+6;yy<h-6;yy+=10)for(let xx=b[0]+5;xx<b[0]+b[2]-6;xx+=8)x.fillRect(xx,yy,4,5)});
  x.fillStyle='#9fe0b0';[[26,142,14],[66,144,16],[112,142,15],[150,144,13]].forEach(c=>{x.beginPath();x.arc(c[0],c[1],c[2],0,7);x.fill()});
});
const polka=rep(cv(128,128,(x,s)=>{x.fillStyle='#ffb5c9';x.fillRect(0,0,s,s);x.fillStyle='#ffffff';[[32,32],[96,96]].forEach(p=>{x.beginPath();x.arc(p[0],p[1],12,0,7);x.fill()});x.fillStyle='#ffd3df';[[96,32],[32,96]].forEach(p=>{x.beginPath();x.arc(p[0],p[1],6,0,7);x.fill()})}),4,4);
const lapT=cv(256,168,(x,w,h)=>{
  const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#ffd3e4');g.addColorStop(1,'#c4e4ff');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle='#fff';[[54,74,22],[80,62,28],[108,74,20]].forEach(c=>{x.beginPath();x.arc(c[0],c[1],c[2],0,7);x.fill()});x.fillRect(54,74,54,22);
  heart(x,82,118,12,'#ff8fab');star(x,40,124,7,'#ffe08a');star(x,124,112,6,'#ffffff');
  x.fillStyle='#fff';rr(x,146,24,90,82,10);x.fill();x.fillStyle='#ffb3c6';rr(x,146,24,90,16,8);x.fill();x.fillRect(146,32,90,8);
  [['#cfe3f5',58],['#ffe08a',72],['#a8e6d2',72],['#c9b8ff',44]].forEach((c,i)=>{x.fillStyle=c[0];rr(x,156,50+i*12,c[1],7,3);x.fill()});
  x.fillStyle='rgba(255,255,255,.75)';rr(x,58,140,140,22,10);x.fill();
  ['#ff9fb7','#ffd66e','#a8e6d2','#a8dcff','#c9b8ff'].forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.arc(80+i*24,151,7,0,7);x.fill()});
});
const keyT=cv(160,56,(x,w,h)=>{x.fillStyle='#ece6ff';x.fillRect(0,0,w,h);x.fillStyle='#ffffff';for(let r=0;r<4;r++)for(let c=0;c<12;c++){rr(x,4+c*13,4+r*13,10,10,2);x.fill()}});
const lidT=cv(64,64,x=>{x.fillStyle='#dcd3f7';x.fillRect(0,0,64,64);heart(x,32,34,16,'#ffb3c6');star(x,50,14,6,'#fff')});
const corkT=cv(64,64,x=>{x.fillStyle='#efd1a4';x.fillRect(0,0,64,64);for(let i=0;i<80;i++){x.fillStyle=Math.random()<.5?'rgba(190,140,90,.35)':'rgba(255,240,220,.5)';x.fillRect(Math.random()*64,Math.random()*64,2,2)}});
const pageL=cv(128,176,x=>{x.fillStyle='#fffdf8';x.fillRect(0,0,128,176);x.strokeStyle='#cfe3f5';x.lineWidth=2;for(let y=28;y<176;y+=20){x.beginPath();x.moveTo(8,y);x.lineTo(120,y);x.stroke()}
  x.strokeStyle='#8a7a9a';x.lineWidth=2.4;for(let r=0;r<4;r++){x.beginPath();for(let xx=16;xx<104-r*14;xx+=2)x.lineTo(xx,24+r*20+3*Math.sin(xx*.45+r));x.stroke()}heart(x,96,118,10,'#ffb3c6');star(x,40,140,9,'#ffd66e')});
const bookL=cv(96,140,x=>{x.fillStyle='#fffdf8';x.fillRect(0,0,96,140);x.fillStyle='#d8ecff';rr(x,12,12,72,52,8);x.fill();x.fillStyle='#fff';[[34,34,9],[46,30,11],[58,36,8]].forEach(c=>{x.beginPath();x.arc(c[0],c[1],c[2],0,7);x.fill()});x.fillStyle='#a8e6a0';x.fillRect(12,52,72,12);
  x.fillStyle='#c9bcd4';for(let r=0;r<6;r++)x.fillRect(12,76+r*10,r===5?40:72,3)});
const bookR=cv(96,140,x=>{x.fillStyle='#fffdf8';x.fillRect(0,0,96,140);x.fillStyle='#c9bcd4';for(let r=0;r<8;r++)x.fillRect(12,14+r*10,r%3===2?52:72,3);heart(x,48,112,12,'#ffb3c6');star(x,24,118,6,'#ffd66e');star(x,74,106,5,'#a8dcff')});
/* 오른쪽 공책 페이지: 쓸 때마다 한 줄씩 그려 넣는다 */
const pgC=document.createElement('canvas');pgC.width=128;pgC.height=176;const pgT=new T.CanvasTexture(pgC),pgX=pgC.getContext('2d');
const pgClear=()=>{const x=pgX;x.fillStyle='#fffdf8';x.fillRect(0,0,128,176);x.strokeStyle='#cfe3f5';x.lineWidth=2;for(let y=28;y<176;y+=20){x.beginPath();x.moveTo(8,y);x.lineTo(120,y);x.stroke()}x.strokeStyle='#ffc2d1';x.beginPath();x.moveTo(16,0);x.lineTo(16,176);x.stroke();pgT.needsUpdate=true};
pgClear();
/* 스마트폰 화면 */
const phC=document.createElement('canvas');phC.width=64;phC.height=128;const phT=new T.CanvasTexture(phC),phX=phC.getContext('2d');
function phDraw(on,b,chg,red){
  const x=phX;
  if(!on){x.fillStyle='#2e2a3a';x.fillRect(0,0,64,128);phT.needsUpdate=true;return}
  const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#ffe0ec');g.addColorStop(1,'#d6ecff');x.fillStyle=g;x.fillRect(0,0,64,128);
  x.fillStyle='#ffffff';rr(x,25,28,14,7,2);x.fill();
  x.fillStyle='rgba(255,255,255,.7)';rr(x,15,34,34,62,8);x.fill();
  x.lineWidth=4;x.strokeStyle='#ffffff';rr(x,15,34,34,62,8);x.stroke();
  const fh=Math.max(0,52*b);if(fh>1){x.fillStyle=red?'#ff5a6e':b<.2?'#ffb547':'#5fd39a';rr(x,20,39+52-fh,24,fh,Math.min(4,fh/2));x.fill()}
  if(chg){x.fillStyle='#ffffff';x.beginPath();x.moveTo(36,48);x.lineTo(25,68);x.lineTo(32,68);x.lineTo(28,84);x.lineTo(41,62);x.lineTo(34,62);x.lineTo(38,48);x.closePath();x.fill()}
  x.fillStyle=red?'#ff5a6e':'#7a6a86';x.font='bold 14px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(Math.round(b*100)+'%',32,112);
  phT.needsUpdate=true;
}
phDraw(1,.12,0,0);

/* 방 껍데기: 아래는 흰 판벽, 위는 하늘색 별무늬 벽지 */
{
  const low=w=>E.matOf({t:'stripe',bg:'#ffffff',c2:'#edf4fc',size:.14,em:0x383838},w,LH);
  const wall=(ww,x,z,ry)=>{
    flat(add(R,new T.PlaneGeometry(ww,LH),low(ww),x,LH/2,z,0,ry));
    flat(add(R,new T.PlaneGeometry(ww,RH-LH),paper(ww,RH-LH),x,LH+(RH-LH)/2,z,0,ry));
    const n=ry?-Math.sign(ry):0;
    flat(add(R,new T.PlaneGeometry(ww,.06),M(0xffd0de,{roughness:.4,emissive:0x2a1a20}),x+(ry?-n*.003:0),LH,z+(ry?0:.003),0,ry));
    flat(add(R,new T.PlaneGeometry(ww,.09),M(0xf3d2a8,{roughness:.5}),x+(ry?-n*.004:0),.045,z+(ry?0:.004),0,ry));
  };
  wall(RW,0,-RD/2,0);wall(RD,-RW/2,0,PI/2);wall(RD,RW/2,0,-PI/2);
  flat(add(R,new T.PlaneGeometry(RW,RD),E.matOf({t:'wood',bg:'#f8e3c6',c2:'#f3d9b6',size:1.2,em:0x222222},RW,RD),0,0,0,-PI/2));
  flat(add(R,rbox(RW+.08,.16,RD+.08,.04),M(0xcbd8f4),0,-.081,0));
}
/* 구름 러그 */
{
  const s=new T.Shape(),N=160;
  for(let i=0;i<=N;i++){const a=i/N*PI*2,q=1+.11*Math.abs(Math.sin(a*4.5));const px=.72*q*Math.cos(a),py=.46*q*Math.sin(a);i?s.lineTo(px,py):s.moveTo(px,py)}
  const g=new T.ExtrudeGeometry(s,{depth:.006,bevelEnabled:true,bevelThickness:.004,bevelSize:.012,bevelSegments:2,curveSegments:4});
  flat(add(R,g,M(0xffffff,{roughness:1}),.32,.004,-.18,-PI/2));
}

/* 침대 */
const BX=-1.5,BZ0=-1.52,BZ1=.3,BL=BZ1-BZ0,BC=(BZ0+BZ1)/2,BW=1.1,TOP=.5;
let pillow;
{
  const g=part('bed',BX,0,0);
  add(g,rbox(BW+.04,.2,BL,.045),mWood,0,.2,BC);
  const lg=new T.CylinderGeometry(.035,.03,.1,14);
  [[-1,BZ0+.07],[1,BZ0+.07],[-1,BZ1-.07],[1,BZ1-.07]].forEach(s=>add(g,lg,mWood,s[0]*(BW/2-.06),.05,s[1]));
  add(g,rbox(BW-.05,.2,BL-.05,.07),M(0xfdfbff,{roughness:.85}),0,.4,BC);
  const hb=M(0xffffff,{roughness:.6});
  add(g,rbox(BW+.06,.5,.08,.04),hb,0,.52,-1.555);
  [[-.38,.8,.21],[0,.86,.27],[.38,.8,.21],[-.56,.7,.12],[.56,.7,.12]].forEach(c=>add(g,new T.SphereGeometry(c[2],28,18),hb,c[0],c[1],-1.555).scale.z=.2);
  pillow=add(g,rbox(.58,.13,.3,.065),M(0xffffff,{roughness:.8}),-.16,.56,-1.32,.22);
}
let flap;
{
  const g=part('futon',BX,TOP,0),fm=M(0xffffff,{map:polka,roughness:.95});
  add(g,rbox(1.16,.08,1.12,.04),fm,0,.04,-.24);
  add(g,rbox(.04,.22,1.12,.02),fm,-.58,-.07,-.24);add(g,rbox(.04,.22,1.12,.02),fm,.58,-.07,-.24);
  add(g,rbox(1.2,.22,.04,.02),fm,0,-.07,.335);
  flap=grp(g,0,.08,-.8);flap.rotation.x=PI;
  add(flap,rbox(1.16,.08,.44,.04),fm,0,-.04,-.22);
}
/* 곰인형 */
{
  const g=part('plush',-1.13,TOP,-1.34);g.rotation.y=-.3;
  const fur=M(0xe9c194,{roughness:.95}),lt=M(0xfff1de,{roughness:.95}),dk=M(0x4a3b52,{roughness:.35}),pk=M(0xff9fb7,{roughness:.6});
  add(g,new T.SphereGeometry(.09,20,16),fur,0,.09,0).scale.set(1,1.05,.9);
  add(g,new T.SphereGeometry(.055,16,12),lt,0,.085,.05).scale.set(1,1.1,.55);
  add(g,new T.SphereGeometry(.082,22,18),fur,0,.235,0);
  [-1,1].forEach(s=>{
    add(g,new T.SphereGeometry(.032,14,12),fur,s*.06,.305,-.005);
    add(g,new T.SphereGeometry(.017,12,10),pk,s*.06,.305,.018).scale.z=.5;
    add(g,new T.SphereGeometry(.0105,10,8),dk,s*.03,.25,.072);
    add(g,new T.SphereGeometry(.013,10,8),pk,s*.052,.218,.064).scale.z=.4;
    add(g,new T.SphereGeometry(.036,14,12),fur,s*.088,.12,.025,0,0,s*.5).scale.y=1.4;
    add(g,new T.SphereGeometry(.04,14,12),fur,s*.05,.03,.07).scale.z=1.3;
    add(g,new T.ConeGeometry(.024,.045,12),pk,s*.03,.165,.075,0,0,s*PI/2);
  });
  add(g,new T.SphereGeometry(.034,16,12),lt,0,.212,.066).scale.set(1,.8,.75);
  add(g,new T.SphereGeometry(.011,10,8),dk,0,.226,.092);
  add(g,new T.SphereGeometry(.012,10,8),pk,0,.165,.08);
}

/* 협탁 */
const NX=-.66,NT=.553;
{
  add(R,rbox(.46,.5,.4,.04),M(MINT,{roughness:.5}),NX,.27,-1.38);
  add(R,rbox(.38,.2,.02,.02),M(0xd2f5e8,{roughness:.5}),NX,.33,-1.175);
  add(R,new T.SphereGeometry(.025,14,10),M(0xff9fb7,{roughness:.35}),NX,.33,-1.16);
  add(R,rbox(.5,.035,.43,.015),M(0xffffff,{roughness:.4}),NX,.535,-1.38);
}
/* 알람시계 */
let mHand,hHand,aHand,hammer;
{
  const g=part('alarm',NX-.105,NT,-1.36);g.rotation.y=.12;
  const body=M(0xff9fb7,{roughness:.35}),bell=M(YEL,{roughness:.3}),wh=M(0xffffff,{roughness:.4}),dk=M(0x4a3b52,{roughness:.4});
  add(g,new T.CylinderGeometry(.085,.085,.06,32),body,0,.12,0,PI/2);
  add(g,new T.CircleGeometry(.07,32),wh,0,.12,.031);
  [0,1,2,3].forEach(i=>{const a=i*PI/2;add(g,new T.BoxGeometry(.008,.016,.004),dk,.056*Math.sin(a),.12+.056*Math.cos(a),.033,0,0,-a)});
  const hc=grp(g,0,.12,.034);
  hHand=grp(hc);add(hHand,new T.BoxGeometry(.009,.036,.003),dk,0,.016,0);
  mHand=grp(hc);add(mHand,new T.BoxGeometry(.006,.052,.003),dk,0,.024,.002);
  aHand=grp(hc);add(aHand,new T.BoxGeometry(.005,.045,.002),M(0xff6f91,{roughness:.4}),0,.02,.004);
  add(hc,new T.CylinderGeometry(.008,.008,.012,12),M(YEL),0,0,.004,PI/2);
  const bg=new T.SphereGeometry(.042,18,12,0,PI*2,0,PI/2);
  add(g,bg,bell,-.058,.19,0,0,0,.55);add(g,bg,bell,.058,.19,0,0,0,-.55);
  hammer=grp(g,0,.2,0);add(hammer,new T.CylinderGeometry(.005,.005,.05,8),wh,0,.025,0);add(hammer,new T.SphereGeometry(.012,10,8),bell,0,.05,0);
  add(g,new T.SphereGeometry(.018,10,8),wh,-.055,.03,0);add(g,new T.SphereGeometry(.018,10,8),wh,.055,.03,0);
}
/* 가습기 */
let hLed;
{
  const g=part('humidifier',NX+.13,NT,-1.41);
  add(g,new T.LatheGeometry(V2([[.001,0],[.058,0],[.072,.03],[.076,.09],[.068,.15],[.05,.19],[.026,.206],[.001,.21]]),30),M(0xffffff,{roughness:.3}));
  add(g,new T.CylinderGeometry(.0765,.0765,.03,30,1,true),M(MINT,{roughness:.4}),0,.075,0);
  add(g,new T.CylinderGeometry(.018,.022,.03,16),M(MINT,{roughness:.4}),0,.215,0);
  hLed=add(g,new T.SphereGeometry(.011,10,8),G(M(0xbfe6ff,{emissive:0x6cc8ff,emissiveIntensity:0,roughness:.3})),0,.045,.07);
  add(g,new T.SphereGeometry(.006,8,6),M(0x4a3b52),-.022,.125,.07);add(g,new T.SphereGeometry(.006,8,6),M(0x4a3b52),.022,.125,.07);
  add(g,new T.TorusGeometry(.012,.003,6,12,PI),M(0x4a3b52),0,.112,.071,0,0,PI);
}

/* 벽 고리 + 옷걸이 */
let shirtG,shirt;
const tee=(()=>{const s=new T.Shape();s.moveTo(-.055,0);s.quadraticCurveTo(0,-.06,.055,0);s.lineTo(.13,-.025);s.lineTo(.2,-.11);s.lineTo(.155,-.16);s.lineTo(.12,-.13);s.lineTo(.12,-.42);s.quadraticCurveTo(0,-.44,-.12,-.42);s.lineTo(-.12,-.13);s.lineTo(-.155,-.16);s.lineTo(-.2,-.11);s.lineTo(-.13,-.025);s.lineTo(-.055,0);
  const g=new T.ExtrudeGeometry(s,{depth:.016,bevelEnabled:true,bevelThickness:.01,bevelSize:.01,bevelSegments:3,curveSegments:8});g.translate(0,0,-.008);return g})();
const SHIRTS=[0xfff0a6,0xbff3e2,0xffc8d8,0xdcd0ff,0xc2e6ff];
{
  add(R,rbox(.6,.07,.035,.015),mWood,NX,1.92,-1.58);
  [[-.2,0xff9fb7],[0,MINT],[.2,YEL]].forEach(p=>{add(R,new T.CylinderGeometry(.008,.008,.04,8),mWood,NX+p[0],1.92,-1.55,PI/2);add(R,new T.SphereGeometry(.02,12,10),M(p[1],{roughness:.35}),NX+p[0],1.92,-1.53)});
  const bag=grp(R,NX-.2,1.92,-1.55);
  add(bag,new T.TorusGeometry(.05,.006,8,20,PI),M(LAV),0,-.07,0,0,0,0);
  add(bag,rbox(.15,.16,.035,.015),M(LAV,{roughness:.8}),0,-.15,0);
  add(bag,new T.SphereGeometry(.018,10,8),M(0xffffff),0,-.15,.02).scale.z=.4;
  const g=part('hanger',NX+.0,1.9,-1.53),hw=M(0xf3cfa0,{roughness:.5});
  add(g,new T.TorusGeometry(.022,.004,8,16,PI*1.3),mChr,0,.014,0,0,0,-.4);
  add(g,new T.CylinderGeometry(.004,.004,.03,8),mChr,0,-.02,0);
  add(g,new T.CylinderGeometry(.007,.007,.19,10),hw,.085,-.075,0,0,0,1.13);
  add(g,new T.CylinderGeometry(.007,.007,.19,10),hw,-.085,-.075,0,0,0,-1.13);
  add(g,new T.CylinderGeometry(.006,.006,.34,10),hw,0,-.115,0,0,0,PI/2);
  shirtG=grp(g,0,-.1,.012);
  shirt=add(shirtG,tee,M(SHIRTS[0],{roughness:.85}));
  add(shirtG,new T.CircleGeometry(.028,20),M(0xffffff,{roughness:.8}),.06,-.17,.02);
  add(shirtG,new T.SphereGeometry(.012,10,8),M(0xff8fab),.06,-.17,.022).scale.z=.3;
}

/* 책상 */
const DX=.28,DZ=-1.28,DT=.74;
let pen,nbG;
{
  const g=part('desk',DX,0,DZ),wt=M(0xffffff,{roughness:.4});
  add(g,rbox(1.24,.045,.6,.018),M(0xf7dcb8,{roughness:.55}),0,DT-.0225,0);
  [[-.57,-.25],[.57,-.25],[-.57,.25],[.57,.25]].forEach(p=>add(g,rbox(.05,DT-.04,.05,.02),wt,p[0],(DT-.04)/2,p[1]));
  add(g,rbox(.42,.12,.5,.02),wt,.36,DT-.105,-.02);
  add(g,rbox(1.1,.36,.02,.01),M(0xfff4f7,{roughness:.5}),0,.5,-.255);
  add(g,rbox(.74,.05,.02,.01),wt,-.22,DT-.07,.275);
  add(g,rbox(.16,.025,.02,.01),M(0xff9fb7,{roughness:.35}),.36,DT-.105,.235);
  nbG=grp(g,.31,DT,.13);nbG.rotation.y=-.1;
  add(nbG,rbox(.42,.012,.28,.006),M(0xff9fb7,{roughness:.6}),0,.006,0);
  add(nbG,rbox(.195,.01,.26,.004),M(0xfffdf8,{roughness:.8}),-.1,.017,0,0,0,.035);
  add(nbG,rbox(.195,.01,.26,.004),M(0xfffdf8,{roughness:.8}),.1,.017,0,0,0,-.035);
  flat(add(nbG,new T.PlaneGeometry(.18,.24),M(0xffffff,{map:pageL,roughness:.8}),-.1,.0245,0,-PI/2,0,.035));
  flat(add(nbG,new T.PlaneGeometry(.18,.24),M(0xffffff,{map:pgT,roughness:.8}),.1,.0245,0,-PI/2,0,-.035));
  add(nbG,new T.CylinderGeometry(.006,.006,.27,8),M(0xfff0f5),0,.024,0,PI/2);
  pen=grp(nbG,.02,.031,.07);
  add(pen,new T.ConeGeometry(.011,.03,6),M(0xf6d7b0,{roughness:.6}),0,.015,0,PI);
  add(pen,new T.ConeGeometry(.004,.01,6),M(0x4a3b52),0,.004,0,PI);
  add(pen,new T.CylinderGeometry(.011,.011,.16,6),M(0xffd66e,{roughness:.45}),0,.11,0);
  add(pen,new T.CylinderGeometry(.0115,.0115,.02,10),mChr,0,.2,0);
  add(pen,new T.CylinderGeometry(.011,.011,.026,10),M(0xff9fb7,{roughness:.6}),0,.222,0);
  pen.rotation.set(0,.45,-PI/2);
}
/* 의자(동그란 스툴) */
{
  const s=grp(parts.desk.g,.02,0,-.7-DZ);
  add(s,new T.CylinderGeometry(.17,.16,.07,28),M(0xffb3c6,{roughness:.8}),0,.45,0);
  add(s,new T.CylinderGeometry(.165,.165,.03,28),mWood,0,.4,0);
  for(let i=0;i<4;i++){const a=PI/4+i*PI/2;add(s,new T.CylinderGeometry(.016,.014,.4,10),mWood,.1*Math.cos(a),.2,.1*Math.sin(a),Math.sin(a)*.12,0,-Math.cos(a)*.12)}
}
/* 스탠드 */
let bulb,shadeIn,cone,plight;
{
  const g=part('lamp',DX-.54,DT,-1.45),yl=M(0xffd66e,{roughness:.35}),wh=M(0xffffff,{roughness:.35});
  add(g,new T.CylinderGeometry(.07,.08,.025,28),wh,0,.0125,0);
  add(g,new T.SphereGeometry(.016,12,10),yl,0,.03,0);
  hit(g,.3,.44,.2,.09,.22,0);
  add(g,new T.CylinderGeometry(.011,.011,.25,12),wh,.02,.15,0,0,0,-.16);
  add(g,new T.SphereGeometry(.017,12,10),yl,.04,.27,0);
  add(g,new T.CylinderGeometry(.011,.011,.14,12),wh,.1,.3,0,0,0,-1.1);
  const sh=grp(g,.165,.32,0);sh.rotation.z=.45;
  add(sh,new T.SphereGeometry(.09,28,14,0,PI*2,0,PI/2),yl,0,0,0,PI);
  shadeIn=add(sh,new T.SphereGeometry(.086,28,14,0,PI*2,0,PI/2),G(M(0xfff3c4,{side:T.BackSide,emissive:0xffcf6e,emissiveIntensity:0,roughness:.5})),0,0,0,PI);
  add(sh,new T.CylinderGeometry(.018,.018,.03,12),yl,0,.01,0);
  bulb=add(sh,new T.SphereGeometry(.032,16,12),G(M(0xfff8e0,{emissive:0xffd27a,emissiveIntensity:0,roughness:.3})),0,-.03,0);
  cone=L1(add(sh,new T.ConeGeometry(.26,.5,28,1,true),new T.MeshBasicMaterial({color:0xffe3a0,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}),0,-.28,0));
  cone.visible=false;
  plight=new T.PointLight(0xffd59a,0,1.7,1.8);plight.position.set(DX-.54+.22,DT+.2,-1.22);R.add(plight);
}
/* 노트북 */
let lid,scr;
{
  const g=part('laptop',DX-.01,DT,-1.25),body=M(0xdcd3f7,{roughness:.35,metalness:.1});
  add(g,rbox(.44,.022,.3,.01),body,0,.011,0);
  flat(add(g,new T.PlaneGeometry(.38,.13),M(0xffffff,{map:keyT,roughness:.6}),0,.0225,-.045,-PI/2));
  flat(add(g,rbox(.12,.004,.07,.002),M(0xe9e3fb,{roughness:.3}),0,.023,.09));
  lid=grp(g,0,.024,-.145);
  add(lid,rbox(.44,.29,.014,.01),body,0,.145,-.007);
  flat(add(lid,new T.PlaneGeometry(.12,.12),M(0xffffff,{map:lidT,roughness:.5,transparent:true}),0,.155,-.0145,0,PI));
  scr=flat(add(lid,new T.PlaneGeometry(.4,.255),G(M(0x2e2a3a,{emissive:0xffffff,emissiveMap:lapT,emissiveIntensity:0,roughness:.25})),0,.15,.0006));
  lid.rotation.x=PI/2;
}
/* 스마트폰 + 충전 거치대 */
let phone,sLed;
{
  const g=part('phone',DX+.43,DT,-1.44),wh=M(0xffffff,{roughness:.35});
  add(g,rbox(.13,.022,.13,.008),wh,0,.011,0);
  add(g,rbox(.12,.03,.016,.006),wh,0,.035,.05);
  add(g,rbox(.11,.17,.02,.01),wh,0,.115,-.018,-.3);
  sLed=add(g,rbox(.06,.008,.004,.002),G(M(0xd8f7e8,{emissive:0x3ee08f,emissiveIntensity:0,roughness:.3})),0,.035,.059);
  phone=grp(g,-.15,.009,.03);phone.scale.setScalar(1.15);
  add(phone,rbox(.105,.205,.016,.014),M(0xffb3c6,{roughness:.4}),0,0,0);
  add(phone,new T.CircleGeometry(.009,12),M(0x4a3b52),-.03,.08,-.0085,0,PI);
  flat(add(phone,new T.PlaneGeometry(.092,.184),G(M(0x2e2a3a,{emissive:0xffffff,emissiveMap:phT,emissiveIntensity:1,roughness:.25})),0,0,.0085));
  phone.rotation.set(-PI/2,0,.25);
}

/* 창문 + 블라인드 */
const WY=1.74;
let slats=[],bRail;
{
  const g=part('blind',DX,WY,-1.6),wf=M(0xffffff,{roughness:.4});
  flat(add(g,new T.PlaneGeometry(.86,.8),new T.MeshBasicMaterial({map:skyT}),0,0,.004));
  add(g,rbox(1.0,.06,.05,.02),wf,0,.43,.025);add(g,rbox(1.0,.06,.05,.02),wf,0,-.43,.025);
  add(g,rbox(.06,.92,.05,.02),wf,-.47,0,.025);add(g,rbox(.06,.92,.05,.02),wf,.47,0,.025);
  add(g,rbox(.025,.82,.03,.01),wf,0,0,.015);
  add(g,rbox(1.06,.035,.15,.014),M(0xf7dcb8,{roughness:.55}),0,-.47,.07);
  add(g,rbox(1.0,.055,.07,.02),M(0xfffaf2,{roughness:.4}),0,.47,.085);
  const sg=new T.BoxGeometry(.95,.01,.055),sm2=M(0xfffaf2,{roughness:.5});
  for(let i=0;i<14;i++)slats.push(add(g,sg,sm2,0,.4,.085));
  bRail=add(g,rbox(.97,.024,.06,.01),M(0xffe3ec,{roughness:.4}),0,0,.085);
  add(g,new T.CylinderGeometry(.003,.003,.5,6),M(0xffffff),.44,.2,.12);
  add(g,new T.SphereGeometry(.016,12,10),M(0xff9fb7,{roughness:.35}),.44,-.06,.12);
  parts.blind.driven=true;
}
plant(R,DX+.36,WY-.45,-1.52,1,0xffb3c6);

/* 옷장 */
let doorL,doorR;
const WX=1.57,WZ=-1.3;
{
  const g=part('closet',WX,0,WZ),wh=M(0xfdfcff,{roughness:.4}),inn=M(0xf1ebff,{roughness:.75});
  add(g,new T.BoxGeometry(.94,1.9,.02),inn,0,1.05,-.27);
  add(g,rbox(.035,1.96,.56,.012),wh,-.475,1.06,0);add(g,rbox(.035,1.96,.56,.012),wh,.475,1.06,0);
  add(g,rbox(1.02,.05,.6,.02),wh,0,2.06,0);
  add(g,rbox(.94,.03,.54,.01),wh,0,.125,0);
  add(g,rbox(.94,.11,.5,.02),M(0xe7e0fb,{roughness:.6}),0,.055,-.01);
  add(g,rbox(.92,.025,.52,.01),wh,0,1.74,0);
  add(g,new T.CylinderGeometry(.011,.011,.92,12),mChr,0,1.63,0,0,0,PI/2);
  [[-.3,PINK,1],[-.1,MINT,1],[.1,0xffe08a,1.35],[.3,LAV,1]].forEach((c,i)=>{
    const h=grp(g,c[0],1.62,0);h.rotation.y=.8;
    add(h,new T.CylinderGeometry(.003,.003,.03,6),mChr,0,0,0);
    const m=add(h,tee,M(c[1],{roughness:.85}),0,-.02,0);m.scale.set(.85,.85*c[2],1);
  });
  [[0xffb3c6,0],[0xa8dcff,.065],[0xffffff,.13]].forEach(c=>add(g,rbox(.3,.06,.3,.025),M(c[0],{roughness:.9}),-.22,1.785+c[1],0));
  add(g,new T.CylinderGeometry(.11,.11,.14,24),M(0xffc48a,{roughness:.6}),.24,1.82,0);
  add(g,new T.CylinderGeometry(.115,.115,.03,24),M(0xffffff,{roughness:.5}),.24,1.895,0);
  add(g,rbox(.42,.26,.44,.03),M(0xc9b8ff,{roughness:.6}),-.22,.27,0);
  add(g,rbox(.42,.26,.44,.03),M(0xa8e6d2,{roughness:.6}),.22,.27,0);
  const door=(sx)=>{
    const d=grp(g,sx*.49,0,.28),pm=M(0xffe1ea,{roughness:.5}),x=-sx*.2425;
    add(d,rbox(.485,1.88,.03,.015),wh,x,1.07,.015);
    add(d,rbox(.37,.74,.012,.012),pm,x,1.53,.032);add(d,rbox(.37,.74,.012,.012),pm,x,.62,.032);
    add(d,new T.SphereGeometry(.03,14,12),M(YEL,{roughness:.3}),-sx*.43,1.07,.05);
    return d;
  };
  doorL=door(-1);doorR=door(1);
}

/* 책장 (오른쪽 벽) */
let book,bkA,bkB;
const SX=1.92;
{
  const g=part('bookshelf',SX,0,0),wh=M(0xffffff,{roughness:.45});
  add(g,new T.BoxGeometry(.02,1.12,.82),M(0xffe7ef,{roughness:.7}),.15,.56,0);
  add(g,rbox(.32,1.14,.035,.012),wh,0,.57,-.41);add(g,rbox(.32,1.14,.035,.012),wh,0,.57,.41);
  [.015,.38,.745,1.125].forEach(y=>add(g,rbox(.32,.03,.84,.012),wh,0,y,0));
  let sd=11;const sr=()=>(sd=(sd*9301+49297)%233280)/233280;
  const cols=[PINK,MINT,YEL,SKY,LAV,PEACH,CORAL,0xffffff].map(c=>M(c,{roughness:.55}));
  const row=(y,z0,z1,maxH)=>{let z=z0;while(z<z1){const w=.035+sr()*.025,h=Math.min(maxH,.2+sr()*.1),d=.19+sr()*.04;if(z+w>z1)break;add(g,rbox(d,h,w,.008),cols[Math.floor(sr()*cols.length)],-.14+d/2,y+h/2,z+w/2);z+=w+.003}};
  row(.03,-.38,.38,.32);
  row(.395,-.38,-.04,.31);row(.395,.075,.38,.31);
  row(.76,-.38,.08,.33);
  plant(g,-.02,.76,.22,1.3,0xa8e6d2);
  /* 꺼내 읽는 책 */
  book=grp(g,-.14,.395+.14,.017);
  const cv1=M(0xff8fab,{roughness:.5}),pg=M(0xfffdf8,{roughness:.8});
  add(book,rbox(.014,.28,.05,.006),cv1,0,0,0);
  const half=(s,tx)=>{const h=grp(book);add(h,rbox(.2,.28,.007,.003),cv1,.1,0,s*.0215);add(h,rbox(.19,.27,.018,.003),pg,.1,0,s*.009);
    flat(add(h,new T.PlaneGeometry(.17,.25),M(0xffffff,{map:tx,roughness:.8}),.1,0,s*-.0006,0,s>0?PI:0));return h};
  bkA=half(1,bookR);bkB=half(-1,bookL);
  /* 책장 위 소품 */
  add(g,rbox(.03,.14,.11,.01),M(0xffd66e,{roughness:.4}),-.02,1.21,-.22,0,0,0);
  flat(add(g,new T.PlaneGeometry(.08,.1),M(0xffffff,{map:skyT,roughness:.6}),-.036,1.215,-.22,0,-PI/2));
  add(g,rbox(.2,.04,.26,.01),M(LAV,{roughness:.55}),0,1.16,-.04);add(g,rbox(.18,.035,.23,.01),M(0xffe08a,{roughness:.55}),0,1.197,-.04);
}
/* 코르크 보드 (오른쪽 벽) */
const cork=grp(R);
{
  const R=cork;
  add(R,rbox(.03,.56,.74,.02),M(0xffffff,{roughness:.4}),2.085,1.66,0);
  flat(add(R,new T.PlaneGeometry(.68,.5),M(0xffffff,{map:corkT,roughness:.9}),2.068,1.66,0,0,-PI/2));
  const note=(y,z,w,h,c,rz)=>flat(add(R,new T.PlaneGeometry(w,h),M(c,{roughness:.8}),2.064,y,z,0,-PI/2,rz));
  note(1.76,-.22,.13,.13,0xffe08a,.1);note(1.58,-.06,.12,.12,0xffb3c6,-.12);note(1.74,.13,.14,.16,0xffffff,.06);
  note(1.75,.13,.11,.1,0xa8dcff,.06);note(1.52,.22,.12,.12,0xa8e6d2,.15);
  [[1.82,-.22,0xff6f91],[1.64,-.06,0x7cc4ff],[1.82,.13,0xffd23f],[1.58,.22,0xff6f91]].forEach(p=>add(R,new T.SphereGeometry(.012,10,8),M(p[2],{roughness:.35}),2.06,p[0],p[1]));
}
/* 침대 위 꼬마전구 */
{
  const cu=new T.CatmullRomCurve3([[-2.06,1.74],[-1.8,1.6],[-1.5,1.7],[-1.2,1.6],[-.95,1.74]].map(p=>new T.Vector3(p[0],p[1],-1.585)));
  flat(add(R,new T.TubeGeometry(cu,40,.004,6),M(0xffffff)));
  const bc=[YEL,PINK,MINT,SKY,LAV,PEACH,YEL,PINK];
  for(let i=0;i<8;i++){const p=cu.getPoint((i+.5)/8);add(R,new T.SphereGeometry(.022,12,10),M(bc[i],{emissive:bc[i],emissiveIntensity:.55,roughness:.3}),p.x,p.y-.022,p.z+.01)}
}

/* 상태와 동작 */
const st={fut:0,futA:PI,sleepT:-9,zN:0,al:0,ringAt:0,ringT:0,ringNext:0,mA:.6,mTgt:.6,aA:2.4,aTgt:2.4,
  lamp:0,lampL:0,lap:0,lapA:0,chg:0,chgA:0,bat:.12,scr:1,drainT:-9,phKey:-1,
  cl:0,clA:0,shT:-9,spinT:-9,shC:0,shSwap:1,bk:0,bkA:0,wrT:-9,wrN:0,wrX:0,wrRow:0,wrMode:0,wrH:0,
  blT:.35,blL:.35,blM:0,hum:0,mistT:0};

function act(k,t){
  let id=null;
  switch(k){
    case 'futon':st.fut^=1;id=st.fut?'futon_kakeru':'futon_deru';burst('lowpass',900,260,.5,.14);return{k,id,still:true};
    case 'bed':st.sleepT=t;st.zN=0;[523,440,392].forEach((f,i)=>tone(f,i*.28,.5,'sine',.09));return{k,id:'neru',still:true};
    case 'plush':anim(k,'squash',.6);id='daku';puff(at(k,0,.3,.05),6,TEX.heart,new T.Vector3(0,.25,0),.07,1.3,.3);tone(880,0,.12,'sine',.1);tone(1175,.1,.18,'sine',.1);break;
    case 'alarm':
      if(st.al===0){st.al=1;st.ringAt=t+2.3;st.aTgt+=PI*1.5+Math.random();anim(k,'nod',.4);id='mezamashi_kakeru';tone(2200,0,.03,'square',.05);tone(2200,.12,.03,'square',.05);tone(1600,.24,.04,'square',.05)}
      else if(st.al===1){st.al=2;st.ringT=t;st.ringNext=t;id='mezamashi_naru'}
      else{st.al=0;anim(k,'press',.35);id='mezamashi_tomeru';tone(1200,0,.05,'square',.05)}
      break;
    case 'lamp':st.lamp^=1;id=st.lamp?'stand_tsukeru':'stand_kesu';tone(st.lamp?1900:1500,0,.04,'square',.06);break;
    case 'laptop':st.lap^=1;
      if(st.lap){id='dengen_ireru';[523,659,784,1047].forEach((f,i)=>tone(f,.45+i*.11,.35,'sine',.08))}
      else{id='dengen_kiru';[784,523].forEach((f,i)=>tone(f,i*.12,.25,'sine',.07))}
      break;
    case 'phone':st.chg^=1;
      if(st.chg){id='juuden';st.scr=1;blip(2,.25,700);blip(5,.35,700)}
      else{id='juuden_kireru';st.drainT=t;st.scr=1}
      break;
    case 'closet':st.cl^=1;id=st.cl?'closet_akeru':'closet_shimeru';burst('bandpass',420,240,.4,.1);blip(0,st.cl?0:.25,240);
      if(st.cl)sparkle(at(k,0,1.2,.1),8,.5);return{k,id,still:true};
    case 'hanger':id=cyc(k,['fuku_kakeru','kigaeru']);anim(k,'wig',1);
      if(id==='fuku_kakeru'){st.shT=t;burst('bandpass',1500,700,.25,.08)}
      else{st.spinT=t;st.shSwap=0;burst('highpass',2400,1500,.5,.08)}
      break;
    case 'bookshelf':st.bk^=1;id=st.bk?'hon_yomu':'hon_modosu';burst('bandpass',1300,600,.35,.09);return{k,id,still:true};
    case 'desk':id=cyc(k,['shukudai','nikki']);st.wrT=t;st.wrX=20;st.wrMode=id==='nikki'?1:0;
      if(st.wrN>=7){st.wrN=0;pgClear()}st.wrRow=st.wrN++;burst('highpass',5200,3600,1.2,.05);return{k,id,still:true};
    case 'blind':if(st.blT>.2){st.blT=0;id='blind_ageru'}else{st.blT=1;id='blind_sageru'}burst('bandpass',900,1700,.9,.07);for(let i=0;i<6;i++)blip(i,i*.1,900,'triangle');break;
    case 'humidifier':st.hum^=1;
      if(st.hum){id='kashitsuki';blip(2,0,620);blip(6,.12,620)}
      else{anim(k,'nod',.4);blip(4,0,520);blip(0,.12,520)}
      break;
  }
  return id;
}

function update(t,dt){
  const RMm=E.RM.matches,k5=1-Math.exp(-dt*5);
  /* 벽에 붙은 장식은 카메라가 그 벽 밖으로 나가면 숨긴다 */
  const c=E.camT,cx=c.tx+Math.sin(c.yaw)*Math.cos(c.pitch)*c.dist;
  cork.visible=cx<RW/2-.05;
  /* 이불 */
  st.futA=lerp(st.futA,st.fut?0:PI,1-Math.exp(-dt*4.5));flap.rotation.x=st.futA;
  /* 잠자기: Z 파티클 + 잠깐 어두워짐 */
  const sp=t-st.sleepT;let dim=0;
  if(sp<3.4){
    dim=Math.sin(PI*clamp(sp/3.4,0,1));dim=Math.min(1,dim*1.6)*.42;
    if(st.zN<5&&sp>st.zN*.5){st.zN++;spawn(TEX.z,at('bed',-.16+rnd(.1),.72,-1.3),new T.Vector3(.07+rnd(.04),.2,.06),.13+st.zN*.015,2.2,.4)}
  }
  pillow.scale.y=1-.22*Math.max(0,Math.sin(PI*clamp(sp/.7,0,1)));
  /* 블라인드 + 방 밝기 */
  const d=st.blT-st.blL;
  if(Math.abs(d)>.0005){st.blL+=Math.sign(d)*Math.min(Math.abs(d),dt*.75)}
  const L=st.blL,gap=.0125+(.86/14-.0125)*L;
  for(let i=0;i<14;i++){const s=slats[i];s.position.y=.43-(i+1)*gap;s.rotation.x=.4*L}
  bRail.position.y=.43-14*gap-.022;
  const op=1-L*.95;
  E.setLight((.52+.12*op)*(1-dim),(.36+.16*op)*(1-dim*.85));
  /* 스탠드 */
  st.lampL=lerp(st.lampL,st.lamp,1-Math.exp(-dt*9));
  bulb.material.emissiveIntensity=1.2*st.lampL;shadeIn.material.emissiveIntensity=.7*st.lampL;
  cone.visible=st.lampL>.02;cone.material.opacity=.11*st.lampL;plight.intensity=.45*st.lampL;
  /* 노트북 */
  st.lapA=lerp(st.lapA,st.lap,1-Math.exp(-dt*(st.lap?3.5:5)));
  lid.rotation.x=lerp(PI/2,-.28,st.lapA);
  scr.material.emissiveIntensity=st.lap?sm(.65,1,st.lapA/.97):0;
  /* 스마트폰 */
  st.chgA=lerp(st.chgA,st.chg,1-Math.exp(-dt*4));
  const e=st.chgA;
  phone.position.set(lerp(-.16,0,e),lerp(.01,.13,e)+.08*Math.sin(PI*e),lerp(.03,.004,e));
  phone.rotation.set(lerp(-PI/2,-.3,e),0,lerp(.25,0,e));
  let red=0;
  if(st.chg){st.bat=Math.min(1,st.bat+dt*.22)}
  else if(t-st.drainT<4){st.bat=Math.max(0,st.bat-dt*.9);if(st.bat<=0){red=Math.floor((t-st.drainT)*3)%2===0?1:0;if(t-st.drainT>2.6)st.scr=0}}
  sLed.material.emissiveIntensity=st.chg?.7+.3*Math.sin(t*4):0;
  const key=st.scr*1e6+Math.round(st.bat*100)*1e3+st.chg*10+(red||(st.bat<.2&&!st.chg?2:0));
  if(key!==st.phKey){st.phKey=key;phDraw(st.scr,st.bat,st.chg,st.bat<=0?red:st.bat<.2&&!st.chg)}
  /* 옷장 */
  st.clA=lerp(st.clA,st.cl,1-Math.exp(-dt*4));
  doorL.rotation.y=-1.45*st.clA;doorR.rotation.y=1.45*st.clA;
  /* 옷걸이 */
  const hp=(t-st.shT)/.7;
  shirtG.position.y=-.1+(hp<1?.22*Math.pow(1-hp,2)*Math.abs(Math.cos(hp*PI*1.5)):0);
  shirtG.scale.setScalar(hp<1?.7+.3*sm(0,.5,hp):1);
  const sq=(t-st.spinT)/.9;
  if(sq<1){shirtG.rotation.y=PI*2*(1-Math.pow(1-sq,3));if(sq>.35&&!st.shSwap){st.shSwap=1;st.shC=(st.shC+1)%SHIRTS.length;shirt.material.color.setHex(SHIRTS[st.shC]);sparkle(at('hanger',0,-.3,.05),6,.2)}}
  else shirtG.rotation.y=0;
  /* 책 */
  st.bkA=clamp(st.bkA+(st.bk?dt:-dt)*1.1,0,1);
  const b=st.bkA,a1=sm(0,.4,b),a2=sm(.35,1,b);
  book.position.set(-.14-.26*a1-.3*a2,.535+.36*a2,.017+.12*a2);
  book.rotation.y=-2.2*a2;book.rotation.x=-.18*a2;
  const ph=1.2*sm(.6,1,b);bkA.rotation.y=-ph;bkB.rotation.y=ph;
  if(st.bk&&b>.95&&!RMm&&Math.random()<dt*2.5)sparkle(at('bookshelf',-.62,.98,.15),1,.2);
  /* 책상: 연필로 쓰기 */
  const wp=(t-st.wrT)/1.3;
  if(wp<1){
    const tx=20+wp*88,ry=26+st.wrRow*20;
    pgX.strokeStyle=st.wrMode?'#e0708f':'#6b5b7a';pgX.lineWidth=2.4;pgX.lineCap='round';pgX.beginPath();
    pgX.moveTo(st.wrX,ry+3.5*Math.sin(st.wrX*.5));
    for(let xx=st.wrX;xx<=tx;xx+=1.5)pgX.lineTo(xx,ry+3.5*Math.sin(xx*.5)+(xx%9<4?-1.5:1));
    pgX.stroke();st.wrX=tx;pgT.needsUpdate=true;
    if(wp>.95&&st.wrMode&&!st.wrH){st.wrH=1;heart(pgX,116,ry,5,'#ff8fab');pgT.needsUpdate=true}
    const py=ry+3.5*Math.sin(tx*.5);
    pen.position.set(.1+(tx/128-.5)*.18,.03,(py/176-.5)*.24);
    pen.rotation.set(.05*Math.sin(t*40),.45,-.5+.08*Math.sin(t*28));
    if(Math.random()<dt*6)sparkle(at('desk',.31+pen.position.x,DT+.1,.13+pen.position.z),1,.08);
  }else{
    st.wrH=0;
    pen.position.x=lerp(pen.position.x,.02,k5);pen.position.y=lerp(pen.position.y,.031,k5);pen.position.z=lerp(pen.position.z,.07,k5);
    pen.rotation.x=lerp(pen.rotation.x,0,k5);pen.rotation.y=lerp(pen.rotation.y,.45,k5);pen.rotation.z=lerp(pen.rotation.z,-PI/2,k5);
  }
  /* 가습기 */
  hLed.material.emissiveIntensity=st.hum?.9:0;
  st.mistT+=dt;
  if(st.hum&&!RMm&&st.mistT>.08){st.mistT=0;spawn(TEX.soft,at('humidifier',rnd(.01),.24,rnd(.01)),new T.Vector3(rnd(.05),.14+Math.random()*.06,rnd(.04)+.02),.09,2.6,2.6)}
  /* 알람 */
  st.mTgt+=dt*.02;st.mA=lerp(st.mA,st.mTgt,1-Math.exp(-dt*6));st.aA=lerp(st.aA,st.aTgt,1-Math.exp(-dt*3));
  mHand.rotation.z=-st.mA*12;hHand.rotation.z=-st.mA;aHand.rotation.z=-st.aA;
  if(st.al===1&&t>=st.ringAt){st.al=2;st.ringT=t;st.ringNext=t;E.say('alarm','mezamashi_naru')}
  if(st.al===2){
    if(t>=st.ringNext){st.ringNext=t+.8;anim('alarm','ring',.75);for(let i=0;i<4;i++)tone(1760,i*.11,.06,'square',.05);if(!RMm)puff(at('alarm',0,.24,0),2,TEX.note,new T.Vector3(0,.3,0),.06,1,.2)}
    hammer.rotation.z=.6*Math.sin(t*55);
    if(t-st.ringT>9)st.al=0;
  }else hammer.rotation.z=0;
}

return{act,update,
  fix:{bed:[BX-.16,1.16,-1.5],desk:[DX+.33,.84,-1.0],laptop:[DX-.12,1.12,-1.4],plush:[-1.2,.9,-1.34],alarm:[NX-.12,.86,-1.36],humidifier:[NX+.14,1.0,-1.41],bookshelf:[SX-.05,1.3,.12]}};
}
});
