/* 주방 (キッチン) */
HOUSE.add({
id:'kitchen',
name:['キッチン','주방'],
cam:{yaw:-.22,pitch:.28,tx:.25,ty:.95,tz:-.7},
fit:2.4,
bounds:{x:[-1.8,1.8],y:[.15,2],z:[-1.45,.9]},
/* 문장: [일본어(칩은 띄어쓰기, 한자{읽기}), ます형 마지막 칩, 한국어, 팁] */
PH:{
 reizouko_akeru:['冷蔵庫{れいぞうこ} を 開{あ}ける','開{あ}けます','냉장고를 열다'],
 reizouko_shimeru:['冷蔵庫{れいぞうこ} を 閉{し}める','閉{し}めます','냉장고를 닫다'],
 hi_tsukeru:['火{ひ} を つける','つけます','불을 켜다',"가스불을 '켜다'는 火{ひ}をつける. 가스레인지는 コンロ."],
 hi_kesu:['火{ひ} を 消{け}す','消{け}します','불을 끄다'],
 wakasu:['お湯{ゆ} を 沸{わ}かす','沸{わ}かします','물을 끓이다',"물을 '끓이다'는 沸{わ}かす. 음식을 끓일 땐 煮{に}る."],
 waku:['お湯{ゆ} が 沸{わ}く','沸{わ}きます','물이 끓다',"沸{わ}かす(끓이다)와 沸{わ}く(끓다)를 짝으로 외워요."],
 yaku:['卵{たまご} を 焼{や}く','焼{や}きます','계란을 부치다',"계란 프라이는 目玉焼{めだまや}き."],
 kiru:['野菜{やさい} を 切{き}る','切{き}ります','야채를 썰다',"썰다·자르다 모두 切{き}る."],
 atatameru:['レンジ で 温{あたた}める','温{あたた}めます','전자레인지에 데우다',"'전자레인지에'라도 일본어는 で. 회화에서는 チンする라고도 해요."],
 taku:['ご飯{はん} を 炊{た}く','炊{た}きます','밥을 하다',"밥을 '하다/짓다'는 炊{た}く."],
 sara_arau:['お皿{さら} を 洗{あら}う','洗{あら}います','설거지하다',"'설거지하다'는 お皿{さら}を洗{あら}う 또는 洗{あら}い物{もの}をする."],
 sara_shimau:['お皿{さら} を 食器棚{しょっきだな} に しまう','しまいます','접시를 그릇장에 넣다'],
 gomi_suteru:['ゴミ を 捨{す}てる','捨{す}てます','쓰레기를 버리다'],
 bunbetsu:['ゴミ を 分別{ぶんべつ}する','分別{ぶんべつ}します','분리수거하다',"분리수거는 分別{ぶんべつ}. 일본은 요일마다 버리는 쓰레기가 달라요."],
 kankisen:['換気扇{かんきせん} を 回{まわ}す','回{まわ}します','환풍기를 돌리다',"つける도 써요."],
 apron:['エプロン を する','します','앞치마를 하다',"앞치마·넥타이·목걸이처럼 두르는 건 する."],
 shio:['塩{しお} を かける','かけます','소금을 뿌리다',"소금·소스를 '뿌리다'는 かける."]
},
/* 물건 이름: [일본어, 한국어, 팁] */
W:{
 fridge:['冷蔵庫{れいぞうこ}','냉장고'],
 stove:['コンロ','가스레인지','가스레인지는 コンロ. 電子{でんし}レンジ는 전자레인지예요.'],
 pot:['鍋{なべ}','냄비'],pan:['フライパン','프라이팬'],
 knife:['包丁{ほうちょう}','칼','도마는 まな板{いた}.'],
 microwave:['電子{でんし}レンジ','전자레인지'],ricecooker:['炊飯器{すいはんき}','밥솥'],
 sink:['流{なが}し','싱크대','シンク라고도 해요.'],cupboard:['食器棚{しょっきだな}','그릇장'],
 trash:['ゴミ箱{ばこ}','쓰레기통'],hood:['換気扇{かんきせん}','환풍기'],apron:['エプロン','앞치마'],salt:['塩{しお}','소금']
},
make(E){
const {T,PI,M,rbox,V2,add,grp,L1,flat,part,parts,cv,C,MAT,TEX,rnd,lerp,clamp,at}=E,R=E.root;
const {MINT,YEL,SKY,PEACH}=C,mChr=MAT.chr,streamM=MAT.stream;
const TOP=.86,LH=1.35;
const {bubbles,sparkle,splash,spawn,cyc,anim,burst,blip,tone}=E;
const V=(x,y,z)=>new T.Vector3(x,y,z);
const glow=m=>{m.userData.glow=true;return m};
const S=(r,a,b)=>new T.SphereGeometry(r,a||14,b||10),Cy=(t,b,h,n,open)=>new T.CylinderGeometry(t,b,h,n||16,1,!!open),Bx=(w,h,d)=>new T.BoxGeometry(w,h,d);

/* 합치기: 움직이지 않는 조각들을 메시 하나로 (정점 색) */
const mx=(x,y,z,rx,ry,rz,s)=>new T.Matrix4().compose(V(x||0,y||0,z||0),new T.Quaternion().setFromEuler(new T.Euler(rx||0,ry||0,rz||0)),s==null?V(1,1,1):typeof s==='number'?V(s,s,s):V(s[0],s[1],s[2]));
function mergeG(L){
  let n=0;const cols=L.some(e=>e[2]!=null),c=new T.Color();
  const gs=L.map(e=>{const q=e[0].index?e[0].toNonIndexed():e[0].clone();q.applyMatrix4(e[1]);n+=q.attributes.position.count;return q});
  const pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2),col=cols?new Float32Array(n*3):null;
  let o=0;
  gs.forEach((q,i)=>{const k=q.attributes.position.count;pos.set(q.attributes.position.array,o*3);nor.set(q.attributes.normal.array,o*3);if(q.attributes.uv)uv.set(q.attributes.uv.array,o*2);
    if(col){c.setHex(L[i][2]==null?0xffffff:L[i][2]);for(let j=o;j<o+k;j++){col[j*3]=c.r;col[j*3+1]=c.g;col[j*3+2]=c.b}}
    o+=k;q.dispose()});
  const r=new T.BufferGeometry();r.setAttribute('position',new T.BufferAttribute(pos,3));r.setAttribute('normal',new T.BufferAttribute(nor,3));r.setAttribute('uv',new T.BufferAttribute(uv,2));
  if(col)r.setAttribute('color',new T.BufferAttribute(col,3));return r;
}
const batch=()=>{const L=[],f=(geo,c,x,y,z,rx,ry,rz,s)=>{L.push([geo,mx(x,y,z,rx,ry,rz,s),c]);return f};f.geo=()=>mergeG(L);return f};
const vc=o=>M(0xffffff,Object.assign({vertexColors:true,roughness:.4},o));
function mplant(par,x,y,z,s,pot){
  const b=batch();b(Cy(.05,.038,.07,20),pot,0,.035,0);
  [[0,.1,0,.045],[.03,.085,.02,.035],[-.03,.088,-.01,.035],[0,.13,.01,.03]].forEach(a=>b(S(a[3],14,12),0x7fd69b,a[0],a[1],a[2]));
  const m=add(par,b.geo(),vc({roughness:.55}),x,y,z);m.scale.setScalar(s||1);return m;
}

/* 텍스처 */
const rr=(x,X,Y,w,h,r)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()};
const subway=(w,h)=>E.rep(cv(256,128,(x,W2,H2)=>{
  x.fillStyle='#dbe6ea';x.fillRect(0,0,W2,H2);const tw=64,th=32;
  for(let r=0;r<4;r++){const o=r%2?tw/2:0;for(let c=-1;c<5;c++){const X=c*tw+o+2.5,Y=r*th+2.5,ww=tw-5,hh=th-5;
    x.fillStyle='#ffffff';rr(x,X,Y,ww,hh,6);x.fill();
    const g=x.createLinearGradient(0,Y,0,Y+hh);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(196,214,224,.3)');x.fillStyle=g;rr(x,X,Y,ww,hh,6);x.fill();
    x.fillStyle='rgba(255,255,255,.95)';x.fillRect(X+6,Y+4,ww*.38,2.5)}}
}),w/.72,h/.36);
const skyT=cv(128,96,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9fd8ff');g.addColorStop(1,'#e8f7ff');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#fff';[[28,30,12],[42,26,11],[56,32,9],[90,58,10],[103,54,12]].forEach(c=>{x.beginPath();x.arc(c[0],c[1],c[2],0,7);x.fill()})});
const ginghamT=E.rep(cv(64,64,(x,w)=>{x.fillStyle='#fff';x.fillRect(0,0,w,w);x.fillStyle='rgba(255,150,180,.45)';x.fillRect(0,0,w/2,w);x.fillRect(0,0,w,w/2)}),6,3);
const riceT=cv(128,128,(x,w)=>{x.fillStyle='#fbf6ea';x.fillRect(0,0,w,w);for(let i=0;i<260;i++){const px=Math.random()*w,py=Math.random()*w;x.fillStyle='rgba(225,215,195,.6)';x.beginPath();x.ellipse(px+1,py+1.5,5,2.6,i,0,7);x.fill();x.fillStyle='#ffffff';x.beginPath();x.ellipse(px,py,5,2.6,i,0,7);x.fill()}});
const matT=cv(256,96,(x,w,h)=>{x.fillStyle='#ffd3df';rr(x,6,6,w-12,h-12,18);x.fill();x.save();rr(x,6,6,w-12,h-12,18);x.clip();x.fillStyle='#fff3f6';for(let i=0;i<w;i+=32)x.fillRect(i+8,0,14,h);x.restore();x.strokeStyle='#ff9fb7';x.lineWidth=4;x.setLineDash([8,6]);rr(x,14,14,w-28,h-28,12);x.stroke()});
const noteT=cv(64,80,(x,w,h)=>{x.fillStyle='#fffdf4';x.fillRect(0,0,w,h);x.strokeStyle='#ffb3c6';x.lineWidth=3;for(let i=0;i<4;i++){x.beginPath();x.moveTo(10,24+i*13);x.lineTo(i===3?34:54,24+i*13);x.stroke()}x.fillStyle='#a8e6d2';x.beginPath();x.arc(32,10,6,0,7);x.fill()});
const dispC=document.createElement('canvas');dispC.width=128;dispC.height=56;
const dispT=new T.CanvasTexture(dispC);let dispV='';
const disp=v=>{if(v===dispV)return;dispV=v;const x=dispC.getContext('2d');x.fillStyle='#4a3b52';x.fillRect(0,0,128,56);x.fillStyle='#ffd0de';x.font='bold 36px ui-monospace,Menlo,monospace';x.textAlign='center';x.textBaseline='middle';x.fillText(v,64,30);dispT.needsUpdate=true};disp('12:00');

/* 방: 아래는 흰 지하철 타일, 위는 버터색 물방울 벽지 */
E.shell({w:4.2,d:3.2,h:2.6,lowH:LH,
  low:{t:'tile',bg:'#ffffff',gr:'#dbe6ea',size:.6,em:0x4a4a4a},
  up:{t:'dots',bg:'#ffeeb0',dot:'#ffffff',size:.34,em:0x2c2c2c},
  trim:0xa8e6d2,
  floor:{t:'wood',bg:'#f7e1c0',c2:'#f2d8b3',size:1.1,em:0x262626},
  base:0xe8c8d6});
R.children.forEach(m=>{if(m.isMesh&&m.geometry.type==='PlaneGeometry'&&m.geometry.parameters.height===LH&&Math.abs(m.position.y-LH/2)<1e-4){
  const tx=subway(m.geometry.parameters.width,LH);if(m.material.map)m.material.map.dispose();m.material.map=tx;m.material.emissiveMap=tx;m.material.needsUpdate=true}});
flat(add(R,new T.PlaneGeometry(1.25,.45),M(0xffffff,{map:matT,transparent:true,roughness:1}),-.45,.004,-.66,-PI/2));

/* 공용 재질 */
const cab=M(0xa8e6d2,{roughness:.5}),door=M(0xc2f1e2,{roughness:.42}),topM=M(0xffffff,{roughness:.22,envMap:E.envTex,envMapIntensity:.25}),
  knobM=M(0xff9fb7,{roughness:.35}),kickM=M(0x8fd3bf,{roughness:.6}),
  steel=M(0xe4eaee,{metalness:.55,roughness:.3,envMap:E.envTex}),plum=M(0x5f5468,{roughness:.5});
const plateGeo=(()=>{const b=batch();b(Cy(.1,.07,.016,28),0xffffff);b(new T.TorusGeometry(.094,.006,6,28),0xff9fb7,0,.008,0,PI/2);return b.geo()})(),plateMat=vc({roughness:.3});

/* 싱크대 수납장 (ㄱ자) */
add(R,Bx(.71,.74,.56),cab,-1.725,.45,-1.3);add(R,Bx(.54,.58,.56),cab,-1.1,.37,-1.3);add(R,Bx(2.11,.74,.56),cab,.225,.45,-1.3);add(R,Bx(.54,.1,.03),cab,-1.1,.77,-1.035);
add(R,Bx(3.36,.08,.5),kickM,-.4,.04,-1.33);
add(R,Bx(.56,.74,.8),cab,-1.8,.45,-.62);add(R,Bx(.5,.08,.8),kickM,-1.83,.04,-.62);
{
  const d=batch(),k=batch(),tp=batch();
  [[-1.5,-1.1,-1.14],[-1.1,-.7,-1.06],[-.7,-.32,-.36],[-.32,.06,-.28],[.7,1.28,.74]].forEach(a=>{d(rbox(a[1]-a[0]-.02,.68,.03,.025),null,(a[0]+a[1])/2,.46,-1.005);k(S(.024,16,12),null,a[2],.72,-.98)});
  [[-1.0,-.61,-.65],[-.61,-.22,-.57]].forEach(a=>{d(rbox(.03,.68,a[1]-a[0]-.02,.025),null,-1.505,.46,(a[0]+a[1])/2);k(S(.024,16,12),null,-1.48,.72,a[2])});
  d(rbox(.62,.5,.03,.025),null,.38,.36,-1.005);k(rbox(.2,.026,.024,.01),null,.38,.54,-.985);
  add(R,d.geo(),door);add(R,k.geo(),knobM);
  tp(rbox(.75,.04,.63,.012),null,-1.725,.84,-1.285);tp(rbox(2.14,.04,.63,.012),null,.22,.84,-1.285);
  tp(Bx(.5,.04,.15),null,-1.1,.84,-1.525);tp(Bx(.5,.04,.15),null,-1.1,.84,-1.045);tp(rbox(.63,.04,.79,.012),null,-1.785,.84,-.575);
  add(R,tp.geo(),topM);
}

/* 싱크대 */
const SKX=-1.1,SKZ=-1.285;
let sinkWater,sinkStream,sinkLever,foamG;const dirty=[];
{
  const g=part('sink',SKX,TOP,SKZ),b=batch();
  b(Bx(.5,.012,.33),null,0,-.16,0);b(Bx(.5,.16,.012),null,0,-.08,-.165);b(Bx(.5,.16,.012),null,0,-.08,.165);b(Bx(.012,.16,.33),null,-.25,-.08,0);b(Bx(.012,.16,.33),null,.25,-.08,0);
  b(Bx(.56,.008,.03),null,0,.003,-.18);b(Bx(.56,.008,.03),null,0,.003,.18);b(Bx(.03,.008,.33),null,-.265,.003,0);b(Bx(.03,.008,.33),null,.265,.003,0);
  add(g,b.geo(),steel);
  add(g,new T.CircleGeometry(.032,20),mChr,.12,-.153,.06,-PI/2);
  dirty.push(add(g,plateGeo,plateMat,-.06,-.085,-.1,1.15,0,.12),add(g,plateGeo,plateMat,.07,-.095,-.085,1.0,0,-.18));
  {const m=batch();m(Cy(.035,.032,.08,20),null,0,.04,0);m(new T.TorusGeometry(.022,.007,8,16),null,.04,.04,0);dirty.push(add(g,m.geo(),M(PEACH,{roughness:.35}),-.16,-.155,.06,0,0,.35))}
  dirty.forEach(p=>{p.userData.rz=p.rotation.z});
  sinkWater=L1(add(g,Bx(.488,1,.318),E.waterM(),0,-.154,0));sinkWater.visible=false;
  {const f=batch();[[-.08,.03,.02,.045],[0,.05,-.03,.04],[.07,.02,.03,.05],[-.14,0,-.05,.035],[.13,.04,-.06,.035],[.04,.06,.06,.03]].forEach(a=>f(S(a[3],12,10),null,a[0],a[1],a[2]));
   foamG=L1(add(g,f.geo(),M(0xffffff,{roughness:.9,transparent:true,opacity:.92}),0,-.09,0));foamG.visible=false}
  const fc=grp(g,0,0,-.245);
  {const f=batch();f(Cy(.03,.034,.03,20),null,0,.015,0);f(Cy(.018,.02,.3,20),null,0,.16,0);f(new T.TorusGeometry(.09,.016,12,28,PI),null,0,.31,.09,0,PI/2);f(Cy(.019,.016,.04,16),null,0,.295,.18);add(fc,f.geo(),mChr)}
  sinkLever=grp(fc,.025,.2,0);
  {const l=batch();l(Cy(.009,.009,.1,12),0xe6ebee,.05,0,0,0,0,PI/2);l(S(.02,12,10),0xff9fb7,.1,0,0);add(sinkLever,l.geo(),vc({roughness:.3}))}
  sinkStream=L1(add(fc,Cy(.011,.011,.43,12,true),streamM,0,.06,.18));sinkStream.visible=false;
}
/* 식기 건조대 */
const rackPlates=[];
{
  const g=grp(R,-1.74,TOP,-1.33),w=batch();
  add(g,rbox(.42,.025,.28,.01),M(0xffffff,{roughness:.4}),0,.0125,0);
  for(let i=0;i<4;i++){w(Cy(.005,.005,.15,6),null,-.18+i*.12,.09,-.12);w(Cy(.005,.005,.08,6),null,-.18+i*.12,.055,.12)}
  w(Cy(.006,.006,.38,6),null,0,.165,-.12,0,0,PI/2);w(Cy(.006,.006,.38,6),null,0,.095,.12,0,0,PI/2);
  add(g,w.geo(),M(MINT,{roughness:.4}));
  for(let i=0;i<3;i++)rackPlates.push(add(g,plateGeo,plateMat,-.13+i*.075,.115,-.01,0,0,PI/2+.12));
  add(g,Cy(.034,.03,.075,18),M(YEL,{roughness:.35}),.13,.0625,.03,PI);
}

/* 도마와 칼 */
const BX=-.38,BZ=-1.27,VA=-.6,VC=Math.cos(VA),VS=Math.sin(VA),VGZ=-.04;
let carrot,cuc,knifeG;const cSl=[],uSl=[];
{
  const g=part('knife',BX,TOP,BZ);
  add(g,rbox(.5,.03,.34,.012),M(0xf6d7ae,{roughness:.6}),0,.015,0);
  flat(add(g,new T.CircleGeometry(.016,16),M(0xd9b183,{roughness:.7}),.215,.0305,-.13,-PI/2));
  const vg=grp(g,0,0,VGZ);vg.rotation.y=VA;
  const cg=Cy(.012,.034,.22,18);cg.translate(0,.11,0);
  carrot=add(vg,cg,M(0xff9a3c,{roughness:.55}),-.11,.064,.05,0,0,-PI/2-.1);
  const lv=batch();[-.4,0,.4].forEach(a=>lv(new T.ConeGeometry(.012,.08,8),null,-.15,.072+a*.02,.05+a*.035,a,0,PI/2));add(vg,lv.geo(),M(0x6fcf7f,{roughness:.6}));
  const ug=Cy(.024,.024,.22,18);ug.translate(0,.11,0);
  cuc=add(vg,ug,M(0x6cc070,{roughness:.5}),-.11,.054,-.045,0,0,-PI/2);
  add(vg,S(.024,14,10),M(0x6cc070,{roughness:.5}),-.11,.054,-.045).scale.x=.5;
  const coinG=Cy(1,1,.01,18);
  const cMats=[M(0xff9a3c,{roughness:.5}),M(0xffc27a,{roughness:.6}),M(0xffc27a,{roughness:.6})],uMats=[M(0x5fb565,{roughness:.5}),M(0xdff5c8,{roughness:.6}),M(0xdff5c8,{roughness:.6})];
  for(let i=0;i<6;i++){
    const f=1-.11*(i+.5),x=-.11+.22*f,rc=.034-.022*f;
    const m=L1(add(vg,coinG,cMats,x,.03+rc*.95,.05,0,0,PI/2-.3));m.scale.set(rc,1,rc);m.visible=false;cSl.push(m);
    const u=L1(add(vg,coinG,uMats,x,.03+.024*.95,-.045,0,0,PI/2-.3));u.scale.set(.024,1,.024);u.visible=false;uSl.push(u);
  }
  knifeG=grp(g);
  const kb=batch();kb(Bx(.005,.06,.19),null,0,.03,-.095);kb(new T.CylinderGeometry(.03,.03,.005,20,1,false,0,PI),null,0,.03,-.19,0,0,PI/2);add(knifeG,kb.geo(),steel);
  const kh=batch();kh(rbox(.024,.032,.12,.011),0xff8fab,0,.038,.06);kh(Cy(.005,.005,.026,8),0xffffff,0,.038,.04,0,0,PI/2);add(knifeG,kh.geo(),vc({roughness:.4}));
}
const kRestP=V(-.03,.034,.145),kRestQ=new T.Quaternion().setFromEuler(new T.Euler(-PI/2,-PI/2,0)),kChopQ=new T.Quaternion().setFromEuler(new T.Euler(0,VA,0)),kChopP=V(0,0,0);
knifeG.position.copy(kRestP);knifeG.quaternion.copy(kRestQ);

/* 소금 */
{
  const g=part('salt',-.07,TOP,-1.47),b=batch();g.scale.setScalar(1.3);
  b(Cy(.036,.042,.1,24),0xffffff,0,.05,0);b(Cy(.0395,.0415,.03,24),SKY,0,.045,0);b(new T.SphereGeometry(.037,20,10,0,PI*2,0,PI/2),0xff9fb7,0,.1,0);
  [[0,0],[.012,.008],[-.012,.008],[0,-.013]].forEach(a=>b(S(.0045,6,6),0x5f5468,a[0],.136,a[1]));
  add(g,b.geo(),vc({roughness:.25}));
}

/* 가스레인지 */
const SX=.38,SZ=-1.28;
let knobL,knobR,ledL,ledR;const flames=[];
{
  const g=part('stove',SX,TOP,SZ);
  add(g,rbox(.66,.03,.5,.014),M(0xffffff,{roughness:.3}),0,.012,0);
  add(g,rbox(.62,.006,.46,.003),M(0x8a7d96,{roughness:.12,envMap:E.envTex,envMapIntensity:.5}),0,.028,0);
  const bu=batch(),gr=batch();
  [-.16,.16].forEach(x=>{
    bu(Cy(.07,.075,.016,28),0xd7dde2,x,.035,-.02);bu(Cy(.045,.048,.014,24),0x5f5468,x,.045,-.02);
    gr(new T.TorusGeometry(.105,.007,6,32),null,x,.066,-.02,PI/2);
    for(let i=0;i<4;i++){const a=i*PI/2+PI/4;gr(Bx(.075,.014,.014),null,x+Math.cos(a)*.075,.064,-.02+Math.sin(a)*.075,0,-a)}
  });
  add(g,bu.geo(),vc({roughness:.4}));add(g,gr.geo(),M(0x5a4a60,{roughness:.6}));
  add(g,rbox(.6,.17,.025,.012),M(0xffffff,{roughness:.3}),0,-.12,.272);
  const knob=(x,col)=>{const k=grp(g,x,-.12,.29),b=batch();b(Cy(.04,.042,.035,24),col,0,0,0,PI/2);b(rbox(.013,.055,.01,.004),0xffffff,0,0,.021);add(k,b.geo(),vc({roughness:.35}));return k};
  knobL=knob(-.2,0xff9fb7);knobR=knob(.2,0x8fdcc4);
  ledL=add(g,S(.009,10,8),glow(M(0xffd0dc,{roughness:.3})),-.2,-.055,.287);
  ledR=add(g,S(.009,10,8),glow(M(0xffd0dc,{roughness:.3})),.2,-.055,.287);
  {const b=batch();b(rbox(.2,.07,.012,.01),0x4a3b52,0,-.135,.288);b(rbox(.1,.016,.016,.006),0xff9fb7,0,-.085,.293);add(g,b.geo(),vc({roughness:.15}))}
  const fl=batch();
  for(let i=0;i<16;i++){const a=i/16*PI*2,o=i%2,r=o?.094:.066;fl(o?new T.ConeGeometry(.015,.065,8):new T.ConeGeometry(.011,.04,8),o?0x3d8bff:0x9fd8ff,Math.cos(a)*r,.02,Math.sin(a)*r,Math.sin(a)*.8,0,-Math.cos(a)*.8)}
  fl(new T.TorusGeometry(.055,.012,6,32),0x9fd8ff,0,.008,0,PI/2);
  const flG=fl.geo(),flM=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.93,depthWrite:false}),
    haloM=new T.MeshBasicMaterial({map:TEX.soft,color:0x5aa8ff,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}),haloG=new T.PlaneGeometry(.3,.3);
  [-.16,.16].forEach(x=>{const f=grp(R,SX+x,TOP+.035,SZ-.02);add(f,flG,flM);add(f,haloG,haloM,0,0,0,-PI/2);L1(f);f.visible=false;flames.push(f)});
}
/* 냄비 */
let potWater,potLid,lidGlass;
{
  const g=part('pot',SX-.16,TOP+.072,SZ-.02);
  add(g,new T.LatheGeometry(V2([[.001,0],[.108,0],[.118,.008],[.122,.13],[.128,.136],[.124,.142],[.115,.136],[.112,.012],[.001,.012]]),36),M(0xff9fb7,{roughness:.35,side:T.DoubleSide}));
  const w=batch();w(Cy(.1235,.1225,.026,36,true),null,0,.098,0);[-1,1].forEach(s=>w(rbox(.05,.022,.07,.011),null,s*.145,.112,0));
  add(g,w.geo(),M(0xffffff,{roughness:.4}));
  potWater=L1(add(g,Cy(.11,.108,1,32),E.waterM(),0,.012,0));potWater.visible=false;
  potLid=grp(g,0,.138,0);
  lidGlass=add(potLid,new T.SphereGeometry(.128,32,10,0,PI*2,0,PI/2),M(0xeefaff,{roughness:.05,transparent:true,opacity:.3,depthWrite:false,envMap:E.envTex}));lidGlass.scale.y=.3;
  const l=batch();l(new T.TorusGeometry(.126,.006,8,40),0xdfe6ea,0,.002,0,PI/2);l(Cy(.008,.008,.014,8),0xdfe6ea,0,.042,0);l(S(.022,16,12),0xff9fb7,0,.058,0);
  add(potLid,l.geo(),vc({roughness:.3}));
}
/* 프라이팬 */
let eggG,eggWhite;
{
  const g=part('pan',SX+.16,TOP+.072,SZ-.02);
  add(g,new T.LatheGeometry(V2([[.001,0],[.1,0],[.115,.006],[.132,.036],[.137,.042],[.131,.045],[.113,.013],[.001,.011]]),36),M(MINT,{roughness:.4,side:T.DoubleSide}));
  flat(add(g,new T.CircleGeometry(.106,32),M(0x6f6475,{roughness:.6}),0,.0115,0,-PI/2));
  const h=batch();h(rbox(.06,.016,.022,.006),0xdfe6ea,.155*.5,.036,.155*.866,0,-PI/3);h(rbox(.2,.026,.036,.013),0xe8bf8c,.27*.5,.04,.27*.866,0,-PI/3);
  add(g,h.geo(),vc({roughness:.5}));
  eggG=grp(g,0,.012,0);
  eggWhite=add(eggG,new T.SphereGeometry(.064,24,10),M(0xffffff,{roughness:.35,transparent:true,opacity:.6}),0,.004,0);eggWhite.scale.set(1.12,.13,.95);
  add(eggG,S(.027,18,12),M(0xffc12e,{roughness:.22}),.012,.01,-.006).scale.y=.65;
  eggG.visible=false;eggG.scale.setScalar(.001);
}
/* 환풍기 */
let blades;
{
  const g=part('hood',SX,1.52,-1.38),w=batch(),p=batch(),bl=batch();
  w(rbox(.74,.17,.44,.05),null,0,.085,0);w(rbox(.32,.9,.26,.03),null,0,.62,-.09);
  add(g,w.geo(),glow(M(0xffffff,{roughness:.3,emissive:0x2a2a2a})));
  add(g,rbox(.745,.035,.445,.015),M(MINT,{roughness:.4}),0,.03,0);
  p(new T.CircleGeometry(.068,32),0x5f5468,0,.1,.2215);p(new T.TorusGeometry(.07,.013,10,36),0xff9fb7,0,.1,.222);
  [-1,1].forEach(s=>p(S(.014,10,8),0xfff6d0,s*.24,.09,.224));
  add(g,p.geo(),vc({roughness:.35}));
  blades=grp(g,0,.1,.226);
  for(let i=0;i<4;i++){const a=i*PI/2;bl(S(.03,14,8),0xbff0df,Math.cos(a)*.033,Math.sin(a)*.033,0,0,0,a,[1,.45,.18])}
  bl(S(.014,10,8),0xffffff,0,0,.004);
  add(blades,bl.geo(),vc({roughness:.4}));
}

