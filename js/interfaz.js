{
document.documentElement.classList.add('js');
const $=id=>document.getElementById(id),views=[...document.querySelectorAll('.view')],title=v=>{const h=v.querySelector('h1,h2');return h?h.textContent.replace(/^\d+\.\s*/,''):v.id};
const BLK={A:[1,3],B:[4,6],C:[7,12],D:[13,17],E:[18,22]},blk=n=>Object.keys(BLK).find(k=>n>=BLK[k][0]&&n<=BLK[k][1]);
const BN={A:'Finanzas',B:'ETA y búsqueda',C:'La compra',D:'Dirigir',E:'Holding y España'};
const VK='etaVisitas';let vis={};try{vis=JSON.parse(localStorage.getItem(VK))||{}}catch(e){}
const st=()=>{try{return JSON.parse(localStorage.getItem('etaCurso1'))||{}}catch(e){return{}}};
const ok=m=>{const a=document.querySelector(`#nav a[href="#m${m}"]`);return!!a&&a.classList.contains('ok')};
/* tema */
const th=$('theme');let tv='';try{tv=localStorage.getItem('etaTema')||''}catch(e){}
const setT=v=>{v?document.documentElement.setAttribute('data-theme',v):document.documentElement.removeAttribute('data-theme');th.value=v};setT(tv);
th.addEventListener('change',()=>{setT(th.value);try{localStorage.setItem('etaTema',th.value)}catch(e){}});
/* resultados accesibles */
document.querySelectorAll('.res').forEach(r=>{r.setAttribute('role','status');r.setAttribute('aria-live','polite')});
document.querySelectorAll('.mod').forEach(v=>{const m=+v.id.slice(1),h=v.querySelector('.mh h2');h.id='lec-'+m;
 const c=document.createElement('p');c.className='crumb';c.textContent=`Bloque ${blk(m)} · ${BN[blk(m)]} · Módulo ${m} de 22`;v.querySelector('.mh').prepend(c);
 const ms=document.createElement('p');ms.className='mstat';ms.id='ms'+m;v.querySelector('.mh').append(ms);
 const cs=v.querySelector('.case');if(cs)cs.id='caso-'+m;const qz=v.querySelector('.quiz');if(qz)qz.id='test-'+m;
 const en=[...v.querySelectorAll('p')].find(p=>p.textContent.startsWith('Entregable'));if(en)en.id='ent-'+m;
 const sb=document.createElement('nav');sb.className='sub';sb.setAttribute('aria-label','Partes del módulo');
 sb.innerHTML=`<a href="#lec-${m}">Lección</a><a href="#ent-${m}">Entregable</a><a href="#caso-${m}">Caso evaluado</a><a href="#test-${m}">Test</a>`;
 v.querySelector('.mh').after(sb)});
views.forEach((v,i)=>{const pn=document.createElement('div');pn.className='pn';const p=views[i-1],n=views[i+1];
 pn.innerHTML=(p?`<a href="#${p.id}"><small>Anterior</small>${title(p)}</a>`:'')+(n?`<a class="nx" href="#${n.id}"><small>Siguiente</small>${title(n)}</a>`:'');
 (v.querySelector('.wrap')||v).append(pn)});
function stateM(m,S){if(ok(m))return'ok';return(vis[m]||(S.quiz||{})[m]||(S.cases||{})[m])?'go':''}
function refresh(){const S=st();let n=0;
 for(let m=1;m<=22;m++){const s=stateM(m,S),a=document.querySelector(`#nav a[href="#m${m}"]`);if(s==='ok')n++;a.classList.toggle('go',s==='go');
  a.setAttribute('title',s==='ok'?'Aprobado':s==='go'?'En curso':'Sin empezar');
  const q=(S.quiz||{})[m]||0,c=(S.cases||{})[m];$('ms'+m).innerHTML=`<span class="${s==='ok'?'y':''}">${s==='ok'?'Aprobado':s==='go'?'En curso':'Sin empezar'}</span><span class="${c?'y':''}">Caso ${c?'resuelto':'pendiente'}</span><span class="${q>=5?'y':''}">Test ${q?q+'/6':'pendiente'}</span><span>Entregable: autoevalúalo con su rúbrica</span>`}
 let rt='',it='';for(const k in BLK){const[a,b]=BLK[k];let d=0;for(let m=a;m<=b;m++)if(ok(m))d++;const t=b-a+1;$('bp'+k).textContent=d+'/'+t;
  const nx=[...Array(t)].map((_,i)=>a+i).find(m=>!ok(m))||a;rt+=`<a href="#m${nx}" class="st ${d===t?'done':d?'part':''}" style="--p:${d/t}"><span class="dot"></span><b>${BN[k]}</b><small>Módulos ${a}–${b}${d?' · '+d+'/'+t:''}</small></a>`}
 $('route').innerHTML=rt;
 const ph=(S.ph||[]).filter(Boolean).length,dr=!!(S.cases||{}).dr,cr=!!(S.cases||{}).cr,ceo=!!(S.cases||{}).ceo;
 it+=`<a href="#dataroom" class="${dr?'done':''}"><b>Data room</b><small>${dr?'Completado':'6 h'}</small></a><a href="#crisis" class="${cr?'done':''}"><b>Simulaciones de crisis</b><small>${cr?'Completado':'4 h'}</small></a><a href="#ceo" class="${ceo?'done':''}"><b>Tu primer año como CEO</b><small>${ceo?'Completado':'20 h'}</small></a><a href="#proyecto" class="${ph===10?'done':''}"><b>Proyecto integrador</b><small>${ph}/10 fases</small></a><a href="#examen"><b>Examen final</b><small>${n===22&&dr&&cr&&ceo?'Disponible':'Bloqueado'}</small></a>`;
 $('itin').innerHTML=it;const hrs=n*10+(dr?6:0)+(cr?4:0)+(ceo?20:0)+ph*4;
 $('side').classList.toggle('zero',n===0&&!Object.keys(vis).length&&!ph);
 const nx=[...Array(22)].map((_,i)=>i+1).find(m=>!ok(m)),go=$('rgo');
 if(nx){const v=$('m'+nx);$('rtitle').textContent=(n===0&&!vis[nx]?'Empieza por el módulo ':'Continúa por el módulo ')+nx;$('rsub').textContent=title(v);go.href='#m'+nx;go.textContent=n===0&&!vis[nx]?'Empezar':'Continuar'}
 else{$('rtitle').textContent='Has aprobado los 22 módulos';$('rsub').textContent=dr&&cr&&ceo?'Ya puedes hacer el examen final':'Sigue con las prácticas: data room, crisis y primer año como CEO';go.href=dr&&cr&&ceo?'#examen':(!dr?'#dataroom':!cr?'#crisis':'#ceo');go.textContent='Continuar'}
 $('tpct').textContent=$('hpct').textContent}
let first=true;
function show(){const h=decodeURIComponent(location.hash.slice(1))||'plan';let t=$(h);let v=t&&(t.classList.contains('view')?t:t.closest('.view'));if(!v){v=views[0];t=v}
 views.forEach(x=>x.classList.toggle('on',x===v));
 if(/^m\d+$/.test(v.id)){const m=v.id.slice(1);if(!vis[m]){vis[m]=1;try{localStorage.setItem(VK,JSON.stringify(vis))}catch(e){}}}
 document.querySelectorAll('#nav a').forEach(a=>{const c=a.getAttribute('href')==='#'+v.id;a.classList.toggle('cur',c);c?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');if(c){const d=a.closest('details');if(d)d.open=true}});
 closeMenu(false);
 if(t===v)window.scrollTo(0,0);else t.scrollIntoView&&t.scrollIntoView({block:'start'});
 const hd=v.querySelector('h1,h2');if(hd&&!first){hd.setAttribute('tabindex','-1');hd.focus&&hd.focus({preventScroll:t!==v})}first=false;
 const c=document.querySelector('#nav a.cur');c&&c.scrollIntoView&&c.scrollIntoView({block:'nearest'});refresh()}
const mb=$('menu');
function closeMenu(f){if(!document.body.classList.contains('menu'))return;document.body.classList.remove('menu');mb.setAttribute('aria-expanded','false');f&&mb.focus()}
mb.addEventListener('click',()=>{const o=document.body.classList.toggle('menu');mb.setAttribute('aria-expanded',o);if(o){const a=document.querySelector('#nav a.cur')||document.querySelector('#nav a');a&&a.focus()}});
document.addEventListener('click',e=>{if(document.body.classList.contains('menu')&&!e.target.closest('#side,#menu'))closeMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu(true)});
$('skip').addEventListener('click',e=>{e.preventDefault();const v=document.querySelector('.view.on'),hd=v&&v.querySelector('h1,h2');if(hd){hd.setAttribute('tabindex','-1');hd.focus()}});

/* copia de seguridad del progreso */
const KS=['etaCurso1','etaVisitas','etaTema'],msg=t=>{$('eta-msg').textContent=t};
let dl=null;if(window.claude&&claude.use)claude.use('downloads').then(x=>{dl=x}).catch(()=>{});
$('eta-exp').addEventListener('click',async()=>{const d={curso:'ETA',fecha:new Date().toISOString()};KS.forEach(k=>{try{d[k]=localStorage.getItem(k)}catch(e){}});
 const fn='curso-eta-progreso-'+new Date().toISOString().slice(0,10)+'.json',txt=JSON.stringify(d,null,2);
 if(dl){try{await dl.save({filename:fn,data:txt});msg('Copia descargada.')}catch(e){msg('No se ha guardado la copia.')}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download=fn;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);msg('Copia descargada.')});
$('eta-imp').addEventListener('click',()=>$('eta-file').click());
$('eta-file').addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());const c=JSON.parse(d.etaCurso1||'null');if(!c||typeof c!=='object'||!c.quiz)throw 0;KS.forEach(k=>{if(typeof d[k]==='string')localStorage.setItem(k,d[k])});location.reload()}catch(err){msg('Ese archivo no es una copia válida del curso.')}e.target.value=''});
let rs=0;$('eta-rst').addEventListener('click',()=>{if(!rs){rs=1;$('eta-rst').textContent='Pulsa otra vez para borrar';msg('Se borrará todo el progreso de este navegador. Exporta antes una copia si la quieres.');setTimeout(()=>{rs=0;$('eta-rst').textContent='Reiniciar'},5000);return}
 KS.forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});location.hash='';location.reload()});
