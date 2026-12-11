window.__fill2=async function(doc,win,a){
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  if(doc.body.innerText.includes('Редактирование объявления')) throw new Error('EDITMODE');
  const P=t=>t.tagName==='TEXTAREA'?win.HTMLTextAreaElement.prototype:win.HTMLInputElement.prototype;
  const setv=(el,v)=>{Object.getOwnPropertyDescriptor(P(el),'value').set.call(el,v); for(const e of ['input','change','blur']) el.dispatchEvent(new win.Event(e,{bubbles:true}));};
  const vsel=(v,pred,n)=>{const c=v.__vue__; const o=c.options.find(pred); if(!o) throw new Error('no option '+n); c.select(o);};
  const VS=n=>doc.querySelector('.v-select[name~="'+n+'"]');
  const lab=i=>((i.closest('label')||i.parentElement).innerText||'').trim();
  const db=await new Promise((res,rej)=>{const q=indexedDB.open('kph',1);q.onsuccess=()=>res(q.result);q.onerror=rej});
  const blob=await new Promise(res=>{const t=db.transaction('p').objectStore('p').get(a.photo);t.onsuccess=()=>res(t.result)});
  if(!blob) throw new Error('no photo '+a.photo);
  let up=blob; {const bm=await createImageBitmap(blob); const L=Math.max(bm.width,bm.height); if(L<800){const k=800/L; const cv=document.createElement('canvas'); cv.width=Math.round(bm.width*k); cv.height=Math.round(bm.height*k); const cx=cv.getContext('2d'); cx.fillStyle='#fff'; cx.fillRect(0,0,cv.width,cv.height); cx.imageSmoothingQuality='high'; cx.drawImage(bm,0,0,cv.width,cv.height); up=await new Promise(r=>cv.toBlob(r,'image/jpeg',0.92));}}
  const tx=[...doc.querySelectorAll('input[type=text]')];
  setv(tx[0],a.title);
  const sr=[...doc.querySelectorAll('input[name=seasonality]')].find(i=>lab(i)===a.season); if(!sr) throw new Error('season'); sr.click();
  await sleep(300);
  vsel(VS('wheelWidth'),o=>o.value===a.w,'w'); vsel(VS('profileHeight'),o=>String(o.value)===a.h,'h'); vsel(VS('diameter'),o=>o.value===a.d,'d');
  setv(tx[1],String(a.price));
  const av=[...doc.querySelectorAll('input[name=availability]')].find(i=>lab(i)===(a.order?'На заказ':'В наличии')); av.click();
  [...doc.querySelectorAll('input[name=partCondition]')].find(i=>lab(i)==='новая').click();
  const cbs=()=>[...doc.querySelectorAll('input[type=checkbox]')];
  const cbBy=t=>cbs().find(c=>lab(c).includes(t));
  const del=cbBy('Есть доставка'); if(!del.checked) del.click();
  await sleep(400);
  const ta=[...doc.querySelectorAll('textarea')];
  setv(ta[0],'Доставка по всему Казахстану. Стоимость и сроки доставки в ваш город уточняйте в сообщениях.');
  setv(ta[1],a.desc);
  const comp=VS('advertCompany'); if(comp&&comp.__vue__.options.length) vsel(comp,o=>true,'comp');
  await sleep(300);
  const city=[...doc.querySelectorAll('.v-select')].find(v=>!v.getAttribute('name')); vsel(city,o=>o.value==='Астана','city');
  await sleep(300);
  const p1=cbBy('556 55 51'), p2=cbBy('555 79 95');
  if(!p1.checked) p1.click(); await sleep(100); if(p2&&p2.checked) p2.click();
  const inp=doc.querySelector('input[type=file]'); const dt=new win.DataTransfer(); dt.items.add(new win.File([up],'tire.jpg',{type:'image/jpeg'})); inp.files=dt.files; inp.dispatchEvent(new win.Event('change',{bubbles:true}));
  doc.querySelectorAll('.v-select').forEach(v=>{v.__vue__.open=false;});
  for(let k=0;k<40;k++){await sleep(500); if(k>=4&&doc.body.innerText.split('Главное фото').length===2) break;}
  const r=n=>[...doc.querySelectorAll('input[name='+n+']')].map(x=>x.checked?1:0).join('');
  const t2=[...doc.querySelectorAll('input[type=text]')], ta2=[...doc.querySelectorAll('textarea')];
  const c={t:t2[0].value===a.title, pr:t2[1].value.replace(/\D/g,'')===String(a.price), s:r('seasonality'), av:r('availability'), pc:r('partCondition'), ta1:ta2[1].value===a.desc, ta0:ta2[0].value.length, imgs:doc.body.innerText.split('Главное фото').length-1, p1:p1.checked, p2:p2?p2.checked:null};
  if(!(c.t&&c.pr&&c.ta1&&c.imgs===1&&c.p1&&!c.p2&&c.pc==='01'&&c.ta0===92)) throw new Error('CHECK '+JSON.stringify(c));
  return c;
};
window.__submit2=function(doc){const b=[...doc.querySelectorAll('button')].find(b=>b.innerText.trim()==='Подать объявление'&&b.closest('form')); if(!b) throw new Error('nobtn'); b.click(); return 'clicked';};
window.__runAll2=async function(from,to){
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const ads=JSON.parse(localStorage.getItem('__kads2')); const log=JSON.parse(localStorage.getItem('__klog2')||'{}');
  localStorage.setItem('__krun2',JSON.stringify({state:'running',at:Date.now()}));
  let fr;
  const fresh=async u=>{ const old=document.getElementById('__kfr'); if(old) old.remove(); fr=document.createElement('iframe'); fr.id='__kfr'; fr.style.cssText='position:fixed;right:0;bottom:0;width:1200px;height:900px;opacity:0.01;pointer-events:none;z-index:-1'; const p=new Promise(r=>fr.onload=r); fr.src=u; document.body.appendChild(fr); await p; await sleep(3000); };
  const openNew=async()=>{ for(let t=0;t<3;t++){ await fresh('/a/new/?cat=spare.wheel.tire'); const doc=fr.contentDocument; for(let k=0;k<20&&!doc.querySelector('.v-select[name~="wheelWidth"]');k++) await sleep(500);
      if(!doc.body.innerText.includes('Редактирование объявления')) return true;
      const b=[...doc.querySelectorAll('button')].find(b=>/Сохранить изменения/.test(b.innerText)); if(!b) return false; b.click(); await sleep(6000); }
    return false; };
  for(let i=from;i<Math.min(to,ads.length);i++){
    if(window.__kstop) break;
    if(log[i]&&log[i].ok) continue;
    const a=ads[i];
    try{
      if(!await openNew()) throw new Error('EDITMODE');
      const doc=fr.contentDocument, win=fr.contentWindow;
      await window.__fill2(doc,win,a);
      window.__submit2(doc);
      let url=''; for(let k=0;k<40;k++){await sleep(500); try{url=fr.contentWindow.location.pathname}catch(e){} if(url&&!url.includes('/a/new')) break;}
      const ok=url.includes('confirm-create');
      log[i]={ok,url:url.slice(0,80),t:a.title.slice(0,40)};
      if(!ok){ log[i].err=[...fr.contentDocument.querySelectorAll('[class*=rror]')].map(e=>e.innerText.trim()).filter(Boolean).slice(0,3).join(' | ').slice(0,200); localStorage.setItem('__klog2',JSON.stringify(log)); localStorage.setItem('__krun2',JSON.stringify({state:'stopped-fail',i,at:Date.now()})); return 'FAIL '+i; }
    }catch(e){ log[i]={ok:false,err:String(e).slice(0,200),t:a.title.slice(0,40)}; localStorage.setItem('__klog2',JSON.stringify(log)); localStorage.setItem('__krun2',JSON.stringify({state:'stopped-err',i,at:Date.now()})); return 'ERR '+i+' '+e; }
    localStorage.setItem('__klog2',JSON.stringify(log)); localStorage.setItem('__krun2',JSON.stringify({state:'running',i,at:Date.now()}));
    await sleep(3000+Math.random()*3000);
  }
  const old=document.getElementById('__kfr'); if(old) old.remove();
  localStorage.setItem('__krun2',JSON.stringify({state:'done',at:Date.now()}));
  return 'done';
};
window.__kstat2=function(){const l=JSON.parse(localStorage.getItem('__klog2')||'{}');const v=Object.entries(l);return JSON.stringify({run:JSON.parse(localStorage.getItem('__krun2')||'{}'),ok:v.filter(x=>x[1].ok).length,fail:v.filter(x=>!x[1].ok).map(x=>[x[0],x[1].err||x[1].url]).slice(-5),last:v.slice(-2)});};
'loaded2';