/* 전자레인지 */
let mwTurn,mwLight;
{
  const g=part('microwave',1.0,TOP,-1.32),sh=batch(),bw=batch(),fr=batch();
  sh(rbox(.5,.03,.36,.012),null,0,.285,0);sh(rbox(.5,.03,.36,.012),null,0,.015,0);sh(Bx(.02,.25,.34),null,-.24,.15,0);sh(rbox(.14,.3,.36,.014),null,.18,.15,0);sh(Bx(.36,.25,.02),null,-.06,.15,-.17);
  add(g,sh.geo(),M(0xfffaf0,{roughness:.35}));
  mwLight=add(g,new T.PlaneGeometry(.33,.24),glow(M(0xf3eee6,{roughness:.6})),-.065,.15,-.159);
  mwTurn=grp(g,-.065,.03,-.005);
  add(mwTurn,Cy(.1,.1,.008,28),M(0xe8f6fb,{roughness:.1,transparent:true,opacity:.75}),0,.006,0);
  bw(new T.LatheGeometry(V2([[.001,0],[.035,0],[.055,.03],[.064,.058],[.059,.059],[.05,.032],[.001,.009]]),24),0xbff0df,0,.01,0);bw(new T.CircleGeometry(.054,24),0xffb347,0,.056,0,-PI/2);
  add(mwTurn,bw.geo(),vc({roughness:.35,side:T.DoubleSide}));
  fr(rbox(.36,.03,.02,.01),0xff9fb7,-.06,.262,.18);fr(rbox(.36,.03,.02,.01),0xff9fb7,-.06,.038,.18);fr(rbox(.03,.25,.02,.01),0xff9fb7,-.225,.15,.18);fr(rbox(.03,.25,.02,.01),0xff9fb7,.105,.15,.18);
  fr(rbox(.02,.12,.025,.008),0xffffff,.09,.15,.2);fr(Cy(.03,.032,.02,24),0x8fdcc4,.18,.15,.19,PI/2);fr(rbox(.008,.026,.006,.003),0xffffff,.18,.165,.2);
  [-1,1].forEach(s=>[-1,1].forEach(z=>fr(Cy(.014,.014,.012,10),0x5f5468,s*.2,-.003,z*.13)));
  add(g,fr.geo(),vc({roughness:.35}));
  add(g,new T.PlaneGeometry(.31,.2),M(0x8a86a6,{roughness:.05,transparent:true,opacity:.32,envMap:E.envTex,envMapIntensity:.6}),-.06,.15,.186);
  add(g,new T.PlaneGeometry(.1,.044),new T.MeshBasicMaterial({map:dispT}),.18,.235,.1805);
  const p=grp(g,.18,.07,.18);add(p,rbox(.075,.035,.024,.01),M(0xff9fb7,{roughness:.35}),0,0,.008);parts.microwave.pump=p;
}
mplant(R,1.12,TOP+.3,-1.42,.75,0xffe08a);

