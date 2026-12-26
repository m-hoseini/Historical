'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const icons={
 measures:'M3 15 15 3l6 6L9 21ZM12 6l3 3M9 9l2 2M6 12l3 3',
 people:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a3.6 3.6 0 1 1-7.2 0A3.6 3.6 0 0 1 12 7ZM16 4a3.5 3.5 0 0 1 0 7M17.5 14a5 5 0 0 1 4.5 5v2',
 prices:'M3 3h9l10 10-9 9L3 12ZM10 8a2 2 0 1 0-4 0 2 2 0 0 0 4 0',
 work:'M4 7h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V9q0-2 2-2Zm4 0V5q0-2 2-2h4q2 0 2 2v2M2 12q10 3 20 0M12 12v3',
 trade:'M3 16l9-3 9 3-2 3M5 19l-2-3M6 15V7h12v8M10 7V3h4v4M2 21q2-2 5 0 3-2 5 0 3-2 5 0 2-2 5 0M10 10h4',
 spending:'M3 10h18l-2 10H5ZM6 10l4-7M18 10l-4-7M2 10h20M9 14v2M15 14v2',
 money:'M2 6a8 3 0 1 0 16 0A8 3 0 1 0 2 6M2 6v10q0 3 8 3M2 11q1 3 8 3m8-8v3M22 16a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z',
 production:'M3 21V4h4l1 9 6-5v5l7-5v13ZM7 17h1m3 0h1m3 0h1',
 transport:'M8 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm14 14a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8 5h9a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h9',
 map:'m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15M15 6v15',
 chart:'M3 3v18h18M8 16v-6M13 16V5M18 16v-4',
 table:'M3 4h18v16H3ZM3 9h18M3 14.5h18M10 9v11',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2Q4 12 12 22Q20 12 12 2',
 down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6', x:'m6 6 12 12M18 6 6 18',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 reset:'M4 9V4m0 5h5M4 9a8.5 8.5 0 1 1 0 7',
 expand:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
 download:'M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
 sort:'M4 5h9M4 10h7M4 15h4M17 4v16m-4-4 4 4 4-4',
 grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
 arrow:'M4 12h16M14 6l6 6-6 6',calendar:'M3 5h18v16H3ZM7 3v4m10-4v4M3 10h18',
 check:'m5 12 4 4L20 5', pin:'M20 10q0 6-8 12-8-6-8-12a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0'
}
const ico=(name,size=18)=>`<svg class="icon ${name==='search'?'magnifier':name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`
const mark=`<svg aria-hidden="true" viewBox="-25 -25 50 50" class="mark">${Array.from({length:10},(_,i)=>`<g transform="rotate(${36*i})"><path d="M0 -24 5.5 -16.5 0 -8 -5.5 -16.5Z" fill="currentColor"/><path d="m0-21 2.7 4.7L0-13l-2.7-3.3Z" fill="#fcfaf4"/><path d="m0-19.9 1.2 2.8L0-15.6l-1.2-1.5Z" transform="rotate(18)" fill="currentColor"/></g>`).join('')}<circle r="6.5" fill="currentColor"/><circle r="2.5" fill="#fcfaf4"/></svg>`
const topics={people:['Population','جمعیت'],prices:['Prices','قیمت‌ها'],work:['Work & wages','کار و دستمزد'],spending:['Households','خانوار'],trade:['Trade','بازرگانی'],money:['Finance','مالیه'],production:['Production','تولید'],transport:['Transport','حمل‌ونقل'],measures:['Measures','اوزان و مقیاس‌ها']}
const books={k:['Eqtesad-e Kucheh','اقتصاد کوچه'],i:['The Economic History of Iran, 1800–1914','تاریخ اقتصادی ایران، عصر قاجار']}
const colors=['#b94f35','#127575','#9b772d','#635694','#426999','#733149']
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const norm=s=>String(s??'').normalize('NFKD').replace(/[\u064B-\u065f\u0300-\u036f\u200c]/g,'').replace(/[۰-۹]/g,v=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(v)).replaceAll('ي','ی').replaceAll('ك','ک').toLowerCase().trim()
let matchRow=-1,fa=false,page='explore',d=DATA[0],view='map',col=1,sortBy='',q='',category='',code='',source='',listMode='sets',limit=100,series=[],zoom=1,px=0,py=0,picked=-1
const t=(a,b)=>fa?b:a, digits=s=>fa?String(s).replace(/\d/g,c=>'۰۱۲۳۴۵۶۷۸۹'[c]):String(s)
const tr=a=>Array.isArray(a)?a[+fa]:digits(a),fmt=x=>x==null?'—':Number(x).toLocaleString(fa?'fa-IR':'en-US',{maximumFractionDigits:7})
const label=r=>esc(tr(r)), field=(D,j)=>label(D.cols[j]),byId=id=>DATA.find(x=>x.id===id), rows=()=>d.rows.map((r,i)=>({i,r,v:r[col+2],code:d.codes?.[i]}))
const isGeo=D=>!!(D.places||D.routes), hasLine=D=>D.type==='line'||(D.cols.length>2&&D.cols.every(c=>/^\d{4}(?:[–-]\d{2,4})?$/.test(Array.isArray(c)?c[0]:c)))
const codeLabel=c=>c?`<bdi title="${esc(tr(TRADE[c]))}" class="code" dir="ltr">${esc(c)}</bdi>`:''
function button(action,html,cls='',title='',active=null){return `<button type="button" data-act="${esc(action)}" class="${cls}" ${title?`title="${esc(title)}" aria-label="${esc(title)}"`:''} ${active===null?'':`aria-pressed="${!!active}"`}>${html}</button>`}
function select(id,options,value,caption){
 return `<label class="select"><select id="${id}" aria-label="${esc(caption)}">${options.map(([key,v])=>`<option value="${esc(key)}" ${String(key)===String(value)?'selected':''}>${esc(v)}</option>`).join('')}</select>${ico('down',15)}</label>`
}
const sourceOf=(D,j)=>D.sourceByColumn?.[j]||D.source
function link(d,j=null){
 if(j==null&&d.sourceByColumn)return d.cols.map((_,i)=>link(d,i)).join(' · ')
 const book=sourceOf(d,j)
 return `<a target="_blank" rel="noopener" href="${encodeURI(BOOKS[book])}#page=${d.pdfByColumn?.[j]??d.pdf}">${tr(books[book])} · ${t('p.','ص.')} <bdi>${digits(d.pagesByColumn?.[j]??d.pages)}</bdi></a>`
}
const topicsBar=(active,forCat=false)=>`<div class="topics">${(forCat?[['grid',['All topics','همهٔ موضوع‌ها']],...Object.entries(topics)]:Object.entries(topics)).filter(([id])=>id==='grid'||DATA.some(x=>x.topic===id)).map(([id,l])=>button((forCat?'filter:':'topic:')+id,ico(id,19)+tr(l),'','',id===active)).join('')}</div>`
function reset(D){
 d=D;matchRow=-1;ascending=false;view=d.regional&&hasLine(d)||['northern-carriage','gulf-trade'].includes(d.id)?'chart':isGeo(d)?'map':d.type==='table'?'table':'chart'; col=d.id==='city-pop'?1:0
 series=d.rows.map((r,i)=>i).filter(i=>d.rows[i].slice(2).some(x=>x!=null)).slice(0,4)
 sortBy=d.codes?'code':'default';zoom=1;px=py=0;picked=-1
}
function setURL(push=false){
 const url='#'+(fa?'fa':'en')+'/'+(page==='explore'?d.id+'/'+view+'/'+col+(view==='table'&&matchRow>=0?'/'+matchRow:''):page)
 if(location.hash!==url)history[push?'pushState':'replaceState']({},'',url)
}
function loadURL(){
 const [lang,id,v,n,i]=location.hash.slice(1).split('/')
 fa=lang==='fa';page=['catalog','sources'].includes(id)?id:'explore'
 reset(byId(id)||DATA[0])
 if(['chart','table',...(isGeo(d)?['map']:[])].includes(v))view=v
 if(n&&Number.isInteger(+n)&&+n>=0&&+n<d.cols.length)col=+n
 if(view==='table'&&i&&Number.isInteger(+i)&&d.rows[+i])matchRow=+i
 render()
}
function go(dest,D){
 page=dest;if(D)reset(D)
 if(dest==='catalog'){q=category=code=source='';listMode='sets';limit=100}
 setURL(true);render();window.scrollTo(0,0)
}
function render(){
 hide();document.documentElement.lang=fa?'fa':'en';document.documentElement.dir=fa?'rtl':'ltr'
 document.title=(page==='explore'?tr(d.title):page==='catalog'?t('Data catalog','فهرست داده‌ها'):t('Sources','منابع'))+' · '+t('Historical Iran in Figures','داده های تاریخی ‌ایران')
 $('header').innerHTML=`<div class="shell top">${button('home',mark+tr(['Historical Iran in Figures','داده های تاریخی ‌ایران']),'brand')}
 <nav>${[['explore','Explore','کاوش'],['catalog','Data catalog','فهرست داده‌ها'],['sources','Sources','منابع']].map(([id,en,pe])=>button('nav:'+id,t(en,pe),'','',page===id)).join('')}</nav>
 <div class="end">${button('search',ico('search',21),'iconBtn',t('Search /','جست‌وجو /'))}<i></i>${button('lang',ico('globe',18)+t('فارسی','English'),'lang',t('فارسی','English'))}</div></div>`
 $('footer').innerHTML=`<div class="shell foot">${mark}${t('Historical Iran in Figures','داده های تاریخی ‌ایران')}<div></div>${button('nav:catalog',t('Data catalog','فهرست داده‌ها'))}${button('nav:sources',t('Sources & methods','منابع و روش کار'))}</div>`
 if(page==='explore')explore()
 if(page==='sources')sourcesPage()
 if(page==='catalog')catalog()
 setURL()
}
function explore(){
 $('main').innerHTML=`<section class="shell hero"><div><h1>${t('Iran’s economic history','تاریخ اقتصادی ایران')}</h1><p>${t('Explore','کاوش در')} ${button('nav:catalog',fmt(DATA.length)+' '+t('datasets','مجموعه‌داده'),'textlink')} ${t('from the Zand to the Pahlavi era.','از دورهٔ زندیه تا پهلوی')}</p></div><div class="skyline" aria-hidden="true"></div></section>
 <div class="shell">${topicsBar(d.topic)}
 <section class="panel"><div class="toolbar"><div class="dataset">
 ${button('picker',`<h2>${label(d.title)}</h2>`+ico('down',21),'choose',t('Choose another dataset','انتخاب مجموعه‌دادهٔ دیگر'))}
 <div class="meta">${ico('calendar',15)}<bdi>${label(d.period)}</bdi><i></i>${d.id==='city-pop'?t('Estimated residents by city','برآورد جمعیت به تفکیک شهر'):label(d.unit)}</div>
 </div>
 <div class="tools"><div class="switch">${[...(isGeo(d)?['map']:[]),'chart','table'].map(k=>button('view:'+k,ico(k,16)+tr({map:['Map','نقشه'],chart:['Chart','نمودار'],table:['Table','جدول']}[k]),'','',view===k)).join('')}</div>
 ${button('csv',ico('download',17)+t('CSV','CSV'),'csv',t('Download this table as CSV','دانلود جدول با قالب CSV'))}</div></div>
 <div id="viz"></div><div class="attribution">${ico('book',16)} <span id="sourceLine">${link(d,view==='map'?col:null)}</span> ${button('info',t('Data notes','یادداشت داده‌ها')+ico('down',16),'showNotes')}</div>
 <div id="notes" hidden><p>${label(d.note)}</p>${isGeo(d)?`<p>${geoNote()}</p>`:''}${d.codes||d.colCodes?`<p>${codingNote()}</p>`:''}${button('nav:sources',t('Sources and methods','منابع و روش کار')+ico('arrow',15),'textlink')}</div></section>
 <div class="more"><h2>${t('More in','دیگر داده‌های')} ${tr(topics[d.topic])}</h2>${button('topicList',t('View all','مشاهدهٔ همه')+' '+fmt(DATA.filter(x=>x.topic===d.topic).length)+ico('arrow',16),'textlink')}</div>
 <div class="related">${DATA.filter(x=>x.topic===d.topic&&x!==d).slice(0,3).map(x=>button('set:'+x.id,ico(isGeo(x)?'map':'chart',20)+`<div>${label(x.title)}<small>${label(x.period)}</small></div>`+ico('right',16),'relatedItem')).join('')}</div></div>`
 $('.topics [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})
 draw()
}
function geoNote(){return (d.routes?t('Lines connect endpoints only. ','خط فقط مبدأ و مقصد را به هم وصل می‌کند. '):'')+t('Modern geographical outlines are shown for orientation. Locations are approximate.','مرزهای امروزی برای مکان‌یابی آمده‌اند. جای نشان‌ها تقریبی است.')}
function codingNote(){return t('Modern classification codes are approximate matches. Mixed or ambiguous items may have no code.','کدهای امروزی با تطبیق تقریبی تعیین شده‌اند. اقلام ترکیبی یا مبهم ممکن است کد نداشته باشند.')}
function measure(){
 if(d.cols.length<2)return ''
 return (d.cols.length<=4&&d.cols.map(c=>tr(c)).join('').length<=35?`<div class="switch colset">${d.cols.map((v,j)=>button('col:'+j,label(v),'','',j===col)).join('')}</div>`:select('measure',d.cols.map((v,j)=>[j,tr(v)]),col,t('Measure or year','شاخص یا سال')))+codeLabel(d.colCodes?.[col])
}
function draw(){
 hide()
 $('#sourceLine').innerHTML=link(d,view==='map'?col:null)
 if(view==='map')mapView()
 if(view==='chart')d.type==='scatter'?scatter():hasLine(d)?lineView():bars()
 if(view==='table')tableView()
}


const attrTxt=(r,v)=>`<strong>${label(r)}</strong><div>${field(d,col)} · ${fmt(v)} ${label(d.unit)}</div>`
function tip(html,x,y){
 const e=$('#tip');e.hidden=false;e.innerHTML=html
 const w=e.offsetWidth,h=e.offsetHeight
 e.style.left=Math.max(5,Math.min(x-w/2,innerWidth-w-6))+'px'
 e.style.top=(y-h<22?Math.min(innerHeight-h-5,y+18):y-h-13)+'px'
}
function hide(){$('#tip').hidden=true}
const plotted=()=>rows().filter(x=>x.v!=null).sort((a,b)=>b.v-a.v)
const radius=(v,M,R)=>v===0?2:Math.max(2.5,Math.sqrt(Math.abs(v)/M)*R)
let ascending=false
function mapView(){
 const a=plotted().filter(x=>d.routes?d.routes[x.i][0]:d.places[x.i]),city=d.id==='city-pop',max=Math.max(...a.map(x=>Math.abs(x.v)),.000001)
 const list=ascending?[...a].reverse():a
 $('#viz').innerHTML=`<div class="mgrid"><section class="mapBox" aria-label="${label(d.title)}">
 <div id="canvas" dir="ltr"><div class="terrain"></div><svg id="plot"></svg></div>
 <div class="mControl">${measure()}</div>
 <div class="mapButtons">${button('bigger',ico('plus',19),'',t('Zoom in','بزرگ‌نمایی'))}${button('smaller',ico('minus',19),'',t('Zoom out','کوچک‌نمایی'))}${button('reset',ico('reset',17),'',t('Reset map','بازنشانی نقشه'))}</div>
 <div class="legend"></div>
 <div class="boundary">${d.routes?t('Endpoints only','فقط مبدأ و مقصد'):t('Modern borders','مرزهای امروزی')}</div>
 </section>
 <aside class="ranks">
 <div class="rankHead"><h3>${city?t('City rankings','رتبه‌بندی شهرها'):label(d.label)}</h3><span>${fmt(a.length)}</span>${button('rankSort',ico('sort',19),'iconBtn'+(ascending?' asc':''),ascending?t('Highest first','بیشترین در ابتدا'):t('Lowest first','کمترین در ابتدا'))}</div>
 <div class="rankLabels"><span>${city?label(d.label):field(d,col)}</span><span>${city?t('Population','جمعیت'):label(d.unit)}</span></div>
 <div class="rankList">${list.map(({r,v,i},j)=>`<button data-city="${i}" class="rank"><span class="rankNo">${digits(String(ascending?a.length-j:j+1).padStart(2,'0'))}</span><span>${label(r)}</span><span class="track"><i style="width:${Math.abs(v)/max*100}%"></i></span><bdi>${fmt(v)}</bdi></button>`).join('')}</div></aside></div>`
 if(a.length<plotted().length){
  const note=document.createElement('div')
  note.className='mapNote'
  note.innerHTML=button('view:table',t('View all '+fmt(plotted().length)+' entries, including '+fmt(plotted().length-a.length)+' without precise locations','نمایش هر '+fmt(plotted().length)+' ردیف، شامل '+fmt(plotted().length-a.length)+' ردیف بدون مکان دقیق')+ico('arrow',15),'textlink')
  $('#viz').append(note)
 }
 const canvas=$('#canvas')
 let drag=null,move=false
 canvas.onpointerdown=e=>{if(e.button===0){drag=[e.clientX,e.clientY,px,py];move=false}}
 canvas.onpointermove=e=>{
  if(!drag)return
  if(Math.abs(e.clientX-drag[0])+Math.abs(e.clientY-drag[1])>3)move=true
  if(move){canvas.setPointerCapture(e.pointerId);px=drag[2]+e.clientX-drag[0];py=drag[3]+e.clientY-drag[1];picked=-1;hide();paint()}
 }
 canvas.onpointerup=canvas.onpointercancel=()=>{drag=null}
 canvas.onclick=e=>{if(!move&&!e.target.closest('[data-city]')){picked=-1;focusCity(-1)}}
 paint()
}
const point=([lon,lat])=>[(lon+180)*16384/360-38*256,(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*8192-23*256]
function paint(){
 const c=$('#canvas');if(!c)return
 const W=c.clientWidth,H=c.clientHeight,svg=$('#plot'),terrain=$('.terrain'),a=plotted().filter(x=>d.routes?d.routes[x.i][0]:d.places[x.i]),city=d.id==='city-pop'
 terrain.classList.toggle('region',!!d.regional)
 terrain.classList.toggle('international',!!d.international)
 let sc=Math.max(W/1670,H/1400,Math.min(W/(d.international?1290:d.regional?1310:1080),H/(d.international?860:d.regional?1030:930)))*zoom
 const cx=d.international?896:d.regional?955:892,cy=d.international?768:d.regional?750:718
 px=Math.min(cx*sc-W/2,Math.max(W/2-(1792-cx)*sc,px))
 py=Math.min(cy*sc-H/2,Math.max(H/2-(1536-cy)*sc,py))
 const ax=W/2-cx*sc+px,ay=H/2-cy*sc+py
 Object.assign(terrain.style,{width:1792*sc+'px',height:1536*sc+'px',left:ax+'px',top:ay+'px'})
 const project=p=>{let[x,y]=point(p)
  if(d.international){
   const merc=lat=>Math.asinh(Math.tan(lat*Math.PI/180))*180/Math.PI
   x=896+(p[0]-34)*14;y=768+(merc(42)-merc(p[1]))*14
  }
  if(d.regional){x=x/2+768;y=y/2+384}return [ax+sc*x,ay+sc*y]}
 const pos=s=>project(PLACES[s])
 const M=Math.max(.000001,...d.rows.flatMap(r=>r.slice(2).map(Math.abs))),R=Math.min(W/25,26)*(city?1:.77)
 let marks='',lines='',labels='',fixed='',pts=[],seen=new Set()
 const legend=$('.legend')
 if(d.routes){legend.innerHTML=`<div class="routekey"></div>${t('Line width','پهنای خط')} · ${label(d.unit)}`}
 else{
  const factor=[.1,.5,1]
  const vals=city?[10000,100000,350000]:factor.map(x=>+(x*M).toPrecision(2))
  legend.innerHTML=`<b>${city?t('Population','جمعیت'):label(d.unit)}</b><div class="sizes">${vals.map(v=>`<span><i style="width:${2*radius(v,M,R)}px;height:${2*radius(v,M,R)}px"></i>${fmt(v)}</span>`).join('')}</div>`
 }
 const frame=c.getBoundingClientRect()
 const boxes=['.mControl','.mapButtons','.legend','.boundary'].map(k=>{const b=$(k).getBoundingClientRect();return [b.left-frame.left-4,b.top-frame.top-4,b.right-frame.left+4,b.bottom-frame.top+4]})
 const collision=([x1,y1,x2,y2])=>x1<4||x2>W-4||y1<6||y2>H-4||boxes.some(([l,t,r,b])=>x1<r&&x2>l&&y1<b&&y2>t)
 function mark(x,y,r,i,title,key){
  if(x<-r||y<-r||x>W+r||y>H+r)return
  boxes.push([x-r*.8,y-r*.8,x+r*.8,y+r*.8])
  pts.push({x,y,r,i,title,key})
  marks+=`<g transform="translate(${x} ${y})" class="${i<0?'port':'bubble'}" ${i<0?'':`data-city="${i}"`}><circle r="${r}"/>${i<0?'':`<circle fill="transparent" stroke="none" r="${Math.max(8,r)}"/>`}</g>`
 }
 a.forEach(({i,r,v})=>{
  if(d.routes){
   const [start,end]=d.routes[i],[x,y]=pos(start),[x2,y2]=pos(end),dx=x2-x,dy=y2-y
   const parallels=d.routes.slice(0,i).filter(([u,v])=>u===start&&v===end).length
   const bend=[.13,-.18,.4][parallels%3]
   const path=`M${x} ${y}Q${(x+x2)/2+dy*bend} ${(y+y2)/2-dx*bend} ${x2} ${y2}`
   lines+=`<g data-city="${i}" class="route"><path d="${path}" stroke-width="${1+5*v/M}"/><path d="${path}" stroke="transparent" stroke-width="10"/></g>`
   for(const [j,k] of [start,end].entries())if(!seen.has(k)){
    seen.add(k)
    const pers={London:'لندن',Manchester:'منچستر',Ashgabat:'عشق‌آباد',Baghdad:'بغداد',Batumi:'باطوم',Moscow:'مسکو',Istanbul:'استانبول',Trebizond:'طرابوزان',Quetta:'کویته',Yerevan:'ایروان',Isfahan:'اصفهان',Shiraz:'شیراز',Rasht:'رشت',Kermanshah:'کرمانشاه',Astara:'آستارا',Kerman:'کرمان',Bushehr:'بوشهر',Hamadan:'همدان',Jolfa:'جلفا',Mashhad:'مشهد',Ahvaz:'اهواز','Bandar Gaz':'بندرگز',Ardabil:'اردبیل',Yazd:'یزد',Tabriz:'تبریز',Shahrud:'شاهرود','Bandar Abbas':'بندرعباس',Tehran:'تهران',Birjand:'بیرجند',Khorramshahr:'خرمشهر',Anzali:'انزلی',Salmas:'سلماس',Mashhadsar:'مشهدسر',Sabzevar:'سبزوار',Urmia:'ارومیه',Khoy:'خوی',Quchan:'قوچان'}[k]
    mark(...pos(k),3.8,-1,fa?pers||k:k,k)
   }
  }else{
   const k=d.places[i];if(!k)return;mark(...pos(k),radius(v,M,R),i,k==='Ray'?t('Ray','ری'):tr(r).split(/[·(،]/)[0].trim(),k)
  }
 })
 const ctx=document.createElement('canvas').getContext('2d')
 const fs=W<490?11:13
 ctx.font=`600 ${fs}px ${fa?'Vazir':'DM'}`
 const pref={Tehran:0,Tabriz:0,Isfahan:0,Kermanshah:1,Mashhad:0,Shiraz:0,Khorramshahr:1,Shushtar:1,Rasht:0,Bushehr:1,Shahrud:2,Urmia:1,Khoy:1,Hamadan:3,Qom:3}
 const labelled=new Set()
 for(const {x,y,r,i,title,key} of pts){
  if(labelled.has(key))continue
  labelled.add(key)
  const w=ctx.measureText(title).width+5
  const o=r+5+w/2,f=r+12,positions=[[o,0],[-o,0],[0,-f],[0,f],[o*.92,-f*.75],[-o*.92,-f*.75],[o*.92,f*.75],[-o*.92,f*.75]]
  for(const j of [pref[key]??0,0,1,2,3,4,5,6,7]){
   const [ox,oy]=positions[j],tx=x+ox,ty=y+oy,box=[tx-w/2,ty-9,tx+w/2,ty+9]
   if(collision(box))continue
   boxes.push(box);labels+=`<text x="${tx}" y="${ty+4}" class="town" font-size="${fs}" ${i<0?'':`data-city="${i}"`}>${esc(title)}</text>`;break
  }
 }
 for(const [lon,lat,en,f,rot] of d.international?[[12,36,'Mediterranean Sea','دریای مدیترانه',0],[51.5,41,'Caspian Sea','دریای خزر',0],[52.5,26.8,'Persian Gulf','خلیج فارس',27],[56,31,'IRAN','ایران',0],[30,61,'RUSSIA','روسیه',0],[28,26,'EGYPT','مصر',0],[70,22,'INDIA','هند',0]]:d.regional?[[32,43.4,'Black Sea','دریای سیاه',0],[22,34.4,'Mediterranean Sea','دریای مدیترانه',0],[51.5,41,'Caspian Sea','دریای خزر',0],[52.5,26.8,'Persian Gulf','خلیج فارس',27],[38,21,'Red Sea','دریای سرخ',60],[43,33,'IRAQ','عراق',0]]:[[51.6,39.15,'Caspian Sea','دریای خزر',0],[51.7,27.35,'Persian Gulf','خلیج فارس',28],[59.6,24.2,'Gulf of Oman','دریای عمان',0],[43,33,'IRAQ','عراق',0],[60.5,39,'TURKMENISTAN','ترکمنستان',0],[65.1,32.8,'AFGHANISTAN','افغانستان',0],[65,27.5,'PAKISTAN','پاکستان',0],[56.8,33.6,'IRAN','ایران',0]]){
  const [x,y]=project([lon,lat]),s=t(en,f),sw=s.length*(fa?7:8)/2
  if(collision([x-sw,y-8,x+sw,y+8]))continue
  fixed+=`<text class="${en==='IRAN'?'iran':en===en.toUpperCase()?'country':'water'}" transform="translate(${x} ${y}) rotate(${rot})">${s}</text>`
 }
 svg.innerHTML=fixed+lines+marks+labels
 if(picked>=0)focusCity(picked)
}
function focusCity(idx){
 const e=$('#plot [data-city="'+idx+'"]')
 all('.lit').forEach(v=>v.classList.remove('lit'))
 all('[data-city="'+idx+'"]').forEach(v=>v.classList.add('lit'))
 if(!e){hide();return}
 const rect=e.getBoundingClientRect(),box=$('#canvas').getBoundingClientRect()
 const x=rect.left+rect.width/2,y=rect.top+rect.height/2
 if(x<box.left||x>box.right||y<box.top||y>box.bottom){hide();return}
 tip(attrTxt(d.rows[idx],d.rows[idx][col+2]),x,y-(d.routes?0:rect.height/2))
}


function sortedRows(){
 let a=rows()
 if(sortBy==='name')a.sort((a,b)=>tr(a.r).localeCompare(tr(b.r),fa?'fa':'en',{numeric:true}))
 if(sortBy==='code')a.sort((a,b)=>(a.code||'zzz').localeCompare(b.code||'zzz','en'))
 if(sortBy==='value')a.sort((a,b)=>(b.v??-Infinity)-(a.v??-Infinity))
 return a
}
const sortCtrl=()=>select('sortBy',[['default',t('Source order','ترتیب منبع')],...(d.codes?[['code',t('Classification code','کد طبقه‌بندی')]]:[]),['name',t('Name','نام')],['value',t('Highest first','بیشترین مقدار')]],sortBy,t('Sort by','مرتب‌سازی'))
function bars(){
 const range=d.type==='range'
 const a=sortedRows().filter(x=>range?x.r.slice(2).some(v=>v!=null):x.v!=null)
 const vals=a.flatMap(x=>range?x.r.slice(2):[x.v]).filter(v=>v!=null)
 const min=Math.min(0,...vals),mx=Math.max(0,...vals),scale=v=>100*(v-min)/((mx-min)||1)
 $('#viz').innerHTML=`<div class="graph"><div class="gHead"><strong>${range?t('Reported ranges','دامنهٔ ارقام'):label(d.label)}</strong>${range?'':measure()}${sortCtrl()}</div>
 <div class="barrows">${a.map(({i,r,v,code})=>{
 const [lo,hi]=range?[r[2]??r[3],r[3]??r[2]]:[0,v]
 return `<div class="hbar"><div>${label(r)} ${codeLabel(code)}</div><div class="htrack" dir="ltr"><i class="${range?'interval':''}" style="left:${scale(Math.min(lo,hi))}%;width:${Math.abs(scale(hi)-scale(lo))}%"></i></div><bdi>${range?fmt(lo)+(hi===lo?'':' – '+fmt(hi)):fmt(v)}</bdi></div>`
 }).join('')||t('No reported values','رقمی ثبت نشده است')}</div><div class="axisUnit">${label(d.unit)}</div></div>`
}
function tableView(){
 $('#viz').innerHTML=`<div class="gHead"><strong>${label(d.unit)}</strong>${sortCtrl()}</div><div class="tableFrame"><table><thead><tr><th>${label(d.label)}</th>${d.codes?`<th>${t('Code','کد')}</th>`:''}${d.cols.map((_,j)=>`<th>${button('order:'+j,field(d,j)+ico('sort',14),'',t('Sort by','مرتب‌سازی بر اساس')+' '+tr(d.cols[j]),sortBy==='value'&&col===j)}${codeLabel(d.colCodes?.[j])}</th>`).join('')}</tr></thead>
 <tbody>${[...sortedRows(),...(d.totals||[]).map(r=>({r,total:true}))].map(({r,i,code,total})=>`<tr class="${total?'total':''}"><th scope="row">${label(r)}</th>${d.codes?`<td>${codeLabel(code)||'—'}</td>`:''}${r.slice(2).map((v,j)=>`<td${i===matchRow&&j===col?' class="found"':''}>${fmt(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <p class="tableHint">${t('A dash marks an unreported or inapplicable entry.','خط تیره نشانهٔ نبود داده یا کاربرد نداشتن آن است.')}</p>`
 const cell=$('.tableFrame td.found')
 if(cell){
  const frame=$('.tableFrame'),head=$('thead'),rowHead=cell.parentElement.firstElementChild
  head.rows[0].cells[cell.cellIndex].classList.add('found')
  const box=frame.getBoundingClientRect(),rect=cell.getBoundingClientRect()
  frame.scrollTop+=rect.top+rect.height/2-box.top-(frame.clientHeight+head.offsetHeight)/2
  frame.scrollLeft+=rect.left+rect.width/2-box.left-(frame.clientWidth+(fa?-1:1)*rowHead.offsetWidth)/2
 }
}
function lineView(){
 $('#viz').innerHTML=`<div class="graph"><div class="gHead"><strong>${label(d.unit)}</strong>${d.rows.length>1?`<small>${t('Select up to six series','تا شش ردیف انتخاب کنید')}</small>`:''}</div>
 <div class="series">${(d.codes?rows().sort((a,b)=>(a.code||'zzz').localeCompare(b.code||'zzz','en')):rows()).map(({r,i,code})=>{
 const p=series.indexOf(i);return button('series:'+i,`<i style="background:${colors[p]||'transparent'}">${p>=0?ico('check',13):''}</i>${label(r)} ${codeLabel(code)}`,'','',p>=0)
 }).join('')}</div><div class="lineBox" dir="ltr"></div><div class="lineRead"></div></div>`
 drawLines()
}
function drawLines(){
 const box=$('.lineBox');if(!box)return
 const W=box.clientWidth,H=box.clientHeight,L=W<600?65:86,R=W-37,T=20,B=H-43
 const values=series.flatMap(i=>d.rows[i].slice(2)).filter(x=>x!=null)
 let low=Math.min(...values),high=Math.max(...values)
 if(!values.length){box.textContent=t('No reported values','رقمی ثبت نشده است');return}
 if(low===high){low-=1;high+=1}
 const raw=(high-low)/4,exp=10**Math.floor(Math.log10(raw)),step=exp*[1,2,2.5,5,10].find(x=>x*exp>=raw)
 let min=Math.floor(low/step)*step,max=Math.ceil(high/step)*step
 if(max===min)max+=step
 const years=d.cols.map(c=>Number(String(Array.isArray(c)?c[0]:c).match(/\d{4}/)?.[0]))
 const numeric=years.every((x,i)=>x>1000&&(!i||x>years[i-1]))
 const X=j=>L+(R-L)*(numeric?(years[j]-years[0])/(years.at(-1)-years[0]||1):j/(d.cols.length-1||1)),Y=v=>B-(B-T)*(v-min)/(max-min)
 const abbrev=x=>Math.abs(x)>=1e9?fmt(x/1e9)+t('B',' م‌م'):Math.abs(x)>=1e6?fmt(x/1e6)+t('M',' م'):Math.abs(x)>=1e4?fmt(x/1e3)+t('k',' ه'):fmt(x)
 let g='',last=-100
 for(let k=0;k<=Math.round((max-min)/step);k++){
  const val=+(min+k*step).toPrecision(10)
  g+=`<path stroke="#e2dfd4" d="M${L} ${Y(val)}H${R}"/><text x="${L-12}" y="${Y(val)+4}" text-anchor="end">${abbrev(val)}</text>`
 }
 let ticks=d.cols.map((_,j)=>X(j))
 ticks.forEach((x,j)=>{
  if(j===ticks.length-1||x>last+69&&x<R-62){
   g+=`<text x="${x}" y="${B+26}" text-anchor="middle">${esc(tr(d.cols[j]).length>9&&numeric?digits(years[j]):tr(d.cols[j]))}</text>`;last=x
  }
 })
 for(const [k,i] of series.entries()){
  let path='',dots='',start=true
  d.rows[i].slice(2).forEach((v,j)=>{
   if(v==null){start=true;return}
   path+=(start?'M':'L')+X(j)+' '+Y(v)+' ';start=false
   dots+=`<circle cx="${X(j)}" cy="${Y(v)}" r="3.5" fill="${colors[k]}" stroke="white" stroke-width="1.2"/>`
  })
  g+=`<path fill="none" stroke="${colors[k]}" stroke-width="2.6" d="${path}"/>${dots}`
 }
 box.innerHTML=`<svg width="100%" height="100%" role="img" aria-label="${label(d.title)}">${g}<path id="cursor" stroke="#677977" stroke-dasharray="3 4"/></svg>`
 function update(j){
  $('#cursor').setAttribute('d',`M${X(j)} ${T}V${B}`)
  $('.lineRead').innerHTML=`<strong>${field(d,j)}</strong>${series.map((i,k)=>`<span><i style="background:${colors[k]}"></i>${label(d.rows[i])} <bdi>${fmt(d.rows[i][j+2])}</bdi></span>`).join('')}`
 }
 box.onpointermove=box.onclick=e=>{
  const x=e.clientX-box.getBoundingClientRect().left
  update(ticks.reduce((p,v,j)=>Math.abs(x-v)<Math.abs(x-ticks[p])?j:p,0))
 }
 update(d.cols.length-1)
}
function pickerList(search=''){
 const match=DATA.filter(x=>x.topic===d.topic&&norm([x.title,x.period,x.rows.map(r=>r.slice(0,2)),x.codes,x.cols]).includes(norm(search)))
 $('.choices').innerHTML=match.map(x=>button('set:'+x.id,ico(isGeo(x)?'map':x.type==='table'?'table':'chart')+`<div>${label(x.title)}<small>${label(x.period)} · ${label(x.unit)}</small></div>`+(x===d?ico('check'):''),'','',x===d)).join('')||`<p>${t('No matching datasets','مجموعه‌ای پیدا نشد')}</p>`
}
function picker(){
 const modal=$('#picker')
 modal.innerHTML=`<div class="dialogHead"><h2>${tr(topics[d.topic])}</h2>${button('close',ico('x'),'iconBtn',t('Close','بستن'))}</div><label class="search">${ico('search')}<input id="match" aria-label="${t('Search topic','جست‌وجو در موضوع')}" placeholder="${t('Find a dataset in this topic','جست‌وجوی مجموعه در این موضوع')}"></label><div class="choices"></div>${button('nav:catalog',t('All datasets','همهٔ داده‌ها')+ico('arrow',16),'textlink')}`
 pickerList();modal.showModal();$('#match').focus()
}


const records=DATA.flatMap(D=>D.rows.flatMap((r,i)=>r.slice(2).map((v,j)=>v==null?null:{D,r,i,j,v,cls:D.codes?.[i]||D.colCodes?.[j]||'',place:D.places?.[i]}).filter(Boolean)))
const codes=[...new Set(records.map(x=>x.cls).filter(Boolean))].sort()
for(const x of records)x.text=norm([x.D.title,x.D.period,x.D.unit,x.D.cols[x.j],x.D.label,x.r.slice(0,2),x.cls,x.place,TRADE[x.cls]].flat().join(' '))
function filtered(){
 const words=norm(q).split(/\s+/)
 return records.filter(x=>(!category||x.D.topic===category)&&(!source||sourceOf(x.D,x.j)===source)&&x.cls.startsWith(code)&&words.every(w=>x.text.includes(w)))
}
function catalog(){
 $('main').innerHTML=`<section class="shell subpage"><div class="pageTitle"><div><h1>${t('Data catalog','فهرست داده‌ها')}</h1><p>${fmt(DATA.length)} ${t('datasets','مجموعه‌داده')} · ${fmt(records.length)} ${t('values from two books','رقم از دو کتاب')}</p></div>${button('resultsCsv',ico('download')+t('Download results','دریافت نتایج'),'primary')}</div>
 <label class="search">${ico('search',20)}<input type="search" id="q" value="${esc(q)}" aria-label="${t('Search the catalog','جست‌وجو در فهرست')}" placeholder="${t('Search both books for a place, item, year or code','جست‌وجوی مکان، کالا، سال یا کد در هر دو کتاب')}"></label>
 ${topicsBar(category||'grid',true)}
 <div class="filters">${select('book',[['',t('Both books','هر دو کتاب')],...Object.entries(books).map(([k,v])=>[k,tr(v)])],source,t('Book','کتاب'))}
 ${select('codes',[['',t('All classifications','همهٔ طبقه‌بندی‌ها')],...['COICOP','ISCO','ISIC','SITC'].flatMap(sys=>[[sys,sys],...codes.filter(c=>c.startsWith(sys)).map(c=>[c,c+' · '+tr(TRADE[c])])])],code,t('Classification','طبقه‌بندی'))}${button('clear',t('Clear filters','پاک کردن'), 'textlink')}
 <div class="switch">${button('list:sets',t('Datasets','مجموعه‌ها'),'','',listMode==='sets')}${button('list:values',t('Values','ارقام'),'','',listMode==='values')}</div></div>
 <div id="results"></div></section>`
 results()
 $('.topics [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})
}
function results(){
 const a=filtered(),sets=[...new Set(a.map(x=>x.D))],values=listMode==='values'
 $('[data-act=resultsCsv]').disabled=!a.length
 $('#results').innerHTML=`<p class="resultCount">${fmt(sets.length)} ${t('datasets','مجموعه‌داده')} · ${fmt(a.length)} ${t('matching values','رقم مطابق جست‌وجو')}</p>`+
 (!a.length?`<p class="empty">${t('No matches. Try a different term or clear the filters.','نتیجه‌ای پیدا نشد. واژهٔ دیگری جست‌وجو کنید یا فیلترها را پاک کنید.')}</p>`:
 values?`<div class="tableFrame catalogTable"><table><thead><tr>${[t('Item','ردیف'),t('Column','ستون'),t('Value','مقدار'),t('Unit','واحد'),t('Code','کد'),t('Dataset','مجموعه'),t('Source','منبع')].map(s=>`<th>${s}</th>`).join('')}</tr></thead><tbody>${a.slice(0,limit).map(({D,r,v,i,j,cls})=>`<tr><th scope="row">${label(r)}</th><td>${field(D,j)}</td><td><bdi>${fmt(v)}</bdi></td><td>${label(D.unit)}</td><td>${codeLabel(cls)}</td><td>${button('record:'+D.id+':'+i+':'+j,label(D.title)+' · '+label(D.period),'textlink')}</td><td>${link(D,j)}</td></tr>`).join('')}</tbody></table></div>${a.length>limit?button('more',t('Show more','نمایش بیشتر'),'primary'):''}`:
 `<div class="setList">${sets.map(x=>button('set:'+x.id,ico(x.topic,21)+`<div class="setTitle">${label(x.title)}<small>${x.sourceByColumn?t('Both books','هر دو کتاب'):tr(books[x.source])}</small></div><div>${label(x.period)}</div><div>${label(x.unit)}</div>`+ico(isGeo(x)?'map':x.type==='table'?'table':'chart')+ico('right'),'setItem')).join('')}</div>`)
}
function exportCSV(data,filename){
 const lines=[['dataset_id','topic','title_en','title_fa','period_en','period_fa','row_en','row_fa','column_en','column_fa','value','unit_en','unit_fa','code','code_label_en','code_label_fa','row_type','book','printed_pages','pdf_page','place','longitude','latitude','destination','note_en','note_fa']]
 for(const {D,r,v,i,j,cls,place} of data){
  const h=D.cols[j],p=place||D.routes?.[i]?.[0]
  lines.push([D.id,D.topic,...D.title,...D.period,r[0],r[1],...(Array.isArray(h)?h:[h,h]),v,...D.unit,cls,...(TRADE[cls]||['','']),i<D.rows.length?'item':'total',books[sourceOf(D,j)][1],D.pagesByColumn?.[j]??D.pages,D.pdfByColumn?.[j]??D.pdf,p,...(PLACES[p]||['','']),D.routes?.[i]?.[1],...D.note])
 }
 const csv=lines.map(row=>row.map(c=>'"'+String(c??'').replaceAll('"','""')+'"').join(',')).join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.download=filename+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function sourcesPage(){
 const external=(url,name)=>`<a target="_blank" rel="noopener" href="${url}">${name}</a>`
 $('main').innerHTML=`<section class="shell subpage reading"><h1>${t('Sources & methods','منابع و روش کار')}</h1>
 <p>${t('This edition contains selected statistical tables from two Persian-language volumes. Two datasets compare weights across both books and count toward each book’s total. Page references follow the printed books. PDF links use the page number in the local scan.','این نسخه شامل جدول‌های آماری منتخب از دو کتاب فارسی است. دو مجموعه‌دادهٔ مقایسه‌ای دربارهٔ وزن‌ها در شمار مجموعه‌های هر دو کتاب آمده‌اند. شمارهٔ صفحه‌ها به نسخهٔ چاپی و پیوندها به صفحهٔ متناظر در پروندهٔ اسکن‌شده اشاره دارند.')}</p>
 ${['k','i'].map((key,i)=>`<article><span class="roman">${digits('0'+(i+1))}</span><div><h2>${tr(books[key])}</h2>
 <p>${key==='k'?t('Majid Pourshafei. Eqtesad-e Kucheh. Tehran, Gam-e No, first edition, 1385 SH. This volume records Iranian currency, living costs and wages over 1157–1357 SH. The tables here include market prices, occupational pay and urban and rural household expenses.','مجید پورشافعی، اقتصاد کوچه؛ گزارش پول ملی ایران، هزینه‌های زندگی و دستمزدها در دو سدهٔ گذشته (۱۱۵۷–۱۳۵۷ خورشیدی)، تهران، گام نو، چاپ اول، ۱۳۸۵. از جداول این کتاب نرخ کالا، دستمزد مشاغل و هزینه‌های خانوار شهری و روستایی استخراج شده است.'):t('Charles Issawi, editor. The Economic History of Iran, 1800–1914. Persian translation by Yaqub Azhand. Tehran, Nashr-e Gostareh, first edition, 1362 SH. The selections cover population estimates, trade, transport, agriculture, industry and finance.','چارلز عیسوی، گردآورنده، تاریخ اقتصادی ایران (عصر قاجار، ۱۲۱۵–۱۳۳۲ هـ.ق.)، ترجمهٔ یعقوب آژند، تهران، نشر گستره، چاپ اول، ۱۳۶۲. داده‌های برگزیده شامل برآوردهای جمعیت، بازرگانی، حمل‌ونقل، کشاورزی، صنعت و مالیه است.')}</p>
 <div class="bookTools">${button('book:'+key,fmt(DATA.filter(x=>(x.sourceByColumn||[x.source]).includes(key)).length)+' '+t('datasets','مجموعه‌داده')+ico('arrow',16),'textlink')}${external(encodeURI(BOOKS[key]),t('Open local PDF','نمایش پی‌دی‌اف محلی'))}</div></div></article>`).join('')}
 <h2>${t('Reading the figures','راهنمای خواندن ارقام')}</h2>
 <p>${t('The tables were transcribed from scans. Figures are historical quotations or estimates. Currency amounts are nominal. SH means Solar Hijri, AH means lunar Hijri, and unmarked Western years are Gregorian. Check each table’s notes before comparing weights, lots or time periods. Dashes denote unavailable entries. The charts omit these entries and the CSV search exports reported values only.','داده‌ها از روی اسکن‌ها بازنویسی شده‌اند و ارقام نشان‌دهندهٔ نرخ‌ها یا برآوردهای تاریخی هستند. مبالغ اسمی‌اند. خ به هجری خورشیدی، ق به هجری قمری و م به میلادی اشاره دارد. سال‌های غربی بدون پسوند میلادی‌اند. برای مقایسهٔ مقادیر، واحدها و بازه‌ها به یادداشت هر جدول مراجعه کنید. خط تیره نشانهٔ نبود داده است. در نمودارها و خروجی جست‌وجو فقط ارقام موجود می‌آید.')}</p>
 <p>${t('The catalog groups related tables by subject. Its Values view brings together matching records from both books. Series with different units, calendars or definitions stay separate. Published totals may differ from the sum of the entries. The count of values excludes separate total rows.','جدول‌ها در فهرست به‌صورت موضوعی مرتب شده‌اند. نمای ارقام، ردیف‌های متناظر هر دو منبع را کنار هم می‌آورد. سری‌های دارای واحد، تقویم یا تعریف متفاوت جدا مانده‌اند. جمع چاپی ممکن است با جمع ردیف‌ها تفاوت داشته باشد. جمع‌های جداگانه در شمار ارقام لحاظ نشده‌اند.')}</p>
 <h2>${t('Classifications','طبقه‌بندی‌ها')}</h2><p>${codingNote()} ${t('Use the classification menu in the catalog to compare related items.','برای یافتن اقلام مرتبط از فهرست کدها در صفحهٔ داده‌ها استفاده کنید.')}</p>
 <ul>${[
 ['https://unstats.un.org/unsd/classifications/Econ/Download/COICOP_2018_pre_copy_edit_publication.pdf','COICOP 2018',t('Household consumption','مصرف خانوار')],
 ['https://www.ilo.org/publications/international-standard-classification-occupations-2008-isco-08-structure','ISCO-08',t('Occupations','مشاغل')],
 ['https://unstats.un.org/unsd/classifications/Family/Detail/27','ISIC Rev. 4',t('Economic activities','فعالیت‌های اقتصادی')],
 ['https://unstats.un.org/unsd/classifications/Family/Detail/28','SITC Rev. 4',t('Traded goods','کالاهای تجاری')]
 ].map(([url,name,desc])=>`<li>${desc} · ${external(url,name)}</li>`).join('')}</ul>
 <h2>${t('Map data','داده‌های نقشه')}</h2><p>${t('Present-day outlines are a geographic reference. Settlement markers locate named places or representative cities for historical districts. Circle area encodes the selected value. Route lines connect endpoints and do not reconstruct historical roads. The header illustration is AI-generated.','مرزهای امروزی برای مکان‌یابی‌اند. نشان‌ها محل شهر یا شهر نمایندهٔ یک ناحیهٔ تاریخی را مشخص می‌کنند. مساحت دایره متناسب با مقدار است. خط‌ها تنها مبدأ و مقصد را پیوند می‌دهند و مسیر تاریخی راه را نشان نمی‌دهند. تصویر سربرگ با هوش مصنوعی ساخته شده است.')}</p>
 <p dir="ltr" class="credits">${external('https://www.naturalearthdata.com/downloads/','Natural Earth')} · ${external('https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-populated-places/','Natural Earth Populated Places')} · ${external('https://www.geonames.org/export/','GeoNames (CC BY 4.0)')} · ${external('https://registry.opendata.aws/terrain-tiles/','Mapzen Terrain Tiles')} · ${external('https://github.com/tilezen/joerd/blob/master/docs/attribution.md','Terrain credits')}<br>Global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey. Global ETOPO1 terrain data from the U.S. National Oceanic and Atmospheric Administration.</p></section>`
}


function exportDataset(){
 const vals=[...d.rows,...(d.totals||[])].flatMap((r,i)=>r.slice(2).map((v,j)=>({D:d,r,i,j,v,cls:d.codes?.[i]||d.colCodes?.[j],place:d.places?.[i]})))
 exportCSV(vals,d.id)
}
document.addEventListener('click',e=>{
 const city=e.target.closest('[data-city]')
 if(city){
  const idx=+city.dataset.city
  picked=picked===idx?-1:idx
  focusCity(picked)
  const rank=$('.rank.lit')
  if(rank&&!city.matches('.rank'))$('.rankList').scrollTop=rank.offsetTop-$('.rankList').clientHeight/2+25
  return
 }
 const b=e.target.closest('[data-act]');if(!b)return
 const [a,k,row,column]=b.dataset.act.split(':')
 if($('#picker').open)$('#picker').close()
 switch(a){
 case 'home':go('explore',DATA[0]);break
 case 'nav':go(k);break
 case 'set':go('explore',byId(k));break
 case 'record':
  reset(byId(k));col=+column;matchRow=+row;view='table'
  go('explore');$('.panel').scrollIntoView({block:'nearest'});break
 case 'topic':if(k===d.topic)picker();else{reset(DATA.find(x=>x.topic===k));setURL(true);render()}break
 case 'view':view=k;picked=-1;render();break
 case 'lang':fa=!fa;render();break
 case 'picker':picker();break
 case 'csv':exportDataset();break
 case 'resultsCsv':exportCSV(filtered(),'iran-in-figures');break
 case 'topicList':go('catalog');category=d.topic;catalog();break
 case 'info':$('#notes').hidden=!$('#notes').hidden;b.classList.toggle('asc',!$('#notes').hidden);b.setAttribute('aria-expanded',String(!$('#notes').hidden));break
 case 'rankSort':ascending=!ascending;draw();break
 case 'col':col=+k;picked=-1;draw();setURL();break
 case 'reset':zoom=1;px=py=0;picked=-1;paint();break
 case 'bigger':case 'smaller':{
  const next=Math.min(6,Math.max(1,zoom*(a==='bigger'?1.4:1/1.4)));px*=next/zoom;py*=next/zoom;zoom=next;paint();break}
 case 'order':matchRow=-1;sortBy=sortBy==='value'&&col===+k?'default':'value';col=+k;draw();setURL();break
 case 'series':if(series.includes(+k)){if(series.length>1)series=series.filter(v=>v!==+k)}else{if(series.length>=6)series.shift();series.push(+k)}draw();break
 case 'filter':category=k==='grid'?'':k;limit=100;catalog();break
 case 'search':go('catalog');$('#q').focus();break
 case 'book':go('catalog');source=k;catalog();break
 case 'clear':go('catalog');break
 case 'list':listMode=k;limit=100;catalog();break
 case 'more':{
  const {scrollTop,scrollLeft}=$('.catalogTable')
  limit+=100;results();$('.catalogTable').scrollTo(scrollLeft,scrollTop);break
 }
 }
})
document.addEventListener('input',e=>{
 if(e.target.id==='q'){q=e.target.value;limit=100;results()}
 if(e.target.id==='match')pickerList(e.target.value)
})
document.addEventListener('change',e=>{
 const {id,value}=e.target
 if(id==='sortBy'){sortBy=value;draw()}
 if(id==='measure'){col=+value;picked=-1;draw();setURL()}
 if(id==='book'||id==='codes'){if(id==='book')source=value;else code=value;limit=100;results()}
})
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!$('#picker').open&&!['INPUT','SELECT'].includes(e.target.tagName)){e.preventDefault();go('catalog');$('#q').focus()}
 if(e.key==='Escape'){picked=-1;focusCity(-1)}
})
document.addEventListener('pointerover',e=>{
 const el=e.target.closest('[data-city]');if(!el||e.pointerType==='touch')return
 focusCity(+el.dataset.city)
})
document.addEventListener('pointerout',e=>{
 if(e.target.closest('[data-city]')&&!e.relatedTarget?.closest?.('[data-city]'))focusCity(picked)
})
document.addEventListener('focusin',e=>{if(e.target.matches('.rank'))focusCity(+e.target.dataset.city)})
document.addEventListener('focusout',e=>{if(e.target.matches('.rank'))focusCity(picked)})
window.addEventListener('scroll',hide,{passive:true})
window.addEventListener('popstate',loadURL)
window.addEventListener('resize',()=>{hide();paint();drawLines();if($('.scatter'))scatter()})
$('#picker').onclick=e=>{if(e.target===$('#picker'))$('#picker').close()}
loadURL()
document.fonts.ready.then(()=>{paint();drawLines()})



function scatter(){
 const points=d.rows.map((r,i)=>{
  const [date,place]=r[0].split(' · '),[y,m,day]=date.split('-')
  const year=parseInt(y)+(m?(parseInt(m)-1)/12:0)+(day?(parseInt(day)-1)/366:0)
  return {i,r,x:year,y:r[2],key:place?.split(' ')[0]||'',pl:place?(fa?r[1].split('، ').at(-1).split(' (')[0]:place.split(' ')[0]):''}
 })
 const names=[...new Set(points.map(p=>p.key))],colors2=[...colors,'#ad7924','#508052','#23293a']
 const color=p=>colors2[names.indexOf(p.key)]
 $('#viz').innerHTML=`<div class="graph"><div class="gHead"><strong>${label(d.unit)}</strong>${names.map(k=>{let p=points.find(p=>p.key===k);return k?`<span class="dotKey"><i style="background:${color(p)}"></i>${esc(p.pl)}</span>`:''}).join('')}</div><div class="scatter" dir="ltr"></div><div class="lineRead"></div></div>`
 const box=$('.scatter'),W=box.clientWidth,L=47,R=W-30,T=24,B=286
 const first=Math.floor(Math.min(...points.map(p=>p.x))),last=Math.ceil(Math.max(...points.map(p=>p.x)))
 const lo=Math.floor(Math.min(...points.map(p=>p.y))/5)*5,hi=Math.ceil(Math.max(...points.map(p=>p.y))/5)*5
 const x=v=>L+(R-L)*(v-first)/(last-first),y=v=>B-(B-T)*(v-lo)/(hi-lo)
 let grid=''
 for(let v=lo;v<=hi;v+=hi-lo>40?10:5)grid+=`<path d="M${L} ${y(v)} H${R}" stroke="#dedcd1"/><text x="${L-10}" y="${y(v)+4}" text-anchor="end">${fmt(v)}</text>`
 for(let v=first;v<=last;v+=W<600?15:5)grid+=`<text x="${x(v)}" y="${B+26}" text-anchor="middle">${digits(v)}</text>`
 box.innerHTML=`<svg width="100%" height="100%">${grid}${points.map(p=>`<circle cx="${x(p.x)}" cy="${y(p.y)}" r="5" fill="${color(p)}" fill-opacity=".8" stroke="#fffefa" tabindex="0" data-dot="${p.i}"><title>${label(p.r)} · ${fmt(p.y)}</title></circle>`).join('')}</svg>`
 const update=i=>{let p=points[i];$('.lineRead').innerHTML=`<strong>${label(p.r)}</strong> ${fmt(p.y)} ${label(d.unit)}`}
 box.onfocusin=box.onpointerover=box.onclick=e=>{if(e.target.hasAttribute('data-dot'))update(+e.target.dataset.dot)}
 update(points.length-1)
}

