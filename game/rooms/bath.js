/* 욕실 (お風呂場) */
HOUSE.add({
id:'bath',
name:['お風呂場{ふろば}','욕실'],
cam:{yaw:-.14,pitch:.3,tx:.1,ty:.92,tz:-.5},
fit:2.4,
bounds:{x:[-1.8,1.8],y:[.15,2],z:[-1.45,.9]},
/* 문장: [일본어(칩은 띄어쓰기, 한자{읽기}), ます형 마지막 칩, 한국어, 팁] */
PH:{
 mizu_dasu:['水{みず} を 出{だ}す','出{だ}します','물을 틀다',"물을 '틀다'는 出{だ}す."],
 mizu_tomeru:['水{みず} を 止{と}める','止{と}めます','물을 잠그다',"물을 '잠그다'는 止{と}める."],
 te_arau:['手{て} を 洗{あら}う','洗{あら}います','손을 씻다'],
 kao_arau:['顔{かお} を 洗{あら}う','洗{あら}います','세수하다',"'세수하다'는 일본어로 '얼굴을 씻다'라고 해요."],
 hamigaki:['歯{は}ブラシ に 歯磨{はみが}き粉{こ} を つける','つけます','칫솔에 치약을 짜다',"'짜다'를 직역한 ×(絞{しぼ}る)는 안 써요."],
 migaku:['歯{は} を 磨{みが}く','磨{みが}きます','이를 닦다','이를 닦을 땐 磨{みが}く, 물기를 닦을 땐 拭{ふ}く.'],
 yusugu:['口{くち} を ゆすぐ','ゆすぎます','입을 헹구다'],
 awa:['泡{あわ} を 立{た}てる','立{た}てます','거품을 내다','泡立{あわだ}てる 한 단어로도 말해요.'],
 soru:['ひげ を 剃{そ}る','剃{そ}ります','면도하다',"'면도하다'는 일본어로 '수염을 깎다'라고 해요."],
 tokasu:['髪{かみ} を とかす','とかします','머리를 빗다'],
 kakeru:['ドライヤー を かける','かけます','드라이하다',"'드라이기를 하다'가 아니라 かける를 써요."],
 kawakasu:['髪{かみ} を 乾{かわ}かす','乾{かわ}かします','머리를 말리다'],
 miru:['鏡{かがみ} を 見{み}る','見{み}ます','거울을 보다'],
 kumoru:['鏡{かがみ} が 曇{くも}る','曇{くも}ります','거울에 김이 서리다',"직역하면 '거울이 흐려지다'. 曇{くも}る는 날씨가 흐릴 때도 써요."],
 kagami_fuku:['鏡{かがみ} を 拭{ふ}く','拭{ふ}きます','거울을 닦다','김·물기를 닦을 땐 拭{ふ}く. 반짝반짝 광을 낼 땐 磨{みが}く도 써요.'],
 kao_fuku:['顔{かお} を 拭{ふ}く','拭{ふ}きます','얼굴을 닦다','물기를 닦을 땐 拭{ふ}く, 이를 닦을 땐 磨{みが}く.'],
 karada_fuku:['体{からだ} を 拭{ふ}く','拭{ふ}きます','몸을 닦다'],
 akeru:['ふた を 開{あ}ける','開{あ}けます','뚜껑을 열다'],
 shimeru:['ふた を 閉{し}める','閉{し}めます','뚜껑을 닫다'],
 ageru:['便座{べんざ} を 上{あ}げる','上{あ}げます','변기 시트를 올리다'],
 sageru:['便座{べんざ} を 下{さ}げる','下{さ}げます','변기 시트를 내리다',"같은 '내리다'라도 물은 流{なが}す, 시트는 下{さ}げる."],
 nagasu:['水{みず} を 流{なが}す','流{なが}します','물을 내리다',"'내리다'를 직역한 ×(下{お}ろす)는 틀려요. トイレを流{なが}す라고도 해요."],
 tsumaru:['トイレ が 詰{つ}まる','詰{つ}まります','변기가 막히다'],
 tsukau:['ウォシュレット を 使{つか}う','使{つか}います','비데를 쓰다'],
 osu:['ボタン を 押{お}す','押{お}します','버튼을 누르다'],
 kireru:['トイレットペーパー が 切{き}れる','切{き}れます','휴지가 떨어지다',"'떨어지다'를 직역한 ×(落{お}ちる)는 틀려요. なくなる도 괜찮아요."],
 kaeru:['トイレットペーパー を 替{か}える','替{か}えます','휴지를 갈다'],
 oyu_dasu:['お湯{ゆ} を 出{だ}す','出{だ}します','따뜻한 물을 틀다'],
 abiru:['シャワー を 浴{あ}びる','浴{あ}びます','샤워하다','회화에서는 シャワーする도 써요.'],
 oyu_tomeru:['お湯{ゆ} を 止{と}める','止{と}めます','따뜻한 물을 잠그다'],
 tameru:['お湯{ゆ} を ためる','ためます','욕조에 물을 받다',"'물을 받다'를 직역한 ×(水{みず}を受{う}ける)는 안 써요."],
 tsukaru:['湯船{ゆぶね} に つかる','つかります','욕조에 몸을 담그다'],
 hairu:['お風呂{ふろ} に 入{はい}る','入{はい}ります','목욕하다, 씻다',"'씻고 올게'는 お風呂{ふろ}入{はい}ってくる. 샤워만 해도 이렇게 말해요."],
 nuku:['お湯{ゆ} を 抜{ぬ}く','抜{ぬ}きます','욕조 물을 빼다',"물을 '빼다'는 抜{ぬ}く."],
 kami_arau:['髪{かみ} を 洗{あら}う','洗{あら}います','머리를 감다','회화에서는 頭{あたま}を洗{あら}う, シャンプーする도 많이 써요.'],
 awa_nagasu:['泡{あわ} を 流{なが}す','流{なが}します','거품을 헹궈 내다'],
 rinse:['リンス を する','します','린스하다'],
 sarasara:['髪{かみ} が さらさらに なる','なります','머릿결이 부드러워지다','さらさら는 머릿결이 매끄러운 느낌이에요.'],
 karada_arau:['体{からだ} を 洗{あら}う','洗{あら}います','몸을 씻다'],
 haku:['スリッパ を 履{は}く','履{は}きます','슬리퍼를 신다','신발·양말·바지처럼 아래에 신고 입는 건 履{は}く.'],
 nugu:['スリッパ を 脱{ぬ}ぐ','脱{ぬ}ぎます','슬리퍼를 벗다'],
 noru:['体重計{たいじゅうけい} に 乗{の}る','乗{の}ります','체중계에 올라가다',"'올라가다'지만 乗{の}る를 써요."],
 hakaru:['体重{たいじゅう} を 量{はか}る','量{はか}ります','몸무게를 재다'],
 kanki:['窓{まど} を 開{あ}けて 換気{かんき}する','換気{かんき}します','창문을 열어 환기시키다',"'환기시키다'도 일본어로는 換気{かんき}する라고 해요."],
 mado_shimeru:['窓{まど} を 閉{し}める','閉{し}めます','창문을 닫다'],
 hiki_akeru:['引{ひ}き出{だ}し を 開{あ}ける','開{あ}けます','서랍을 열다'],
 hiki_shimeru:['引{ひ}き出{だ}し を 閉{し}める','閉{し}めます','서랍을 닫다'],
 senzai:['洗剤{せんざい} を かける','かけます','세제를 뿌리다',"세제를 '뿌리다'는 かける. スプレーする도 써요."],
 kabi_toru:['カビ を 取{と}る','取{と}ります','곰팡이를 없애다'],
 kabitori:['カビ取{と}り剤{ざい} を かける','かけます','곰팡이 제거제를 뿌리다'],
 hameru:['ゴム手袋{てぶくろ} を はめる','はめます','고무장갑을 끼다',"장갑을 '끼다'는 はめる. する도 괜찮아요."],
 hazusu:['ゴム手袋{てぶくろ} を 外{はず}す','外{はず}します','고무장갑을 벗다',"장갑을 '벗다'는 外{はず}す."],
 kosuru:['スポンジ で こする','こすります','스펀지로 문지르다'],
 aka_otosu:['水垢{みずあか} を 落{お}とす','落{お}とします','물때를 닦아 내다',"때·얼룩을 '지우다'는 落{お}とす."],
 tsumekae:['シャンプー を 詰{つ}め替{か}える','詰{つ}め替{か}えます','샴푸를 리필하다',"'리필하다'는 詰{つ}め替{か}える. 리필 제품은 詰{つ}め替{か}え用{よう}."],
 kabi_haeru:['目地{めじ} に カビ が 生{は}える','生{は}えます','줄눈에 곰팡이가 끼다',"곰팡이가 '끼다/피다'는 生{は}える. 目地{めじ}는 타일 사이 줄눈."],
 aka_tsuku:['水垢{みずあか} が つく','つきます','물때가 끼다',"물때가 '끼다'는 つく."],
 kami_tsumaru:['排水口{はいすいこう} に 髪{かみ}の毛{け} が 詰{つ}まる','詰{つ}まります','하수구에 머리카락이 끼다',"구멍이 막힐 땐 詰{つ}まる. トイレが詰{つ}まる와 같은 말이에요."],
 kami_toru:['髪{かみ}の毛{け} を 取{と}る','取{と}ります','머리카락을 빼다']
},
/* 물건 이름: [일본어, 한국어, 팁] */
W:{
 toilet:['便器{べんき}','변기','회화에서는 변기도 그냥 トイレ라고 해요.'],lid:['ふた','뚜껑'],seat:['便座{べんざ}','변기 시트'],
 bidet:['ウォシュレット','비데','일본에서 ビデ는 비데에 있는 여성용 버튼 이름이에요.'],
 paper:['トイレットペーパー','휴지','티슈는 ティッシュ. 티슈는 물에 안 녹아서 변기에 버리면 안 돼요.'],
 towel:['タオル','수건'],basin:['洗面台{せんめんだい}','세면대'],faucet:['蛇口{じゃぐち}','수도꼭지'],mirror:['鏡{かがみ}','거울'],
 cup:['コップ','컵'],brush:['歯{は}ブラシ','칫솔'],paste:['歯磨{はみが}き粉{こ}','치약'],
 foam:['洗顔{せんがん}フォーム','폼클렌징','일본에서 クレンジング는 메이크업 리무버예요.'],
 razor:['カミソリ','면도기'],comb:['くし','빗'],dryer:['ドライヤー','드라이기'],shower:['シャワー','샤워기'],
 tub:['浴槽{よくそう}','욕조','회화에서는 湯船{ゆぶね}, お風呂{ふろ}라고도 해요.'],
 shampoo:['シャンプー','샴푸'],rinse:['リンス','린스'],soap:['ボディーソープ','바디워시','일본에서는 바디워시보다 ボディーソープ라고 해요.'],
 slip:['スリッパ','욕실화','일본 집 욕실에서는 맨발이고, 화장실에는 전용 スリッパ가 있어요.'],scale:['体重計{たいじゅうけい}','체중계'],
 window:['窓{まど}','창문'],drawer:['引{ひ}き出{だ}し','서랍'],detergent:['洗剤{せんざい}','세제','욕실 청소용은 お風呂用{ふろよう}洗剤{せんざい}.'],
 kabitori:['カビ取{と}り剤{ざい}','곰팡이 제거제'],gloves:['ゴム手袋{てぶくろ}','고무장갑'],sponge:['スポンジ','스펀지'],
 refill:['詰{つ}め替{か}え用{よう}','리필 제품'],mold:['カビ','곰팡이','目地{めじ}는 타일 사이 줄눈이에요.'],aka:['水垢{みずあか}','물때'],
 drain:['排水口{はいすいこう}','하수구']
},
make(E){
const {T,PI,M,rbox,V2,add,grp,L1,flat,part,parts,plant,cv,C,MAT,TEX,rnd,lerp,clamp,at}=E,R=E.root;
const {PINK,MINT,YEL,SKY,LAV,PEACH}=C,mPor=MAT.por,mPorD=MAT.porD,mChr=MAT.chr,mWood=MAT.wood,mGlass=MAT.glass,streamM=MAT.stream;
const RW=4.2;

/* 텍스처 */
const mirT=cv(128,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#f6fcff');g.addColorStop(1,'#b8dcec');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.moveTo(34,0);x.lineTo(58,0);x.lineTo(0,76);x.lineTo(0,44);x.fill();x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.moveTo(76,0);x.lineTo(86,0);x.lineTo(14,128);x.lineTo(4,128);x.fill()});
const fogT=cv(128,128,(x,w,h)=>{x.fillStyle='rgba(255,255,255,.8)';x.fillRect(0,0,w,h);for(let i=0;i<60;i++){x.fillStyle=`rgba(255,255,255,${(Math.random()*.3).toFixed(2)})`;x.beginPath();x.arc(Math.random()*w,Math.random()*h,2+Math.random()*6,0,7);x.fill()}});
const swirlT=cv(128,128,(x,w)=>{x.fillStyle='#a8dcf0';x.fillRect(0,0,w,w);x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=5;for(let k=0;k<3;k++){x.beginPath();for(let a=0;a<9;a+=.1){const r=4+a*6;x.lineTo(64+r*Math.cos(a+k*2.1),64+r*Math.sin(a+k*2.1))}x.stroke()}});
const grateT=cv(128,128,x=>{x.fillStyle='#dfe6ea';x.beginPath();x.arc(64,64,63,0,7);x.fill();x.fillStyle='#8a979e';for(let i=-3;i<=3;i++)x.fillRect(64+i*14-4,24,8,80)});
const skyT=cv(128,96,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9fd8ff');g.addColorStop(1,'#e8f7ff');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#fff';[[30,34,14],[44,30,12],[58,36,10],[92,62,10],[104,58,13]].forEach(c=>{x.beginPath();x.arc(c[0],c[1],c[2],0,7);x.fill()})});
const paneT=cv(128,160,(x,w,h)=>{x.fillStyle='rgba(255,255,255,.86)';x.fillRect(0,0,w,h);x.fillStyle='rgba(220,240,255,.6)';for(let i=0;i<40;i++){x.beginPath();x.arc(Math.random()*w,Math.random()*h,3+Math.random()*7,0,7);x.fill()}x.strokeStyle='#ffd66e';x.lineWidth=12;x.strokeRect(6,6,w-12,h-12)});
const frameT=cv(160,112,(x,w,h)=>{x.fillStyle='#ffd66e';const r=26;x.beginPath();x.moveTo(r,0);x.arcTo(w,0,w,h,r);x.arcTo(w,h,0,h,r);x.arcTo(0,h,0,0,r);x.arcTo(0,0,w,0,r);x.fill();x.globalCompositeOperation='destination-out';x.fillRect(16,16,w-32,h-32)});
const moldT=cv(128,224,(x,w,h)=>{
  const dot=(cx,cy,sp,n)=>{for(let i=0;i<n;i++){x.fillStyle=Math.random()<.6?'rgba(40,52,38,.85)':'rgba(70,86,58,.7)';x.beginPath();x.arc(cx+(Math.random()-.5)*sp,cy+(Math.random()-.5)*sp,1+Math.random()*3,0,7);x.fill()}};
  for(let y=0;y<h;y+=4)dot(32,y,8,2);for(let xx=0;xx<w;xx+=4){dot(xx,107,8,2);dot(xx,213,7,2)}for(let y=0;y<h;y+=4)dot(124,y,10,3);dot(80,160,30,30);dot(100,60,24,18);
});
const akaT=cv(160,128,(x,w,h)=>{for(let i=0;i<14;i++){const sx=10+Math.random()*(w-20),len=30+Math.random()*80;const g=x.createLinearGradient(0,0,0,len);g.addColorStop(0,'rgba(214,176,120,.75)');g.addColorStop(1,'rgba(214,176,120,0)');x.fillStyle=g;x.fillRect(sx,4,3+Math.random()*4,len)}x.strokeStyle='rgba(235,230,220,.9)';x.lineWidth=3;for(let i=0;i<6;i++){x.beginPath();x.arc(20+Math.random()*(w-40),20+Math.random()*(h-40),5+Math.random()*9,0,7);x.stroke()}});
const clothT=cv(64,64,x=>{x.fillStyle='#ff9fb7';x.beginPath();x.moveTo(14,6);x.arcTo(58,6,58,58,12);x.arcTo(58,58,6,58,12);x.arcTo(6,58,6,6,12);x.arcTo(6,6,58,6,12);x.fill();x.strokeStyle='#fff';x.lineWidth=3;x.setLineDash([5,4]);x.strokeRect(14,14,36,36)});
const dispC=document.createElement('canvas');dispC.width=160;dispC.height=64;
const dispT=new T.CanvasTexture(dispC);
const disp=v=>{const x=dispC.getContext('2d');x.fillStyle='#4a3b52';x.fillRect(0,0,160,64);x.fillStyle='#ffd0de';x.font='bold 44px ui-monospace,Menlo,monospace';x.textAlign='center';x.textBaseline='middle';x.fillText(v.toFixed(1),80,34);dispT.needsUpdate=true};disp(0);
const waterM=E.waterM;

/* 방 */
E.shell({w:RW,d:3.2,h:2.6,lowH:1.1,
  low:{t:'tile',bg:'#b7ecdc',gr:'#f0fffa',size:.8,em:0x555555},
  up:{t:'tile',bg:'#ffe9d6',gr:'#fff8f0',size:1,em:0x262626},
  trim:0xffb3c6,
  floor:{t:'tile',bg:'#ffc9d6',gr:'#ffffff',alt:'#fff0f4',size:.8,em:0x1e1e1e,rough:.6},
  base:0xe8c8d6});
flat(add(R,rbox(.52,.03,.86,.015),M(0xffd3df,{roughness:1}),.98,.015,-.72));

/* 창문 */
let paneR;
{
  const g=part('window',RW/2-.004,1.9,-.3),v=grp(g);v.rotation.y=-PI/2;
  flat(add(v,new T.PlaneGeometry(.74,.5),new T.MeshBasicMaterial({map:skyT}),0,0,.002));
  flat(add(v,new T.PlaneGeometry(.37,.5),new T.MeshBasicMaterial({map:paneT,transparent:true}),-.185,0,.006));
  paneR=flat(add(v,new T.PlaneGeometry(.37,.5),new T.MeshBasicMaterial({map:paneT,transparent:true}),.185,0,.01));
  flat(add(v,new T.PlaneGeometry(.86,.6),new T.MeshBasicMaterial({map:frameT,transparent:true}),0,0,.014));
  plant(R,RW/2-.1,1.61,-.08,.9,0xffb3c6);
  flat(add(R,rbox(.18,.02,.6,.01),mWood,RW/2-.09,1.6,-.3));
}

/* 변기 */
const TX=-1.25;
let bowlWater;
{
  const g=part('toilet',TX,0,0);
  add(g,rbox(.52,.46,.22,.06),mPor,0,.66,-1.47);
  add(g,rbox(.56,.055,.26,.026),mPor,0,.915,-1.47);
  add(g,new T.SphereGeometry(.022,14,12),M(0xff9fb7,{roughness:.35}),-.19,.83,-1.355);
  const bowl=add(g,new T.LatheGeometry(V2([[.12,0],[.14,.06],[.16,.18],[.2,.3],[.225,.37],[.235,.405],[.225,.42],[.2,.415],[.17,.37],[.14,.3],[.001,.29]]),40),mPorD,0,0,-1.0);
  bowl.scale.z=1.28;
  bowlWater=L1(add(g,new T.CircleGeometry(.15,32),M(0xffffff,{map:swirlT,roughness:.1,transparent:true,opacity:.9}),0,.305,-1.0,-PI/2));
  bowlWater.scale.y=1.25;
  plant(R,TX+.17,.943,-1.47,.8,0xa8e6d2);
}
{
  const s=part('seat',TX,.425,-1.26);
  add(s,new T.TorusGeometry(.17,.03,12,40),mPor,0,0,.26,-PI/2).scale.y=1.28;
  const l=part('lid',TX,.425,-1.26);
  add(l,new T.CylinderGeometry(.215,.215,.04,40),M(0xffbfd0,{roughness:1}),0,.036,.26).scale.z=1.28;
  parts.seat.driven=parts.lid.driven=true;
}
{
  const g=part('bidet',TX+.26,.44,-1.02);
  add(g,rbox(.085,.07,.26,.03),mPor);
  add(g,new T.CylinderGeometry(.016,.016,.014,16),M(0x7cc4ff),0,.038,.04);
  add(g,new T.CylinderGeometry(.016,.016,.014,16),M(0xff9fb7),0,.038,-.01);
  add(g,rbox(.05,.01,.05,.004),M(0xd9f0ff),0,.036,-.08);
}
let roll,sheet;
{
  const g=part('paper',-2.02,.68,-.72);
  add(g,rbox(.13,.02,.24,.01),mWood,-.01,.09,0);
  roll=add(g,new T.CylinderGeometry(.065,.065,.12,32),M(0xffffff,{roughness:.85}),0,0,0,PI/2);
  add(g,new T.CylinderGeometry(.024,.024,.126,20),M(0xd8b48a),0,0,0,PI/2);
  sheet=add(g,new T.PlaneGeometry(.11,.16),M(0xffffff,{roughness:.85,side:T.DoubleSide}),.066,-.08,0,0,PI/2);
}
{
  const g=part('towel',TX,1.5,-1.47);
  add(g,rbox(.66,.03,.25,.012),mWood,0,-.03,0);
  [MINT,0xffffff,PINK].forEach((c,i)=>add(g,rbox(.48,.075,.22,.035),M(c,{roughness:.95}),-.05,.025+i*.078,0));
  plant(g,.25,-.015,0,.8,YEL);
}

/* 세면대 */
const VX=.05;
{
  const y=M(YEL,{roughness:.45});
  add(R,rbox(.03,.73,.5,.012),y,VX-.465,.435,-1.34);add(R,rbox(.03,.73,.5,.012),y,VX+.465,.435,-1.34);
  add(R,new T.BoxGeometry(.9,.73,.02),y,VX,.435,-1.58);
  add(R,new T.BoxGeometry(.9,.02,.48),M(0xfff6dc),VX,.08,-1.34);
  add(R,new T.BoxGeometry(.9,.07,.44),M(0xe9b9c9),VX,.035,-1.33);
  add(R,rbox(1.02,.05,.55,.02),mPor,VX,.815,-1.33);
}
let basinWater;
{
  const g=part('basin',VX,.84,-1.28);
  add(g,new T.LatheGeometry(V2([[.001,0],[.09,0],[.15,.025],[.2,.07],[.228,.13],[.235,.155],[.225,.16],[.205,.12],[.16,.07],[.1,.045],[.001,.042]]),40),mPorD);
  add(g,new T.CircleGeometry(.025,20),mChr,0,.046,0,-PI/2);
  basinWater=L1(add(g,new T.CircleGeometry(.19,32),M(0x9fdcf2,{roughness:.05,transparent:true,opacity:0}),0,.05,0,-PI/2));
}
let tapStream,tapLever;
{
  const g=part('faucet',VX,.84,-1.5);
  add(g,new T.CylinderGeometry(.022,.026,.28,20),mChr,0,.14,0);
  add(g,new T.TorusGeometry(.1,.018,12,28,PI),mChr,0,.28,.1,0,PI/2);
  add(g,new T.CylinderGeometry(.02,.017,.04,16),mChr,0,.265,.2);
  tapLever=grp(g,.03,.2,0);
  add(tapLever,new T.CylinderGeometry(.009,.009,.1,12),mChr,.05,0,0,0,0,PI/2);
  add(tapLever,new T.SphereGeometry(.018,12,10),M(0xff9fb7,{roughness:.35}),.1,0,0);
  tapStream=L1(add(g,new T.CylinderGeometry(.011,.011,.2,12,1,true),streamM,0,.145,.2));tapStream.visible=false;
}
/* 서랍과 청소 용품 */
let drawerG;
{
  const y=M(YEL,{roughness:.45});
  add(R,rbox(.9,.43,.035,.025),y,VX,.335,-1.095);
  add(R,rbox(.2,.03,.03,.015),M(0xff9fb7,{roughness:.35}),VX,.46,-1.07);
  drawerG=part('drawer',VX,0,-1.34);parts.drawer.driven=true;
  add(drawerG,rbox(.9,.22,.035,.025),y,0,.67,.245);
  add(drawerG,new T.SphereGeometry(.032,18,14),M(0xff9fb7,{roughness:.35}),0,.67,.275);
  const wi=M(0xfffaf0,{roughness:.6});
  add(drawerG,new T.BoxGeometry(.84,.012,.44),wi,0,.575,0);
  add(drawerG,new T.BoxGeometry(.012,.16,.44),wi,-.42,.65,0);add(drawerG,new T.BoxGeometry(.012,.16,.44),wi,.42,.65,0);
  add(drawerG,new T.BoxGeometry(.84,.16,.012),wi,0,.65,-.215);
  const B=.581;
  const spray=(k,x,col)=>{
    const g=part(k,x,B,-.03,drawerG);
    add(g,rbox(.075,.12,.055,.022),M(col,{roughness:.35}),0,.06,0);
    add(g,rbox(.06,.035,.06,.01),M(0xffffff,{roughness:.4}),0,.045,0);
    add(g,new T.CylinderGeometry(.013,.016,.03,12),M(0xffffff,{roughness:.4}),0,.135,0);
    add(g,rbox(.04,.035,.085,.01),M(0xffffff,{roughness:.4}),0,.16,.018);
    add(g,rbox(.015,.04,.015,.005),M(0xffffff,{roughness:.4}),0,.13,.045,.4);
    parts[k].nz=new T.Vector3(0,.165,.07);
  };
  spray('detergent',-.32,0x8fd0ff);
  spray('kabitori',-.2,0xff8fa8);
  {
    const g=part('refill',-.06,B,-.06,drawerG);
    add(g,rbox(.1,.13,.035,.016),M(LAV,{roughness:.4}),0,.065,0);
    add(g,rbox(.06,.05,.005,.004),M(0xffffff,{roughness:.5}),0,.06,.019);
    add(g,new T.CylinderGeometry(.01,.01,.025,12),M(0xffffff,{roughness:.4}),.03,.14,0);
  }
  {
    const g=part('sponge',.1,B,.08,drawerG);
    add(g,rbox(.12,.04,.08,.012),M(0xffe066,{roughness:.9}),0,.02,0);
    add(g,rbox(.12,.016,.08,.006),M(0x7fd69b,{roughness:.9}),0,.048,0);
  }
  {
    const g=part('gloves',.27,B,-.02,drawerG),gm=M(0xff9fb7,{roughness:.55});
    const glove=(x,z,ry)=>{const h=grp(g,x,.012,z);h.rotation.y=ry;add(h,rbox(.075,.018,.1,.009),gm,0,0,0);
      for(let i=0;i<4;i++)add(h,new T.CylinderGeometry(.009,.009,.06,8),gm,-.027+i*.018,0,-.075,PI/2);
      add(h,new T.CylinderGeometry(.01,.01,.05,8),gm,.045,0,-.02,PI/2,0,-.8);
      add(h,new T.CylinderGeometry(.04,.036,.07,16),gm,0,0,.08,PI/2);};
    glove(-.03,0,.2);glove(.05,.03,-.15);
  }
}
let fogPlane;
{
  const g=part('mirror',VX,1.64,-1.585);
  add(g,new T.TorusGeometry(.31,.04,16,56),M(YEL,{roughness:.35}),0,0,.02);
  flat(add(g,new T.CircleGeometry(.31,56),new T.MeshBasicMaterial({map:mirT}),0,0,.012));
  fogPlane=L1(add(g,new T.CircleGeometry(.31,56),new T.MeshBasicMaterial({map:fogT,transparent:true,opacity:0,depthWrite:false}),0,0,.016));
  [[-.26,.22],[.26,.22],[0,.36]].forEach(a=>add(g,new T.SphereGeometry(.025,12,10),M(0xffffff,{emissive:0xfff0c8,roughness:.3}),a[0],a[1],.04));
}
flat(add(R,rbox(.9,.02,.15,.008),mGlass,VX,1.17,-1.52));
add(R,rbox(.02,.05,.12,.006),mChr,VX-.43,1.15,-1.53);add(R,rbox(.02,.05,.12,.006),mChr,VX+.43,1.15,-1.53);
{
  const g=part('cup',VX-.33,1.18,-1.5);
  add(g,new T.CylinderGeometry(.055,.046,.14,24),M(MINT,{roughness:.3}),0,.07,0);
}
let pasteBlob;
{
  const g=part('brush',VX-.335,1.2,-1.5);
  const brush=(col,bcol,rz,dx)=>{const b=grp(g,dx,0,0);b.rotation.z=rz;add(b,rbox(.02,.26,.016,.008),M(col,{roughness:.4}),0,.14,0);add(b,rbox(.026,.055,.02,.008),M(0xffffff,{roughness:.4}),0,.29,0);add(b,new T.BoxGeometry(.02,.04,.022),M(bcol),0,.29,.018);return b};
  brush(0x7cc4ff,0xffe08a,.2,.012);
  const b=brush(0xff9fb7,0xa8e6d2,-.22,-.012);
  pasteBlob=L1(add(b,new T.CylinderGeometry(.01,.01,.042,12),M(0xe6fbf5,{roughness:.4}),0,.29,.036));pasteBlob.visible=false;
}
function tube(k,x,cap,band){
  const g=part(k,x,1.18,-1.5);
  add(g,new T.CylinderGeometry(.022,.022,.035,16),M(cap,{roughness:.35}),0,.018,0);
  add(g,new T.CylinderGeometry(.048,.03,.17,24),M(0xffffff,{roughness:.35}),0,.12,0).scale.z=.55;
  add(g,new T.CylinderGeometry(.0475,.0422,.05,24),M(band,{roughness:.35}),0,.165,0).scale.z=.56;
  add(g,new T.BoxGeometry(.1,.022,.03),M(0xf4f4f4),0,.215,0);
}
tube('paste',VX-.16,0xff8fa8,0xff8fa8);
tube('foam',VX+.01,0x7fd8c0,0xa8e6d2);
{
  const g=part('razor',VX+.17,1.18,-1.5),r=grp(g);r.rotation.z=-.12;
  add(r,new T.CylinderGeometry(.026,.026,.012,16),mChr,0,.006,0);
  add(r,new T.CylinderGeometry(.012,.012,.17,12),M(LAV,{roughness:.35}),0,.095,0);
  add(r,rbox(.075,.026,.022,.008),M(0xffffff,{roughness:.3}),0,.19,0);
  add(r,new T.BoxGeometry(.07,.006,.024),M(0x9aa7af,{metalness:.6,roughness:.2}),0,.19,.004);
}
{
  const g=part('comb',VX+.33,1.18,-1.53),c=grp(g);c.rotation.z=.5;
  const m=M(PEACH,{roughness:.4});
  add(c,rbox(.17,.028,.012,.006),m,0,.06,0);
  for(let i=0;i<11;i++)add(c,new T.BoxGeometry(.006,.035,.008),m,-.075+i*.015,.03,0);
}
{
  const g=part('dryer',-.66,1.38,-1.48),y=M(0xffadc2,{roughness:.35});
  add(g,new T.CylinderGeometry(.06,.06,.2,24),y,0,.06,0,0,0,PI/2);
  add(g,new T.CylinderGeometry(.045,.035,.07,20),M(0xff8fa8,{roughness:.4}),-.13,.06,0,0,0,PI/2);
  add(g,new T.CylinderGeometry(.058,.058,.012,24),M(0xffffff,{roughness:.4}),.105,.06,0,0,0,PI/2);
  add(g,rbox(.05,.17,.05,.022),y,.02,-.07,0);
  add(g,new T.TorusGeometry(.045,.01,8,24),mChr,.02,-.02,0,PI/2);
  add(g,rbox(.05,.03,.12,.01),mChr,.02,-.02,-.06);
  add(g,new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(.02,-.155,0),new T.Vector3(0,-.25,.03),new T.Vector3(.06,-.34,.02),new T.Vector3(.02,-.44,-.08)]),24,.006,6),M(0xffffff,{roughness:.6}));
}
add(R,rbox(.08,.1,.02,.01),mPor,-.64,.93,-1.59);

/* 욕조와 샤워 */
let tubWater,tubStream;
{
  const g=part('tub',1.7,0,-.75),sk=M(SKY,{roughness:.3,envMap:E.envTex,envMapIntensity:.25});
  add(g,rbox(.09,.56,1.7,.04),sk,-.355,.28,0);
  add(g,rbox(.09,.56,1.7,.04),mPor,.355,.28,0);
  add(g,rbox(.8,.56,.09,.04),mPor,0,.28,-.805);
  add(g,rbox(.8,.56,.09,.04),sk,0,.28,.805);
  add(g,new T.BoxGeometry(.64,.08,1.54),M(0xf6fbfd,{roughness:.25}),0,.04,0);
  add(g,new T.CylinderGeometry(.025,.025,.006,16),mChr,0,.082,.55);
  add(g,new T.CylinderGeometry(.025,.025,.14,16),mChr,.33,.72,.45,0,0,PI/2);
  add(g,new T.CylinderGeometry(.02,.016,.03,16),mChr,.27,.705,.45);
  add(g,new T.SphereGeometry(.028,12,10),M(0xff9fb7,{roughness:.35}),.38,.8,.45);
  tubWater=L1(add(g,new T.BoxGeometry(.63,1,1.53),waterM(),0,.08,0));tubWater.visible=false;
  tubStream=L1(add(g,new T.CylinderGeometry(.014,.014,1,12,1,true),streamM,.27,.4,.45));tubStream.visible=false;
}
const duck=grp(R,1.35,.585,-.3);duck.rotation.y=-PI/2+.4;
{
  const y=M(0xffd23f,{roughness:.35});
  add(duck,new T.SphereGeometry(.06,20,16),y,0,.03,0).scale.set(1.25,.8,1);
  add(duck,new T.SphereGeometry(.04,18,14),y,.045,.085,0);
  add(duck,new T.ConeGeometry(.016,.045,12),M(0xff8a3d,{roughness:.4}),.095,.08,0,0,0,-PI/2);
  add(duck,new T.SphereGeometry(.007,8,8),M(0x222222),.07,.1,.022);add(duck,new T.SphereGeometry(.007,8,8),M(0x222222),.07,.1,-.022);
  add(duck,new T.SphereGeometry(.01,8,8),M(0xff9fb7),.062,.082,.032);add(duck,new T.SphereGeometry(.01,8,8),M(0xff9fb7),.062,.082,-.032);
  add(duck,new T.ConeGeometry(.02,.05,10),y,-.075,.06,0,0,0,.9);
  L1(duck);
}
let showerStreams;
{
  const g=part('shower',2.06,0,-1.25);
  add(g,new T.CylinderGeometry(.014,.014,1.05,12),mChr,0,1.45,0);
  add(g,rbox(.06,.03,.04,.01),mChr,.02,.93,0);add(g,rbox(.06,.03,.04,.01),mChr,.02,1.97,0);
  add(g,rbox(.05,.05,.06,.015),mChr,-.02,1.78,0);
  const h=grp(g,-.04,1.8,0);h.rotation.z=.55;
  add(h,new T.CylinderGeometry(.02,.024,.2,16),mPor,0,.1,0);
  add(h,new T.CylinderGeometry(.07,.07,.035,28),mPor,0,.22,0,0,0,PI/2);
  add(h,new T.CylinderGeometry(.056,.056,.006,28),M(SKY,{roughness:.4}),-.02,.22,0,0,0,PI/2);
  add(g,new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(-.04,1.79,0),new T.Vector3(-.13,1.5,.06),new T.Vector3(-.05,1.1,.08),new T.Vector3(-.02,.86,0)]),40,.011,8),M(0xd8e0e4,{metalness:.5,roughness:.3}));
  add(g,rbox(.06,.08,.24,.02),mChr,-.02,.82,0);
  add(g,rbox(.03,.02,.12,.008),mChr,-.06,.87,0);
  showerStreams=grp(g);showerStreams.visible=false;
  const hc=new T.Vector3(-.04-.22*Math.sin(.55),1.8+.22*Math.cos(.55),0),up=new T.Vector3(0,1,0);
  for(let i=0;i<10;i++){
    const a=i/10*PI*2,st0=hc.clone().add(new T.Vector3(-.52*.035*Math.cos(a),.85*.035*Math.cos(a),.035*Math.sin(a))),
      d=new T.Vector3(-.33+(Math.random()-.5)*.1,-1,Math.sin(a)*.1).normalize(),Ln=1.72,
      m=L1(add(showerStreams,new T.CylinderGeometry(.004,.004,Ln,6,1,true),streamM));
    m.position.copy(st0).addScaledVector(d,Ln/2);m.quaternion.setFromUnitVectors(up,d);
  }
}
add(R,rbox(.68,.03,.17,.012),mWood,1.7,1.08,-1.5);
function bottle(k,x,col,h,r,pump){
  const g=part(k,x,1.095,-1.5);
  add(g,new T.LatheGeometry(V2([[.001,0],[r*.92,0],[r,.012],[r,h*.82],[r*.8,h*.93],[r*.38,h],[r*.32,h+.02],[.001,h+.02]]),28),M(col,{roughness:.3}));
  add(g,new T.CylinderGeometry(r*1.012,r*1.012,h*.36,28,1,true),M(0xffffff,{roughness:.5}),0,h*.42,0);
  const p=grp(g,0,h+.02,0),w=M(0xffffff,{roughness:.3});
  if(pump){add(p,new T.CylinderGeometry(.012,.012,.05,12),w,0,.025,0);add(p,rbox(.036,.022,.03,.008),w,0,.06,0);add(p,rbox(.014,.012,.05,.005),w,0,.064,.03)}
  else add(p,new T.CylinderGeometry(r*.55,r*.6,.04,20),w,0,.02,0);
  parts[k].pump=p;parts[k].top=h+.08;
}
bottle('shampoo',1.47,LAV,.21,.055,true);
bottle('rinse',1.68,0xffb3c6,.17,.05,false);
bottle('soap',1.9,PEACH,.22,.065,true);
/* 곰팡이·물때 */
let moldMesh,akaMesh;
{
  const g=part('mold',1.96,.79,-1.595);
  moldMesh=flat(add(g,new T.PlaneGeometry(.24,.42),new T.MeshBasicMaterial({map:moldT,transparent:true,depthWrite:false})));moldMesh.receiveShadow=false;
  const a=part('aka',1.5,.7,-1.595);
  akaMesh=flat(add(a,new T.PlaneGeometry(.3,.24),new T.MeshBasicMaterial({map:akaT,transparent:true,depthWrite:false})));akaMesh.receiveShadow=false;
}