/* 밥솥 */
let rcLid,rcLed;
{
  const g=part('ricecooker',-1.79,TOP,-.72),d=batch(),l=batch();g.rotation.y=PI/4;
  add(g,new T.LatheGeometry(V2([[.001,0],[.12,0],[.142,.015],[.155,.06],[.156,.14],[.15,.172],[.138,.18],[.131,.174],[.128,.12],[.001,.12]]),40),M(0xffffff,{roughness:.28,side:T.DoubleSide,envMap:E.envTex,envMapIntensity:.25}));
  d(Cy(.1568,.1568,.034,40,true),0xff9fb7,0,.1,0);d(new T.TorusGeometry(.13,.006,8,40),0xdfe6ea,0,.174,0,PI/2);d(rbox(.12,.05,.02,.01),0x5f5468,0,.06,.152);
  d(Cy(.009,.009,.008,10),0xff8fab,.012,.06,.163,PI/2);d(Cy(.009,.009,.008,10),0x8fdcc4,.036,.06,.163,PI/2);
  add(g,d.geo(),vc({roughness:.35}));
  add(g,Cy(.127,.127,.02,36),M(0xffffff,{map:riceT,roughness:.7}),0,.155,0);
  rcLed=add(g,S(.009,10,8),glow(M(0xffe0e8,{roughness:.3})),-.03,.06,.164);
  rcLid=grp(g,0,.178,-.12);
  add(rcLid,new T.SphereGeometry(.15,36,12,0,PI*2,0,PI/2),M(0xffc2d1,{roughness:.32}),0,0,.12).scale.y=.32;
  l(new T.CircleGeometry(.148,36),0xfff4f7,0,.001,.12,PI/2);l(new T.TorusGeometry(.1,.008,8,32),0xdfe6ea,0,-.004,.12,PI/2);
  l(Cy(.022,.025,.024,16),0xa8e6d2,0,.048,.07);l(rbox(.07,.035,.03,.012),0xffffff,0,.008,.27);l(new T.TorusGeometry(.06,.012,8,20,PI),0xffffff,0,.045,.12,0,PI/2);
  add(rcLid,l.geo(),vc({roughness:.35}));
}
/* 과일 그릇 */
{
  const b=batch();
  b(new T.LatheGeometry(V2([[.001,0],[.06,0],[.1,.03],[.125,.07],[.12,.072],[.095,.035],[.001,.012]]),32),YEL);
  b(S(.042,18,14),0xff6b7a,-.035,.065,.01);b(S(.04,18,14),0xffa94d,.04,.065,-.02);b(S(.038,18,14),0xa6dc6a,0,.07,.05);
  b(new T.TorusGeometry(.065,.017,8,18,PI*.75),0xffe066,-.01,.1,-.02,.3,.4,.6);b(Cy(.004,.004,.025,6),0x8a5a3a,-.035,.112,.01);
  add(R,b.geo(),vc({roughness:.42,side:T.DoubleSide}),-1.79,TOP,-.33);
}

