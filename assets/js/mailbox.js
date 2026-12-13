(function(){
  var w=document.getElementById('mw-wrap'),b=document.getElementById('mw-btn'),inner=document.getElementById('more-works');if(!w||!b||!inner)return;
  var lbl=b.querySelector('.mw-lbl');
  function set(open,instant){
    if(instant){w.style.transitionDuration='0s';inner.style.transitionDuration='0s'}
    w.classList.toggle('open',open);b.setAttribute('aria-expanded',open?'true':'false');lbl.textContent=open?'See less':'See more';inner.inert=!open;
    if(instant){void w.offsetHeight;w.style.transitionDuration='';inner.style.transitionDuration=''}
  }
  b.addEventListener('click',function(){set(!w.classList.contains('open'))});
  window.__mw=function(i){if(!w.classList.contains('open'))set(true,i)};
  if(location.hash==='#story-blind-stick')set(true,true);
})();