/* 바닥 */
let hair,puddle;
{
  const g=part('slip',-.45,0,.55);g.rotation.y=.15;
  const one=(x,z,ry)=>{const s=grp(g,x,0,z);s.rotation.y=ry;
    add(s,rbox(.12,.035,.27,.017),M(0xffd66e,{roughness:.6}),0,.0175,0);
    add(s,rbox(.1,.006,.24,.003),M(0xfff0c2,{roughness:.7}),0,.036,0);
    add(s,new T.CylinderGeometry(.064,.064,.12,20,1,true,-PI/2,PI),M(0xff9fb7,{roughness:.6,side:T.DoubleSide}),0,.036,.05,-PI/2);
    add(s,new T.SphereGeometry(.012,10,8),M(0xffffff),0,.1,.06);};
  one(0,0,.08);one(.17,-.03,-.05);
}
{
  const g=part('scale',.42,0,-.55);
  add(g,rbox(.32,.045,.32,.03),M(0xffc2d1,{roughness:.3}),0,.0225,0);
  flat(add(g,rbox(.28,.006,.28,.003),M(0xffffff,{roughness:.05,transparent:true,opacity:.6}),0,.047,0));
  flat(add(g,new T.PlaneGeometry(.1,.04),new T.MeshBasicMaterial({map:dispT}),0,.0515,.09,-PI/2));
}
{
  const g=part('drain',.75,0,.3);
  add(g,new T.CylinderGeometry(.085,.085,.008,32),mChr,0,.004,0);
  flat(add(g,new T.CircleGeometry(.07,32),M(0xffffff,{map:grateT,roughness:.4}),0,.0085,0,-PI/2));
  hair=grp(g,0,.012,0);
  const hm=M(0x4a3426,{roughness:.8});
  add(hair,new T.TorusKnotGeometry(.022,.0025,80,5,3,7),hm,0,.006,0,PI/2);
  add(hair,new T.TorusKnotGeometry(.016,.002,60,5,2,5),hm,.02,.004,.012,PI/2,0,.5);
  add(hair,new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(-.01,0,0),new T.Vector3(-.05,.002,.03),new T.Vector3(-.09,.001,.02)]),16,.0018,4),hm);
  puddle=L1(add(R,new T.CircleGeometry(.32,40),waterM(),.75,.004,.3,-PI/2));puddle.scale.setScalar(.01);
}
plant(R,-1.85,0,-1.35,2.2,0xffb3c6);