/* contador de palabras */
document.querySelectorAll('.case textarea').forEach(ta=>{const min=+(ta.getAttribute('data-min')||0),wc=document.createElement('div');wc.className='wc';
 const u=()=>{const n=ta.value.trim().split(/\s+/).filter(Boolean).length;wc.textContent=n+' palabra'+(n===1?'':'s')+(min?' · mínimo '+min:'');wc.classList.toggle('y',!!min&&n>=min)};ta.addEventListener('input',u);ta.after(wc);u()});
/* tipos de bloque, cifras y notas */
document.querySelectorAll('.box').forEach(b=>{const h=(b.querySelector('h4')||{}).textContent||'';
 if(/^Ejercicio/.test(h))b.classList.add('b-ex');else if(/^Ejemplo/.test(h))b.classList.add('b-ej');else if(/^(Modelo descargable|Caso|La empresa)/.test(h))b.classList.add('b-real');else if(/^Fórmula/.test(h))b.classList.add('b-fx')});
const NUM=/^[−\-+(≈]?\s*[\d.,]+\s*(%|€|M€|k€|x|h|días|años|meses)?\)?$/;
document.querySelectorAll('.wrap table:not(.no-num) td').forEach(td=>{const t=td.textContent.replace(/\u00a0/g,' ').trim();if(td.cellIndex>0&&NUM.test(t)){td.classList.add('num');if(/^[−\-(]/.test(t))td.classList.add('neg')}});
document.querySelectorAll('.wrap table tr').forEach(tr=>{const f=(tr.cells[0]||{}).textContent||'';if(/^(Total|=)/.test(f.trim()))tr.classList.add('tot')});
if(window.NOTAS)document.querySelectorAll('.mod').forEach(v=>{const t=(NOTAS[v.id.slice(1)]||'').trim();if(!t)return;const d=document.createElement('aside');d.className='voz';d.innerHTML='<b>Por qué importa</b><p></p>';d.querySelector('p').textContent=t;v.querySelector('.sub').after(d)});
addEventListener('hashchange',show);
new MutationObserver(refresh).observe($('nav'),{subtree:true,attributes:true,attributeFilter:['class']});
show();
}
