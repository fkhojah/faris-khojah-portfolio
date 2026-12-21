const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const fine=matchMedia('(hover:hover) and (pointer:fine)');
const menu=$('#menu'),contents=$('#contents'),stack=$('.stack'),hint=$('.hint');
const reader=$('#reader'),viewer=$('#viewer'),stage=$('.canvas');
const byId=id=>studies.find(p=>p.id===id);
const clamp=x=>Math.max(0,Math.min(1,x));
const options={socials:[],portrait:'',studioFilm:'studio-observations.mp4'};
for(const container of all('.social')) for(const profile of options.socials){
 const a=document.createElement('a');a.textContent=profile.label;a.href=profile.url;a.target='_blank';a.rel='noopener';container.append(a)
}
if(options.portrait){$('#portrait').src=options.portrait;$('#portrait').alt='Faris Khojah';$('#about figcaption').hidden=true}
const dimensions={"availability.webp":[928,1650],"abstract.webp":[980,466],"asking.webp":[1163,1550],"barricade.webp":[1054,736],"block.webp":[1660,1106],"blueprint.webp":[2945,1228],"board.webp":[1550,872],"brick.webp":[824,824],"busy.webp":[1021,680],"campus.webp":[1125,1500],"cards.webp":[768,1024],"citywide.webp":[1680,1260],"corner.webp":[1463,1950],"crossing.webp":[1163,1550],"desk.jpg":[1500,1047],"detroitSeat.webp":[1550,1033],"discussion.webp":[174,250],"district.jpg":[1500,1048],"entrance.webp":[1163,1550],"entry.webp":[174,250],"event.webp":[1390,1206],"field.jpg":[1125,1500],"fittings.webp":[1800,997],"globe.webp":[1000,1333],"green.jpg":[1500,1125],"group.jpg":[1086,724],"hub.webp":[1550,1163],"inProgress.webp":[1660,1245],"leaf.webp":[1000,1426],"lights.jpg":[1500,830],"lux.jpg":[1500,728],"mapUI.webp":[966,658],"matrix.webp":[1660,934],"model.jpg":[724,1086],"morning.webp":[1400,1300],"notes.webp":[1163,1550],"office.webp":[174,250],"park.jpg":[1125,1500],"plan.webp":[2000,1500],"play.webp":[1390,1206],"plaza.webp":[1150,1533],"plot.webp":[860,776],"plug.webp":[1163,1550],"pole.webp":[1163,1550],"pond.jpg":[1500,1044],"problem.webp":[1119,781],"projector.webp":[1660,1295],"quiet.webp":[1550,872],"renCen.webp":[1660,1159],"row.webp":[1163,1550],"seating.webp":[1033,1550],"service.jpg":[1500,1047],"shade.webp":[1000,1333],"shadeWalk.webp":[1033,1550],"shell.webp":[1150,801],"shelter.webp":[1660,1035],"shop.webp":[1660,1510],"sign.webp":[1163,1550],"signage.webp":[1245,1660],"stalls.webp":[1245,1660],"station.webp":[1100,1467],"street.webp":[1100,1467],"studio.jpg":[1086,724],"studioTest.webp":[1100,825],"study.webp":[1120,775],"table.webp":[1920,1080],"talk.webp":[1163,1550],"team.jpg":[724,1086],"tomato.png":[540,1024],"town.jpg":[1125,1500],"train.webp":[900,1349],"tree.jpg":[1500,1047],"twin.webp":[1125,1500],"updates.webp":[379,823],"vendor.jpg":[1500,946],"whiteboard.jpg":[1086,724],"workshop.webp":[1100,825]};
const largeWidths={"asking.webp":2880,"block.webp":3592,"campus.webp":2880,"citywide.webp":3840,"corner.webp":2880,"crossing.webp":2880,"detroitSeat.webp":3840,"entrance.webp":2880,"field.jpg":2880,"fittings.webp":3840,"globe.webp":2880,"green.jpg":3840,"hub.webp":3840,"inProgress.webp":3840,"leaf.webp":1324,"lights.jpg":2880,"lux.jpg":1660,"notes.webp":2880,"park.jpg":2880,"plan.webp":3840,"plaza.webp":2880,"plug.webp":2880,"pole.webp":2880,"pond.jpg":2700,"projector.webp":2044,"renCen.webp":2388,"row.webp":2880,"seating.webp":2560,"shade.webp":2880,"shadeWalk.webp":2560,"shell.webp":2710,"shop.webp":1774,"sign.webp":2880,"signage.webp":2880,"stalls.webp":2880,"station.webp":2880,"street.webp":2880,"studioTest.webp":3840,"study.webp":3023,"talk.webp":2880,"tomato.png":1200,"town.jpg":2880,"train.webp":1460,"tree.jpg":2698,"twin.webp":2880,"vendor.jpg":1664,"workshop.webp":3840,"team.jpg":2560,"studio.jpg":3840,"whiteboard.jpg":3840,"model.jpg":2560,"group.jpg":3840};
const fullPath=file=>'images/full/'+file.split('.')[0]+'.webp';
function photo(src,alt,lazy=true,size='(max-width:760px) 92vw, 46vw'){
 const [w,h]=src.startsWith('footnotes/')?[1107,1710]:dimensions[src];
 const candidates=largeWidths[src]?' srcset="images/'+src+' '+w+'w, '+fullPath(src)+' '+largeWidths[src]+'w" sizes="'+(lazy?'auto, ':'')+size+'"':'';
 return '<img width="'+w+'" height="'+h+'" decoding="async" '+(lazy?'loading="lazy" ':'')+'src="images/'+src+'"'+candidates+' alt="'+alt+'">'
}
const features={
 footnotes:p=>'<div class="zineStack">'+photo('footnotes/v1-04.webp','Field study methods')+photo(p.hero,p.alt)+'</div>',
 steelcase:()=>'<div class="reel">'+photo('table.webp','Group work at Taubman College')+
  '<video muted loop playsinline preload="none" poster="images/table.webp" src="'+options.studioFilm+'" aria-label="Studio observations, silent time-lapse"></video>'+
  photo('whiteboard.jpg','Our team mapping three versions of 2045',true,'100vw')+photo('studio.jpg','Setting up The Pond at table scale',true,'100vw')+'</div>'+
  '<button class="filmSwitch" aria-label="Play studio film"><i aria-hidden="true"></i><span>Play film</span></button>',
 detroit:p=>'<div class="poster">'+photo('brick.webp','Our team’s concept for reusing a neighborhood building')+photo(p.hero,p.alt)+'</div>',
 market:p=>'<div class="marketPhoto">'+photo(p.hero,p.alt)+photo('tomato.png','')+'</div>',
 lights:p=>'<div class="night"><div class="fixture">'+photo(p.hero,p.alt,true,'(max-width:760px) 100vw, 56vw')+'<i aria-hidden="true"></i><i aria-hidden="true"></i></div></div>',
 sketchbook:p=>'<div class="folio">'+photo('block.webp','Our class design taking shape on a grid')+photo('plaza.webp','A public park between neighborhoods')+'</div>'
};
for(const p of studies){
 $('.menuList').insertAdjacentHTML('beforeend','<a href="#'+p.id+'">'+p.title+'<small>'+p.area+'</small></a>');
 $('.index').insertAdjacentHTML('beforeend','<button data-read="'+p.id+'">'+photo(p.hero,'')+p.title+'<small>'+p.year+'</small></button>');
 const section=document.createElement('section');section.className='story';section.id=p.id;
 section.innerHTML='<div class="scene"><div class="info"><div class="kicker">'+p.place+' &nbsp; / &nbsp; '+p.area+'</div><h2>'+(p.coverTitle||p.title)+'</h2><div class="row"><p>'+p.headline+'</p><button class="read" data-read="'+p.id+'" aria-label="Read '+p.title+'">View project <i aria-hidden="true">+</i></button></div></div>'+features[p.id](p)+'</div>';
 if(p.id==='lights')section.querySelector('h2').innerHTML='<span>Street</span> <span>Lights</span>';
 $('#projects').append(section)
}
function preview(p){$('.peek').innerHTML=photo(p.hero,'',false)}
all('.menuList a').forEach(link=>{
 const point=()=>{if(fine.matches)preview(byId(link.hash.slice(1)))};
 link.onfocus=point;link.onpointerenter=point
});
function toggleMenu(show){
 menu.setAttribute('aria-expanded',String(show));contents.hidden=!show;
 if(show){contents.scrollTop=0;if(fine.matches)preview(studies[0])}
}
menu.onclick=()=>toggleMenu(contents.hidden);
$('#topbar').addEventListener('focusout',e=>{if(!$('#topbar').contains(e.relatedTarget))toggleMenu(false)});
const books=all('.book'),openPicked=$('#openPicked');
openPicked.onclick=()=>{if(picked)openCase(picked.dataset.project,picked)};

