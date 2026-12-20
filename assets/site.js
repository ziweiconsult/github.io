/* 安猷 A&U — 全站共用脚本 */

/* 0. 手机底部固定 WhatsApp 按钮（页面已有大按钮在画面内时自动隐藏） */
(function(){
  if(document.querySelector('.wa-float')) return;
  var zh=(document.documentElement.lang||'').indexOf('zh')===0;
  var a=document.createElement('a');
  a.className='wa-float';
  a.href='https://wa.me/60165786785?text='+encodeURIComponent(zh?'你好，我想预约咨询。':'Hi, I would like to make an enquiry.');
  a.setAttribute('aria-label',zh?'WhatsApp 预约咨询':'WhatsApp enquiry');
  a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2.1.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg><span>'+(zh?'WhatsApp 预约咨询':'WhatsApp us')+'</span>';
  document.body.appendChild(a);
  if('IntersectionObserver' in window){
    var seen=new Set();
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      a.classList.toggle('hide', seen.size>0);
    });
    document.querySelectorAll('.hero-band .btn.solid, #contact, .foot').forEach(function(el){io.observe(el);});
  }
})();

/* 1. 进场动画 */
(function(){
  var els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(function(el){el.classList.add('in');});return;}
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{threshold:.06});
  els.forEach(function(el){io.observe(el);});
})();

/* 2. 来源追踪：网址带 ?src=xxx 时，把来源附在 WhatsApp 预填讯息末尾
      例：courses_cn.html?src=fb-nov → 客人送出的讯息尾端会多一行 [fb-nov] */
(function(){
  var src=new URLSearchParams(location.search).get('src');
  if(!src) return;
  src=src.replace(/[^\w\-]/g,'').slice(0,24);
  if(!src) return;
  document.querySelectorAll('a[href*="wa.me"]').forEach(function(a){
    try{
      var u=new URL(a.href);
      var t=u.searchParams.get('text')||'';
      u.searchParams.set('text', t+'\n['+src+']');
      a.href=u.toString();
    }catch(e){}
  });
})();

/* 3. 手机版选单 */
(function(){
  var b=document.getElementById('menuBtn'), n=document.getElementById('nav');
  if(!b||!n) return;
  b.addEventListener('click',function(e){
    e.stopPropagation();
    var open=n.classList.toggle('open');
    b.setAttribute('aria-expanded',open?'true':'false');
  });
  n.addEventListener('click',function(e){ if(e.target.closest('a')) n.classList.remove('open'); });
  document.addEventListener('click',function(e){
    if(!n.contains(e.target) && !b.contains(e.target)) n.classList.remove('open');
  });
})();

/* 4. 课程页教材／证书：照片还没上传的格子自动隐藏；整组都没有就连小标题一起隐藏 */
(function(){
  function hide(img){
    var f=img.closest('figure'), box=img.closest('.media');
    if(f) f.style.display='none';
    if(box && !Array.prototype.some.call(box.querySelectorAll('figure'),function(x){return x.style.display!=='none';})){
      box.style.display='none';
      var h=box.previousElementSibling;
      if(h && h.classList.contains('subhead')) h.style.display='none';
    }
  }
  document.querySelectorAll('.media img').forEach(function(img){
    if(img.complete && img.naturalWidth===0 && img.currentSrc){hide(img);}
    else{img.addEventListener('error',function(){hide(img);});}
  });
})();