/* 그릇장 */
const CX=-1.38,CY=1.45,CZ=-1.43;
let cbDoor,cbFly;const cbStack=[];
{
  const g=part('cupboard',CX,CY,CZ),c=batch(),i=batch(),d=batch(),gl=batch();
  c(rbox(1.1,.035,.34,.012),null,0,.0175,0);c(rbox(1.1,.035,.34,.012),null,0,.5825,0);c(Bx(.03,.53,.34),null,-.535,.3,0);c(Bx(.03,.53,.34),null,.535,.3,0);
  add(g,c.geo(),M(MINT,{roughness:.45}));
  i(new T.PlaneGeometry(1.04,.53),null,0,.3,-.168);i(Bx(1.04,.015,.3),null,0,.3,-.01);add(g,i.geo(),M(0xfff8ee,{roughness:.6}));
  for(let k=0;k<7;k++){const p=add(g,plateGeo,plateMat,.27,.043+k*.018,0);p.visible=k<3;cbStack.push(p)}
  const bowlG=new T.LatheGeometry(V2([[.001,0],[.04,0],[.075,.04],[.085,.07],[.08,.071],[.068,.04],[.001,.01]]),28);
  d(bowlG,0xbff0df,-.25,.035,0);d(bowlG,0xffd3df,-.25,.06,0);d(bowlG,0xbff0df,-.06,.035,.02);
  [[-.38,0xffb3c6],[-.24,0xa8e6d2],[-.1,0xffe08a]].forEach(a=>{d(Cy(.04,.036,.09,20),a[1],a[0],.353,0);d(new T.TorusGeometry(.024,.008,8,16),a[1],a[0]+.045,.353,0)});
  d(S(.06,20,14),0xffffff,.39,.365,0,0,0,0,[1,.85,1]);d(S(.018,10,8),0xff9fb7,.39,.42,0);d(Cy(.008,.014,.06,10),0xffffff,.32,.37,0,0,0,.9);d(new T.TorusGeometry(.03,.008,8,14),0xff9fb7,.45,.37,0);
  add(g,d.geo(),vc({roughness:.35,side:T.DoubleSide}));
  [.12,.24].forEach(x=>gl(Cy(.035,.03,.11,20),null,x,.363,0));add(g,gl.geo(),M(0xe8f6fb,{roughness:.05,transparent:true,opacity:.5}));
  const door2=(hx,dir)=>{const dg=grp(g,hx,0,.17),cc=dir*.275,f=batch();
    f(rbox(.55,.05,.025,.01),MINT,cc,.555,0);f(rbox(.55,.05,.025,.01),MINT,cc,.045,0);f(rbox(.05,.56,.025,.01),MINT,dir*.025,.3,0);f(rbox(.05,.56,.025,.01),MINT,dir*.525,.3,0);f(S(.022,14,10),0xff9fb7,dir*.49,.1,.025);
    add(dg,f.geo(),vc({roughness:.45}));
    add(dg,new T.PlaneGeometry(.46,.47),M(0xeaf7ff,{roughness:.05,transparent:true,opacity:.28,envMap:E.envTex,envMapIntensity:.8}),cc,.3,.002);return dg};
  door2(-.55,1);cbDoor=door2(.55,-1);
}
cbFly=L1(add(R,plateGeo,plateMat));cbFly.visible=false;
const cbFrom=V(0,0,0),cbCtl=V(0,0,0),cbTo=V(0,0,0);

