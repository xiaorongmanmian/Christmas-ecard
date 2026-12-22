"use strict";
let gifts = {
 mug:(t("christmas_mug")), scarf:(t("knitted_scarf")), chocolate:(t("christmas_chocolate")), bear:(t("teddy_bear")),
 crayons:(t("crayons")), santa:(t("father_christmas")), train:(t("wooden_toy_train"))
};
cardI18n.onChange(()=>{gifts={
 mug:(t("christmas_mug")), scarf:(t("knitted_scarf")), chocolate:(t("christmas_chocolate")), bear:(t("teddy_bear")),
 crayons:(t("crayons")), santa:(t("father_christmas")), train:(t("wooden_toy_train"))
}});
function paint(canvas, kind, item) {
 const g=canvas.getContext("2d");
 const miniature=kind==="gift";
 canvas.width=miniature?260:960; canvas.height=miniature?260:560;
 let seed=27;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 function rect(x,y,w,h,c,r=0){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 function oval(x,y,w,h,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill()}
 function path(points,c){g.fillStyle=c;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}
 function line(points,c,w){g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}
 function star(x,y,r,c){path(Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,s=i%2?r*.38:r;return [x+Math.cos(a)*s,y+Math.sin(a)*s]}),c)}
 function shadow(x,y,r,c){const fill=g.createRadialGradient(x,y,0,x,y,r);fill.addColorStop(0,c);fill.addColorStop(1,"transparent");rect(x-r,y-r,r*2,r*2,fill)}
 function pine(x,y,s,snow=false){
  rect(x-5*s,y-20*s,10*s,25*s,"#705c47");
  for(let i=4;i>=0;i--){const a=(26+i*10)*s,top=y-(180-i*30)*s;
  path([[x,top],[x+a*.65,top+48*s],[x+a,top+63*s],[x+a*.45,top+61*s],[x,top+70*s],[x-a*.7,top+64*s],[x-a,top+66*s]],["#345851","#305044","#284b42","#20433c","#193934"][i]);
  if(snow)path([[x,top],[x+a*.64,top+48*s],[x+4*s,top+37*s],[x-a*.64,top+49*s]],"#a3b9bd");
  }
 }
 function box(x,y,s,c="#9b423c"){
  g.save();g.translate(x,y);g.scale(s,s);
  oval(0,59,88,12,"#0003");rect(-66,-31,132,87,c,5);rect(-10,-30,20,86,"#cdaa66");
  rect(-72,-39,144,23,c,5);rect(-72,-39,144,4,"#ffffff44",2);rect(-11,-39,22,23,"#f1cf84");
  line([[0,-42],[-40,-73],[-51,-56],[-23,-41],[0,-42],[39,-73],[50,-58],[22,-42],[0,-42],[-33,-21]],"#eac77c",7);
  line([[0,-42],[33,-23]],"#eac77c",7);g.restore();
 }
 function sock(x,y,s){
  g.save();g.translate(x,y);g.scale(s,s);
  path([[-44,-65],[39,-53],[26,22],[62,41],[59,67],[30,78],[-24,61],[-52,34]],"#ae594b");
  rect(-48,-78,91,27,"#ead5ab",7);star(-6,3,23,"#e9c982");
  line([[-38,27],[-4,48],[24,54],[51,53]],"#d68e69",4);g.restore();
 }
 function gift(id){
  const ivory="#f5e1bc", gold="#eac077", red="#a74740", green="#345e53", rose="#d58362";
  oval(130,215,86,13,"#121c2350");
  if(id==="box"){box(130,135,1.25);return}
  if(id==="sock"){sock(124,135,1.1);return}
  if(id==="mug"){
   oval(119,189,90,26,red);oval(119,184,82,16,rose);
   oval(187,126,43,34,red);oval(185,126,28,22,"#273c38");
   path([[58,99],[173,99],[183,170],[160,185],[74,183],[54,166]],ivory);
   oval(115,98,59,20,"#fff0d6");oval(115,101,48,12,"#744a39");
   pine(118,160,.22);star(118,121,8,gold);oval(80,143,4,4,red);oval(155,146,4,4,red);
   line([[104,72],[96,59],[104,44]],"#fff1d278",5);line([[130,70],[125,55],[137,39]],"#fff1d278",4);
  } else if(id==="scarf"){
   g.save();g.translate(125,125);g.rotate(-.26);oval(0,-42,68,37,green);oval(0,-47,42,15,"#193b36");
   rect(-59,-36,42,134,green,12);rect(21,-36,43,112,"#477769",11);
   for(let i=0;i<6;i++){line([[-55+i*6,-25],[-55+i*6,108]],"#70938088",2);line([[26+i*6,-25],[26+i*6,87]],"#9bb49377",2)}
   rect(-59,62,42,13,red,2);rect(21,49,43,13,red,2);star(42,22,12,gold);g.restore();
  } else if(id==="chocolate"){
   g.save();g.translate(128,129);g.rotate(-.18);rect(-63,-82,126,163,"#cfad69",10);
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)rect(-53+i*36,-73+j*35,31,29,"#694139",4);
   rect(-67,-11,134,88,red,5);rect(-66,0,132,3,gold);rect(-66,63,132,3,gold);star(0,31,23,gold);g.restore();
  } else if(id==="bear"||id==="santa"){
   const bear=id==="bear", fur=bear?"#ad7952":red;
   oval(130,161,53,61,fur);oval(74,158,22,36,fur);oval(186,158,22,36,fur);
   oval(97,202,28,23,bear?"#cd9d70":"#372d30");oval(163,202,28,23,bear?"#cd9d70":"#372d30");
   if(bear){oval(89,84,25,24,fur);oval(171,84,25,24,fur);oval(89,84,14,13,"#d1a483");oval(171,84,14,13,"#d1a483")}
   oval(130,105,52,47,bear?"#ba8860":"#e7b283");
   oval(130,125,31,bear?18:27,bear?"#dab189":ivory);oval(130,118,8,5,bear?"#362b29":rose);
   oval(111,102,4,5,"#292829");oval(149,102,4,5,"#292829");
   path([[78,83],[95,52],[151,41],[173,74]],red);line([[83,83],[167,73]],ivory,10);oval(154,41,10,10,ivory);
   if(bear){path([[102,143],[155,143],[151,185],[131,182],[132,151],[103,157]],"#7b3f39");line([[108,149],[149,149],[142,182]],gold,3)}
   else {rect(82,165,96,12,"#393130",3);rect(121,164,19,15,gold,3)}
  } else if(id==="crayons"){
   [red,gold,green,"#627e9b","#b57594"].forEach((c,i)=>{
   g.save();g.translate(66+i*31,136);g.rotate((i-2)*.14);
   rect(-11,-46,22,114,c,3);path([[-11,-46],[0,-70],[11,-46]],c);
   rect(-11,-26,22,64,ivory,3);rect(-11,-22,22,5,c);rect(-11,28,22,5,c);g.restore()});
  } else if(id==="train"){
   rect(27,153,207,31,gold,7);rect(48,120,83,39,green,8);rect(82,94,49,61,red,4);rect(77,86,58,12,rose,3);
   rect(94,106,24,20,ivory,3);rect(48,96,17,26,red,3);rect(143,123,78,33,"#66869a",4);
   [151,177,203].forEach(x=>rect(x,116,13,9,gold,2));
   [49,99,157,211].forEach(x=>{oval(x,189,15,15,"#302e30");oval(x,189,7,7,rose)});
  }
 }
 if(kind==="tall-window"||kind==="window-frame"){
  canvas.width=360;canvas.height=604;
  if(kind==="window-frame"){
   g.beginPath();g.moveTo(3,601);g.lineTo(3,180);g.arc(180,180,177,Math.PI,0);g.lineTo(357,601);g.closePath();
   g.strokeStyle="#302a28";g.lineWidth=6;g.stroke();
   const metal="#302a28";
   line([[180,3],[180,601]],metal,4);
   [180,286,391,496].forEach(y=>line([[2,y],[358,y]],metal,4));
   line([[55,54],[180,180],[305,54]],metal,4);
   g.beginPath();g.arc(180,180,82,Math.PI,0);g.strokeStyle=metal;g.lineWidth=4;g.stroke();
   return;
  }
  const night=g.createLinearGradient(0,0,0,604);
  night.addColorStop(0,"#16283f");night.addColorStop(.64,"#49657b");night.addColorStop(1,"#a3b3bb");
  rect(0,0,360,604,night);
  shadow(237,124,145,"#f8dcad60");oval(237,124,26,26,"#f3ddb3");
  path([[0,373],[76,221],[135,295],[173,254],[267,355],[360,289],[360,604],[0,604]],"#698598");
  path([[0,403],[78,365],[158,405],[243,351],[360,374],[360,604],[0,604]],"#a9bec9");
  for(let i=0;i<13;i++)pine(-8+i*32,419+random()*56,.35+random()*.56,true);
  path([[0,476],[67,459],[143,482],[217,457],[360,477],[360,604],[0,604]],"#c2d2d7");
  path([[0,523],[76,507],[153,531],[246,498],[360,514],[360,604],[0,604]],"#d8e2e2");
  pine(20,569,.96,true);pine(342,567,1.04,true);
  for(let i=0;i<86;i++)oval(random()*360,random()*580,.7+random()*1.7,1.1,"#fff9e3ae");
 } else if(miniature){gift(item)}
 else {
  const sky=g.createLinearGradient(0,0,0,560);sky.addColorStop(0,"#102536");sky.addColorStop(.73,kind==="window"?"#263a49":"#453d36");sky.addColorStop(1,"#151f26");rect(0,0,960,560,sky);
  for(let i=0;i<30;i++)shadow(random()*960,random()*560,70+random()*145,i%3?"#81a1ac0c":"#d193561c");
  if(kind==="window"){
   shadow(480,250,330,"#d4ad6c40");g.save();g.beginPath();g.moveTo(294,475);g.lineTo(294,248);g.arc(480,248,186,Math.PI,0);g.lineTo(666,475);g.closePath();g.clip();
   rect(290,50,380,428,"#2d506e");shadow(546,158,170,"#fee0a770");oval(546,158,31,31,"#f3d6a3");
   path([[293,350],[394,219],[450,281],[505,227],[669,367],[669,486],[293,486]],"#577589");
   path([[293,360],[406,331],[518,355],[667,318],[667,485],[293,485]],"#a1bbc5");
   path([[293,421],[380,399],[466,414],[553,390],[667,408],[667,485],[293,485]],"#c2d1d1");
   for(let i=0;i<15;i++)pine(288+i*29,374+random()*60,.35+random()*.45,true);
   for(let i=0;i<100;i++)oval(296+random()*370,66+random()*408,1+random()*2,1.4,"#f8efdbab");
   line([[480,60],[480,477]],"#ae875b",8);line([[291,250],[668,250]],"#ae875b",9);line([[294,358],[668,358]],"#ae875b",7);g.restore();
   g.beginPath();g.moveTo(294,475);g.lineTo(294,248);g.arc(480,248,186,Math.PI,0);g.lineTo(666,475);g.strokeStyle="#96724e";g.lineWidth=23;g.stroke();g.strokeStyle="#dabb86";g.lineWidth=6;g.stroke();rect(266,469,428,21,"#bd9e73",5);
  } else {
   rect(0,418,960,142,"#41362f");for(let i=0;i<9;i++)line([[0,426+i*18],[960,432+i*18]],"#80624c55",2);
   if(kind==="fire"){
    shadow(469,308,246,"#e7974d83");rect(264,167,430,274,"#94684f",15);rect(238,157,482,28,"#c49a6d",5);rect(350,248,254,185,"#241e26",75);
    for(let i=0;i<8;i++){oval(396+i*22,402,26,9,"#a6583a")}
    path([[398,399],[416,325],[435,353],[455,291],[479,348],[505,319],[541,399]],"#d97343");path([[421,402],[456,333],[472,376],[501,349],[520,402]],"#f3b861");shadow(468,385,104,"#ffbb6670");
    for(let i=0;i<10;i++)oval(280+i*43,157+Math.sin(i)*8,32,8,"#4a6a4e");
    sock(312,224,.46);sock(652,223,.46);
   } else if(kind==="bed"){
    shadow(305,238,190,"#d4a26a69");rect(173,230,36,205,"#775245",13);rect(182,328,475,116,"#825a48",13);
    oval(320,329,125,51,"#a3a5aa");path([[195,337],[245,310],[330,285],[429,309],[551,320],[644,339],[644,392],[205,401]],"#899eaa");
    for(let i=0;i<8;i++)line([[216+i*52,348],[211+i*54,391]],"#d1bdaf76",4);
    rect(452,356,237,41,"#7c5140",10);[451,676].forEach(x=>rect(x,338,22,127,"#a2775a",9));
    rect(245,213,10,60,"#b89061");path([[219,231],[231,192],[267,192],[281,231]],"#e6ba78");
   } else {
    shadow(438,249,295,"#b68b5377");pine(427,430,1.96);star(427,82,23,"#f5d28b");
    for(let i=0;i<52;i++){let y=133+random()*259;let x=427+(random()-.5)*(y-97)*.89;oval(x,y,3+random()*4,4,i%3===0?"#ab5746":"#edc280")}
    box(309,436,.61,"#557c73");box(413,458,.77,"#ac613f");box(527,442,.64,"#536482");box(612,458,.48);
    if(kind==="studio"){
     shadow(764,360,147,"#edbb6b51");g.save();g.translate(760,366);g.scale(.92,.92);g.translate(-130,-130);gift(item);g.restore();
     for(let i=0;i<16;i++)star(675+random()*173,259+random()*130,2+random()*4,"#e2c388ad");
    }
   }
  }
 }
 g.save();g.globalCompositeOperation=miniature?"source-atop":"source-over";
 for(let i=0;i<(miniature?3500:24000);i++) {
  g.fillStyle=i%2?"#f8deaf12":"#06111a16";g.fillRect(random()*canvas.width,random()*canvas.height,1+random()*3,1+random()*2);
 }
 g.restore();
}
function drawArt(root=document){root.querySelectorAll("canvas[data-art]").forEach(c=>paint(c,c.dataset.art,c.dataset.item))}
