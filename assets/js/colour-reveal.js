/* FRONT-PAGE PHOTOS: grayscale + grain at rest, muted "grain" colour on hover / keyboard focus (CSS).
   Touch: photos develop once as they scroll into view. A click on a project card opens its story. */
(function(){
  var d=document,rm=matchMedia('(prefers-reduced-motion: reduce)'),touch=matchMedia('(hover: none)');
  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;io.unobserve(e.target);var t=e.target;setTimeout(function(){t.classList.add('is-dev')},220)})},{threshold:.55}):null;
  function watch(root){
    if(!io||rm.matches||!touch.matches)return;
    [].slice.call(root.querySelectorAll('.photo,.ph')).forEach(function(f){
      if(f.closest('.hp')||f.classList.contains('is-dev'))return;io.observe(f)})
  }
  function develop(hp){
    var f=hp.querySelector('.photo');if(!f||f.dataset.dv||hp.classList.contains('pre'))return;
    f.dataset.dv='1';if(rm.matches)return;
    setTimeout(function(){f.classList.add(touch.matches?'is-dev':'is-hint')},hp.classList.contains('instant')?300:1100)
  }
  [].slice.call(d.querySelectorAll('.hp')).forEach(function(hp){
    develop(hp);new MutationObserver(function(){develop(hp)}).observe(hp,{attributes:true,attributeFilter:['class']})
  });
  watch(d);
  /* whole card is clickable: a click anywhere on it (outside its own links) opens the case file */
  [].slice.call(d.querySelectorAll('.pj[data-story]')).forEach(function(c){
    c.addEventListener('click',function(e){
      if(e.defaultPrevented||e.target.closest('a,button')||String(getSelection()).length)return;
      var a=c.querySelector('a.im');if(a)a.click()})
  });
})();