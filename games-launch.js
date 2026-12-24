'use strict';
(function(root,factory){const api=factory(root);if(typeof module==='object'&&module.exports)module.exports=api;else root.ChaletGamesLaunch=api})(globalThis,function(root){
 const origin='https://al-shalih-feud.onrender.com', url=origin+'/';
 const cap=15*1024, imagePattern=/^data:image\/(?:jpeg|webp|png);base64,([A-Za-z0-9+/]+={0,2})$/;
 function photoBytes(value){const p=typeof value==='string'&&imagePattern.exec(value);return p?Math.floor(p[1].length*3/4)-(p[1].endsWith('==')?2:p[1].endsWith('=')?1:0):Infinity}
 async function sealPhoto(source){
  if(!imagePattern.test(source)||source.length>60000)throw Error('photo');
  const image=new root.Image();image.src=source;await image.decode();
  const size=Math.min(image.naturalWidth,image.naturalHeight);if(!size)throw Error('photo');
  const canvas=root.document.createElement('canvas');canvas.width=canvas.height=112;
  const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw Error('photo');
  ctx.fillStyle='#ece9e4';ctx.fillRect(0,0,112,112);ctx.drawImage(image,(image.naturalWidth-size)/2,(image.naturalHeight-size)/2,size,size,0,0,112,112);
  for(const q of [.82,.68,.53,.35]){const encoded=canvas.toDataURL('image/jpeg',q);if(photoBytes(encoded)<=cap)return encoded;}
  throw Error('photo');
 }
 async function ticket(identity,stillCurrent){
  if(typeof stillCurrent!=='function'||!stillCurrent()||!identity||typeof identity.name!=='string'||!identity.name.trim()||root.navigator?.onLine===false)throw Error('identity');
  const name=identity.name.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,'').trim().replace(/\s+/g,' ').slice(0,24);
  if(name.length<2)throw Error('name');
  const body={name};if(identity.photo)try{body.photo=await sealPhoto(identity.photo)}catch{}
  if(!stillCurrent())throw Error('identity');
  const controller=new AbortController(),timer=root.setTimeout(()=>controller.abort(),20000);
  try{
   const res=await root.fetch(origin+'/api/chalet-identity/ticket',{method:'POST',credentials:'omit',cache:'no-store',mode:'cors',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify(body)});
   if(!res.ok)throw Error('ticket');
   const response=await res.json(),token=response?.ticket;
   if(typeof token!=='string'||!/^[A-Za-z0-9_-]{20,110}$/.test(token)||!stillCurrent())throw Error('ticket');
   return url+'#identity='+encodeURIComponent(token);
  }finally{root.clearTimeout(timer)}
 }
 return Object.freeze({url,ticket,photoBytes});
});
