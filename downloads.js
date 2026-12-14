const BASE="https://dtdxwznechiffhkerufr.supabase.co",KEY="sb_publishable_t44zBq7sX_vbgl06eD-x-g_6rTiRHar";

const el=(tag,text='',cls='')=>{const n=document.createElement(tag);n.textContent=text;n.className=cls;return n;};
function link(row){let url;try{url=new URL(row.release_url);if(url.protocol!=='https:'||url.username||url.password)throw Error();}catch{return el('span','رابط التنزيل غير متاح','muted');}
 const a=el('a','تنزيل GO~FREE '+row.version,'button');a.href=url.href;a.rel='noopener';return a;}
function render(data){
 const settings=data.settings||{};document.querySelector('#title').textContent=settings.title||'GO~FREE';
 document.querySelector('#description').textContent=settings.description||'تطبيق GO~FREE';
 const latest=document.querySelector('#latest'),list=document.querySelector('#list');latest.replaceChildren();list.replaceChildren();
 const rows=Array.isArray(data.releases)?data.releases:[];
 if(settings.enabled===false){latest.append(el('p','تم إيقاف التنزيلات مؤقتًا من الإدارة.','muted'));return;}
 if(!rows.length){latest.append(el('p','لا يوجد إصدار متاح للتنزيل حاليًا.','muted'));return;}
 latest.append(link(rows[0]));
 for(const row of rows){const item=el('article','','release');item.append(el('h3','الإصدار '+row.version),el('p','بناء '+row.build+' · '+new Date(row.public_at).toLocaleDateString('ar-EG'),'muted'),el('p',row.notes||'','notes'),link(row));if(row.sha256)item.append(el('p','SHA-256: '+row.sha256,'hash'));list.append(item);}
}
async function update(){try{const response=await fetch(BASE+'/rest/v1/rpc/go_control_public_downloads',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:'{}',cache:'no-store',signal:AbortSignal.timeout(12000)});if(!response.ok)throw Error();render(await response.json());}catch{if(!document.querySelector('#latest a'))document.querySelector('#latest').textContent='تعذر الاتصال بلوحة الإدارة. أعد المحاولة لاحقًا.';}}
update();setInterval(()=>{if(!document.hidden)update();},30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)update();});
