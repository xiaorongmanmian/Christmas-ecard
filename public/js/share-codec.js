"use strict";
const sharePrefix="#card=v1.";
const maxShareBytes=8192;
const maxShareToken=12000;

async function convertShareBytes(input,stream,limit){
 const reader=new Blob([input]).stream().pipeThrough(stream).getReader();
 const chunks=[];
 let size=0;
 try{
  while(true){
   const {value,done}=await reader.read();
   if(done)break;
   size+=value.byteLength;
   if(size>limit){await reader.cancel();throw new Error("Link data too large")}
   chunks.push(value);
  }
 }finally{reader.releaseLock()}
 return new Uint8Array(await new Blob(chunks).arrayBuffer());
}
async function encodeSharedCard(card){
 const bytes=new TextEncoder().encode(JSON.stringify(card));
 if(bytes.length>maxShareBytes)throw new Error("Link data too large");
 const compressed=await convertShareBytes(bytes,new CompressionStream("deflate"),9000);
 return sharePrefix+btoa(String.fromCharCode(...compressed)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");
}
async function decodeSharedCard(hash){
 if(!hash.startsWith(sharePrefix)||hash.length>sharePrefix.length+maxShareToken)throw new Error("Invalid card link");
 const token=hash.slice(sharePrefix.length);
 if(!/^[A-Za-z0-9_-]+$/.test(token)||token.length%4===1)throw new Error("Invalid card encoding");
 const bytes=Uint8Array.from(atob(token.replaceAll("-","+").replaceAll("_","/")),c=>c.charCodeAt(0));
 const expanded=await convertShareBytes(bytes,new DecompressionStream("deflate"),maxShareBytes);
 return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(expanded));
}