let picked=null;
const coverHint=()=>fine.matches?'Choose a cover to open':'Tap a cover to lift it';
function lift(target){
 picked=target;stack.classList.toggle('selected',!!target);
 openPicked.hidden=!target;
 openPicked.textContent=target?'Open '+byId(target.dataset.project).title+'  →':'';
 for(const b of books){
  const active=b===target,p=byId(b.dataset.project);
  b.classList.toggle('picked',active);b.setAttribute('aria-pressed',String(active));
  b.setAttribute('aria-label',(active||fine.matches?'Open ':'Lift ')+p.title);
 }
 hint.textContent=target?byId(target.dataset.project).title+' · Select again to open':coverHint()
}
lift(null);
for(const book of books){
 book.onclick=e=>e.detail===0||e.pointerType==='mouse'||(fine.matches&&!e.pointerType)||book===picked?openCase(book.dataset.project,book):lift(book);
 book.onpointerenter=()=>{if(!picked&&fine.matches)hint.textContent=byId(book.dataset.project).title};
 book.onpointerleave=()=>{if(!picked)hint.textContent=coverHint()}
}
const indexToggle=$('[data-mode=index]');
indexToggle.onclick=()=>{
 const index=!stack.hidden;lift(null);
 stack.hidden=index;$('.index').hidden=!index;hint.hidden=index;
 indexToggle.setAttribute('aria-expanded',String(index));
 indexToggle.querySelector('span').textContent=index?'Close index':'Index';
 indexToggle.querySelector('path').setAttribute('d',index?'M3 3l14 14M17 3L3 17':'M1 4h18M1 10h18M1 16h18');
};
document.addEventListener('click',e=>{
 if(!e.target.closest('.book,dialog,#openPicked')&&picked)lift(null);
 if(!e.target.closest('#menu'))toggleMenu(false)
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!reader.open){
  if(!contents.hidden)menu.focus();
  toggleMenu(false);lift(null)
 }
});
// A cover, its index entry and its vertical feature share one deep link.
let opener,activeId;
function figure([file,caption],eager=false){
 return '<figure><button class="enlarge" aria-label="Enlarge '+caption+'">'+photo(file,caption,!eager,eager?'90vw':undefined)+'</button><figcaption>'+caption+'</figcaption></figure>'
}
const album=$('#album');
$('#morePhotos').onclick=()=>{
 const project=byId(activeId);
 $('article video')?.pause();
 album.dataset.project=project.id;
 $('.albumProject').textContent=project.title;
 $('#albumTitle').textContent=project.album;
 $('.albumCredit').hidden=project.id!=='detroit';
 $('.albumGrid').innerHTML=project.photos.map(item=>figure(item)).join('');
 album.showModal();
 album.scrollTop=0;
 $('#backToStudy').focus({preventScroll:true})
};
album.onclick=e=>{
 const item=e.target.closest('.enlarge');
 if(item)inspect(item.querySelector('img'));
 else if(e.target.closest('#backToStudy')||e.clientX<album.getBoundingClientRect().left)album.close()
};
album.onclose=()=>{$('.albumGrid').replaceChildren();if(reader.open)$('#morePhotos').focus({preventScroll:true})};
const studioVideo='<figure><video src="'+options.studioFilm+'" controls playsinline muted preload="none" poster="images/table.webp" aria-label="Studio observations, silent film"></video>'+
 '<figcaption>My observation film at Taubman College · 19 seconds · Silent time-lapse</figcaption></figure>';
