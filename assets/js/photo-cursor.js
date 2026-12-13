/* PROJECT DETAIL PAGES ONLY: photo-reveal cursor. Mouse: a thin circular REVEAL PHOTO cursor follows the pointer over a project photo while the CSS
   (:hover) fades the photo from grayscale + grain to its original colours. Keyboard: focusing a photo reveals it. Touch: tapping reveals and locks it (a small
   label says so). The homepage Stories section is not touched by this script. */
(function(){
  var d=document,h=d.documentElement,story=d.getElementById('story');if(!story)return;
  var FR='.st-ph,.sh-i',rm=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover: hover) and (pointer: fine)'),touch=matchMedia('(hover: none)');
  var cur=d.createElement('div');cur.id='rv-cursor';cur.setAttribute('aria-hidden','true');
  /* transparent inline-SVG magnifier (no backdrop): newsprint lens + double ring + diagonal handle, REVEAL PHOTO set inside the lens; the lens centre sits on the pointer */
  cur.innerHTML='<svg class="rv-svg" viewBox="0 0 70 70" aria-hidden="true" focusable="false"><g transform="translate(28 28) rotate(-45)"><path d="M-4.9 23.5C-4 27.5 -3.2 29.5 -3.2 32.5V43.6a3.2 3.2 0 0 0 6.4 0V32.5C3.2 29.5 4 27.5 4.9 23.5Z" fill="#F5F1E8" stroke="#080808" stroke-width="1" stroke-linejoin="round"/></g><circle cx="28" cy="28" r="26" fill="#F5F1E8" stroke="#080808" stroke-width="1.6"/><circle cx="28" cy="28" r="22.6" fill="none" stroke="#080808" stroke-width=".6"/><text x="28.22" y="25.85" text-anchor="middle">REVEAL</text><text x="28.22" y="36.45" text-anchor="middle">PHOTO</text></svg>';d.body.appendChild(cur);
  var x=0,y=0,tx=0,ty=0,lx=-1,ly=-1,on=false,raf=0;
  function frameAt(px,py){var el=d.elementFromPoint(px,py),f=el&&el.closest?el.closest(FR):null;return f&&!f.classList.contains('is-rev')?f:null}
  function place(){cur.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) translate(-40%,-40%)'}
  function show(px,py){if(on)return;on=true;x=tx=px;y=ty=py;place();cur.classList.add('on');h.classList.add('rv-on');if(!raf)raf=requestAnimationFrame(loop)}
  function hide(){if(!on)return;on=false;cur.classList.remove('on');h.classList.remove('rv-on')}
  function loop(){
    raf=0;if(!on)return;
    if(!story.classList.contains('is-open')||!frameAt(tx,ty)){hide();return}
    var k=rm.matches?1:.32;x+=(tx-x)*k;y+=(ty-y)*k;place();raf=requestAnimationFrame(loop)
  }
  d.addEventListener('pointermove',function(e){
    if(e.pointerType!=='mouse'||!fine.matches)return;
    lx=tx=e.clientX;ly=ty=e.clientY;
    if(story.classList.contains('is-open')&&frameAt(lx,ly))show(lx,ly);else hide()
  },{passive:true});
  story.addEventListener('scroll',function(){if(on||lx<0||!fine.matches||!story.classList.contains('is-open'))return;if(frameAt(lx,ly))show(lx,ly)},true);
  h.addEventListener('mouseleave',hide);
  d.addEventListener('visibilitychange',hide);
  /* a click, a tap, or Enter / Space locks the colour for as long as this story is open (state resets when the story closes) */
  function setRev(f){f.classList.add('is-rev')}
  story.addEventListener('click',function(e){var f=e.target.closest(FR);if(f)setRev(f)});
  story.addEventListener('keydown',function(e){
    var f=e.target.closest&&e.target.closest(FR);if(!f||e.target!==f||(e.key!=='Enter'&&e.key!==' '))return;
    e.preventDefault();setRev(f,true)
  });
  function decorate(){[].slice.call(story.querySelectorAll(FR)).forEach(function(f){
    if(f.dataset.rv)return;f.dataset.rv='1';f.tabIndex=0;
    var c=d.createElement('span');c.className='rv-hint mono';c.setAttribute('aria-hidden','true');c.textContent='Tap to reveal';f.appendChild(c)})}
  decorate();new MutationObserver(decorate).observe(story,{childList:true,subtree:true});
})();