/* 걸이와 국자 */
{
  const g=grp(R,-.38,1.3,-1.565),ch=batch(),co=batch();
  ch(Cy(.008,.008,.56,10),null,0,0,0,0,0,PI/2);[-1,1].forEach(s=>ch(S(.016,10,8),null,s*.28,0,-.005));
  [[-.17,0xff9fb7,0],[0,0x8fdcc4,1],[.17,0xffe08a,2]].forEach(([x,col,kind])=>{
    ch(new T.TorusGeometry(.012,.0028,6,12),null,x,-.006,.004);
    co(rbox(.02,.2,.01,.006),col,x,-.12,.004);
    if(kind===0)co(new T.SphereGeometry(.042,16,10,0,PI*2,PI/2,PI/2),0xd5dde2,x,-.235,.014);
    else if(kind===1)co(rbox(.07,.085,.008,.012),col,x,-.26,.004);
    else for(let i=0;i<3;i++)ch(new T.TorusGeometry(.03,.0025,6,20),null,x,-.25,.004,0,i*PI/3,0,[1,1.5,1]);
  });
  add(g,ch.geo(),mChr);add(g,co.geo(),vc({roughness:.4,side:T.DoubleSide}));
}
/* 시계 */
{
  const g=grp(R,-.4,1.95,-1.592),b=batch();
  add(g,Cy(.12,.12,.025,36),M(0xffffff,{roughness:.3}),0,0,.012,PI/2);
  b(new T.TorusGeometry(.12,.016,10,40),0xff9fb7,0,0,.02);
  for(let i=0;i<12;i++){const a=i/12*PI*2;b(S(i%3?.005:.009,8,6),i%3?0xc9b8ff:0xff9fb7,Math.sin(a)*.095,Math.cos(a)*.095,.027)}
  b(rbox(.012,.06,.006,.004),0x4a3b52,-.024,.014,.03,0,0,1.05);b(rbox(.01,.085,.006,.004),0x4a3b52,.03,.03,.032,0,0,-.78);b(S(.01,10,8),0xff9fb7,0,0,.034);
  add(g,b.geo(),vc({roughness:.35}));
}
/* 왼쪽 창문 */
{
  const v=grp(R,-2.096,1.82,-.6),f=batch();v.rotation.y=PI/2;
  flat(add(v,new T.PlaneGeometry(.6,.46),new T.MeshBasicMaterial({map:skyT}),0,0,.002));
  f(rbox(.7,.05,.035,.015),0xffffff,0,.255,.015);f(rbox(.05,.56,.035,.015),0xffffff,-.325,0,.015);f(rbox(.05,.56,.035,.015),0xffffff,.325,0,.015);f(Bx(.018,.46,.02),0xffffff,0,0,.012);
  f(rbox(.76,.035,.13,.012),0xf0cfa6,0,-.25,.055);f(Cy(.006,.006,.7,8),0xdfe6ea,0,0,.045,0,0,PI/2);
  add(v,f.geo(),vc({roughness:.4}));
  flat(add(v,new T.PlaneGeometry(.66,.2),M(0xffffff,{map:ginghamT,roughness:.9,side:T.DoubleSide}),0,-.1,.04));
  mplant(v,.2,-.232,.06,.8,0xa8dcff);
}
/* 전자레인지 위 선반 */
{
  const g=grp(R,1.02,1.52,-1.52),gl=batch(),j=batch();
  j(rbox(.48,.025,.16,.01),0xf0cfa6,0,0,0);
  [[-.16,0xff9fb7,0xffe3ea],[-.06,0xa8e6d2,0xfff1c9],[.04,0xffe08a,0xffd6a6]].forEach(a=>{gl(Cy(.036,.036,.09,18),null,a[0],.058,0);j(Cy(.032,.032,.06,16),a[2],a[0],.043,0);j(Cy(.039,.039,.022,18),a[1],a[0],.113,0)});
  add(g,j.geo(),vc({roughness:.5}));add(g,gl.geo(),M(0xf2fbff,{roughness:.1,transparent:true,opacity:.55}));
  mplant(g,.16,.012,0,.75,0xffb3c6);
}

