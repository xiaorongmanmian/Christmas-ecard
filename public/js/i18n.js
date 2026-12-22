"use strict";
const cardI18n=(()=>{
 const explicit=new URLSearchParams(location.search).get("lang");
 const normalise=value=>value==="zh"||value==="zh-CN"?"zh-CN":value==="en"||value==="en-GB"?"en-GB":undefined;
 let preferred;
 try{preferred=normalise(localStorage.getItem("card-language"))}catch{}
 const forced=normalise(explicit);
 const listeners=[];
 let language;
 function set(value,remember=false){
  language=value;
  document.documentElement.lang=value;
  if(remember)try{localStorage.setItem("card-language",value)}catch{}
  for(const listener of listeners)listener();
 }
 set(forced||preferred||(/^zh(?:-|$)/i.test(navigator.language)?"zh-CN":"en-GB"));
 return {
  get language(){return language},
  set,
  author(value){if(!forced)set(normalise(value)||"zh-CN")},
  onChange(listener){listeners.push(listener)},
  text(key){return (language==="en-GB"?cardEn:cardZh)[key]??key}
 };
})();
const t=cardI18n.text;

for(const element of document.querySelectorAll("[data-i18n]")){
 const key=element.dataset.i18n;
 const attribute=element.dataset.i18nAttr;
 if(attribute)element.setAttribute(attribute,t(key));
 else element.textContent=t(key);
}
