function showErr(m){let b=document.getElementById('err');if(!b){b=document.createElement('div');b.id='err';b.style.cssText='position:fixed;top:60px;left:12px;right:12px;z-index:50;background:#fff;color:#000;padding:10px;font:14px monospace';document.body.append(b)}b.textContent=String(m)}
addEventListener('error',e=>showErr(e.message));addEventListener('unhandledrejection',e=>showErr(e.reason&&e.reason.message||e.reason));
const L={
ru:{home:'Главная',teamNav:'Команда',edit:'Редактирование',cancel:'Отмена',saveb:'Сохранить',trailer:'Трейлер',tNone:'пока нет',toPremiere:'До премьеры',toTrailer:'До выхода трейлера',ud:'д',uh:'ч',um:'мин',us:'с',trailerUrl:'Ссылка на трейлер (YouTube)',noTrailer:'Трейлера пока нет',tdateL:'Дата выхода трейлера',noTDate:'Выход трейлера не запланирован',badYt:'Нужна ссылка на видео YouTube',keep:'(пусто = не менять)',films:'Фильмы',news:'Новости',latest:'Последнее',upd:'Изменения на сайте',team:'Команда компании',set:'Настройки',lang:'Язык',admin:'Режим админа',code:'Код доступа',enter:'Войти',exit:'Выйти из режима админа',bad:'Неверный код',close:'Закрыть',addN:'Добавить новость',addF:'Объявить фильм',addT:'Добавить участника',photo:'Фото',poster:'Постер',noPoster:'Постер пока не объявлен',title:'Заголовок',text:'Текст',desc:'Описание',noDesc:'Описания пока нет',date:'Дата',rel:'Дата выхода',noDate:'Даты выхода пока нет',status:'Статус',ann:'Анонс',out:'Уже вышел',publish:'Опубликовать',empty:'Пока ничего нет',tba:'Дата не объявлена',nd:'Описание пока нет',name:'ФИО',role:'Роль в компании',join:'Дата зачисления',presents:'представляет',del:'Удалить',ln:'добавлена новость',lf:'объявлен фильм',lt:'в команде новый участник',coming:'Скоро',released:'Вышел',local:'Режим без общей базы: данные сохраняются только на этом устройстве.',ok:'Админ-режим включён',sure:'Удалить?',opt:'(по желанию)'},
en:{home:'Home',teamNav:'Team',edit:'Editing',cancel:'Cancel',saveb:'Save',trailer:'Trailer',tNone:'none yet',toPremiere:'Until premiere',toTrailer:'Until trailer release',ud:'d',uh:'h',um:'m',us:'s',trailerUrl:'Trailer link (YouTube)',noTrailer:'No trailer yet',tdateL:'Trailer release date',noTDate:'Trailer release not planned',badYt:'A YouTube video link is required',keep:'(empty = keep current)',films:'Films',news:'News',latest:'Latest',upd:'Site updates',team:'Company team',set:'Settings',lang:'Language',admin:'Admin mode',code:'Access code',enter:'Enter',exit:'Leave admin mode',bad:'Wrong code',close:'Close',addN:'Add news',addF:'Announce a film',addT:'Add a member',photo:'Photo',poster:'Poster',noPoster:'Poster not announced yet',title:'Title',text:'Text',desc:'Description',noDesc:'No description yet',date:'Date',rel:'Release date',noDate:'No release date yet',status:'Status',ann:'Announced',out:'Released',publish:'Publish',empty:'Nothing yet',tba:'Date not announced',nd:'No description yet',name:'Full name',role:'Role in the company',join:'Joined',presents:'presents',del:'Delete',ln:'news added',lf:'film announced',lt:'new team member',coming:'Coming soon',released:'Released',local:'No shared database: data is saved on this device only.',ok:'Admin mode on',sure:'Delete?',opt:'(optional)'},
uk:{home:'Головна',teamNav:'Команда',edit:'Редагування',cancel:'Скасувати',saveb:'Зберегти',trailer:'Трейлер',tNone:'ще немає',toPremiere:'До прем\'єри',toTrailer:'До виходу трейлера',ud:'д',uh:'г',um:'хв',us:'с',trailerUrl:'Посилання на трейлер (YouTube)',noTrailer:'Трейлера ще немає',tdateL:'Дата виходу трейлера',noTDate:'Вихід трейлера не заплановано',badYt:'Потрібне посилання на відео YouTube',keep:'(порожньо = не змінювати)',films:'Фільми',news:'Новини',latest:'Останнє',upd:'Зміни на сайті',team:'Команда компанії',set:'Налаштування',lang:'Мова',admin:'Режим адміна',code:'Код доступу',enter:'Увійти',exit:'Вийти з режиму адміна',bad:'Невірний код',close:'Закрити',addN:'Додати новину',addF:'Оголосити фільм',addT:'Додати учасника',photo:'Фото',poster:'Постер',noPoster:'Постер ще не оголошено',title:'Заголовок',text:'Текст',desc:'Опис',noDesc:'Опису ще немає',date:'Дата',rel:'Дата виходу',noDate:'Дати виходу ще немає',status:'Статус',ann:'Анонс',out:'Вже вийшов',publish:'Опублікувати',empty:'Поки нічого немає',tba:'Дату не оголошено',nd:'Опису ще немає',name:'ПІБ',role:'Роль у компанії',join:'Дата зарахування',presents:'представляє',del:'Видалити',ln:'додано новину',lf:'оголошено фільм',lt:'у команді новий учасник',coming:'Скоро',released:'Вийшов',local:'Режим без спільної бази: дані зберігаються лише на цьому пристрої.',ok:'Адмін-режим увімкнено',sure:'Видалити?',opt:'(за бажанням)'}};
let lang='ru',page='home',admin=false,ed=null,D={news:[],films:[],team:[],log:[]};
const t=k=>(L[lang][k]||k);
try{lang=localStorage.getItem('dp_lang')||'ru'}catch(e){}
function h(tag,a,...c){const e=document.createElement(tag);for(const k in a||{}){if(a[k]==null)continue;if(k=='class')e.className=a[k];else if(k.startsWith('on'))e[k]=a[k];else e.setAttribute(k,a[k])}c.flat().forEach(x=>e.append(x==null?'':x));return e}
const $=id=>document.getElementById(id);
const fmt=d=>d?new Date(d).toLocaleDateString(lang=='en'?'en-GB':lang=='uk'?'uk-UA':'ru-RU',{day:'numeric',month:'long',year:'numeric'}):'';
const loc=(o,k)=>lang=='en'&&o[k+'_en']?o[k+'_en']:(o[k]||'');
const today=()=>new Date().toISOString().slice(0,10);
// ---- Firebase (compat, works without a server too)
let fs,au;
try{if(typeof firebaseConfig==='undefined'||/ВСТАВЬТЕ/.test(JSON.stringify(firebaseConfig)))throw new Error('Заполните config.js (настройки Firebase)');
 firebase.initializeApp(firebaseConfig);fs=firebase.firestore();au=firebase.auth();
 ['news','films','team','log'].forEach(k=>fs.collection(k).onSnapshot(q=>{D[k]=q.docs.map(d=>d.data());render()},e=>showErr(e.message)));
 au.onAuthStateChanged(u=>{admin=!!u&&u.email==ADMIN_EMAIL;render()});
}catch(e){showErr(e.message||e)}
async function add(col,o){o.ts=Date.now();o.id='i'+o.ts+Math.random().toString(36).slice(2,6);try{await fs.collection(col).doc(o.id).set(o)}catch(e){showErr(e.message||e)}}
async function del(col,id){if(!confirm(t('sure')))return;try{await fs.collection(col).doc(id).delete()}catch(e){showErr(e.message||e)}}
// ---- image resize
function img(file,max=700){return new Promise(r=>{if(!file)return r('');const f=new FileReader();f.onload=()=>{const i=new Image();i.onload=()=>{const s=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',.72))};i.onerror=()=>r('');i.src=f.result};f.readAsDataURL(file)})}
// ---- render
const byTs=a=>[...a].sort((x,y)=>(y.ts||0)-(x.ts||0));
const delBtn=(c,id)=>admin?h('button',{class:'b x',onclick:()=>del(c,id)},'✕'):'';
function newsCard(n){return h('div',{class:'card'},n.img?h('img',{src:n.img,alt:''}):'',h('div',{class:'in'},adm('news',n),h('div',{class:'mut'},fmt(n.date)),h('h3',{},loc(n,'title')),h('div',{style:'white-space:pre-wrap'},loc(n,'text'))))}
function ytId(u){const m=(u||'').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);return m?m[1]:''}
const dts=d=>d?new Date(d+'T00:00:00').getTime():0;
const future=d=>dts(d)>Date.now();
const cd=(lbl,d)=>future(d)?h('div',{class:'cd mut'},lbl+': ',h('b',{class:'cdv','data-ts':dts(d)},'')):'';
function tick(){document.querySelectorAll('.cdv').forEach(e=>{const d=e.dataset.ts-Date.now();if(d<=0){e.textContent='0'+t('us');return}e.textContent=Math.floor(d/864e5)+t('ud')+' '+Math.floor(d%864e5/36e5)+t('uh')+' '+Math.floor(d%36e5/6e4)+t('um')+' '+Math.floor(d%6e4/1e3)+t('us')})}
function filmCard(f){const ph=h('div',{class:'ph'},f.img?h('img',{src:f.img,alt:''}):t('noPoster'));
 const yt=ytId(f.trailer);
 const tr=yt&&!future(f.tdate)?h('div',{class:'vid'},h('iframe',{src:'https://www.youtube.com/embed/'+yt,allowfullscreen:'',loading:'lazy',allow:'encrypted-media; picture-in-picture',title:'trailer'})):h('div',{},cd(t('toTrailer'),f.tdate),future(f.tdate)?'':h('div',{class:'mut'},t('trailer')+': '+(f.tdate?fmt(f.tdate):t('tNone'))));
 return h('div',{class:'card film'},ph,h('div',{class:'in'},adm('films',f),h('span',{class:'tag'},f.status=='out'?t('released'):t('coming')),h('h3',{},loc(f,'title')),h('div',{class:'mut'},f.date?fmt(f.date):t('tba')),f.status=='out'?'':cd(t('toPremiere'),f.date),tr,h('div',{style:'margin-top:6px;white-space:pre-wrap'},loc(f,'desc')||t('nd'))))}
function logRow(l){return h('div',{class:'log'},adm('log',l),h('div',{class:'mut'},fmt(new Date(l.ts).toISOString())),h('b',{},(l.type=='news'?t('ln'):l.type=='film'?t('lf'):t('lt'))+': '),l.title)}
const sec=(k,items,fn,cls)=>[h('h2',{},t(k)),items.length?h('div',{class:cls||''},items.map(fn)):h('div',{class:'mut'},t('empty'))];
function render(){
 document.documentElement.lang=lang;const m=$('m');m.replaceChildren();
 if(page=='home')m.append(...sec('latest',byTs(D.news).slice(0,3),newsCard),...sec('upd',byTs(D.log).slice(0,8),logRow));
 if(page=='films')m.append(...sec('films',byTs(D.films),filmCard,'grid'));
 if(page=='news')m.append(...sec('news',byTs(D.news),newsCard));
 if(page=='team'){m.append(h('h2',{},t('team')));const tm=byTs(D.team).reverse();
 m.append(tm.length?h('div',{},tm.map(p=>h('div',{class:'card team'},h('div',{class:'av'},p.img?h('img',{src:p.img,alt:''}):'👤'),h('div',{style:'flex:1'},adm('team',p),h('b',{},p.name),h('div',{},loc(p,'role')),h('div',{class:'mut'},t('join')+': '+fmt(p.date)))))):h('div',{class:'mut'},t('empty')))}
 const nav=$('nav');nav.replaceChildren(...['home','films','news','team'].map(k=>h('button',{class:page==k?'on':'',onclick:()=>{page=k;render();scrollTo(0,0)}},t(k=='team'?'teamNav':k))));
 if($('ov').style.display=='block')panel();
 tick();
}
// ---- settings / admin
const adm=(c,o)=>admin?h('span',{class:'x'},c!='log'?h('button',{class:'b',onclick:()=>{ed={c,o};openPanel()}},'✎'):'',h('button',{class:'b',onclick:()=>del(c,o.id)},'✕')):'';
async function put(col,id,o){try{await fs.collection(col).doc(id).set(o,{merge:true})}catch(e){showErr(e.message||e)}}
function openPanel(){$('ov').style.display='block';$('ov').scrollTop=0;panel()}
$('gear').onclick=()=>{ed=null;openPanel()};
setInterval(tick,1000);
function field(lbl,el){return h('div',{},h('label',{},lbl),el)}
function toggle(lbl,input,on){const c=h('input',{type:'checkbox'});const ap=()=>{input.disabled=c.checked;input.style.opacity=c.checked?.3:1};c.onchange=ap;c.checked=!!on;ap();return h('label',{class:'ck'},c,lbl)}
function panel(){const b=$('ob');b.replaceChildren(h('button',{class:'b x',onclick:()=>{ed=null;$('ov').style.display='none'}},t('close')),h('h2',{style:'margin-top:0'},t('set')));
 const sel=h('select',{onchange:e=>{lang=e.target.value;try{localStorage.setItem('dp_lang',lang)}catch(x){}render()}},[['ru','Русский'],['uk','Українська'],['en','English']].map(([v,n])=>h('option',{value:v},n)));
 sel.value=lang;b.append(field(t('lang'),sel),h('hr'),h('h3',{},t('admin')));
 if(!admin){const i=h('input',{type:'password',placeholder:t('code')});const go=async()=>{try{await au.signInWithEmailAndPassword(ADMIN_EMAIL,i.value)}catch(e){alert(t('bad'))}};i.onkeydown=e=>{if(e.key=='Enter')go()};b.append(i,h('button',{class:'b f',onclick:go},t('enter')));return}
 b.append(h('div',{class:'mut'},t('ok')),h('button',{class:'b',onclick:()=>au.signOut()},t('exit')));
 const E=ed?ed.o:null,c=ed?ed.c:null,keep=E?' '+t('keep'):'';
 const done=()=>{ed=null;panel()};
 const im=async(inp,max)=>inp.disabled?'':inp.files[0]?await img(inp.files[0],max):(E?E.img||'':'');
 const save=async(col,o,title)=>{if(E)await put(col,E.id,o);else{await add(col,o);await add('log',{type:col=='films'?'film':col,title})}done()};
 if(E)b.append(h('hr'),h('button',{class:'b',onclick:done},t('cancel')));
 if(!E||c=='news'){
  const nf=h('input',{type:'file',accept:'image/*'}),nt=h('input',{value:E?E.title:''}),nx=h('textarea',{rows:5}),nte=h('input'),nxe=h('textarea',{rows:4}),nd=h('input',{type:'date',value:E?E.date||'':today()});
  if(E){nx.value=E.text||'';nte.value=E.title_en||'';nxe.value=E.text_en||''}
  b.append(h('hr'),h('h3',{},E?t('edit'):t('addN')),field(t('photo')+' '+t('opt')+keep,nf),field(t('title'),nt),field(t('text'),nx),field('Title (English, optional)',nte),field('Text (English, optional)',nxe),field(t('date'),nd),
   h('button',{class:'b f',onclick:async()=>{if(!nt.value.trim())return;await save('news',{title:nt.value.trim(),text:nx.value,title_en:nte.value.trim(),text_en:nxe.value,date:nd.value,img:await im(nf,700)},nt.value.trim())}},E?t('saveb'):t('publish')))}
 if(!E||c=='films'){
  const st=h('select',{},h('option',{value:'ann'},t('ann')),h('option',{value:'out'},t('out')));st.value=E?E.status||'ann':'ann';
  const ff=h('input',{type:'file',accept:'image/*'}),ft=h('input',{value:E?E.title:''}),fx=h('textarea',{rows:4}),fte=h('input'),fxe=h('textarea',{rows:3}),fd=h('input',{type:'date',value:E&&E.date||''}),tu=h('input',{placeholder:'https://youtu.be/...',value:E&&E.trailer||''}),td=h('input',{type:'date',value:E&&E.tdate||''});
  if(E){fx.value=E.desc||'';fte.value=E.title_en||'';fxe.value=E.desc_en||''}
  b.append(h('hr'),h('h3',{},E?t('edit'):t('addF')),field(t('poster')+keep,ff),toggle(t('noPoster'),ff,E&&!E.img),field(t('title'),ft),field(t('desc'),fx),toggle(t('noDesc'),fx,E&&!E.desc),field('Title (English, optional)',fte),field('Description (English, optional)',fxe),field(t('rel'),fd),toggle(t('noDate'),fd,E&&!E.date),field(t('status'),st),field(t('trailerUrl'),tu),toggle(t('noTrailer'),tu,E&&!E.trailer),field(t('tdateL'),td),toggle(t('noTDate'),td,E&&!E.tdate),
   h('button',{class:'b f',onclick:async()=>{if(!ft.value.trim())return;if(!tu.disabled&&tu.value.trim()&&!ytId(tu.value)){alert(t('badYt'));return}
    await save('films',{title:ft.value.trim(),desc:fx.disabled?'':fx.value,title_en:fte.value.trim(),desc_en:fx.disabled?'':fxe.value,date:fd.disabled?'':fd.value,status:st.value,trailer:tu.disabled?'':tu.value.trim(),tdate:td.disabled?'':td.value,img:await im(ff,600)},ft.value.trim())}},E?t('saveb'):t('publish')))}
 if(!E||c=='team'){
  const pf=h('input',{type:'file',accept:'image/*'}),pn=h('input',{value:E?E.name:''}),pr=h('input'),pre=h('input'),pd=h('input',{type:'date',value:E?E.date||'':today()});
  if(E){pr.value=E.role||'';pre.value=E.role_en||''}
  b.append(h('hr'),h('h3',{},E?t('edit'):t('addT')),field(t('photo')+' '+t('opt')+keep,pf),field(t('name'),pn),field(t('role'),pr),field('Role (English, optional)',pre),field(t('join'),pd),
   h('button',{class:'b f',onclick:async()=>{if(!pn.value.trim())return;await save('team',{name:pn.value.trim(),role:pr.value,role_en:pre.value,date:pd.value,img:await im(pf,300)},pn.value.trim())}},E?t('saveb'):t('publish')))}
}
render();
