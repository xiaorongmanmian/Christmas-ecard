"use strict";
const app=document.querySelector("#app"), nav=document.querySelector("#nav");
const brand=document.querySelector(".brand");
const languageButton=document.querySelector("#switch-language");
app.querySelector('[role="status"]').textContent=t("loading_your_christmas_card");
const zone=Intl.DateTimeFormat().resolvedOptions().timeZone;
const systemMotion=matchMedia("(prefers-reduced-motion: reduce)");
const params=new URLSearchParams(location.search);
const cardId=params.get("card"), shareId=params.get("share"), demo=params.has("demo");
const replay=params.get("replay")==="1";
const shareHash=location.hash.startsWith("#card=")?location.hash:"";
let defaultMessage=(t("may_your_winter_evening_bring_a_hot_cup_of_te")+"\n"+t("happy_christmas"));
cardI18n.onChange(()=>{defaultMessage=(t("may_your_winter_evening_bring_a_hot_cup_of_te")+"\n"+t("happy_christmas"))});
let giftMessages={
 mug:(t("here_s_a_little_mug_for_winter_evenings_may_e")),
 scarf:(t("a_scarf_to_keep_you_cosy_on_chilly_winter_wal")),
 "cat-blocks":(t("a_little_cat_to_build_one_happy_piece_at_a_ti")),
 "music-box":(t("wind_up_the_music_box_and_take_a_quiet_moment")),
 "puppy-plush":(t("this_little_pup_is_here_to_keep_you_company_w")),
 "santa-bouquet":(t("father_christmas_left_these_flowers_for_you_m")),
 "snow-globe":(t("give_the_snow_globe_a_shake_and_watch_the_fla")),
 "snowman-figurine":(t("a_little_snowman_to_keep_your_winter_cheerful"))
};
cardI18n.onChange(()=>{giftMessages={
 mug:(t("here_s_a_little_mug_for_winter_evenings_may_e")),
 scarf:(t("a_scarf_to_keep_you_cosy_on_chilly_winter_wal")),
 "cat-blocks":(t("a_little_cat_to_build_one_happy_piece_at_a_ti")),
 "music-box":(t("wind_up_the_music_box_and_take_a_quiet_moment")),
 "puppy-plush":(t("this_little_pup_is_here_to_keep_you_company_w")),
 "santa-bouquet":(t("father_christmas_left_these_flowers_for_you_m")),
 "snow-globe":(t("give_the_snow_globe_a_shake_and_watch_the_fla")),
 "snowman-figurine":(t("a_little_snowman_to_keep_your_winter_cheerful"))
}});
function exampleMessage(gift){return Object.hasOwn(giftMessages,gift)?giftMessages[gift]:defaultMessage}
const defaultWrap="1"; // 01-santa
const draft={template:"1",font:"default",englishFont:"eb-garamond",Title:"",from:"",to:"",gift:"mug",message:"",wrap:defaultWrap};
let steps=[(t("add_names")),(t("choose_a_gift")),(t("write_a_message")),(t("wrap_your_gift"))];
cardI18n.onChange(()=>{steps=[(t("add_names")),(t("choose_a_gift")),(t("write_a_message")),(t("wrap_your_gift"))]});
let step=0, share, toastTimer, checkingCard=false;
let phase="intro", branch, activeCard, receiverTimer;
function esc(value){const node=document.createElement("span");node.textContent=value??"";return node.innerHTML.replaceAll('"',"&quot;").replaceAll("'","&#39;")}
function art(kind,item=""){return '<canvas aria-hidden="true" data-art="'+kind+'" data-item="'+item+'"></canvas>'}
function btn(label,action,primary=false){return '<button type="button" data-action="'+action+'"'+(primary?' class="primary"':'')+'>'+label+'</button>'}
function notify(message){const box=document.querySelector("#toast");box.textContent=message;clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.textContent="",3200)}
function setView(html,focus=false,target=app){target.innerHTML=html;drawArt(target);if(target===app)observeTicket();if(focus){const heading=target.querySelector("h1,h2");heading?.setAttribute("tabindex","-1");heading?.focus({preventScroll:true})}}
function recipientName(name){return typeof name==="string"&&name.trim()?name.trim():"you"}
const defaultTitle="A Christmas surprise for you";
function updateGreeting(Title){
 const text=typeof Title==="string"&&Title.trim()?Title.trim():defaultTitle;
 brand.textContent=text;
 document.title=text;
}
let cardFonts={default:(t("classic")),"ma-shan-zheng":t("ma_shan_zheng"),duck:(t("keep_going_little_duck")),"wenkai-light":(t("wenkai_pinyin_light")),"wenkai":(t("wenkai_pinyin_regular")),"wenkai-bold":(t("wenkai_pinyin_bold")),"hana-a":(t("hanamin_a")),"hana-b":(t("hanamin_b"))};
cardI18n.onChange(()=>{cardFonts={default:(t("classic")),"ma-shan-zheng":t("ma_shan_zheng"),duck:(t("keep_going_little_duck")),"wenkai-light":(t("wenkai_pinyin_light")),"wenkai":(t("wenkai_pinyin_regular")),"wenkai-bold":(t("wenkai_pinyin_bold")),"hana-a":(t("hanamin_a")),"hana-b":(t("hanamin_b"))}});
const unavailableCardFonts=["wenkai", "wenkai-bold", "hana-b"];
if (cardConfig.duckFont) {
  const source = "url(" + JSON.stringify(cardConfig.duckFont) + ")";
  document.fonts.add(new FontFace("card-duck", source, { display: "swap" }));
} else {
  // Keep the ID valid for existing links while rendering with the default typeface.
  unavailableCardFonts.push("duck");
}
const englishCardFonts={"alex-brush": "Alex Brush", "arizonia": "Arizonia", "fulgent": "Fulgent", "pinyon-script": "Pinyon Script", "eb-garamond": "EB Garamond"};
const legacyFontFallbacks={kudry:"eb-garamond",leiko:"eb-garamond",song:"default",fang:"default",chill:"ma-shan-zheng"};
function selectedDraftFont(){
 return cardI18n.language==="en-GB"?draft.englishFont:draft.font;
}
function sentDate(card,language=cardI18n.language){
 const time=card.sentAt??(card.mode==="now"?card.opens:null);
 if(!Number.isFinite(time))return "";
 try{
  if(language==="en-GB")return new Intl.DateTimeFormat("en-GB",{timeZone:card.sentZone||card.zone||"UTC",day:"numeric",month:"long",year:"numeric"}).format(time);
  const parts=new Intl.DateTimeFormat("en-CA",{
   timeZone:card.sentZone||card.zone||"UTC",year:"numeric",month:"2-digit",day:"2-digit"
  }).formatToParts(time);
  return ["year","month","day"].map(type=>parts.find(part=>part.type===type).value).join(".");
 }catch{return ""}
}
function book(d,animate=false){
 const savedFont=d===draft?selectedDraftFont():d.font;
 const chosenFont=Object.hasOwn(legacyFontFallbacks,savedFont)?legacyFontFallbacks[savedFont]:savedFont;
 const supportedFont=Object.hasOwn(englishCardFonts,chosenFont)||
  (Object.hasOwn(cardFonts,chosenFont)&&!unavailableCardFonts.includes(chosenFont));
 const font=supportedFont?chosenFont:"default";
 const title=typeof d.Title==="string"&&d.Title.trim()?d.Title.trim():defaultTitle;
 const savedDate=sentDate(d);
 const date=savedDate||(d===draft?sentDate({sentAt:Date.now(),sentZone:zone}).replaceAll(".","/"):"");
 const dateMarkup=date?'<span aria-hidden="true">✦</span><time datetime="'+(sentDate(d,"zh-CN")||sentDate({sentAt:Date.now(),sentZone:zone},"zh-CN")).replaceAll(".","-")+'">'+date+'</time><span aria-hidden="true">✦</span>':(t("not_yet_sent"));
 if(d.template==="2"||d.template==="3"){
  const isWatercolor=d.template==="3";
  const asset=isWatercolor?"assets/cards/christmas-card-template_3.webp":"assets/cards/christmas-card-template_2.webp";
  const extra=isWatercolor?'<div class="ticket-title"><span>'+esc(title)+'</span></div>':'<div class="ticket-date">'+dateMarkup+'</div>';
  return '<article data-variable="Gift_Card" data-font="'+font+'" class="book ticket-card floral-ticket '+(isWatercolor?"watercolor-ticket ":"")+ (animate?'ticket-arrive':'')+("\" aria-label=\""+t("christmas_card_template"))+d.template+'"><img class="ticket-template" src="'+asset+("\" alt=\"\"><div class=\"floral-line floral-recipient\"><strong>"+t("dear"))+esc(recipientName(d.to))+t("punctuation")+'</strong></div><div class="floral-line floral-message"><p>'+esc(d.message||exampleMessage(d.gift))+'</p></div><div class="floral-line floral-sender"><strong class="ticket-signature">'+t("with_love")+esc(d.from||(t("your_friend")))+'</strong></div>'+extra+("</article><p class=\"floral-fit-note\" role=\"status\" hidden>"+t("your_text_is_too_long_for_this_design_try_a_s")+"</p>");
 }

 return '<article data-variable="Gift_Card" data-font="'+font+'" class="book ticket-card '+(animate?'ticket-arrive':'')+("\" aria-label=\""+t("christmas_card")+"\"><img class=\"ticket-template\" src=\"assets/cards/christmas-card-template_1.webp\" width=\"608\" height=\"832\" alt=\"\"><section class=\"ticket-message\" tabindex=\"0\" aria-label=\""+t("card_message")+"\"><strong>"+t("dear"))+esc(recipientName(d.to))+t("punctuation")+'</strong><p>'+esc(d.message||exampleMessage(d.gift))+'</p><strong class="ticket-signature">'+t("with_love")+esc(d.from||(t("your_friend")))+'</strong></section><div class="ticket-title"><span lang="en">'+esc(title)+'</span></div><div class="ticket-date">'+dateMarkup+'</div></article>';
}
const ticketLayout=new ResizeObserver(entries=>{
 for(const {target} of entries)layoutTicket(target);
});
function fitTicketTitle(title){
 const text=title.firstElementChild;
 if(!title.clientWidth||!title.clientHeight)return;
 let upper=title.closest(".ticket-card").clientWidth*(title.closest(".watercolor-ticket")? .09 : .08);
 let lower=0;
 for(let i=0;i<11;i++){
  const size=(lower+upper)/2;
  text.style.fontSize=size+"px";
  if(text.scrollWidth<=title.clientWidth&&text.scrollHeight<=title.clientHeight)lower=size;
  else upper=size;
 }
 text.style.fontSize=lower+"px";
}
function layoutTicket(card){
 const title=card.querySelector(".ticket-title");
 if(title)fitTicketTitle(title);
 if(!card.classList.contains("floral-ticket"))return true;
 const width=card.clientWidth;
 if(!width)return true;
 let fits=true;
 for(const area of card.querySelectorAll(".floral-line")){
  const text=area.firstElementChild;
  const watercolor=card.classList.contains("watercolor-ticket");
  const scriptScale=Number.parseFloat(getComputedStyle(card).getPropertyValue("--script-text-scale"))||1;
  let low=(watercolor? .022 : .026)*width, high=(watercolor? .035 : .05)*width*scriptScale;
  const fitsAt=size=>{
   text.style.fontSize=size+"px";
   return text.scrollHeight<=area.clientHeight&&text.scrollWidth<=area.clientWidth;
  };
  area.classList.remove("too-long");
  if(!fitsAt(low)){area.classList.add("too-long");fits=false;continue}
  for(let i=0;i<11;i++){
   const mid=(low+high)/2;
   if(fitsAt(mid))low=mid;else high=mid;
  }
  fitsAt(low);
  if(area.classList.contains("floral-message"))card.style.setProperty("--floral-date-size",Math.min(low,(watercolor?.035:.05)*width)*.8+"px");
 }
 card.nextElementSibling.hidden=fits;
 return fits;
}
async function loadTicketFonts(card,timeout){
 const textNodes=card.querySelectorAll(".ticket-message strong,.ticket-message p,.floral-line strong,.floral-line p,.ticket-title span,.ticket-date");
 const loads=[...textNodes].map(node=>{
  const style=getComputedStyle(node);
  return document.fonts.load(style.fontWeight+" "+style.fontSize+" "+style.fontFamily,node.textContent);
 });
 const ready=Promise.allSettled(loads);
 if(timeout)await Promise.race([ready,pause(timeout)]);
 else await ready;
}
function observeTicket(){
 ticketLayout.disconnect();
 const card=app.querySelector(".ticket-card");
 if(!card)return;
 ticketLayout.observe(card);
 layoutTicket(card);
 loadTicketFonts(card).then(()=>{if(card.isConnected)layoutTicket(card)});
}
function formatTime(time,timeZone){return new Intl.DateTimeFormat(cardI18n.language,{timeZone,dateStyle:"long",timeStyle:"short"}).format(time)+"（"+timeZone+"）"}
let wraps={"1":(t("father_christmas")),"2":(t("festive_tartan")),"3":(t("winter_pines")),"4":(t("cosy_knit")),"5":(t("teddy_bear")),"6":(t("vintage_diamonds")),"7":(t("golden_stars"))};
cardI18n.onChange(()=>{wraps={"1":(t("father_christmas")),"2":(t("festive_tartan")),"3":(t("winter_pines")),"4":(t("cosy_knit")),"5":(t("teddy_bear")),"6":(t("vintage_diamonds")),"7":(t("golden_stars"))}});
function wrapAsset(key,kind){
 const style=Object.hasOwn(wraps,key)?key:defaultWrap;
 return "assets/wraps/wrap-"+style+"-"+kind+".webp";
}
const treeBoxBounds={"1":[424,440,100.0,0.0,0.0],"2":[438,405,100.457,-0.228,-0.228],"3":[439,313,100.228,0.0,-0.228],"4":[431,438,100.232,-0.232,-0.232],"5":[411,439,100.0,0.0,0.0],"6":[439,433,100.228,-0.228,0.0],"7":[389,439,100.0,0.0,0.0]};
function treeBox(key){
 const [width,height,imageWidth,left,top]=treeBoxBounds[key]||treeBoxBounds[defaultWrap];
 return `<span class="tree-box-art" style="--ratio:${width}/${height};--image-width:${imageWidth}%;--image-left:${left}%;--image-y:${top}%">${wrappedPicture(key)}</span>`;
}
function wrappedPicture(key){return '<img class="wrapped-art" src="'+wrapAsset(key,"box")+'" alt="">'}
function email(card){
 return {subject:(t("a_little_christmas_surprise_for_you")),body:recipientName(card.to)+(t("happy_christmas_2")+"\n\n"+t("i_ve_made_you_a_little_christmas_surprise_fol")+"\n\n")+card.url+"\n\n"+(card.mode==="now"?(t("your_card_is_ready_to_open")):(t("you_can_open_it_from"))+formatTime(card.opens,card.zone)+(t("until_then_your_gift_stays_wrapped")))+("\n\n"+t("wishing_you_a_cosy_christmas")+"\n"+t("with_love"))+(card.from||(t("your_friend")))};
}
let presents={
 mug:[(t("christmas_mug")),"christmas-mug"],scarf:[(t("scarf")),"scarf"],
 "cat-blocks":[(t("build_a_cat_kit")),"cat-blocks"],"music-box":[(t("music_box")),"music-box"],
 "puppy-plush":[(t("cuddly_puppy")),"puppy-plush"],"santa-bouquet":[(t("father_christmas_bouquet")),"santa-bouquet"],
 "snow-globe":[(t("snow_globe")),"snow-globe"],"snowman-figurine":[(t("little_snowman")),"snowman-figurine"]
};
cardI18n.onChange(()=>{presents={
 mug:[(t("christmas_mug")),"christmas-mug"],scarf:[(t("scarf")),"scarf"],
 "cat-blocks":[(t("build_a_cat_kit")),"cat-blocks"],"music-box":[(t("music_box")),"music-box"],
 "puppy-plush":[(t("cuddly_puppy")),"puppy-plush"],"santa-bouquet":[(t("father_christmas_bouquet")),"santa-bouquet"],
 "snow-globe":[(t("snow_globe")),"snow-globe"],"snowman-figurine":[(t("little_snowman")),"snowman-figurine"]
}});
function giftPicture(id,variant=""){
 if(!Object.hasOwn(presents,id))return art("gift",id);
 return '<img class="present-art" ' +(variant==="main"?'fetchpriority="high" ':'')+'src="assets/gifts/present-'+presents[id][1]+(variant==="thumb"?"-thumb":"")+'.webp" alt="">';
}
function renderStudio(focus=false){
 updateGreeting(draft.Title);
 let content="";
 const item=draft.gift;
 const back=step>0&&step<4?btn((t("back")),"back"):"";
 if(step===0)content=("<h2>"+t("who_is_this_surprise_for")+"</h2><p>"+t("add_the_names_you_d_like_to_see_on_the_card_a")+"</p><label>"+t("from_optional")+"<input maxlength=\"30\" name=\"from\" value=\"")+esc(draft.from)+("\" placeholder=\""+t("e_g_father_christmas")+"\"></label><label>"+t("to_optional")+"<input maxlength=\"30\" name=\"to\" value=\"")+esc(draft.to)+("\" placeholder=\""+t("leave_blank_for_you")+"\"></label><label>"+t("card_title_optional")+"<input maxlength=\"100\" name=\"Title\" value=\"")+esc(draft.Title)+'" placeholder="'+defaultTitle+'"></label>';
 if(step===1){content=("<h2>"+t("pick_a_little_christmas_surprise")+"</h2><p>"+t("choose_a_little_gift_from_father_christmas_s_")+"</p><figure class=\"gallery-main\">")+giftPicture(item,"main")+'<figcaption>'+presents[item][0]+("</figcaption></figure><div class=\"gifts gallery-strip\" role=\"group\" aria-label=\""+t("gift_thumbnails")+"\">")+Object.entries(presents).map(([id,[name]])=>'<button type="button" data-action="gift:'+id+'" aria-pressed="'+(id===item)+'" aria-label="'+esc(name)+'">'+giftPicture(id,"thumb")+'</button>').join("")+'</div>'}
 if(step===2)content=("<h2>"+t("put_your_wishes_on_paper")+"</h2><div class=\"writing-layout\"><div><label>"+t("your_message")+"<textarea required name=\"message\" maxlength=\"1500\" placeholder=\"")+esc(exampleMessage(draft.gift))+'">'+esc(draft.message)+("</textarea></label><label>"+t("card_design")+"<select name=\"template\"><option value=\"1\" ")+(draft.template==="1"?"selected":"")+(">"+t("design_1_tartan_ticket")+"</option><option value=\"2\" ")+(draft.template==="2"?"selected":"")+(">"+t("design_2_christmas_wreath")+"</option><option value=\"3\" ")+(draft.template==="3"?"selected":"")+(">"+t("design_3_watercolour_tree")+"</option></select></label><label>"+t("typeface")+"<select name=\"font\">")+Object.entries(cardI18n.language==="en-GB"?englishCardFonts:cardFonts).filter(([key])=>!unavailableCardFonts.includes(key)).map(([key,label])=>'<option value="'+key+'"'+(key===selectedDraftFont()?' selected':"")+'>'+label+'</option>').join("")+'</select></label>'+btn((t("use_an_example_message")),"example")+("</div><div id=\"live\" tabindex=\"0\" aria-label=\""+t("card_preview")+"\">")+book(draft)+'</div></div>';
 if(step===3){
  const options=Object.entries(wraps).map(([key,name])=>'<button type="button" data-action="wrap:'+key+'" aria-pressed="'+(draft.wrap===key)+'" aria-label="'+esc(name)+'"><img src="'+wrapAsset(key,"box")+'" alt=""></button>').join("");
  content=("<h2>"+t("choose_a_box_for_your_gift")+"</h2><figure class=\"gallery-main\"><img id=\"wrap-main\" src=\"")+wrapAsset(draft.wrap,"open")+'" alt="'+wraps[draft.wrap]+(t("open_gift_box")+"\"></figure><div class=\"wrap-options gallery-strip\" role=\"group\" aria-label=\""+t("gift_box_designs")+"\">")+options+'</div>';
 }

 const choices='<div class="actions">'+back+'<button class="primary" type="submit">'+(step===3?(t("wrap_create")):(t("continue")))+'</button></div>';
 setView(("<div class=\"intro\"><h1>"+t("a_little_christmas_magic_just_for_you")+"</h1><p>"+t("choose_a_little_gift_write_a_few_heartfelt_wo")+"</p></div><div class=\"grid gift-selection\"><section class=\"studio\"><ol class=\"stepper\" aria-label=\""+t("card_making_steps")+"\">")+steps.map((label,index)=>{
  const current=step===index?' aria-current="step"':"";
  return '<li><button type="button" data-action="step:'+index+'"'+current+'>'+label+'</button></li>';
 }).join("")+'</ol><form>'+content+choices+'</form></section></div>',focus);
}
function renderShare(card){
 updateGreeting(card?.Title);
 if(!card){
  setView(("<section class=\"studio share-card\"><h1>"+t("we_couldn_t_find_this_card")+"</h1><p>"+t("check_that_you_have_the_full_link_older_cards")+"</p><a class=\"button\" href=\"./\">"+t("make_a_new_card")+"</a></section>"),true);
  return;
 }
 share={...card,...email(card)};
 const content=("<h1>"+t("share_your_card")+"</h1><p class=\"note\">"+t("copy_the_full_link_to_share_your_card_use_the")+"</p><label>"+t("card_link")+"<input readonly value=\"")+esc(share.url)+'"></label>'+btn((t("copy_card_link")),"copy-link",true)+' <a class="button" target="_blank" rel="noopener" href="'+esc(share.url)+("\">"+t("open_card")+"</a><label>"+t("email_subject")+"<input id=\"subject\" value=\"")+esc(share.subject)+("\"></label><label>"+t("email_message")+"<textarea id=\"body\" rows=\"8\">")+esc(share.body)+'</textarea></label>'+btn((t("copy_email")),"copy-mail",true)+(" <a href=\"./\" class=\"button\">"+t("make_a_new_card")+"</a>")
 setView('<section class="studio share-card">'+content+'</section>',true);
}
async function playPacking(prepareLink){
 const dialog=document.createElement("dialog");
 const wrap=Object.hasOwn(wraps,draft.wrap)?draft.wrap:defaultWrap;
 const open=wrapAsset(wrap,"body");
 const lid=wrapAsset(wrap,"lid");
 dialog.className="packing-dialog";
 dialog.setAttribute("aria-labelledby","packing-title");
 dialog.innerHTML=`<h2 id="packing-title">${t("wrapping_your_gift")}</h2>
  <div class="packing-scene" data-wrap="${wrap}" aria-hidden="true">
   <div class="packing-halo"></div><div class="packing-shadow"></div>
   <div class="packing-open">
    <img class="packing-back" src="${open}" alt="">
    <div class="packing-item packing-gift">${giftPicture(draft.gift)}</div>
    <div class="packing-item packing-card">${book(draft)}</div>
    <img class="packing-front" src="${open}" alt="">
    <img class="packing-lid" src="${lid}" alt="">
   </div>
   <div class="packing-sparks">${Array.from({length:10},(_,index)=>{
    const angle=2*Math.PI*index/10;
    return `<span style="--x:${(Math.cos(angle)*72).toFixed(1)}px;--y:${(Math.sin(angle)*50).toFixed(1)}px;--delay:${index%4*35}ms">${index%2?"✦":"·"}</span>`;
   }).join("")}</div>
  </div><div class="packing-placeholder" aria-hidden="true">🎁</div><p class="packing-status" role="status">${t("getting_your_gift_ready")}</p><button type="button" class="packing-skip" hidden>${t("skip_animation_and_see_link")}</button>`;
 dialog.addEventListener("cancel",event=>event.preventDefault());
 document.body.append(dialog);
 dialog.showModal();
 const skip=dialog.querySelector(".packing-skip");
 const skipped=new Promise(resolve=>skip.addEventListener("click",resolve,{once:true}));
 const status=dialog.querySelector(".packing-status");
 const assets=Promise.all([...dialog.querySelectorAll("img")].map(img=>img.decode())).then(()=>true,()=>false);
 const deadline=setTimeout(()=>{skip.hidden=false;status.textContent=(t("the_pictures_are_taking_a_little_longer_your_"))},3000);
 try{
  const link=prepareLink();
  const animation=async()=>{
   const loaded=await assets;
   clearTimeout(deadline);
   if(!loaded||!dialog.isConnected)return;
   skip.hidden=true;
   layoutTicket(dialog.querySelector(".ticket-card"));
   dialog.classList.add(systemMotion.matches?"packing-reduced":"packing-playing");
   await pause(systemMotion.matches?240:3440);
  };
  const decorated=Promise.race([animation(),skipped]);
  const url=await link;
  if(url)await decorated;
  return url;
 }finally{
  clearTimeout(deadline);
  dialog.close();
  dialog.remove();
 }
}
async function saveCard(){
 if(checkingCard)return;
 if(!draft.message.trim()){
  step=2;
  renderStudio();
  app.querySelector('[name="message"]').focus();
  notify((t("please_write_a_message_for_your_card")));
  return;
 }
 checkingCard=true;
 try{
  const destination=await playPacking(async()=>{
   if(draft.template==="2"||draft.template==="3"){
    const measure=document.createElement("div");
    measure.className="ticket-measure";
    measure.setAttribute("aria-hidden","true");
    measure.innerHTML=book(draft);
    document.body.append(measure);
    try{
     const card=measure.firstElementChild;
     layoutTicket(card);
     await loadTicketFonts(card,1200);
     if(!layoutTicket(card))return null;
    }finally{measure.remove()}
   }
   const data=validateSharedCard({
    Title:draft.Title,from:draft.from,to:draft.to,gift:draft.gift,
    font:selectedDraftFont(),template:draft.template,message:draft.message,wrap:draft.wrap,
    sentAt:Date.now(),sentZone:zone,lang:cardI18n.language
   });
   const url=new URL(location.pathname,location.origin);
   url.searchParams.set("share","1");
   url.hash=await encodeSharedCard(data);
   return url.href;
  });
  if(destination)location.assign(destination);
  else{step=2;renderStudio(true);notify((t("please_shorten_your_message_or_names")));}

 }catch{
  notify((t("we_couldn_t_create_the_link_try_a_shorter_mes")));
 }finally{checkingCard=false}

}
app.addEventListener("input",event=>{
 const el=event.target;
 if(!(el.name in draft))return;
 if(el.name==="font"&&cardI18n.language==="en-GB")draft.englishFont=el.value;
 else draft[el.name]=el.value;
 if(el.name==="message")draft.example=false;
 if(el.name==="Title")updateGreeting(el.value);
 if(el.name==="message"||el.name==="font"||el.name==="template"){document.querySelector("#live").innerHTML=book(draft);observeTicket()}
});
app.addEventListener("submit",event=>{
 event.preventDefault();
 if(shareId||checkingCard)return;
 if(step===2&&!draft.message.trim()){notify((t("please_write_a_message_for_your_card")));return}
 if(step===3){saveCard();return}
 step++;renderStudio(true);
});
async function copy(value){
 try{await navigator.clipboard.writeText(value);notify((t("copied_to_clipboard")))}
 catch{const field=document.createElement("textarea");field.value=value;document.body.append(field);field.select();let ok=false;try{ok=document.execCommand("copy")}catch{}field.remove();notify(ok?(t("copied_to_clipboard")):(t("please_select_the_text_and_copy_it_manually")))}
}
let branches={tree:(t("cosy")),fire:(t("warm")),bed:(t("peaceful"))};
cardI18n.onChange(()=>{branches={tree:(t("cosy")),fire:(t("warm")),bed:(t("peaceful"))}});
const sample={from:defaultTitle,to:"",gift:"puppy-plush",message:"",opens:0,zone,opened:false};
function readSavedCard(id){
 if(!id)return null;
 try{const data=JSON.parse(localStorage.getItem("winter:"+id));return data&&data.id===id&&(Object.hasOwn(presents,data.gift)||Object.hasOwn(gifts,data.gift))&&Number.isFinite(data.opens)?data:null}catch{return null}
}
function updateRecord(fields){
 Object.assign(activeCard,fields);
 if(!shareHash&&!demo&&cardId)try{localStorage.setItem("winter:"+cardId,JSON.stringify(activeCard))}catch{notify((t("this_browser_couldn_t_save_your_progress")))}
}
function timed(delay,callback){
 clearTimeout(receiverTimer);
 receiverTimer=setTimeout(callback,systemMotion.matches?0:delay);
}
function renderReceiver(focus=false,target=app){
 const card=activeCard;
 if(target===app){
  document.body.classList.remove("receiver-first");
  updateGreeting(card?.Title);
 }
 if(!card){setView(("<div class=\"recipient\"><h1>"+t("we_couldn_t_find_this_card")+"</h1><p>"+t("check_that_you_have_the_full_link_older_cards")+"</p><a class=\"button\" href=\"?demo=1\">"+t("try_a_sample_card")+"</a></div>"));return}
 if(Date.now()<card.opens){
  setView('<div class="recipient"><div class="scene">'+art("window")+'<div class="prop">'+art("gift","box")+("</div></div><h1>"+t("your_surprise_is_waiting_for_the_right_moment")+"</h1><p>"+t("opens"))+esc(formatTime(card.opens,card.zone))+("</p><p class=\"note\">"+t("your_gift_stays_wrapped_until_then")+"</p>")+btn((t("check_again")),"refresh")+'</div>');
  clearTimeout(receiverTimer);receiverTimer=setTimeout(renderReceiver,Math.min(15000,Math.max(100,card.opens-Date.now())));return;
 }
 if(!card.available)updateRecord({available:true});
 if(card.opened&&phase==="intro"&&!replay){phase="revealed";branch=Object.hasOwn(branches,card.branch)?card.branch:"tree"}
 const scene=branch;
 const stocking=scene==="bed"?'<img class="stocking-art" src="assets/scenes/stocking-empty.webp" data-filled-src="'+filledStockingAsset(card)+'" alt="" aria-hidden="true">':"";
 const Gift_Box=stocking||(scene==="tree"?treeBox(card.wrap):wrappedPicture(card.wrap));
 let extras="", title="", details="";
 if(phase==="intro"){
  document.body.classList.add("receiver-first");
  title=(t("christmas_is_here_again_what_sort_of_christma"));
  details=("<p class=\"winter-prompt\">"+t("i_m_wishing_for_a_christmas")+"</p><div class=\"actions\">")+Object.entries(branches).map(([key,label])=>'<button type="button" data-action="branch:'+key+'" aria-pressed="false">'+label+'</button>').join("")+'</div>';
  setView(("<div class=\"recipient winter-card\"><div class=\"winter-window\"><img class=\"winter-window-art\" src=\"assets/scenes/window-snow.webp\" alt=\""+t("a_starry_sky_snowy_mountains_and_pine_trees_b")+"\"><div class=\"winter-glass\" aria-hidden=\"true\"><div class=\"winter-snow\"></div></div><img class=\"winter-window-frame\" src=\"assets/scenes/window-frame.webp\" alt=\"\" aria-hidden=\"true\"></div><div class=\"winter-headings\"><h1>")+title+("</h1><h1 class=\"winter-wish\" aria-hidden=\"true\">"+t("your_wish_has_been_heard_ho_ho_ho")+"</h1></div>")+details+'</div>',focus);
  return;
 }
 title=phase==="revealed"?(t("tap_the_gift_to_see_your_surprise_again")):(t("tap_the_gift_to_unwrap_your_surprise"));
 extras=("<button class=\"prop\" data-variable=\"Gift_Box\" data-action=\"unwrap\" aria-label=\""+t("unwrap_your_surprise")+"\">")+Gift_Box+'</button>';
 setView('<div class="recipient"><div class="scene '+scene+'"><img class="scene-art" src="assets/scenes/'+scene+'.webp" alt="'+sceneLabels[scene]+'"><div class="scene-garland" aria-hidden="true"><i></i><i></i><i></i><i></i><b></b><b></b><b></b><b></b></div>'+extras+'</div><h1'+(scene==="tree"?' class="tree-gift-hint"':'')+'>'+(scene==="tree"?btn((t("tap_the_gift_under_the_tree_to_unwrap_your_su")),"unwrap-hint"):title)+'</h1></div>',focus,target);
 if(phase==="revealed"&&target===app){
  const button=app.querySelector('[data-action="unwrap"]');
  if(scene==="bed")fillStocking(button);
  renderUnwrapped(card,button);
 }
}
function renderUnwrapped(card,trigger,origin=null){
 if(document.querySelector(".gift-reveal-dialog[open]"))return;
 const dialog=document.createElement("dialog");
 dialog.className="gift-reveal-dialog";
 dialog.setAttribute("aria-labelledby","gift-reveal-title");
 const name=esc(recipientName(card.to));
 const presentName=esc(presents[card.gift]?.[0]||gifts[card.gift]);
 const sparkles=Array.from({length:12},(_,i)=>
  `<i style="--x:${10+(i*29)%81}%;--y:${9+(i*37)%77}%;--delay:${(i*.73).toFixed(2)}s">${i%4===0?"✦":"·"}</i>`).join("");
 dialog.innerHTML=`<form method="dialog" class="reveal-dialog-close"><button autofocus aria-label="${t("close_surprise")}">×</button></form>
 <section class="recipient gift-reveal${origin?" gift-reveal-arriving":""}">
  <h1 id="gift-reveal-title">${t("a_christmas_surprise_for")}<span data-variable="Name">${name}</span>${t("punctuation_2")}</h1>
  <div class="gift-reveal-layout">
   <div class="reveal-holly reveal-holly-top-left" aria-hidden="true"></div>
   <div class="reveal-holly reveal-holly-top-right" aria-hidden="true"></div>
   <div class="reveal-holly reveal-holly-bottom-left" aria-hidden="true"></div>
   <div class="reveal-holly reveal-holly-bottom-right" aria-hidden="true"></div>
   <div class="reveal-sparkles" aria-hidden="true">${sparkles}</div>
   <div class="reveal-ground" aria-hidden="true"></div>
   <div class="gift-reveal-card">
    <div class="gift-reveal-thumbnail" inert aria-hidden="true">${book(card)}</div>
    <button class="gift-reveal-open" type="button" data-action="open-card" aria-haspopup="dialog" aria-label="${t("view_the_card_full_size")}"></button>
   </div>
   <figure class="reveal-art" data-variable="Gift_present">${giftPicture(card.gift)}<figcaption>${presentName}</figcaption></figure>
  </div>
  <div class="reveal-read"><button class="primary" type="button" data-action="open-card" aria-haspopup="dialog">${t("open_your_letter")}</button></div>
  <div class="actions reveal-secondary">${btn((t("replay")),"replay-reveal")}${btn((t("save_as_image")),"save-card-image")}${btn((t("share_with_friends")),"share-reveal")}</div>
 </section>`;
 document.body.append(dialog);
 dialog.showModal();
 addRevealMusicControl(dialog);
 drawArt(dialog);
 const ticket=dialog.querySelector(".ticket-card");
 ticketLayout.observe(ticket);
 layoutTicket(ticket);
 loadTicketFonts(ticket).then(()=>{if(ticket.isConnected)layoutTicket(ticket)});
 dialog.addEventListener("close",()=>{
  ticketLayout.unobserve(ticket);
  dialog.remove();
  trigger?.focus({preventScroll:true});
 },{once:true});
 if(origin){
  const gift=dialog.querySelector(".reveal-art");
  const bounds=gift.getBoundingClientRect();
  const x=origin.left+origin.width/2-bounds.left-bounds.width/2;
  const y=origin.top+origin.height/2-bounds.top-bounds.height/2;
  const scale=Math.max(.12,origin.width/bounds.width);
  const arrival=animate(gift,[
   {transform:`translate(${x}px,${y}px) rotate(-5deg) scale(${scale})`},
   {transform:"translateY(-3%) rotate(0) scale(1.025)",offset:.53},
   {transform:"translateY(1%) scale(.99,1.015)",offset:.72},
   {transform:"none"}
  ],1240,"cubic-bezier(.2,.65,.25,1)");
  arrival.finished.then(()=>{arrival.cancel();gift.classList.add("reveal-floating")});
 }else dialog.querySelector(".reveal-art").classList.add("reveal-floating");
}
async function shareRevealedCard(){
 const url=new URL(location.href);
 url.searchParams.delete("replay");
 url.searchParams.delete("share");
 if(!shareHash&&!demo){
  notify((t("to_share_this_older_card_make_a_new_link_from")));
  return;
 }
 if(navigator.share){
  try{await navigator.share({title:activeCard.Title||defaultTitle,url:url.href});return}
  catch(error){if(error.name==="AbortError")return}
 }
 await copy(url.href);
}
async function saveRevealedCard(button){
 button.disabled=true;
 const sheet=document.createElement("div");
 sheet.className="ticket-measure reveal-export";
 sheet.setAttribute("aria-hidden","true");
 sheet.innerHTML=book(activeCard);
 document.body.append(sheet);
 try{
  const card=sheet.querySelector(".ticket-card");
  const paper=card.querySelector("img");
  paper.src=paper.src.replace(/(christmas-card-template_[123])\.webp$/, "$1.png");
  await Promise.all([paper.decode(),loadTicketFonts(card,1500)]);
  layoutTicket(card);
  const bounds=card.getBoundingClientRect();
  const canvas=document.createElement("canvas");
  canvas.width=1200;
  const scale=canvas.width/bounds.width;
  canvas.height=Math.round(bounds.height*scale);
  const ctx=canvas.getContext("2d");
  ctx.scale(scale,scale);
  ctx.drawImage(paper,0,0,bounds.width,bounds.height);
  const walker=document.createTreeWalker(card,NodeFilter.SHOW_TEXT);
  const range=document.createRange();
  while(walker.nextNode()){
   const node=walker.currentNode;
   const style=getComputedStyle(node.parentElement);
   ctx.font=`${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
   ctx.fillStyle=style.color==="rgba(0, 0, 0, 0)"?"#996515":style.color;
   ctx.textBaseline="middle";
   const lines=[];
   let offset=0;
   const lineBox=node.parentElement.closest(".ticket-title,.floral-line,.ticket-message,.ticket-date")?.getBoundingClientRect();
   if(!lineBox)continue;
   for(const char of node.data){
    range.setStart(node,offset);
    offset+=char.length;
    range.setEnd(node,offset);
    const rect=range.getBoundingClientRect();
    if(!rect.width||rect.left>=lineBox.right||rect.top>=lineBox.bottom)continue;
    const last=lines.at(-1);
    if(last&&Math.abs(last.top-rect.top)<1){
     last.text+=char;
     last.right=rect.right;
    }else lines.push({text:char,left:rect.left,right:rect.right,top:rect.top,height:rect.height});
   }
   for(const line of lines){
    ctx.save();
    ctx.beginPath();
    ctx.rect(lineBox.left-bounds.left,lineBox.top-bounds.top,lineBox.width,lineBox.height);
    ctx.clip();
    ctx.fillText(line.text,line.left-bounds.left,line.top+line.height/2-bounds.top,line.right-line.left);
    ctx.restore();
   }
  }
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
  if(!blob)throw new Error("Card export failed");
  const url=URL.createObjectURL(blob);
  const download=document.createElement("a");
  download.href=url;
  download.download="Christmas-card.png";
  download.click();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
 }catch{notify((t("we_couldn_t_save_the_image_please_try_again")))}
 finally{sheet.remove();button.disabled=false}
}
function openFullCard(trigger){
 const preview=trigger.closest(".gift-reveal-dialog").querySelector(".gift-reveal-thumbnail .ticket-card");
 const thumbnail=preview.getBoundingClientRect();
 const dialog=document.createElement("dialog");
 dialog.className="gift-card-dialog";
 dialog.setAttribute("aria-label",(t("read_your_card")));
 dialog.innerHTML=("<form method=\"dialog\" class=\"gift-card-close\"><button autofocus aria-label=\""+t("close_card")+"\">×</button></form>")+book(activeCard);
 document.body.append(dialog);
 dialog.showModal();
 const card=dialog.querySelector(".ticket-card");
 ticketLayout.observe(card);
 layoutTicket(card);
 loadTicketFonts(card).then(()=>{if(card.isConnected)layoutTicket(card)});
 dialog.addEventListener("close",()=>{
  ticketLayout.unobserve(card);
  dialog.remove();
  trigger.focus({preventScroll:true});
 },{once:true});
 if(!systemMotion.matches){
  const full=card.getBoundingClientRect();
  const x=thumbnail.left+thumbnail.width/2-full.left-full.width/2;
  const y=thumbnail.top+thumbnail.height/2-full.top-full.height/2;
  animate(card,[{transform:"translate("+x+"px,"+y+"px) rotate(7deg) scale("+preview.offsetWidth/full.width+")"},{transform:"none"}],380);
 }
}

let sceneLabels={tree:(t("a_christmas_tree_with_gifts_beneath_it")),fire:(t("a_christmas_sitting_room_with_a_glowing_fire")),bed:(t("a_bedroom_with_a_christmas_stocking_at_the_fo"))};
cardI18n.onChange(()=>{sceneLabels={tree:(t("a_christmas_tree_with_gifts_beneath_it")),fire:(t("a_christmas_sitting_room_with_a_glowing_fire")),bed:(t("a_bedroom_with_a_christmas_stocking_at_the_fo"))}});
const sleighImage=new Image();
const points=Array.from({length:180},(_,index)=>{
 const angle=index*Math.PI/90;
 const radius=41+3*Math.sin(angle*5)+2*Math.sin(angle*13)+1.1*Math.sin(angle*37);
 return [50+Math.cos(angle)*radius,50+Math.sin(angle)*radius].map(value=>value.toFixed(2)).join(",");
}).join(" ");
const maskSvg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><radialGradient id="g"><stop offset=".64" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity=".42"/></radialGradient><filter id="soft"><feGaussianBlur stdDeviation=".72"/></filter></defs><polygon points="'+points+'" fill="url(#g)" filter="url(#soft)"/></svg>';
const inkMask='url("data:image/svg+xml,'+encodeURIComponent(maskSvg)+'")';

const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function animate(element,frames,duration,easing="ease-in-out"){
 const animation=element.animate(frames,{duration,easing,fill:"forwards"});
 // Some embedded browsers pause their animation clock when the preview loses focus.
 const deadline=setTimeout(()=>{
  if(animation.playState==="running"||animation.pending)animation.finish();
 },duration+120);
 animation.finished.then(()=>clearTimeout(deadline),()=>clearTimeout(deadline));
 return animation;
}
async function transitionFromWindow(choice,selected){
 branch=choice;
 phase="transition";
 const reduced=systemMotion.matches;
 const first=app.querySelector(".winter-card");
 const question=first.querySelector("h1");
 const wish=first.querySelector(".winter-wish");
 const windowScene=first.querySelector(".winter-glass");
 const nextScene=new Image();
 nextScene.src="assets/scenes/"+choice+".webp";
 const sceneAssets=[nextScene];
 const giftAssets=choice==="bed"?["assets/scenes/stocking-empty.webp",filledStockingAsset(activeCard)]:[wrapAsset(activeCard.wrap,"box"),wrapAsset(activeCard.wrap,"open")];
 for(const src of giftAssets){
  const image=new Image();
  image.src=src;
  sceneAssets.push(image);
 }
 const sceneReady=Promise.race([Promise.allSettled(sceneAssets.map(image=>image.decode())),pause(3500)]);
 const surroundings=[document.querySelector("header")];
 selected.setAttribute("aria-pressed","true");
 for(const button of first.querySelectorAll(".actions button")){
  button.disabled=true;
  if(button!==selected)animate(button,[{opacity:1},{opacity:0}],reduced?140:520);
 }

 const sleigh=sleighImage;
 sleigh.className="sleigh";
 sleigh.alt="";
 sleigh.setAttribute("aria-hidden","true");
 await Promise.race([sleigh.decode().catch(()=>{}),pause(900)]);
 const flyer=document.createElement("div");
 flyer.className="winter-flyer";
 flyer.append(sleigh);
 windowScene.append(flyer);
 const flight=reduced?
  animate(flyer,[{opacity:0,left:"19%"},{opacity:1,offset:.22},{opacity:1,offset:.75},{opacity:0,left:"35%"}],850,"linear"):
  animate(flyer,[{transform:"translate(-150%,12%)"},{offset:.55,transform:"translate(40%,-54%)"},{transform:"translate(225%,-90%)"}],1500,"linear");
 await pause(reduced?620:1000);
 if(!reduced)animate(wish,[{textShadow:"0 0 6px #bd843954"},{textShadow:"0 0 21px #f6c453b0"},{textShadow:"0 0 9px #c68c4377"}],1300);
 wish.classList.add("winter-wish-gold");
 wish.removeAttribute("aria-hidden");
 question.setAttribute("aria-hidden","true");
 await Promise.all([
  animate(question,[{opacity:1},{opacity:0}],reduced?200:420).finished,
  animate(wish,[{opacity:0},{opacity:1}],reduced?200:420).finished
 ]);
 const prompt=first.querySelector(".winter-prompt");
 await Promise.all([
  animate(prompt,[{opacity:1},{opacity:0}],reduced?180:480).finished,
  animate(selected,[{opacity:1},{opacity:0}],reduced?180:480).finished
 ]);
 await flight.finished;
 await pause(reduced?1000:650);

 await sceneReady;
 const incoming=document.createElement("div");
 incoming.className="winter-ink-reveal";
 phase="ready";
 renderReceiver(false,incoming);
 incoming.inert=true;
 const useMask=!reduced&&CSS.supports("mask-image","radial-gradient(black,transparent)");
 if(useMask)incoming.style.maskImage=inkMask;
 document.body.append(incoming);

 const duration=reduced?380:2000;
 const reveal=animate(incoming,useMask?[
  {maskSize:"0% 0%"},{maskSize:"130% 130%",offset:.64},{maskSize:"340% 340%"}
 ]:[{opacity:0},{opacity:1}],duration);
 const outgoing=[first,...surroundings];
 const exit=outgoing.map(element=>animate(element,[
  {opacity:1},{opacity:.7,offset:.45},{opacity:0}
 ],duration));
 await reveal.finished;

 app.replaceChildren(...incoming.childNodes);
 document.body.classList.remove("receiver-first");
 incoming.remove();
 void playGiftEntrance(app.querySelector(".scene"));
 exit.forEach(animation=>animation.cancel());
 const heading=app.querySelector("h1");
 heading.setAttribute("tabindex","-1");
 heading.focus({preventScroll:true});
}
class GoldDust {
 constructor(scene){
  this.scene=scene;
  this.canvas=document.createElement("canvas");
  this.canvas.className="gold-dust";
  this.canvas.setAttribute("aria-hidden","true");
  scene.append(this.canvas);
  this.context=this.canvas.getContext("2d");
  this.particles=[];
  this.resizeObserver=new ResizeObserver(()=>this.resize());
  this.resizeObserver.observe(scene);
  this.resize();
 }
 resize(){
  const {clientWidth:width,clientHeight:height}=this.scene;
  const scale=Math.min(devicePixelRatio||1,1.5);
  this.canvas.width=Math.ceil(width*scale);
  this.canvas.height=Math.ceil(height*scale);
  this.context.setTransform(scale,0,0,scale,0,0);
 }
 emit(x,y,count=4){
  for(let i=0;i<count&&this.particles.length<160;i++){
   this.particles.push({
    x:x+(Math.random()-.5)*12,y,
    vx:(Math.random()-.5)*42,vy:-18-Math.random()*36,
    age:0,life:.38+Math.random()*.65,r:.65+Math.random()*1.5
   });
  }
  if(!this.frame){this.last=performance.now();this.frame=requestAnimationFrame(this.tick)}
 }
 tick=now=>{
  this.frame=0;
  if(!this.scene.isConnected){this.dispose();return}
  const dt=Math.min(.04,(now-this.last)/1000);
  this.last=now;
  const ctx=this.context;
  ctx.clearRect(0,0,this.scene.clientWidth,this.scene.clientHeight);
  ctx.fillStyle="#ffda83";
  this.particles=this.particles.filter(p=>{
   p.age+=dt;
   if(p.age>=p.life)return false;
   p.vy+=95*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
   ctx.globalAlpha=(1-p.age/p.life)*.9;
   ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
   return true;
  });
  ctx.globalAlpha=1;
  if(this.particles.length)this.frame=requestAnimationFrame(this.tick);
 };
 dispose(){
  cancelAnimationFrame(this.frame);
  this.resizeObserver.disconnect();
  this.canvas.remove();
 }
}

function sprinkle(dust,element,count=4){
 const scene=dust.scene.getBoundingClientRect(), box=element.getBoundingClientRect();
 dust.emit(box.left+box.width*.5-scene.left,box.top+box.height*.53-scene.top,count);
}
function trail(dust,element,animation,count=4){
 const timer=setInterval(()=>sprinkle(dust,element,count),55);
 return animation.finished.finally(()=>clearInterval(timer));
}
async function playScene1(scene=app.querySelector(".scene.tree")){
 const gift=scene.querySelector(".prop");
 await animate(gift,[{opacity:0},{opacity:1}],320,"ease-out").finished;
}
async function playScene2(scene=app.querySelector(".scene.fire")){
 const gift=scene.querySelector(".prop"), dust=new GoldDust(scene);
 const flight=animate(gift,[
  {left:"36%",bottom:"28%",opacity:0,transform:"scale(.55)"},
  {left:"40%",bottom:"36%",opacity:1,transform:"scale(.78)",offset:.13},
  {left:"53%",bottom:"53%",transform:"scale(1)",offset:.42},
  {left:"62%",bottom:"34%",transform:"scale(1)",offset:.72},
  {left:"66%",bottom:"9%",transform:"scale(1.13,.83)",offset:.91},
  {left:"66%",bottom:"9%",transform:"scale(1)"}
 ],1140,"linear");
 await trail(dust,gift,flight,6);
 sprinkle(dust,gift,20);
 setTimeout(()=>dust.dispose(),1100);
}
function filledStockingAsset(card){return wrapAsset(card.wrap,"sock")}
function fillStocking(stocking){
 const image=stocking.querySelector(".stocking-art");
 image.src=image.dataset.filledSrc;
 stocking.classList.add("stocking-filled");
 return image;
}
async function playScene3(scene=app.querySelector(".scene.bed")){
 const stocking=scene.querySelector(".prop"), dust=new GoldDust(scene);
 const spark=document.createElement("span");
 spark.className="stocking-spark";
 spark.setAttribute("aria-hidden","true");
 scene.append(spark);
 const drift=()=>Math.round((Math.random()-.5)*10);
 const flight=animate(spark,[
  {left:"62%",top:"20%",transform:"scale(0)"},
  {left:"65%",top:"18%",transform:"scale(1.45)",offset:.12},
  {left:(80+drift())+"%",top:"34%",transform:"scale(1)",offset:.28},
  {left:"72%",top:(63+drift())+"%",offset:.46},
  {left:(28+drift())+"%",top:"52%",offset:.64},
  {left:"20%",top:(23+drift())+"%",offset:.78},
  {left:"39%",top:"37%",opacity:1,transform:"scale(.7)",offset:.94},
  {left:"39%",top:"47%",opacity:0,transform:"scale(0)"}
 ],2240);
 await trail(dust,spark,flight,5);
 spark.remove();
 const filledImage=fillStocking(stocking);
 const swell=animate(filledImage,[
  {transform:"scale(1)"},{transform:"scale(1.19,1.03)"},{transform:"scale(1.1,1.02)"}
 ],390);
 sprinkle(dust,stocking,30);
 await swell.finished;
 setTimeout(()=>dust.dispose(),1100);
}
async function playGiftEntrance(scene){
 const gift=scene.querySelector(".prop");
 if(!gift||scene.dataset.giftEntrance)return;
 scene.dataset.giftEntrance="playing";
 gift.disabled=true;
 try{
  if(systemMotion.matches){
   if(branch==="bed")fillStocking(gift);
  }else{
   await {tree:playScene1,fire:playScene2,bed:playScene3}[branch](scene);
  }
 }finally{
  scene.dataset.giftEntrance="complete";
  gift.disabled=false;
  gift.classList.add("gift-breathing");
 }
}

async function reveal(button){
 phase="opening";
 button.disabled=true;
 let origin=null;
 let sprite;
 if(!systemMotion.matches){
  let flight;
  if(branch==="tree"){
   const start=button.getBoundingClientRect();
   const scene=button.parentElement.getBoundingClientRect();
   const dx=scene.left+scene.width/2-start.left-start.width/2;
   const dy=scene.top+scene.height*.54-start.top-start.height/2;
   flight=animate(button,[
    {transform:getComputedStyle(button).transform},
    {transform:"scale(.96)",offset:.16},
    {transform:`translate(${dx}px,${dy}px) scale(1.38)`}
   ],490,"cubic-bezier(.3,.15,.2,1)");
   await flight.finished;
  }
  const box=button.getBoundingClientRect();
  button.classList.add("reveal-box-glow");
  if(branch!=="bed"){
   const openedBox=new Image();
   openedBox.className="reveal-open-box";
   openedBox.src=wrapAsset(activeCard.wrap,"open");
   openedBox.alt="";
   button.append(openedBox);
  }
  sprite=document.createElement("div");
  sprite.className="reveal-lifting";
  sprite.setAttribute("aria-hidden","true");
  sprite.innerHTML=giftPicture(activeCard.gift);
  button.after(sprite);
  const scene=sprite.parentElement.getBoundingClientRect();
  sprite.style.left=(box.left+box.width/2-scene.left)+"px";
  sprite.style.top=(box.top+box.height*.27-scene.top)+"px";
  sprite.style.width=box.width*.86+"px";
  drawArt(sprite);
  await animate(sprite,[
   {transform:"translate(-50%,-12%) rotate(-13deg) scale(.48)",opacity:0},
   {opacity:1,offset:.4},
   {transform:"translate(-50%,-69%) rotate(-5deg) scale(.92)",opacity:1}
  ],360,"cubic-bezier(.2,.65,.25,1)").finished;
  origin=sprite.getBoundingClientRect();
  flight?.cancel();
 }
 updateRecord({opened:true,branch});
 phase="revealed";
 sprite?.remove();
 button.querySelector(".reveal-open-box")?.remove();
 button.classList.remove("reveal-box-glow");
 button.disabled=false;
 button.setAttribute("aria-label",(t("see_your_surprise_again")));
 if(branch!=="tree")app.querySelector(".recipient h1").textContent=(t("tap_the_gift_to_see_your_surprise_again"));
 renderUnwrapped(activeCard,button,origin);
}
function replayReveal(){
 const dialog=document.querySelector(".gift-reveal-dialog[open]");
 dialog.close();
 reveal(app.querySelector('[data-action="unwrap"]'));
}
document.addEventListener("click",event=>{
 const button=event.target.closest("button[data-action]");
 if(!button)return;
 if(checkingCard)return;
 const action=button.dataset.action;
 if(action.startsWith("step:")){
  const destination=Number(action.slice(5));
  if(destination>=0&&destination<steps.length&&destination!==step){
   step=destination;
   renderStudio();
   app.querySelector('.stepper [aria-current="step"]').focus({preventScroll:true});
  }
  return;
 }
 if(action==="back"){step--;renderStudio(true)}
 if(action.startsWith("gift:")){draft.gift=action.slice(5);renderStudio();app.querySelector('[aria-pressed="true"]').focus()}
 if(action==="example"){draft.message=exampleMessage(draft.gift);draft.example=true;renderStudio();app.querySelector("textarea").focus()}
 if(action.startsWith("wrap:")&&step===3){
  const key=action.slice(5);
  if(Object.hasOwn(wraps,key)){
   draft.wrap=key;
   const preview=app.querySelector("#wrap-main");
   preview.src=wrapAsset(key,"open");
   preview.alt=wraps[key]+(t("open_gift_box"));
   app.querySelectorAll(".wrap-options button").forEach(option=>option.setAttribute("aria-pressed",String(option===button)));
  }
 }
 if(action==="copy-link")copy(share.url);
 if(action==="copy-mail")copy(document.querySelector("#subject").value+"\n\n"+document.querySelector("#body").value);
 if(action==="refresh")renderReceiver(true);
 if(action.startsWith("branch:")&&phase==="intro"&&Date.now()>=activeCard.opens){
  transitionFromWindow(action.slice(7),button);
 }
 if(action==="unwrap-hint"){app.querySelector(".scene.tree .prop")?.click();return}
 if(action==="unwrap"&&!button.closest("[inert]")&&Date.now()>=activeCard.opens){
  if(phase==="ready")reveal(button);
  if(phase==="revealed")renderUnwrapped(activeCard,button);
 }
 if(action==="open-card"&&phase==="revealed")openFullCard(button);
 if(action==="replay-reveal"&&phase==="revealed")replayReveal();
 if(action==="save-card-image"&&phase==="revealed")saveRevealedCard(button);
 if(action==="share-reveal"&&phase==="revealed")shareRevealedCard();
});
function validateSharedCard(value){
 if(!value||typeof value!=="object"||Array.isArray(value))throw new Error("Invalid card");
 const limits={Title:100,from:30,to:30,message:1500};
 const text={};
 for(const [key,limit] of Object.entries(limits)){
  const field=value[key];
  if(typeof field!=="string"||field.length>limit||/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(field))throw new Error("Invalid text");
  text[key]=field;
 }
 const {gift,font,template,wrap,sentAt,sentZone}=value;
 if(!text.message.trim()||!Object.hasOwn(presents,gift)||!(Object.hasOwn(cardFonts,font)||Object.hasOwn(englishCardFonts,font)||Object.hasOwn(legacyFontFallbacks,font))||
    !["1","2","3"].includes(template)||!Object.hasOwn(wraps,wrap)||
    ![gift,font,wrap,sentZone].every(v=>typeof v==="string")||sentZone.length>80||
    !Number.isSafeInteger(sentAt)||sentAt<0||sentAt>253402300799999)throw new Error("Invalid fields");
 new Intl.DateTimeFormat("en",{timeZone:sentZone});
 const lang=value.lang;
 if(lang!==undefined&&lang!=="zh-CN"&&lang!=="en-GB")throw new Error("Invalid locale");
 return {...text,gift,font,template,wrap,sentAt,sentZone,...(lang?{lang}:{})};
}
async function cardFromHash(){
 try{
  const data=validateSharedCard(await decodeSharedCard(shareHash));
  const link=new URL(location.pathname,location.origin);
  link.hash=shareHash;
  return {...data,url:link.href,mode:"now",opens:0,available:true,opened:false};
 }catch{return null}
}
async function startPage(){
 if(shareId){
  const card=shareHash?await cardFromHash():readSavedCard(shareId);
  if(card)cardI18n.author(card.lang);
  renderShare(card);
  return;
 }
 if(!shareHash&&!cardId&&!demo){renderStudio();return}
 document.body.classList.add("recipient-route");
 const recipientHome=new URL(location.pathname,location.origin);
 if(shareHash)recipientHome.hash=shareHash;
 else recipientHome.searchParams.set(demo?"demo":"card",demo?"1":cardId);
 recipientHome.searchParams.set("replay","1");
 brand.href=recipientHome.href;
 brand.title=(t("back_to_the_card_home"));
 sleighImage.src="assets/scenes/sleigh.png";
 activeCard=shareHash?await cardFromHash():demo?{...sample}:readSavedCard(cardId);
 if(activeCard&&!demo)cardI18n.author(activeCard.lang);
 renderReceiver();
}
function updateLanguageButton(){
 const english=cardI18n.language==="en-GB";
 languageButton.setAttribute("aria-label",english?t("switch_to_chinese"):t("switch_to_english"));
 if(activeCard)brand.title=t("back_to_the_card_home");
}
cardI18n.onChange(updateLanguageButton);
updateLanguageButton();
languageButton.addEventListener("click",()=>{
 if(checkingCard||phase==="transition"||phase==="opening")return;
 const previousExample=exampleMessage(draft.gift);
 const previousShare=share;
 const subject=app.querySelector("#subject")?.value;
 const body=app.querySelector("#body")?.value;
 const locale=cardI18n.language==="en-GB"?"zh-CN":"en-GB";
 cardI18n.set(locale,true);
 const address=new URL(location.href);
 address.searchParams.set("lang",locale==="en-GB"?"en":"zh");
 history.replaceState(null,"",address);
 if(draft.message===previousExample&&draft.example)draft.message=exampleMessage(draft.gift);
 if(shareId){
  renderShare(previousShare);
  if(previousShare&&subject!==previousShare.subject)app.querySelector("#subject").value=subject;
  if(previousShare&&body!==previousShare.body)app.querySelector("#body").value=body;
 }else if(activeCard){
  const home=new URL(brand.href);
  home.searchParams.set("lang",locale==="en-GB"?"en":"zh");
  brand.href=home.href;
  const revealed=phase==="revealed";
  if(revealed)phase="ready";
  renderReceiver();
  if(branch==="bed"&&phase==="ready")fillStocking(app.querySelector(".scene.bed .prop"));
  if(revealed){
   phase="revealed";
   app.querySelector(".prop").setAttribute("aria-label",t("see_your_surprise_again"));
  }
 }else if(shareHash||cardId||demo)renderReceiver();
 else renderStudio();
});
void startPage();
