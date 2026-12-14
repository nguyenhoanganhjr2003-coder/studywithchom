/* Local photography and interruptible motion. No libraries or external requests. */
(()=>{'use strict';
const photos={
 seoul:['Con phố hanok truyền thống ở Seoul','서울 · Seoul',1400,1050],
 river:['Những tòa nhà ở Seoul nhìn từ bên kia sông Hàn','한강 · Sông Hàn',1100,825],
 park:['Mọi người nghỉ ngơi trên bãi cỏ ở công viên Olympic, Seoul','공원 · Công viên',1100,733],
 coffee:['Tách cà phê bên quyển sổ mở trên bàn gỗ','커피 · Cà phê',1100,733],
 writing:['Quyển sổ, bút chì và một góc bàn học','공책 · Quyển vở',1100,733],
 kimbap:['Kimbap cuộn rau củ được gắp bằng đũa','김밥 · Cơm cuộn',1100,1661],
 book:['Quyển sách mở trên bàn gỗ','책 · Quyển sách',1000,667]
};
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function photo(key,cls='',eager=false){const p=photos[key]||photos.seoul;return `<img class="${escape(cls)}" src="assets/photos/${photos[key]?key:'seoul'}${cls==='unit-image'||cls==='small-photo'?'-thumb':''}.webp" alt="${p[0]}" width="${p[2]}" height="${p[3]}" loading="${eager?'eager':'lazy'}" decoding="async">`}
function topicPhoto(title,fallback='book'){
 if(/ăn|món|ẩm thực|nhà hàng|nấu|thức ăn|thực phẩm/i.test(title))return 'kimbap';
 if(/cà phê|quán|hẹn|sở thích|giới thiệu|gặp|bạn bè|hàng ngày/i.test(title))return 'coffee';
 if(/công viên|thời tiết|mùa|cuối tuần|nghỉ|môi trường|thiên nhiên|sức khỏe|thời gian/i.test(title))return 'park';
 if(/sông|thành phố|thế giới|công nghệ|kinh tế|xã hội|giao thông|đi lại/i.test(title))return 'river';
 if(/du lịch|seoul|hàn quốc|quê|nhà|đường|văn hóa|lịch sử/i.test(title))return 'seoul';
 if(/học|trường|viết|kế hoạch|công việc|nghề|đồ dùng|vật dụng/i.test(title))return 'writing';
 return fallback;
}
const bookPhoto=code=>({'1A':'seoul','1B':'coffee','2A':'park','2B':'kimbap','3A':'writing','3B':'river','4A':'seoul','4B':'park','5A':'river','5B':'coffee'}[code]||'seoul');
const wordPhotos={'커피':'coffee','김밥':'kimbap','공원':'park','강':'river','도시':'river','공책':'writing','노트':'writing','연필':'writing','책':'book','사과':'apple'};
function wordPhoto(word){const key=wordPhotos[String(word).trim().replace(/[?!.,]/g,'')];return key?`assets/photos/${key}-thumb.webp`:''}
function enhance(app,view){
 const key={assignments:'writing',games:'park',review:'coffee',teacher:'writing',classes:'river',ai:'writing',account:'coffee'}[view];
 const heading=key&&app.querySelector(':scope > .hero, :scope > .page-heading');
 if(!heading||heading.classList.contains('scene-heading'))return;
 const copy=document.createElement('div');copy.className='scene-heading-copy';
 while(heading.firstChild)copy.append(heading.firstChild);
 heading.append(copy);heading.classList.add('scene-heading');
 const [korean,meaning]=photos[key][1].split(' · ');
 heading.insertAdjacentHTML('beforeend',`<figure class="scene-photo">${photo(key,'',true)}<figcaption><span lang="ko">${korean}</span> · ${meaning}</figcaption></figure>`);
}
window.StudyVisuals={photo,topicPhoto,bookPhoto,wordPhoto,enhance};

// A short sideways page turn connects sections; the shell stays still.
// Same-view data refreshes and typing never replay the navigation animation.
window.createStudyMotion=function(app){
 const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
 const order=['home','library','library-lesson','assignments','lesson','games','play','review','teacher','classes','ai','editor','homework-editor','homework','account'];
 let previous=null,sequence=0,animations=[];
 const cancel=()=>{animations.forEach(a=>a.cancel());animations=[]};
 preference.addEventListener?.('change',cancel);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
 function begin(key){
  const changed=key!==previous,old=previous;previous=key;
  cancel();const ticket={id:++sequence,changed,first:old===null,direction:1};
  if(old){const oldIndex=order.indexOf(old.split(':')[0]),nextIndex=order.indexOf(key.split(':')[0]);ticket.direction=nextIndex===oldIndex?(key<old?-1:1):(nextIndex<oldIndex?-1:1)}
  return ticket;
 }
 function finish(ticket){
  if(ticket.id!==sequence||!ticket.changed||ticket.first||document.hidden||!app.animate)return;
  const reduced=preference.matches;
  animations.push(app.animate(reduced?[{opacity:.8},{opacity:1}]:[
   {opacity:.55,transform:`translateX(${ticket.direction*18}px)`},
   {opacity:1,transform:'translateX(0)'}
  ],{duration:reduced?90:280,easing:'cubic-bezier(.16,1,.3,1)'}));
  const scene=app.querySelector('.library-scene img,.scene-photo img,.banner-photo');
  if(scene&&!reduced)animations.push(scene.animate([
   {clipPath:ticket.direction>0?'inset(0 9% 0 0)':'inset(0 0 0 9%)'},
   {clipPath:'inset(0 0 0 0)'}
  ],{duration:340,easing:'cubic-bezier(.16,1,.3,1)'}));
 }
 return {begin,finish,cancel};
};
})();