/* 냉장고 */
const FX=1.68,FZ=-1.25;
let frDoor,frIn;
{
  const g=part('fridge',FX,0,FZ),pk=M(0xffb8c8,{roughness:.3,envMap:E.envTex,envMapIntensity:.2}),sh=batch(),li=batch(),sv=batch(),fd=batch();
  add(g,rbox(.68,.08,.64,.02),M(0xf49ab0,{roughness:.5}),0,.04,-.01);
  sh(rbox(.72,.52,.7,.09),null,0,1.53,0);sh(Bx(.035,1.2,.68),null,-.3425,.67,0);sh(Bx(.035,1.2,.68),null,.3425,.67,0);sh(Bx(.66,1.2,.035),null,0,.67,-.3325);sh(Bx(.66,.035,.66),null,0,.0975,0);
  add(g,sh.geo(),pk);
  li(new T.PlaneGeometry(.648,1.15),null,0,.69,-.314);li(new T.PlaneGeometry(.64,1.15),null,-.3245,.69,0,0,PI/2);li(new T.PlaneGeometry(.64,1.15),null,.3245,.69,0,0,-PI/2);li(new T.PlaneGeometry(.648,.64),null,0,1.268,0,PI/2);
  frIn=add(g,li.geo(),glow(M(0xf7fbff,{roughness:.6})));
  sv(rbox(.64,.012,.56,.004),null,0,.5,-.04);sv(rbox(.64,.012,.56,.004),null,0,.88,-.04);add(g,sv.geo(),M(0xe6f7ff,{roughness:.1,transparent:true,opacity:.55}));
  add(g,rbox(.6,.2,.5,.02),M(0xc9f2e4,{roughness:.2,transparent:true,opacity:.6}),0,.225,0);
  fd(S(.05,18,14),0xff6b7a,-.13,.2,-.02);fd(S(.048,18,14),0xffa94d,-.02,.2,.03);fd(S(.05,18,14),0xa6dc6a,.12,.2,-.04);
  fd(rbox(.28,.022,.13,.008),0xffffff,-.14,.897,-.02);
  for(let i=0;i<6;i++)fd(S(.024,14,12),0xfff1d6,-.22+(i%3)*.08,.93,-.05+Math.floor(i/3)*.06,0,0,0,[1,1.28,1]);
  fd(Bx(.1,.2,.1),0xffffff,.11,.986,-.05);fd(Bx(.102,.05,.102),SKY,.11,1.006,-.05);fd(new T.ConeGeometry(.072,.05,4),0x8fcfff,.11,1.111,-.05,0,PI/4);
  fd(Cy(.032,.038,.06,18),0xffe08a,.25,.916,.02);fd(Cy(.033,.033,.012,18),0xb5713c,.25,.95,.02);
  fd(rbox(.25,.1,.17,.02),0xff7a5c,-.13,.561,-.06);fd(rbox(.29,.025,.21,.01),0x8fd3bf,-.13,.666,-.06);
  fd(Cy(.045,.045,.1,18),0xffb3c6,.15,.556,-.05);fd(Cy(.048,.048,.025,18),0xffffff,.15,.616,-.05);
  add(g,fd.geo(),vc({roughness:.4}));
  add(g,rbox(.28,.15,.2,.03),M(0xffffff,{roughness:.2,transparent:true,opacity:.55}),-.13,.581,-.06);
  frDoor=grp(g,.36,0,.35);
  add(frDoor,rbox(.72,1.17,.06,.045),pk,-.36,.685,.03);
  const hd=batch(),pm=batch(),dd=batch(),fh=batch();
  hd(rbox(.03,.32,.03,.012),null,-.655,.85,.09);hd(rbox(.02,.02,.04,.006),null,-.655,.72,.07);hd(rbox(.02,.02,.04,.006),null,-.655,.98,.07);add(frDoor,hd.geo(),mChr);
  pm(rbox(.56,.07,.07,.015),null,-.36,.42,-.035);pm(rbox(.56,.07,.07,.015),null,-.36,.82,-.035);add(frDoor,pm.geo(),M(0xffffff,{roughness:.2,transparent:true,opacity:.7}));
  dd(Cy(.03,.03,.16,16),0xffb347,-.52,.5,-.035);dd(Cy(.03,.03,.17,16),0x9fd8ff,-.43,.505,-.035);dd(Cy(.026,.026,.12,16),0xff7a7a,-.22,.88,-.035);dd(Cy(.026,.026,.12,16),0xfff3b0,-.15,.88,-.035);
  [[-.13,1.17,0xffe08a],[-.5,1.05,0x8fdcc4],[-.32,.62,0xa8dcff]].forEach(a=>dd(Cy(.032,.032,.014,18),a[2],a[0],a[1],.066,PI/2));
  dd(S(.018,12,10),0xff9fb7,-.2,1.09,.067);
  add(frDoor,dd.geo(),vc({roughness:.35}));
  add(frDoor,new T.PlaneGeometry(.11,.14),M(0xffffff,{map:noteT,roughness:.8}),-.2,1.02,.0615,0,0,-.08);
  fh(rbox(.24,.03,.03,.012),null,0,1.34,.375);fh(rbox(.02,.02,.04,.006),null,-.1,1.34,.355);fh(rbox(.02,.02,.04,.006),null,.1,1.34,.355);fh(new T.CircleGeometry(.03,24),null,0,1.66,.352);
  add(g,fh.geo(),mChr);
}

/* 쓰레기통 (일반 / 재활용) */
let lidA,lidB,paper,bottle;
{
  const g=part('trash',1.9,0,.15);
  const bin=(z,col,col2,tex)=>{
    const b=batch(),lb=batch();b(rbox(.27,.42,.27,.06),col,0,.21,z);b(rbox(.09,.025,.12,.01),0xffffff,-.155,.025,z);
    add(g,b.geo(),glow(vc({roughness:.4,emissive:0x262626})));
    flat(add(g,new T.PlaneGeometry(.2,.2),plum,0,.4205,z,-PI/2));
    add(g,new T.PlaneGeometry(.1,.1),new T.MeshBasicMaterial({map:tex,transparent:true}),-.1365,.27,z,0,-PI/2);
    const l=grp(g,.135,.43,z);lb(rbox(.28,.035,.28,.03),col2,-.14,.0175,0);lb(rbox(.05,.02,.12,.008),0xffffff,-.26,.04,0);
    add(l,lb.geo(),glow(vc({roughness:.4,emissive:0x262626})));
    return l;
  };
  lidA=bin(-.16,0xffb8c8,0xff9fb7,TEX.heart);lidB=bin(.16,0xa8dcff,0x8fcfff,TEX.star);
}
paper=L1(add(R,new T.IcosahedronGeometry(.05,1),M(0xfff0b8,{roughness:.9,flatShading:true})));paper.visible=false;
{const b=batch();b(Cy(.026,.026,.11,14),0xbfe8ff);b(Cy(.014,.014,.025,10),0xff9fb7,0,.065,0);bottle=L1(add(R,b.geo(),vc({roughness:.2})));bottle.visible=false}

/* 앞치마 */
{
  const g=part('apron',2.094,1.56,.02),w=batch();g.rotation.y=-PI/2;
  const s=new T.Shape();
  s.moveTo(-.1,-.07);s.lineTo(.1,-.07);s.lineTo(.11,-.25);s.quadraticCurveTo(.19,-.26,.19,-.31);s.lineTo(.215,-.6);s.quadraticCurveTo(.215,-.64,.175,-.64);
  s.lineTo(-.175,-.64);s.quadraticCurveTo(-.215,-.64,-.215,-.6);s.lineTo(-.19,-.31);s.quadraticCurveTo(-.19,-.26,-.11,-.25);s.lineTo(-.1,-.07);
  add(g,new T.ExtrudeGeometry(s,{depth:.01,bevelEnabled:true,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:6}),glow(M(0xffb3c6,{roughness:.85,emissive:0x4a2632})),0,0,.006);
  const sg=S(.024,10,8);
  for(let i=0;i<9;i++)w(sg,null,-.16+i*.04,-.64,.016,0,0,0,[1,.65,.35]);
  const hs=new T.Shape();hs.moveTo(0,-.035);hs.bezierCurveTo(-.07,.01,-.035,.06,0,.028);hs.bezierCurveTo(.035,.06,.07,.01,0,-.035);
  w(new T.ExtrudeGeometry(hs,{depth:.004,bevelEnabled:true,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:8}),null,0,-.45,.022);
  w(new T.TubeGeometry(new T.CatmullRomCurve3([V(-.09,-.07,.014),V(-.04,-.01,.012),V(0,.008,.01),V(.04,-.01,.012),V(.09,-.07,.014)]),24,.006,6),null);
  [-1,1].forEach(sd=>{w(new T.TubeGeometry(new T.CatmullRomCurve3([V(sd*.19,-.3,.016),V(sd*.24,-.36,.018),V(sd*.23,-.46,.016)]),12,.007,6),null);w(S(.014,10,8),null,sd*.19,-.3,.02)});
  add(g,w.geo(),glow(M(0xffffff,{roughness:.85,emissive:0x333333})));
}
add(R,S(.022,12,10),MAT.wood,2.088,1.57,.02);
mplant(R,-1.85,0,.16,2.2,0xffb3c6);

/* 상태와 동작 */
const st={fr:0,frA:0,fireL:0,fireR:0,fLA:0,fRA:0,water:0,waterL:0,heat:0,boilSaid:0,lidT:-9,egg:0,eggT:-9,eggC:0,flipT:-9,
  cut:0,cut0:0,chopT:-9,kx:.05,mwT:-9,mwDone:1,rcT:-9,rcOpen:0,rcMel:1,sinkOn:0,sinkUntil:0,sinkL:0,rk:3,cs:3,cbT:-9,cbArr:1,cbA:0,
  trT:-9,trMode:0,lA:0,lB:0,fan:0,fanV:0,lastT:E.now()};
