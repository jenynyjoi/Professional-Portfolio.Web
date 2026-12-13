(function(){
  var d=document,h=d.documentElement,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  h.classList.add('js');
  var pages=[].slice.call(d.querySelectorAll('.pg')),n=pages.length,hd=d.getElementById('hd'),prog=d.getElementById('prog'),mainEl=d.getElementById('main');
  var links=[].slice.call(d.querySelectorAll('[data-nav]'));
  if(!rm)h.classList.add('lay');
  function cl(x){return x<0?0:x>1?1:x}
  function tops(){if(!h.classList.contains('lay'))return;pages.forEach(function(p){p.style.top=Math.min(0,innerHeight-p.offsetHeight)+'px'})}
  var tick=false;
  function upd(){
    tick=false;
    var vh=innerHeight,small=innerWidth<720,lay=h.classList.contains('lay');
    var m=h.scrollHeight-vh;prog.style.transform='scaleX('+(m>0?cl(scrollY/m):0).toFixed(4)+')';
    hd.classList.toggle('sc',mainEl.getBoundingClientRect().top<-40);
    var tp=pages.map(function(p){return p.getBoundingClientRect().top}),act=0;
    tp.forEach(function(t,i){if(t<=vh*.55)act=i});
    pages.forEach(function(p,i){
      p.classList.toggle('act',i===act);
      if(!lay)return;
      var pin=i?cl(1-tp[i]/vh):1,pout=i<n-1?cl(1-tp[i+1]/vh):0,o=p.firstElementChild;
      var ty=(1-pin)*(small?2:4)-pout*(small?3:6),sc=small?1:(.98+.02*pin)*(1-.02*pout),op=(.85+.15*pin)*(1-.1*pout);
      o.style.transform='translate3d(0,'+ty.toFixed(2)+'vh,0) scale('+sc.toFixed(4)+')';
      o.style.opacity=op.toFixed(3);
      p.style.setProperty('--po',pout.toFixed(3));
    });
    links.forEach(function(a){a.classList.toggle('on',a.dataset.nav===pages[act].id)});
  }
  function req(){if(!tick){tick=true;requestAnimationFrame(upd)}}
  function all(){tops();upd()}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',all);
  if(d.fonts&&d.fonts.ready)d.fonts.ready.then(all);
  addEventListener('load',all);
  if('ResizeObserver' in window){var rr=0,ro=new ResizeObserver(function(){cancelAnimationFrame(rr);rr=requestAnimationFrame(all)});pages.forEach(function(p){ro.observe(p)})}
  all();
  function go(id){
    var i=pages.findIndex(function(p){return p.id===id});if(i<0)return;
    var y=mainEl.getBoundingClientRect().top+scrollY;for(var k=0;k<i;k++)y+=pages[k].offsetHeight;
    scrollTo({top:y,behavior:rm?'auto':'smooth'});
  }
  d.querySelectorAll('a[href^="#"]').forEach(function(a){
    var id=a.getAttribute('href').slice(1);if(!id||!d.getElementById(id))return;
    a.addEventListener('click',function(e){e.preventDefault();go(id);hd.classList.remove('open');tg.setAttribute('aria-expanded','false')});
  });
  var tg=hd.querySelector('.tg');
  tg.addEventListener('click',function(){var o=hd.classList.toggle('open');tg.setAttribute('aria-expanded',o)});
  var els=[].slice.call(d.querySelectorAll('.rv'));
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')})}
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}
})();
