{
const $=id=>document.getElementById(id),$$=(q,r=document)=>[...r.querySelectorAll(q)];
document.documentElement.classList.add('js');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const DK='etaLecciones';let done=load(DK,{});
const S=()=>{const s=load('etaCurso1',{});return{quiz:s.quiz||{},cases:s.cases||{},ph:s.ph||[],exam:s.exam}};
const okM=m=>{const a=document.querySelector(`#nav .mr a[href="#m${m}"]`);return!!a&&a.classList.contains('ok')};
const views=$$('.view'),lecs=$$('.mod .lec').map(l=>l.id);
/* orden de lectura: portada, módulos y lecciones, prácticas */
const order=['plan'];for(let m=1;m<=40;m++){order.push('m'+m,...lecs.filter(i=>i.startsWith('m'+m+'-')&&!i.endsWith('-0')))}
order.push('dataroom','crisis','ceo','comite','proyecto','examen','competencias','plantillas','fuentes','sobre');
const name=id=>{const l=/^m\d+$/.test(id)?$(id+'-0'):$(id),h=l&&l.querySelector('h1,h2');return h?h.textContent.replace(/^Módulo \d+/,''):id};
/* tema */
const th=$('theme');let tv='';try{tv=localStorage.getItem('etaTema')||''}catch(e){}
const setT=v=>{v?document.documentElement.setAttribute('data-theme',v):document.documentElement.removeAttribute('data-theme');th.value=v};setT(tv);
th.addEventListener('change',()=>{setT(th.value);try{localStorage.setItem('etaTema',th.value)}catch(e){}});
$$('.res').forEach(r=>{r.setAttribute('role','status');r.setAttribute('aria-live','polite')});
/* tipos de bloque y cifras alineadas */
$$('.box').forEach(b=>{const h=(b.querySelector('h4')||{}).textContent||'';if(/^Ejercicio/.test(h))b.classList.add('b-ex');else if(/^Fórmula/.test(h))b.classList.add('b-fx')});
const NUM=/^[−\-+(≈]*\s*[\d.,]+\s*(%|€|M€|k€|x|h|días|años|meses)?\)?$/;
$$('.wrap table:not(.no-num) td').forEach(td=>{const t=td.textContent.replace(/\u00a0/g,' ').trim();if(td.cellIndex>0&&NUM.test(t)){td.classList.add('num');if(/^[−\-(]/.test(t))td.classList.add('neg')}});
$$('.wrap table tr').forEach(tr=>{const f=(tr.cells[0]||{}).textContent||'';if(/^(Total|=)/.test(f.trim()))tr.classList.add('tot')});
if(window.NOTAS)$$('.mod').forEach(v=>{const t=(NOTAS[v.id.slice(1)]||'').trim();if(!t)return;const d=document.createElement('aside');d.className='voz';d.innerHTML='<b>Por qué importa</b><p></p>';d.querySelector('p').textContent=t;v.querySelector('.ov .lead').after(d)});
/* estado de cada lección: las de caso y test se completan solas al aprobar */
function sync(){const s=S();$$('.mod .lec').forEach(l=>{const c=l.querySelector('.case[data-m]'),q=l.querySelector('.quiz[data-m]');if(c&&s.cases[c.dataset.m])done[l.id]=1;if(q&&(s.quiz[q.dataset.m]||0)>=5)done[l.id]=1});put(DK,done)}
const real=lecs.filter(i=>!i.endsWith('-0'));
let cur='plan';
function refresh(){sync();const s=S();
 $$('#nav li a,.toc a').forEach(a=>a.classList.toggle('dn',!!done[a.getAttribute('href').slice(1)]));
 const n=real.filter(i=>done[i]).length,p=Math.round(n/real.length*100);$('tpct').textContent=p+' % completado';$('tbar').style.width=p+'%';
 let pass=0;for(let m=1;m<=40;m++){const ok=okM(m),mine=real.filter(i=>i.startsWith('m'+m+'-')),d=mine.filter(i=>done[i]).length,q=s.quiz[m]||0,c=s.cases[m];if(ok)pass++;
  $('ms'+m).innerHTML=`<span class="${ok?'y':''}">${ok?'Aprobado':d?'En curso':'Sin empezar'}</span><span>${d} de ${mine.length} partes hechas</span><span class="${c?'y':''}">Caso ${c?'resuelto':'pendiente'}</span><span class="${q>=5?'y':''}">Test ${q?q+'/6':'pendiente'}</span>`;
  const nx=mine.find(i=>!done[i]),g=$('mgo'+m);g.href='#'+(nx||mine[0]);g.textContent=!d?'Empezar módulo':nx?'Continuar módulo':'Repasar módulo'}
 const ph=s.ph.filter(Boolean).length,dr=!!s.cases.dr,cr=!!s.cases.cr,ceo=!!s.cases.ceo,co=!!s.cases.co,row=(i,t,d,x)=>`<a href="#${i}" class="${d?'done':''}"><b>${t}</b><small>${d?'Completado':x}</small></a>`;
 $('itin').innerHTML=row('dataroom','Data room: encuentra los problemas de una empresa',dr,'6 h')+row('crisis','Once simulaciones de crisis',cr,'4 h')+row('ceo','Tu primer año como CEO',ceo,'20 h')+row('comite','Comité de dirección: ocho asuntos que cruzan funciones',co,'8 h')+row('proyecto','Proyecto integrador',ph===10,ph+'/10 fases · 40 h')+row('examen','Examen final y diploma',!!s.exam,pass===40&&dr&&cr&&ceo&&co?'Disponible':'Se abre al aprobar los módulos y las prácticas');
 const nx=real.find(i=>!done[i]),go=$('rgo');
 if(nx){const m=nx.match(/\d+/)[0];$('rtitle').textContent=n?'Continúa donde lo dejaste':'Empieza por el módulo 1';$('rsub').textContent=`Módulo ${m} · ${name(nx)}`;go.href='#'+nx;go.textContent=n?'Continuar':'Empezar'}
 else{const t=!dr?'dataroom':!cr?'crisis':!ceo?'ceo':!co?'comite':'examen';$('rtitle').textContent='Has completado las lecciones';$('rsub').textContent='Siguiente: '+name(t);go.href='#'+t;go.textContent='Continuar'}
 foot()}
function foot(){const i=order.indexOf(cur),p=order[i-1],b=$('fdone'),l=$(cur),L=real.includes(cur),test=L&&l.querySelector('.case,.quiz');
 $('fprev').hidden=!p;if(p)$('fprev').href='#'+p;b.hidden=i<0||!order[i+1];b.textContent=!L||test||done[cur]?'Continuar':'Completar y continuar'}
$('fdone').addEventListener('click',()=>{const l=$(cur);if(real.includes(cur)&&!l.querySelector('.case,.quiz')){done[cur]=1;put(DK,done)}const n=order[order.indexOf(cur)+1];if(n)location.hash=n});
/* navegación */
const open=(m,o)=>{const d=document.querySelector(`.nm[data-m="${m}"]`);if(!d)return;d.querySelector('ul').hidden=!o;d.querySelector('.tg').setAttribute('aria-expanded',o)};
$$('.nm').forEach(d=>d.querySelector('.tg').addEventListener('click',()=>open(d.dataset.m,d.querySelector('ul').hidden)));
let first=true;
function show(){let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}h=h||'plan';
 /* enlaces antiguos */
 const old=h.match(/^(lec|ent|caso|test)-(\d+)$/);if(old){const M='#m'+old[2]+' ',f={lec:null,ent:[...document.querySelectorAll(M+'.lec')].find(l=>/^Entregable/.test((l.querySelector('h2')||{}).textContent||'')),caso:(document.querySelector(M+'.case')||{}).parentNode,test:(document.querySelector(M+'.quiz')||{}).parentNode}[old[1]];h=f?f.id:'m'+old[2]}
 let t=$(h),v=t&&(t.classList.contains('view')?t:t.closest('.view'));if(!v){v=$('plan');t=v}
 const mod=v.classList.contains('mod');let lec=null;
 if(mod){lec=t===v?$(v.id+'-0'):t.closest('.lec');$$('.lec',v).forEach(x=>x.classList.toggle('on',x===lec))}
 views.forEach(x=>x.classList.toggle('on',x===v));cur=mod&&!lec.id.endsWith('-0')?lec.id:v.id;
 document.body.classList.toggle('is-home',v.id==='plan');
 $$('#nav a').forEach(a=>{const c=a.getAttribute('href')==='#'+(h==='glosario'?h:cur);a.classList.toggle('cur',c);c?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 $('tnow').textContent=v.id==='plan'?'':mod?`Módulo ${v.id.slice(1)}${lec.id.endsWith('-0')?'':' · '+name(cur)}`:name(v.id);
 if(mod)open(v.id.slice(1),true);
 closeMenu(false);
 if(t===v||t===lec)window.scrollTo(0,0);else t.scrollIntoView&&t.scrollIntoView({block:'start'});
 const hd=(lec||v).querySelector('h1,h2');if(hd&&!first){hd.setAttribute('tabindex','-1');hd.focus&&hd.focus({preventScroll:true})}first=false;
 const c=document.querySelector('#nav a.cur'),sd=$('side');if(c&&sd&&c.getBoundingClientRect){const r=c.getBoundingClientRect(),q=sd.getBoundingClientRect();if(r.top<q.top+40||r.bottom>q.bottom-40)sd.scrollTop+=r.top-q.top-q.height/3}
 refresh()}
const mb=$('menu');
function closeMenu(f){if(!document.body.classList.contains('menu'))return;document.body.classList.remove('menu');mb.setAttribute('aria-expanded','false');f&&mb.focus()}
mb.addEventListener('click',()=>{const o=document.body.classList.toggle('menu');mb.setAttribute('aria-expanded',o);if(o)$('q').focus()});
document.addEventListener('click',e=>{if(document.body.classList.contains('menu')&&!e.target.closest('#side,#menu'))closeMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu(true)});
$('skip').addEventListener('click',e=>{e.preventDefault();const v=document.querySelector('.view.on .lec.on')||document.querySelector('.view.on'),hd=v&&v.querySelector('h1,h2');if(hd){hd.setAttribute('tabindex','-1');hd.focus()}});
/* buscador */
const nrm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();let idx=null;
$('q').addEventListener('input',()=>{const q=nrm($('q').value.trim()),u=$('qr');u.textContent='';if(q.length<2){u.hidden=true;return}
 idx=idx||order.filter(i=>i!=='plan'&&!/^m\d+$/.test(i)).map(i=>{const e=$(i);return{i,t:name(i),x:nrm(e.textContent)}});
 const r=idx.map(o=>({o,s:(nrm(o.t).includes(q)?100:0)+Math.min(o.x.split(q).length-1,50)})).filter(r=>r.s).sort((a,b)=>b.s-a.s).slice(0,8);
 u.hidden=false;if(!r.length){const l=document.createElement('li');l.textContent='Sin resultados';l.style.padding='8px 10px';u.append(l);return}
 r.forEach(({o})=>{const l=document.createElement('li'),a=document.createElement('a'),s=document.createElement('small');a.href='#'+o.i;a.textContent=o.t;const m=o.i.match(/^m(\d+)-/);s.textContent=m?'Módulo '+m[1]:'Práctica y recursos';a.append(s);a.addEventListener('click',()=>{u.hidden=true;$('q').value=''});l.append(a);u.append(l)})});
/* copia de seguridad */
const KS=['etaCurso1','etaLecciones','etaRepaso','etaVisitas','etaTema'],msg=t=>{$('eta-msg').textContent=t};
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
$$('.case textarea').forEach(ta=>{const min=+(ta.getAttribute('data-min')||0),wc=document.createElement('div');wc.className='wc';
 const u=()=>{const n=ta.value.trim().split(/\s+/).filter(Boolean).length;wc.textContent=n+' palabra'+(n===1?'':'s')+(min?' · mínimo '+min:'');wc.classList.toggle('y',!!min&&n>=min)};ta.addEventListener('input',u);ta.after(wc);u()});
document.addEventListener('click',e=>{if(e.target.closest('.case button,.quiz button'))setTimeout(refresh,0)});
document.addEventListener('change',e=>{if(/^ph\d+$/.test(e.target.id))refresh()});
addEventListener('hashchange',show);
if('scrollRestoration' in history)history.scrollRestoration='manual';
show();
addEventListener('load',()=>{const l=document.querySelector('.view.on .lec.on')||document.querySelector('.view.on');if(l&&(location.hash===''||location.hash==='#'+cur))setTimeout(()=>window.scrollTo(0,0),0)});
}