let steamT=0,boilT=0,mistT=0;
const ignite=()=>{blip(6,0,900,'square');blip(7,.07,900,'square');burst('bandpass',450,1800,.5,.14)};
const sinkOff=t=>{
  st.sinkOn=0;E.waterSnd(0);
  dirty.forEach(p=>sparkle(p.getWorldPosition(V(0,0,0)).add(V(0,.06,0)),3,.08));
  if(st.rk<3){st.rk=3;sparkle(V(-1.74,TOP+.15,-1.33),8,.25);tone(1760,0,.25,'triangle',.06)}
};
function act(k,t){
  let id=null;
  switch(k){
    case 'fridge':st.fr^=1;
      if(st.fr){burst('lowpass',900,280,.55,.14);blip(0,0,330);for(let i=0;i<10;i++)spawn(TEX.snow,V(FX-.25+Math.random()*.5,.35+Math.random()*.8,FZ+.37),V(rnd(.2),rnd(.1),.2+Math.random()*.2),.04,1.2,0,.25)}
      else tone(140,0,.2,'sine',.25);
      return{k,id:st.fr?'reizouko_akeru':'reizouko_shimeru',still:true};
    case 'stove':
      if(st.fireL||st.fireR){st.fireL=st.fireR=0;blip(0,0,520);burst('lowpass',600,200,.25,.06);id='hi_kesu'}
      else{st.fireL=st.fireR=1;ignite();id='hi_tsukeru'}
      return{k,id,still:true};
    case 'pot':
      if(!st.water){st.water=1;st.heat=0;st.boilSaid=0;st.lidT=t;splash(at('pot',0,.2,0),10);burst('bandpass',1600,600,.9,.12);if(!st.fireL){st.fireL=1;ignite()}id='wakasu'}
      else if(st.heat>=1&&st.fireL){st.lidT=t;bubbles(at('pot',0,.2,0),8,.08);burst('lowpass',700,300,.6,.1);id='waku'}
      else{if(!st.fireL){st.fireL=1;ignite()}else blip(2,0);id='wakasu'}
      break;
    case 'pan':
      if(!st.fireR){st.fireR=1;ignite()}
      if(!st.egg){st.egg=1;st.eggT=t;st.eggC=0;tone(900,0,.05,'triangle',.12);tone(700,.06,.05,'triangle',.1)}
      else{st.flipT=t;anim(k,'hop',.45)}
      burst('highpass',2600,5200,1.4,.13);
      for(let i=0;i<8;i++)spawn(TEX.spark,at('pan',rnd(.14),.03,rnd(.14)),V(rnd(.3),.35+Math.random()*.3,rnd(.3)),.03,.5,0,1.2);
      id='yaku';break;
    case 'knife':
      if(t-st.chopT>1.3){
        if(st.cut>=12){st.cut=0;sparkle(at('knife',-.06,.09,0),10,.25)}
        st.cut0=st.cut;st.cut=Math.min(12,st.cut+3);st.chopT=t;
        for(let i=0;i<3;i++){tone(170,.5+i*.3,.09,'triangle',.22);tone(1500,.5+i*.3,.03,'square',.025)}
      }
      return{k,id:'kiru',still:true};
    case 'salt':anim(k,'shake',.7);burst('highpass',5000,7500,.5,.06);
      for(let i=0;i<16;i++)spawn(TEX.snow,at('salt',rnd(.03),.14,rnd(.03)),V(rnd(.35),.18+Math.random()*.25,rnd(.3)+.12),.022,.8,0,2.2);
      id='shio';break;
    case 'microwave':anim(k,'press',.35);
      if(t-st.mwT>2.7){st.mwT=t;st.mwDone=0;blip(3,0,700);tone(95,.05,2.4,'sawtooth',.025);tone(1568,2.5,.9,'sine',.2);tone(2093,2.5,.9,'sine',.12)}
      id='atatameru';break;
    case 'ricecooker':
      if(st.rcOpen||t-st.rcT>2.3){st.rcOpen=0;st.rcT=t;st.rcMel=0;blip(2,0,700);blip(4,.12,700)}
      id='taku';break;
    case 'sink':
      if(st.sinkOn){sinkOff(t);return null}
      st.sinkOn=1;st.sinkUntil=t+6;E.waterSnd(1);blip(1,0);bubbles(at('sink',0,-.12,0),10,.15);
      return{k,id:'sara_arau',still:true};
    case 'cupboard':
      if(!st.cbArr)st.cs=Math.min(7,st.cs+1);
      if(st.rk>0){st.rk--;rackPlates[st.rk].getWorldPosition(cbFrom)}else cbFrom.set(SKX,TOP+.05,SKZ);
      cbTo.set(CX+.27,CY+.043+st.cs*.018+.008,CZ);
      cbCtl.set((cbFrom.x+cbTo.x)/2,Math.max(cbFrom.y,cbTo.y)+.22,-.98);
      st.cbT=t;st.cbArr=0;blip(0,0,330);tone(2400,.95,.3,'triangle',.08);tone(3100,1.0,.25,'triangle',.05);
      return{k,id:'sara_shimau',still:true};
    case 'trash':
      id=cyc(k,['gomi_suteru','bunbetsu']);st.trT=t;st.trMode=id==='bunbetsu'?1:0;
      blip(0,0,300);burst('highpass',2500,4500,.3,.08);tone(200,.7,.12,'triangle',.14);
      if(st.trMode){sparkle(at('trash',0,.55,-.16),6,.2);sparkle(at('trash',0,.55,.16),6,.2)}
      return{k,id,still:true};
    case 'hood':
      if(st.fan){st.fan=0;tone(330,0,.25,'sine',.08);return null}
      st.fan=1;blip(2,0,400);burst('bandpass',250,700,1.3,.1);
      return{k,id:'kankisen',still:true};
    case 'apron':anim(k,'wig',1);blip(5,0);
      for(let i=0;i<4;i++)spawn(TEX.heart,at('apron',rnd(.3),-.3+rnd(.3),.06),V(rnd(.1),.25,rnd(.1)),.06,1.1,.3);
      id='apron';break;
  }
  return id;
}