const workflow='<ol class="steps"><li><b>Listen</b>Ron describes what he saw and where it happened.</li><li><b>Review</b>The tablet drafts the report. The employee checks the location and confirms that the cover is missing.</li><li><b>Approve</b>The employee corrects any errors and approves the report for the city’s system.</li></ol>';
const chart='<figure class="chart"><div class="legend">Average illuminance</div>'+
 [['Crosswalk',5.3],['Intersection',3.4]].map(([s,n])=>'<div class="chartRow"><span>'+s+'</span><i style="--bar-width:'+n/5.3*100+'%"></i><b>≈ '+n+' lx</b></div>').join('')+
 '<figcaption>Approximate means from my original poster. The two groups shown here have defined measurement locations. The full chart is in More photos.</figcaption></figure>';
const counts=[['Digitally Consumed Student',37],['Socially Active Student',23],['The Hustler',17],['Leader-Follower',15],['Traditionalist',11],['Hot Rod',8],['No archetype',23]];
function crossCounts(){
 return '<figure class="countPlot"><div class="legend">People observed · 134 total</div>'+counts.map(([name,n])=>'<div><span>'+name+'</span><i style="width:'+n/37*100+'%"></i><b>'+n+'</b></div>').join('')+'<figcaption>FOOTNOTES · Volume 1, conclusions. Labels follow the original zine.</figcaption></figure>'
}
function spread([title,body,assets,type='']){
 let media=assets.length?'<div class="plates">'+assets.map(a=>figure(a)).join('')+'</div>':'';
 if(type==='maps')media='<div class="mapChoices" role="group" aria-label="Streetlight maps">'+['Bulb density','Fixture types','Light levels'].map((s,i)=>'<button data-map="'+i+'" aria-pressed="'+(i===0)+'">'+s+'</button>').join('')+'</div><div class="activeMap">'+figure(assets[0])+'</div>';
 if(type==='pond')media+=modelPlate('pond');

 if(type.includes('survey'))media='<figure class="survey"><button class="enlarge" aria-label="Enlarge the street survey map"><img src="images/survey.svg" alt="Photograph locations tracing the street grid across central Ann Arbor"></button><figcaption>405 geotagged photographs · Each dot marks a camera location. Three coordinates repeat. Scale is approximate.</figcaption></figure>'+media;
 if(type==='enquiry')media+='<div class="finding"><blockquote>“It seems less invasive a system that just reacts and doesn’t have to be an all-knowing AI.”</blockquote><p>Interview excerpt · Final presentation, slide 29</p></div>';
 if(type==='service')media+=workflow;
 if(type==='cards')media+='<aside class="reflection"><strong>Two card layouts</strong>The feedback notes asked what would make someone keep a card. The tomato and carrot studies used an illustration on the front and space for a fact or a note from the vendor on the back. The bread card gave the shopper a specific next stop and reserved space for directions.</aside>';
 if(type==='film')media=studioVideo;
 if(type==='chart')media=chart;
 if(type==='crossCounts')media=crossCounts();
 return '<section class="'+(type==='plates'?'plates-set':type)+'"><div class="passage"><h3>'+title+'</h3><p>'+body+'</p></div>'+media+'</section>'
}
function openCase(id,origin){
 if(!byId(id))return;
 opener=origin;
 history.pushState({detail:true},'','#project/'+id);
 displayCase(id)
}
function displayCase(id){
 const p=byId(id);if(!p)return;
 activeId=id;reader.dataset.id=id;
 const next=studies[(studies.indexOf(p)+1)%studies.length];
 $('.running').textContent=p.title;
 const cross=id==='footnotes';
 $('article').innerHTML='<div class="meta">'+p.course+' &nbsp; / &nbsp; '+p.year+' &nbsp; / &nbsp; '+p.area+'</div><h2 id="case-title">'+(p.fullTitle||p.title)+'</h2><p class="standfirst">'+p.intro+'</p>'+
 '<dl><div><dt>Project</dt><dd>'+p.type+(cross?'':'<button class="sourcePages" aria-haspopup="dialog" aria-controls="viewer"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 2h11v13H6zM3 5v13h11M9 6h5M9 9h5"/></svg>'+p.sources.label+'</button>')+'</dd></div><div><dt>'+(p.roleLabel||'My role')+'</dt><dd>'+p.role+'</dd></div></dl><div class="hero">'+(cross?'':figure([p.hero,p.alt],true))+'</div>'+
 p.parts.map(spread).join('')+'<p class="credits">'+p.credit+'</p><div class="end"><button class="return">Return to portfolio</button><button class="next"><span>Next project</span>'+next.title+'</button></div>';
 $('#morePhotos span').textContent=cross?'More pages':'More photos';
 const showPages=pages=>showImages(pages.map(([file,alt])=>({src:(cross?'images/':'sources/')+file+'.webp',alt,document:true})));
 if(cross){
  const volumes=[['Field observations',p.sources.pages],['Personas and proposals',zinePages(2,19)]];
  $('.hero').innerHTML=volumes.map(([title,pages],i)=>
   '<button class="volume" aria-haspopup="dialog" aria-controls="viewer">'+photo(pages[0][0]+'.webp','')+
   '<span><small>Vol. 0'+(i+1)+' &nbsp; / &nbsp; '+pages.length+' pages</small><strong>'+title+'</strong><span>Read volume '+(i+1)+' &nbsp;↗</span></span></button>'
  ).join('');
  all('.hero .volume').forEach((button,i)=>button.onclick=e=>{e.stopPropagation();showPages(volumes[i][1])});
 }else $('.sourcePages').onclick=()=>showPages(p.sources.pages);
 $('.return').onclick=closeCase;
 $('.next').onclick=()=>{history.replaceState(history.state,'','#project/'+next.id);displayCase(next.id)};
 if(!reader.open)reader.showModal();setupModels();
 reader.scrollTop=0;reader.querySelector('.meter').style.setProperty('--progress',0);$('#close').focus({preventScroll:true});updateVideo()
}
function closeCase(){
 if(history.state?.detail)history.back();
 else{history.replaceState(null,'','#'+activeId);reader.close();$('#'+activeId).scrollIntoView()}
}
reader.oncancel=e=>{e.preventDefault();closeCase()};
reader.onclick=e=>{
 if(e.detail && e.clientX<reader.getBoundingClientRect().left){closeCase();return}
 const map=e.target.closest('[data-map]'),zoom=e.target.closest('.enlarge');
 if(map){
  const entries=byId(activeId).parts.find(p=>p[3]==='maps')[2];
  all('[data-map]').forEach(b=>b.setAttribute('aria-pressed',String(map===b)));
  $('.activeMap').innerHTML=figure(entries[Number(map.dataset.map)],true)
 }
 if(zoom)inspect(zoom.querySelector('img'))
};
reader.addEventListener('scroll',()=>reader.querySelector('.meter').style.setProperty('--progress',clamp(reader.scrollTop/Math.max(1,reader.scrollHeight-reader.clientHeight))),{passive:true});
reader.onclose=()=>{$('article video')?.pause();opener?.focus({preventScroll:true});updateVideo()};
$('#close').onclick=closeCase;
function route(){
 if(/^#(project\/)?crosswalk$/.test(location.hash)){
  history.replaceState(history.state,'',location.hash.replace('crosswalk','footnotes'));
  if(location.hash==='#footnotes')document.getElementById('footnotes').scrollIntoView();
 }
 if(viewer.open)viewer.close();
 if(album.open)album.close();
 if(location.hash.startsWith('#project/'))displayCase(location.hash.split('/')[1]);
 else if(reader.open)reader.close()
}
for(const b of all('[data-read]'))b.onclick=()=>openCase(b.dataset.read,b);
addEventListener('popstate',route);
let reelImages=[],currentPhoto=0;
function inspect(image){
 const group=image.closest?.('.albumGrid, .plates');
 if(image.src.includes('footnotes/')){
  const pages=group?[...group.querySelectorAll('img')]:[image];
  showImages(pages.map(img=>({src:img.src,alt:img.alt,document:true})),pages.indexOf(image));return
 }
 const images=group?[...group.querySelectorAll('.enlarge img')]:[image];
 showImages(images,images.indexOf(image))
}
function showImages(images,index=0){
 reelImages=images;currentPhoto=index;
 const pages=!!images[index].document;
 viewer.setAttribute('aria-label',pages?'Project documents':'Image viewer');
 $('#exit').textContent=pages?'Back to project ×':'Close image ×';
 $('#nextPhoto').setAttribute('aria-label',pages?'Next page':'Next photo');
 $('#previousPhoto').setAttribute('aria-label',pages?'Previous page':'Previous photo');
 $('.paging').hidden=reelImages.length<2;
 $('article video')?.pause();
 viewer.showModal();renderPhoto();updateVideo()
}
function renderPhoto(){
 const image=reelImages[currentPhoto];
 stage.className='canvas'+(image.src.endsWith('cards.webp')?' rotated':'');
 stage.classList.toggle('document',!!image.document);
 const preview=stage.querySelector('img');const file=image.src.split('/').pop();
 preview.src=largeWidths[file]?fullPath(file):image.src;preview.alt=image.alt;
 // Preserve the native detail of small source sketches at the initial zoom.
 const small=dimensions[file]?.[0]<500;
 preview.style.maxWidth=small?dimensions[file][0]+'px':'';
 preview.style.maxHeight=small?dimensions[file][1]+'px':'';
 preview.style.margin=small?'auto':'';
 $('#viewer p').textContent=image.alt;$('#zoom').textContent='Zoom in';
 $('#photoPosition').textContent=(currentPhoto+1)+' / '+reelImages.length;
 stage.scrollTo(0,0)
}
function movePhoto(offset){
 currentPhoto=(currentPhoto+offset+reelImages.length)%reelImages.length;renderPhoto()
}
$('#previousPhoto').onclick=()=>movePhoto(-1);
$('#nextPhoto').onclick=()=>movePhoto(1);
viewer.addEventListener('keydown',e=>{
 if(reelImages.length<2||stage.classList.contains('zoomed'))return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();movePhoto(e.key==='ArrowRight'?1:-1)}
});
let swipe;
stage.addEventListener('touchstart',e=>{
 swipe=e.touches.length===1&&!stage.classList.contains('zoomed')?e.touches[0]:null
},{passive:true});
stage.addEventListener('touchend',e=>{
 if(!swipe||reelImages.length<2)return;
 const dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY;
 swipe=null;
 if(Math.abs(dx)>Math.max(50,1.7*Math.abs(dy))){e.preventDefault();movePhoto(dx>0?-1:1)}
},{passive:false});
viewer.onclose=updateVideo;
function zoomImage(event){
 const rect=stage.getBoundingClientRect();
 const pointer=stage.contains(event.target)&&event.clientX>0;
 let x=pointer?(event.clientX-rect.left)/rect.width:.5,y=pointer?(event.clientY-rect.top)/rect.height:.5;
 if(!stage.classList.contains('rotated') && !stage.classList.contains('zoomed')){
  const img=stage.querySelector('img');
  const fit=Math.min(rect.width/img.naturalWidth,rect.height/img.naturalHeight);
  const origin=stage.classList.contains('document')?0:.5;
  x=pointer?clamp(.5+(event.clientX-rect.left-rect.width/2)/(img.naturalWidth*fit)):origin;
  y=pointer?clamp(.5+(event.clientY-rect.top-rect.height/2)/(img.naturalHeight*fit)):origin;
 }
 const yes=stage.classList.toggle('zoomed');$('#zoom').textContent=yes?'Zoom out':'Zoom in';
 if(!yes){stage.scrollTo(0,0);return}
 const img=stage.querySelector('img');
 const box=img.getBoundingClientRect();
 const scale=Math.min(box.width/img.naturalWidth,box.height/img.naturalHeight);
 const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
 stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2+(x-.5)*w;
 stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2+(y-.5)*h
}
stage.onclick=zoomImage;$('#zoom').onclick=zoomImage;$('#exit').onclick=()=>viewer.close();
const stories=all('.story'),header=$('#topbar');
const film=$('.reel video'),filmSwitch=$('.filmSwitch');
let visible=false,showingFilm=true,scheduled=false,requestedPlay=!reduced.matches&&!navigator.connection?.saveData;
function filmLabel(){
 const play=film.paused?'Play':'Pause';
 filmSwitch.classList.toggle('playing',!film.paused);
 filmSwitch.setAttribute('aria-label',play+' studio film');
 filmSwitch.querySelector('span').textContent=play+' film'
}
function updateVideo(){
 if(showingFilm&&visible&&requestedPlay&&!reader.open&&!viewer.open&&!document.hidden){
  film.play().catch(error=>{if(error.name!=='AbortError'){requestedPlay=false;filmLabel()}})
 }else film.pause()
}
film.onplay=film.onpause=filmLabel;
film.onerror=()=>{filmSwitch.hidden=film.hidden=true};
filmSwitch.onclick=()=>{requestedPlay=film.paused;updateVideo()};
new IntersectionObserver(([e])=>{
 visible=e.isIntersecting&&e.intersectionRatio>.1;updateVideo()
},{threshold:[0,.11]}).observe(film);
document.addEventListener('visibilitychange',updateVideo);
reduced.onchange=()=>{requestedPlay=!reduced.matches;updateVideo()};
// Phone browsers resize their visible viewport during a swipe. Keep the
// stories in normal flow and trigger each entrance once, outside the scroll loop.
const mobileStories=matchMedia('(max-width:760px), (max-aspect-ratio:4/5), (pointer:coarse) and (max-height:500px)');
const arrivals=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting||!mobileStories.matches)continue;
  entry.target.classList.add('arrived');
  arrivals.unobserve(entry.target)
 }
},{rootMargin:'0px 0px -12% 0px'});
function setStoryMode(){
 arrivals.disconnect();
 for(const section of stories){
  if(mobileStories.matches){
   for(const key of ['--p','--enter','--near','--far','--fan'])section.style.removeProperty(key);
   if(!section.classList.contains('arrived'))arrivals.observe(section)
  }
 }
 if(mobileStories.matches){
  $('#steelcase').dataset.chapter='0';
  showingFilm=true;
  filmSwitch.hidden=film.hidden;
  updateVideo()
 }
 fitFootnotes()
}
const footnotes=$('#footnotes');
const footScene=footnotes.querySelector('.scene');
const footTitle=footScene.querySelector('h2');
// Keep the entire project accessible on short screens.
function fitFootnotes(){
 footnotes.classList.toggle('pinned',!mobileStories.matches&&footScene.offsetHeight<=innerHeight+1);
 schedule();
}
new ResizeObserver(fitFootnotes).observe(footScene);
addEventListener('resize',fitFootnotes);
mobileStories.addEventListener('change',setStoryMode);
setStoryMode();
function sync(){
 scheduled=false;
 header.classList.toggle('solid',scrollY>40);
 header.querySelector('.meter').style.setProperty('--progress',clamp(scrollY/(document.documentElement.scrollHeight-innerHeight)));
 if(mobileStories.matches)return;
 for(const section of stories){
  const rect=section.getBoundingClientRect(),h=innerHeight;
  if(rect.top>h+50||rect.bottom<0)continue;
  const steel=section.id==='steelcase';
  let fraction=clamp((h-rect.top)/(h+rect.height));
  if(steel)fraction=clamp(-rect.top/Math.max(1,rect.height-h));
  if(section.id==='lights'){
   const turnOn=(start,end)=>{
    const t=clamp((1-rect.top/h-start)/(end-start));
    return (t*t*(3-2*t)).toFixed(3);
   };
   section.style.setProperty('--near',turnOn(.22,.58));
   section.style.setProperty('--far',turnOn(.43,.84));
  }
  if(section===footnotes){
   const progress=section.classList.contains('pinned')
    ?clamp(-rect.top/Math.max(1,rect.height-footScene.offsetHeight))
    :clamp((h-rect.top-footTitle.offsetTop)/(.55*h));
   fraction=1-(1-progress)**2;
   // Start opening the zines as the section enters the viewport.
   const fan=clamp((.24*h-rect.top)/(.24*h+(section.classList.contains('pinned')
    ?rect.height-footScene.offsetHeight:.34*h)));
   section.style.setProperty('--fan',(fan*fan*(3-2*fan)).toFixed(4));
  }
  section.style.setProperty('--p',fraction.toFixed(4));
  if(steel){
   const chapter=reduced.matches?0:fraction>.69?2:fraction>.34?1:0;
   if(section.dataset.chapter!==String(chapter)){
    section.dataset.chapter=chapter;
    showingFilm=chapter===0;
    filmSwitch.hidden=!showingFilm||film.hidden;
    updateVideo()
   }
   section.style.setProperty('--enter',clamp((h-rect.top)/(.82*h)).toFixed(3));
  }
 }
}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(sync)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);route();sync();