/* 상태와 동작 */
const st={tap:0,tapL:0,sh:0,shStep:0,tubT:0,tubL:0,fog:0,fogA:0,fogSaid:0,paper:1,paperL:1,lid:0,lidA:0,seat:0,seatA:0,flushT:-9,flushN:0,clog:0,clogL:0,
  dryT:-9,scT:-9,scV:-1,paste:0,pasteL:0,slip:0,bidT:-9,win:0,winL:0,drw:0,drwL:0,glove:0,mold:1,moldL:1,moldAt:0,aka:1,akaL:1,akaAt:0,hair:1,pud:0,pudL:0,wipeT:-9,lastDir:0};
const sounds=()=>E.waterSnd((st.tap?1:0)+(st.sh?1:0)+(st.tubT>st.tubL+.01?1:0));
const {bubbles,sparkle,splash,mist,spawn,cyc,anim,burst,blip}=E;

function act(k,t){
  let id;
  switch(k){
    case 'faucet':st.tap^=1;id=st.tap?'mizu_dasu':'mizu_tomeru';blip(1,0);break;
    case 'basin':if(!st.tap){st.tap=1;id='mizu_dasu'}else{id=cyc(k,['te_arau','kao_arau']);splash(at('basin',0,.08,0),16);burst('bandpass',1800,900,.5,.12)}break;
    case 'paste':anim(k,'squeeze',.5);st.paste=1;id='hamigaki';break;
    case 'brush':anim(k,'brush',1.2);if(st.paste)bubbles(at('brush',0,.3,.02),6,.04);st.paste=0;id='migaku';break;
    case 'cup':anim(k,'tilt',.9);id='yusugu';splash(at('cup',0,.15,0),8);break;
    case 'foam':anim(k,'squeeze',.5);id=cyc(k,['awa','kao_arau']);bubbles(at('foam',0,.25,0),12);break;
    case 'razor':anim(k,'slide',.9);id='soru';break;
    case 'comb':anim(k,'wig',.8);id='tokasu';break;
    case 'dryer':st.dryT=t;id=cyc(k,['kakeru','kawakasu']);burst('highpass',2500,1800,2.5,.08);break;
    case 'mirror':if(st.fog>.3){st.fogA=0;st.fogSaid=0;st.wipeT=t;id='kagami_fuku'}else{id=cyc(k,['miru','kagami_fuku']);if(id==='kagami_fuku')st.wipeT=t;else sparkle(at('mirror',0,0,.03),8)}break;
    case 'towel':anim(k,'wipe',.8);id=cyc(k,['kao_fuku','karada_fuku']);break;
    case 'lid':st.lid^=1;if(!st.lid)st.seat=0;id=st.lid?'akeru':'shimeru';break;
    case 'seat':if(!st.lid){st.lid=1;sounds();return{k:'lid',id:'akeru'}}st.seat^=1;id=st.seat?'ageru':'sageru';break;
    case 'toilet':st.flushN++;if(st.flushN%3===0){st.clog=1;id='tsumaru';bubbles(at('toilet',0,.36,-1),8,.1);burst('lowpass',500,150,1.2,.2)}else{st.clog=0;st.flushT=t;id='nagasu';burst('lowpass',2400,260,1.9,.28)}break;
    case 'bidet':anim(k,'pop',.35);st.bidT=t;id=cyc(k,['osu','tsukau']);blip(5,0);break;
    case 'paper':anim(k,'pop',.35);st.paper^=1;id=st.paper?'kaeru':'kireru';break;
    case 'shower':{const s=st.shStep%3;st.shStep++;if(s===0){st.sh=1;id='oyu_dasu'}else if(s===1){st.sh=1;id='abiru'}else{st.sh=0;id='oyu_tomeru'}}break;
    case 'tub':if(st.tubT<.2){st.tubT=.4;id='tameru'}else{id=cyc(k,['tsukaru','hairu','nuku']);if(id==='nuku')st.tubT=0;else bubbles(at('tub',-.1,.1+st.tubL,.2),10,.25)}break;
    case 'shampoo':anim(k,'press',.45);id=cyc(k,['kami_arau','awa_nagasu']);bubbles(at(k,0,parts[k].top,.03),12);break;
    case 'rinse':anim(k,'squeeze',.5);id=cyc(k,['rinse','sarasara']);sparkle(at(k,0,parts[k].top,0),8);break;
    case 'soap':anim(k,'press',.45);id=cyc(k,['awa','karada_arau','awa_nagasu']);bubbles(at(k,0,parts[k].top,.03),14);break;
    case 'slip':anim(k,'hop',.5);st.slip^=1;id=st.slip?'haku':'nugu';break;
    case 'scale':anim(k,'pop',.3);st.scT=t;id=cyc(k,['noru','hakaru']);break;
    case 'window':st.win^=1;id=st.win?'kanki':'mado_shimeru';burst('bandpass',700,1400,.5,.1);break;
    case 'drawer':st.drw^=1;id=st.drw?'hiki_akeru':'hiki_shimeru';blip(0,0,260);
      if(st.drw)E.pushView({tx:VX,ty:.62,tz:-.88,dist:1.75,pitch:.88,yaw:clamp(E.camT.yaw,-.3,.3)});else E.popView();break;
    case 'detergent':anim(k,'squeeze',.4);mist(k);id='senzai';burst('highpass',3000,2000,.35,.1);break;
    case 'kabitori':anim(k,'squeeze',.4);mist(k);burst('highpass',3000,2000,.35,.1);if(st.mold){st.mold=0;st.moldAt=t;id='kabi_toru';sparkle(at('mold',0,0,.02),12,.22)}else id='kabitori';break;
    case 'gloves':anim(k,'wig',.7);st.glove^=1;id=st.glove?'hameru':'hazusu';break;
    case 'sponge':anim(k,'squeeze',.5);if(st.aka){st.aka=0;st.akaAt=t;id='aka_otosu';bubbles(at('aka',0,0,.03),12,.2)}else{id='kosuru';bubbles(at('sponge',0,.06,0),8,.05)}break;
    case 'refill':anim(k,'squeeze',.5);id='tsumekae';anim('shampoo','pop',.4);break;
    case 'mold':anim(k,'pop',.3);id='kabi_haeru';break;
    case 'aka':anim(k,'pop',.3);id='aka_tsuku';break;
    case 'drain':if(st.hair&&!st.pud){st.pud=1;id='kami_tsumaru'}else if(st.hair){st.hair=0;st.pud=0;id='kami_toru';sparkle(at('drain',0,.05,0),6,.1)}else{st.hair=1;st.pud=1;id='kami_tsumaru'}break;
  }
  sounds();return id;
}