const U=V(0,0,0);
function update(t,dt){
  const k6=1-Math.exp(-dt*6),RMm=E.RM.matches,rdt=Math.min(.5,Math.max(0,t-st.lastT));st.lastT=t;
  TEX.stripe.offset.y-=dt*2.2;
  /* 냉장고 */
  st.frA=lerp(st.frA,st.fr?1.45:0,1-Math.exp(-dt*5));frDoor.rotation.y=st.frA;
  const fk=clamp(st.frA/1.1,0,1);
  frIn.material.emissive.setRGB(.5*fk,.6*fk,.68*fk);
  mistT+=dt;
  if(st.fr&&fk>.6&&!RMm&&mistT>.22){mistT=0;spawn(TEX.soft,V(FX+rnd(.5),.2+Math.random()*.7,FZ+.38),V(rnd(.06),-.05,.12+Math.random()*.08),.14,2,1.3);if(Math.random()<.5)spawn(TEX.snow,V(FX+rnd(.5),.3+Math.random()*.8,FZ+.36),V(rnd(.1),-.04,.15),.035,1.4,0,.1)}
  /* 불 */
  st.fLA=lerp(st.fLA,st.fireL,1-Math.exp(-dt*8));st.fRA=lerp(st.fRA,st.fireR,1-Math.exp(-dt*8));
  for(let i=0;i<2;i++){const a=i?st.fRA:st.fLA,f=flames[i];f.visible=a>.03;if(f.visible){const fl=RMm?1:.82+.36*Math.random();f.scale.set(a,a*fl,a);f.rotation.y+=dt*(RMm?0:3)}}
  knobL.rotation.z=lerp(knobL.rotation.z,st.fireL?-PI/2:0,k6);knobR.rotation.z=lerp(knobR.rotation.z,st.fireR?-PI/2:0,k6);
  ledL.material.emissive.setHex(st.fireL?0xff4f7f:0);ledR.material.emissive.setHex(st.fireR?0xff4f7f:0);
  /* 냄비 */
  if(st.water&&st.fireL)st.heat=Math.min(1,st.heat+rdt/3);else st.heat=Math.max(0,st.heat-rdt/8);
  const boil=st.water&&st.fireL&&st.heat>=1;
  if(boil&&!st.boilSaid){st.boilSaid=1;E.say('pot','waku');burst('lowpass',800,300,.8,.1)}
  if(st.heat<.5)st.boilSaid=0;
  st.waterL=lerp(st.waterL,st.water?.085:0,1-Math.exp(-dt*3));
  potWater.visible=st.waterL>.003;potWater.scale.y=Math.max(.001,st.waterL);potWater.position.y=.012+st.waterL/2+(boil&&!RMm?.002*Math.sin(t*22):0);
  const lp=(t-st.lidT)/.8;
  potLid.position.y=.138+(lp<1?.09*Math.sin(PI*lp):0)+(boil&&!RMm?.007*Math.abs(Math.sin(t*26)):0);
  potLid.rotation.z=boil&&!RMm?.05*Math.sin(t*23):0;potLid.rotation.x=boil&&!RMm?.04*Math.sin(t*31):0;
  lidGlass.material.opacity=.3+.4*st.heat;
  steamT+=dt;
  const sRate=boil?.07:st.heat>.35?.4/st.heat:9;
  if(st.water&&steamT>sRate&&!RMm){steamT=0;const a=Math.random()*PI*2;
    spawn(TEX.soft,at('pot',Math.cos(a)*.12,.17,Math.sin(a)*.12),V(rnd(.06)+(st.fan?.06:0),boil?.32:.18,rnd(.06)-(st.fan?.08:0)),boil?.13:.09,st.fan?1.2:2,1.4)}
  if(boil&&!RMm&&Math.random()<dt*14)spawn(TEX.bubble,at('pot',rnd(.16),.014+st.waterL,rnd(.16)),V(0,.05,0),.035,.35);
  boilT+=dt;if(boil&&boilT>.9){boilT=0;burst('lowpass',500,260,.5,.035)}
  /* 프라이팬 */
  if(st.egg){const ep=clamp((t-st.eggT)/.3,0,1);eggG.visible=true;eggG.scale.setScalar(Math.max(.001,ep));
    if(st.fireR)st.eggC=Math.min(1,st.eggC+rdt/2.5);eggWhite.material.opacity=.6+.4*st.eggC;
    const fp=(t-st.flipT)/.45;if(fp<1){eggG.position.y=.012+.14*Math.sin(PI*fp);eggG.rotation.x=PI*2*fp}else{eggG.position.y=.012;eggG.rotation.x=0}
    if(st.fireR&&!RMm&&Math.random()<dt*5)spawn(Math.random()<.4?TEX.spark:TEX.soft,at('pan',rnd(.12),.03,rnd(.12)),V(rnd(.12),.22+Math.random()*.15,rnd(.12)),.04,.7,.8)}
  /* 칼 */
  const cp=t-st.chopT;
  const kk=cp<.2?cp/.2:cp<1.15?1:cp<1.45?1-(cp-1.15)/.3:0;
  const n=cp<1.1?st.cut0+Math.max(0,Math.floor((cp-.2)/.3)):st.cut;
  const nc=Math.min(n,6),nu=Math.max(0,n-6);
  for(let i=0;i<6;i++){cSl[i].visible=i<nc;uSl[i].visible=i<nu}
  carrot.scale.y=1-.11*nc;cuc.scale.y=1-.11*nu;
  if(kk>0){
    const nx=Math.min(st.cut,n+1),onC=nx<=6,sc=onC?1-.11*Math.min(nx,6):1-.11*Math.max(0,nx-6);
    st.kx=lerp(st.kx,-.11+.22*sc+.002,1-Math.exp(-dt*14));
    const lift=cp>.2&&cp<1.1?.075*Math.abs(Math.sin((cp-.2)/.3*PI)):0,lz=(onC?.05:-.045)+.09;
    kChopP.set(st.kx*VC+lz*VS,.03+lift,-st.kx*VS+lz*VC+VGZ);
    knifeG.position.lerpVectors(kRestP,kChopP,kk);knifeG.quaternion.slerpQuaternions(kRestQ,kChopQ,kk);
  }else{knifeG.position.copy(kRestP);knifeG.quaternion.copy(kRestQ);st.kx=-.11+.22*(st.cut<6?1-.11*st.cut:1-.11*Math.max(0,st.cut-6))}
  /* 전자레인지 */
  const mp=t-st.mwT,run=mp<2.5;
  if(run&&!RMm)mwTurn.rotation.y+=dt*2.2;
  const lk=run?Math.min(1,mp/.15):Math.max(0,1-(mp-2.5)/.5);
  mwLight.material.emissive.setRGB(lk,lk*.78,lk*.38);
  disp(run?'0:0'+Math.ceil(2.5-mp):mp<4?(Math.floor(t*3)%2?'0:00':''):'12:00');
  if(!run&&!st.mwDone){st.mwDone=1;for(let i=0;i<5;i++)spawn(TEX.soft,at('microwave',-.06+rnd(.2),.2,.22),V(rnd(.1),.2,.12),.09,1.4,1.4);sparkle(at('microwave',-.06,.16,.22),8,.3)}
  /* 밥솥 */
  const rp=t-st.rcT,cooking=!st.rcOpen&&rp<2.2;
  if(cooking&&!RMm&&Math.random()<dt*8)spawn(TEX.soft,at('ricecooker',0,.24,.06),V(rnd(.04),.3,rnd(.04)),.07,1.2,1.3);
  if(!st.rcOpen&&!st.rcMel&&rp>=2.2){st.rcMel=1;st.rcOpen=1;
    [784,988,1175,1319,1568].forEach((f,i)=>tone(f,i*.13,i===4?.5:.18,'triangle',.11));
    for(let i=0;i<8;i++)spawn(TEX.soft,at('ricecooker',rnd(.15),.22,rnd(.15)),V(rnd(.1),.25+Math.random()*.15,rnd(.1)),.12,1.8,1.3);sparkle(at('ricecooker',0,.28,0),6,.25)}
  if(st.rcOpen&&!RMm&&Math.random()<dt*2.5)spawn(TEX.soft,at('ricecooker',rnd(.12),.2,rnd(.12)),V(rnd(.05),.18,rnd(.05)),.08,1.6,1.3);
  rcLid.rotation.x=lerp(rcLid.rotation.x,st.rcOpen?-1.15:0,1-Math.exp(-dt*5));
  rcLed.material.emissive.setHex(cooking?(Math.floor(t*4)%2?0xff4f7f:0x330a18):st.rcOpen?0x3fd6a0:0);
  /* 싱크대 */
  if(st.sinkOn&&t>st.sinkUntil)sinkOff(t);
  st.sinkL=lerp(st.sinkL,st.sinkOn,1-Math.exp(-dt*(st.sinkOn?1.4:.7)));
  sinkStream.visible=!!st.sinkOn;
  sinkLever.rotation.z=lerp(sinkLever.rotation.z,st.sinkOn?.45:0,k6);
  sinkWater.visible=st.sinkL>.02;sinkWater.scale.y=Math.max(.001,.05*st.sinkL);sinkWater.position.y=-.154+.025*st.sinkL;
  foamG.visible=st.sinkL>.04;foamG.scale.setScalar(Math.max(.01,st.sinkL));
  for(const p of dirty)p.rotation.z=p.userData.rz+(st.sinkOn&&!RMm?.06*Math.sin(t*9+p.position.x*20):0);
  if(st.sinkOn&&!RMm&&Math.random()<dt*5)bubbles(at('sink',rnd(.25),-.1,rnd(.15)),2,.08);
  if(st.sinkOn&&!RMm&&Math.random()<dt*6)spawn(TEX.drop,at('sink',rnd(.06),-.13,-.07+rnd(.06)),V(rnd(.3),.3,rnd(.3)),.025,.4,0,2.4);
  for(let i=0;i<3;i++)rackPlates[i].visible=i<st.rk;
  /* 그릇장 */
  const bp=t-st.cbT;
  st.cbA=lerp(st.cbA,bp<2.3?1.75:0,1-Math.exp(-dt*7));cbDoor.rotation.y=st.cbA;
  const fp2=(bp-.15)/.8;
  if(!st.cbArr&&fp2>=0&&fp2<1){
    cbFly.visible=true;const e=fp2*fp2*(3-2*fp2),u=1-e;
    cbFly.position.set(u*u*cbFrom.x+2*u*e*cbCtl.x+e*e*cbTo.x,u*u*cbFrom.y+2*u*e*cbCtl.y+e*e*cbTo.y,u*u*cbFrom.z+2*u*e*cbCtl.z+e*e*cbTo.z);
    cbFly.rotation.set(0,0,(PI/2+.12)*(1-e));
  }else if(!st.cbArr&&fp2>=1){st.cbArr=1;st.cs=Math.min(7,st.cs+1);cbFly.visible=false;sparkle(V(CX+.27,CY+.2,CZ+.15),5,.12)}
  else if(st.cbArr)cbFly.visible=false;
  for(let i=0;i<7;i++)cbStack[i].visible=i<st.cs;
  /* 쓰레기통 */
  const tp=t-st.trT,kt=1-Math.exp(-dt*10);
  st.lA=lerp(st.lA,tp<1.5?1.25:0,kt);st.lB=lerp(st.lB,tp<1.5&&st.trMode?1.25:0,kt);
  lidA.rotation.z=-st.lA;lidB.rotation.z=-st.lB;
  const pf=(tp-.25)/.55;
  if(pf>=0&&pf<1){const y=1.0-.58*pf*pf;
    paper.visible=y>.45;paper.position.set(1.88,y,-.01);paper.rotation.set(t*5,t*4,0);
    bottle.visible=st.trMode&&y>.45;bottle.position.set(1.88,y+.05,.31);bottle.rotation.set(t*4,0,t*3);
  }else{paper.visible=false;bottle.visible=false}
  /* 환풍기 */
  st.fanV=lerp(st.fanV,st.fan?16:0,1-Math.exp(-dt*(st.fan?2:.9)));
  blades.rotation.z-=st.fanV*dt;
  if(st.fan&&!RMm&&Math.random()<dt*5){U.set(SX+rnd(.55),1.0+Math.random()*.25,SZ+rnd(.3));spawn(TEX.soft,U,V((SX-U.x)*.5,.5,-.06),.08,1.0,1.2)}
}

return{act,update,
  fix:{stove:[SX,TOP+.01,SZ+.27],hood:[SX,1.74,-1.18],fridge:[FX,1.84,FZ+.1],sink:[SKX,TOP+.42,SKZ-.2],cupboard:[CX+.1,CY+.24,CZ+.18],trash:[1.9,.5,.15]}};
}
});
