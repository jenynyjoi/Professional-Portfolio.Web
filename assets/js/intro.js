(function(){
  var d=document,h=d.documentElement,I=d.getElementById('intro');
  function bail(){h.classList.remove('intro-on','anim','static');[].slice.call(d.querySelectorAll('.hp.pre')).forEach(function(e){e.classList.remove('pre')})}
  if(!I){bail();return}
  try{
    var rm=matchMedia('(prefers-reduced-motion: reduce)').matches,st=d.getElementById('stage'),hero=d.getElementById('top'),mbm=d.getElementById('mbm'),mainEl=d.getElementById('main');
    h.classList.add('intro-on','anim');if(rm)h.classList.add('static');
    function add(c){I.classList.add(c)}
    if(rm){['go','s-flag','s-ready'].forEach(add)}
    else{setTimeout(function(){add('go')},150);setTimeout(function(){add('s-flag')},4300);setTimeout(function(){add('s-ready')},5200)}
    function seg(p,a,b){return Math.min(1,Math.max(0,(p-a)/(b-a)))}
    function es(t){return t*t*(3-2*t)}
    var S={a:[0,.12],b:[.1,.3],c:[.28,.38],d:[.36,.52],t:[.46,.6],e:[.6,.9],n:[.7,.97]};
    var land=d.querySelector('.scene.land');
    function fit(){land.setAttribute('preserveAspectRatio',innerWidth/innerHeight<1.15?'xMidYMax slice':'xMidYMax meet')}
    function geo(){
      var s=st.getBoundingClientRect(),m=mbm.getBoundingClientRect();
      st.style.setProperty('--dx',(m.left+m.width/2-(s.left+s.width/2)).toFixed(1)+'px');
      st.style.setProperty('--dy',(m.top+m.height/2-(s.top+s.height*.62)).toFixed(1)+'px');
    }
    var tick=false,played=false,lt=I.querySelector('.lt'),news=d.createElement('div');
    news.className='news';news.inert=true;news.setAttribute('aria-hidden','true');
    ['hd','top'].forEach(function(id){var c=d.getElementById(id).cloneNode(true);c.removeAttribute('id');[].slice.call(c.querySelectorAll('[id]')).forEach(function(e){e.removeAttribute('id')});[].slice.call(c.querySelectorAll('[aria-controls]')).forEach(function(e){e.removeAttribute('aria-controls')});news.appendChild(c)});
    if(!rm)lt.appendChild(news);
    function size(){var w=h.clientWidth;news.style.width=w+'px';news.style.height=st.offsetHeight+'px';news.style.marginLeft=-w/2+'px'}
    function upd(){
      tick=false;var vh=innerHeight,k;
      if(rm){['a','b','c','d','t'].forEach(function(n){st.style.setProperty('--'+n,1)});['e','n'].forEach(function(n){st.style.setProperty('--'+n,0)})}
      else{
        var max=I.offsetHeight-st.offsetHeight,p=max>0?Math.min(1,Math.max(0,-I.getBoundingClientRect().top/max)):0;
        for(k in S)st.style.setProperty('--'+k,es(seg(p,S[k][0],S[k][1])).toFixed(4));
        if(p>.01&&!I.classList.contains('s-ready')){['go','s-flag','s-ready'].forEach(add)}
      }
      var end=!rm&&mainEl.getBoundingClientRect().top<=1;
      I.classList.toggle('done',end);
      if(!played){
        var rf=d.querySelector('#main .hp'),cf=news.querySelector('.hp');
        if(rm||end){played=true;if(cf){cf.classList.add('instant');cf.classList.remove('pre')}if(rf)rf.classList.remove('pre')}
      }
      var sc=lt.offsetWidth/h.clientWidth;news.style.height=(lt.offsetHeight/sc).toFixed(1)+'px';news.style.transform='scale('+sc.toFixed(4)+')';
      h.classList.toggle('intro-on',rm?hero.getBoundingClientRect().top>vh*.92:!end);
    }
    function req(){if(!tick){tick=true;requestAnimationFrame(upd)}}
    addEventListener('scroll',req,{passive:true});
    addEventListener('resize',function(){fit();geo();size();upd()});
    if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){geo();upd()});
    fit();geo();size();upd();
    d.getElementById('skip').addEventListener('click',function(){
      var y=mainEl.getBoundingClientRect().top+scrollY;
      try{scrollTo({top:y,behavior:'instant'})}catch(x){scrollTo(0,y)}
    });
    if(!rm&&matchMedia('(pointer: fine)').matches){
      addEventListener('pointermove',function(e){I.style.setProperty('--mx',(e.clientX/innerWidth-.5).toFixed(3));I.style.setProperty('--my',(e.clientY/innerHeight-.5).toFixed(3))},{passive:true});
    }
  }catch(err){bail()}
})();