let steamT=0,windT=0,breezeT=0;
function update(t,dt){
  const k6=1-Math.exp(-dt*6),RMm=E.RM.matches;
  st.tapL=lerp(st.tapL,st.tap,1-Math.exp(-dt*1.6));
  tapStream.visible=!!st.tap;tapLever.rotation.z=lerp(tapLever.rotation.z,st.tap?.45:0,k6);
  basinWater.material.opacity=.55*st.tapL;basinWater.visible=st.tapL>.02;basinWater.position.y=.05+.045*st.tapL;
  TEX.stripe.offset.y-=dt*2.2;
  if(st.tap&&!RMm&&Math.random()<dt*6)spawn(TEX.drop,at('basin',rnd(.1),.07,rnd(.1)),new T.Vector3(rnd(.3),.25,rnd(.3)),.025,.4,0,2.4);
  st.pasteL=lerp(st.pasteL,st.paste,1-Math.exp(-dt*(st.paste?5:1.5)));
  pasteBlob.visible=st.pasteL>.03;pasteBlob.scale.y=Math.max(.01,st.pasteL);
  st.drwL=lerp(st.drwL,st.drw,1-Math.exp(-dt*7));drawerG.position.z=-1.34+.42*st.drwL;
  st.lidA=lerp(st.lidA,st.lid?-1.62:0,k6);st.seatA=lerp(st.seatA,st.seat?-1.5:0,k6);
  parts.lid.g.rotation.x=st.lidA;parts.seat.g.rotation.x=st.seatA;
  st.clogL=lerp(st.clogL,st.clog,1-Math.exp(-dt*2));
  const fp=(t-st.flushT)/1.8;
  bowlWater.position.y=.305+.075*st.clogL+(fp<1?-.03*Math.sin(PI*fp):0)+(st.clog?.004*Math.sin(t*7):0);
  bowlWater.rotation.z+=dt*(fp<1?14*(1-fp):.15);
  const bs=1+.32*st.clogL;bowlWater.scale.set(bs,1.25*bs,1);
  if(t-st.bidT<1&&st.lid&&!RMm&&Math.random()<dt*25)spawn(TEX.drop,at('toilet',0,.33,-.98),new T.Vector3(rnd(.05),.5,rnd(.05)),.02,.35,0,2.4);
  st.paperL=lerp(st.paperL,st.paper,k6);
  const pf=.37+.63*st.paperL;roll.scale.set(pf,1,pf);sheet.visible=st.paperL>.5;sheet.position.x=.066*pf;
  showerStreams.visible=!!st.sh;
  if(st.sh&&!RMm&&Math.random()<dt*10)spawn(TEX.drop,new T.Vector3(1.45+Math.random()*.25,.1+st.tubL,-1.25+rnd(.3)),new T.Vector3(rnd(.4),.35,rnd(.4)),.025,.4,0,2.4);
  const dir=Math.sign(st.tubT-st.tubL);
  if(dir)st.tubL=dir>0?Math.min(st.tubT,st.tubL+dt*.12):Math.max(st.tubT,st.tubL-dt*.16);
  if(dir!==st.lastDir){st.lastDir=dir;sounds()}
  tubWater.visible=st.tubL>.004;tubWater.scale.y=Math.max(.001,st.tubL);tubWater.position.y=.08+st.tubL/2;
  const filling=st.tubT>st.tubL+.004;tubStream.visible=filling;
  if(filling){const L=.69-(.08+st.tubL);tubStream.scale.y=L;tubStream.position.y=.69-L/2}
  steamT+=dt;
  if(st.tubL>.28&&steamT>.35&&!RMm){steamT=0;spawn(TEX.soft,new T.Vector3(1.45+Math.random()*.45,.1+st.tubL,-1.3+Math.random()*1.2),new T.Vector3(rnd(.05)-(st.win?.08:0),.12,rnd(.05)),.35,3,1.2)}
  const wet=st.tubL>.05;
  duck.position.set(lerp(duck.position.x,wet?1.62:1.35,k6),wet?.09+st.tubL+.012*Math.sin(t*2):lerp(duck.position.y,.585,k6),-.3);
  duck.rotation.z=wet?.06*Math.sin(t*1.6):0;
  st.winL=lerp(st.winL,st.win,1-Math.exp(-dt*5));paneR.position.x=.185-.36*st.winL;
  breezeT+=dt;
  if(st.win&&breezeT>.18&&!RMm){breezeT=0;spawn(Math.random()<.35?TEX.leaf:TEX.soft,new T.Vector3(RW/2-.05,1.75+Math.random()*.3,-.45+Math.random()*.3),new T.Vector3(-.5-Math.random()*.3,-.12+rnd(.1),rnd(.3)),.07,2.2,.4)}
  const hot=st.sh||st.tubL>.28;
  st.fogA=clamp(st.fogA+(hot&&!st.win?dt*.1:hot?dt*.03:-dt*(st.win?.2:.015)),0,1);
  st.fog=lerp(st.fog,st.fogA,1-Math.exp(-dt*(st.fogA<st.fog-.2?6:2)));
  fogPlane.material.opacity=st.fog*.85;fogPlane.visible=st.fog>.01;
  if(st.fog>.6&&!st.fogSaid){st.fogSaid=1;E.say('mirror','kumoru')}
  if(st.fog<.15)st.fogSaid=0;
  const wp=t-st.wipeT;
  if(wp<1&&Math.random()<dt*40)spawn(clothT,at('mirror',.18*Math.cos(wp*PI*4),.15*Math.sin(wp*PI*4),.06),new T.Vector3(),.12,.18);
  if(wp<1&&Math.random()<dt*20)sparkle(at('mirror',0,0,.04),1,.5);
  if(!st.mold&&t-st.moldAt>25)st.mold=1;
  if(!st.aka&&t-st.akaAt>25)st.aka=1;
  st.moldL=lerp(st.moldL,st.mold,1-Math.exp(-dt*(st.mold?.6:2.5)));st.akaL=lerp(st.akaL,st.aka,1-Math.exp(-dt*(st.aka?.6:2.5)));
  moldMesh.material.opacity=st.moldL;akaMesh.material.opacity=st.akaL;
  moldMesh.layers.set(st.moldL>.5?0:1);akaMesh.layers.set(st.akaL>.5?0:1);
  hair.visible=!!st.hair;st.pudL=lerp(st.pudL,st.pud,1-Math.exp(-dt*(st.pud?1.2:3)));puddle.scale.setScalar(Math.max(.01,st.pudL));puddle.visible=st.pudL>.02;
  const dp=t-st.dryT;
  if(dp<2.5){parts.dryer.g.position.x+=.003*Math.sin(t*90);windT+=dt;if(windT>.04&&!RMm){windT=0;spawn(TEX.soft,at('dryer',-.17,.06,0),new T.Vector3(-1.1,rnd(.2),rnd(.3)+.1),.06,.6,1.5)}}
  if(st.scT>0){const v=Math.min(58,(t-st.scT)/1.1*58);if(v!==st.scV){st.scV=v;disp(v)}}
}

return{act,update,
  hide:k=>(k==='mold'&&st.moldL<.5)||(k==='aka'&&st.akaL<.5),
  fix:{lid:[TX,.57,-.95],seat:[TX,.49,-.72],toilet:[TX,1.0,-1.45],shower:[1.92,2.14,-1.25],tub:[1.62,.64,.05],basin:[VX+.15,1.03,-1.1],drawer:[VX,.8,-1.08],window:[RW/2-.02,2.24,-.3],mold:[1.96,1.04,-1.59],aka:[1.5,.86,-1.59]}};
}
});
