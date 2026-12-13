/* PROJECT STORIES — card → feature-article transition (FLIP), history, Esc, reduced-motion */
(function(){
  var d=document,h=d.documentElement,EASE='cubic-bezier(.22,1,.36,1)';
  var story=d.getElementById('story');if(!story)return;
  var sc=d.getElementById('st-scroll'),bg=d.getElementById('st-bg'),art=d.getElementById('st-art'),mid=d.getElementById('st-mid');
  var mainEl=d.getElementById('main'),hd=d.getElementById('hd');
  var cards=[].slice.call(d.querySelectorAll('.pj[data-story]'));if(!cards.length)return;
  var cur=null,busy=false,pushed=false,pendCl=false,savedY=null,lastFocus=null,img=null,io=null;

  /* Extra, real details about each project. Only add what is true; empty sections show a "forthcoming" note.
     SHOTS: gallery images per project, as {src:'assets/img/your-file.jpg',alt:'…',cap:'Fig. 1 — …'}. Replace the sample photos with real screenshots. */
  var X={
    'mmsc':{
      role:'Project Manager and Full-Stack Developer',
      context:'Capstone project for the client My Messiah School of Cavite, Inc., planned, designed and developed end to end.',
      purpose:'The school needed one web-based system for admission, enrollment, student records and clearance, with separate portals for the registrar, staff and students.',
      contribs:['Led the overall project planning, management and system development.','Designed and developed the system functionality with Laravel, PHP, JavaScript, Tailwind CSS and PostgreSQL.','Handled systems analysis, requirements gathering, database design and technical documentation.'],
      process:['Gathered requirements from the client and analysed how admission, enrollment, records and clearance work.','Designed the database and documented the system before building it.','Built the portals with Laravel, PHP, JavaScript, Tailwind CSS and PostgreSQL.'],
      outcomes:['Completed as the capstone project: a web-based student information and academic management system.','Delivered with registrar, student, accounting and admin portals, as shown in the gallery.'],
      screensLabel:'Registrar portal screens',
      screens:['Dashboard','Admission Review','Enrollment Status','Sectioning','Year-End & Rollover','Student Records']
    },
    'blind-stick':{
      role:'Project Developer',
      context:'A commissioned project.',
      purpose:'Visually impaired users need to know about obstacles before they reach them. The stick was built to detect obstacles and track the user\u2019s location.',
      contribs:['Developed the Arduino-based walking stick with obstacle detection and GPS tracking.','Programmed the sensor and GPS modules in C/C++ for real-time alerts.'],
      process:['Defined what the stick had to detect and report for a visually impaired user.','Chose the components, designed the circuit and planned the sensor and GPS integration.','Built and programmed the prototype so alerts happen in real time.'],
      outcomes:['A working prototype that detects obstacles with an ultrasonic sensor and tracks location with a GPS module.','Alerts the user in real time.']
    },
    'supply-chain':{
      role:'Data Analyst and Dashboard Developer',
      context:'An academic project built in Microsoft Excel with pivot tables.',
      purpose:'Supply chain data is hard to read as raw tables. The dashboard was built to make it easy to visualize and monitor.',
      contribs:['Designed an interactive Excel dashboard to visualize and monitor supply chain data.','Cleaned, organized and summarized the data with pivot tables to support data-driven decisions.'],
      process:['Cleaned and organized the raw supply chain data.','Summarized it with pivot tables and decided which figures matter most.','Designed the dashboard views for dashboard and demand planning.'],
      outcomes:['An interactive Excel dashboard with a dashboard view and a demand planning view, as shown in the gallery.']
    },
    'booking':{
      role:'UI/UX Designer and Technical Writer',
      context:'An academic project for the client Ellie\u2019s Home Staycation, designed from the client\u2019s requirements.',
      purpose:'Ellie\u2019s Home Staycation needed a booking experience. The task was to turn the client\u2019s requirements into screens, user flows and prototypes.',
      contribs:['Designed UI layouts, user flows and design prototypes based on the client\u2019s requirements.','Prepared the project documentation, technical documents and system diagrams.'],
      process:['Read the client\u2019s requirements and mapped how a guest books a stay.','Designed the UI layouts and user flows in Figma.','Built clickable prototypes and wrote the documentation and system diagrams.'],
      outcomes:['A set of UI layouts, user flows and prototypes for the booking system, as shown in the gallery.','Complete project documentation, technical documents and system diagrams.']
    }
  };
  var SHOTS={
    'mmsc':[{src:'assets/img/MMSC 2.jpg',alt:'Registrar portal of the MMSC system',cap:'Fig. 1 \u2014 Registrar portal'},{src:'assets/img/MMSC 3.jpg',alt:'Student portal of the MMSC system',cap:'Fig. 2 \u2014 Student portal'},{src:'assets/img/MMSC 4.png',alt:'Accounting portal of the MMSC system',cap:'Fig. 3 \u2014 Accounting portal'},{src:'assets/img/MMSC 5.jpg',alt:'Admin portal of the MMSC system',cap:'Fig. 4 \u2014 Admin portal'}],
    'blind-stick':[{src:'assets/img/ST2.png',alt:'The smart walking stick prototype',cap:'Fig. 1 \u2014 Prototype'},{src:'assets/img/ST3.png',alt:'The walking stick circuit',cap:'Fig. 2 \u2014 Circuit'}],
    'supply-chain':[{src:'assets/img/SCM2.png',alt:'Supply chain dashboard view',cap:'Fig. 1 \u2014 Dashboard'},{src:'assets/img/SCM3.png',alt:'Supply chain demand planning view',cap:'Fig. 2 \u2014 Demand planning'}],
    'booking':[{src:'assets/img/BK3.png',alt:'Booking system UI layout, home page',cap:'Fig. 1 \u2014 UI layout'},{src:'assets/img/BK4.png',alt:'Booking system UI layout, account and booking screens',cap:'Fig. 2 \u2014 UI layout'}]
  };

  function rm(){return matchMedia('(prefers-reduced-motion: reduce)').matches}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function pad(n){return n<10?'0'+n:''+n}
  function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
  function raf2(){return new Promise(function(r){requestAnimationFrame(function(){requestAnimationFrame(r)})})}
  function note(t){return '<p class="st-note"><span class="mono">Forthcoming</span>'+esc(t)+'</p>'}
  function toTop(el,dur){return new Promise(function(res){var s=el.scrollTop,t0=null;(function f(t){if(t0===null)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.scrollTop=s*(1-e);p<1?requestAnimationFrame(f):res()})(performance.now());})}
  function want(){var m=/^#story-([A-Za-z0-9-]+)$/.exec(location.hash);return m?m[1]:null}

  /* ---------- build the article from the card's own content ---------- */
  function render(card,idx,ar){
    var kk=((card.querySelector('.tx > p.mono')||{}).textContent||'').split(' \u2014 ');
    var cat=kk[1]||'',yr=kk[2]||'',no=pad(idx+1),total=pad(cards.length);
    var title=card.querySelector('h3 .ul').textContent;
    var dek=(card.querySelector('.dek')||{}).textContent||'';
    var dEl=card.querySelector('.tx p:not(.mono):not(.dek)'),desc=dEl?dEl.textContent:'';
    var mp=card.querySelectorAll('.tx p.mono');
    var stack=mp[1]?mp[1].textContent.split(' \u00b7 ').map(function(s){return s.trim()}).filter(Boolean):[];
    var cpEl=card.querySelector('.cp'),cap=cpEl?cpEl.textContent:('Fig. '+pad(idx+2)+' \u2014 '+title+', simplified.');
    var slug=card.dataset.story,x=X[slug]||{},shots=SHOTS[slug]||[];
    var date=new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
    var secs=[],n=0;
    function sec(label,body,cls){n++;secs.push('<section class="st-sec st-r'+(cls?' '+cls:'')+'"><p class="mono st-lab"><span>Section '+pad(n)+'</span><span>Story '+no+' / '+total+'</span></p><div class="g st-row"><h2 class="st-h">'+label+'</h2><div class="st-b">'+body+'</div></div></section>')}

    var screens=x.screens?'<p class="mono st-sub">'+esc(x.screensLabel)+'</p><div class="tags">'+x.screens.map(function(t){return '<span>'+esc(t)+'</span>'}).join('')+'</div>':'';
    sec('Overview','<p class="st-lead dc">'+esc(desc)+'</p>'+(x.context?'<p>'+esc(x.context)+'</p>':'')+screens);
    sec('The purpose','<p class="st-quote">'+esc(dek)+'</p>'+(x.purpose?'<p>'+esc(x.purpose)+'</p>':note('A fuller problem statement will be added.')));
    sec('My role &amp; contributions',(x.role?'<p><strong>'+esc(x.role)+'</strong></p>':'')+(x.contribs?x.contribs.map(function(c){return '<p>'+esc(c)+'</p>'}).join(''):x.contrib?'<p>'+esc(x.contrib)+'</p>':note(x.role?'A breakdown of specific contributions will be added.':'Role and contributions will be added.')));
    sec('Tools &amp; technologies',stack.length?'<div class="tags">'+stack.map(function(t){return '<span>'+esc(t)+'</span>'}).join('')+'</div>':note('Tools and technologies will be added.'));
    sec('Design &amp; development process','<p class="mono st-sub" style="margin-top:0">How I approach every project</p><ol class="st-steps">'+['Planning it','Designing it','Making it work'].map(function(t,i){return '<li><span class="mono mut">0'+(i+1)+'</span><h3>'+t+'</h3>'+(x.process?'<p>'+esc(x.process[i])+'</p>':'')+'</li>'}).join('')+'</ol>'+(x.process?'':note('Notes on this project\u2019s specific process will be added.')));
    var gal=shots.length?shots.map(function(s){return '<figure class="st-shot"><div class="sh-i"><img src="'+s.src+'" alt="'+esc(s.alt||'')+'" loading="lazy"></div><figcaption class="cp">'+esc(s.cap||'')+'</figcaption></figure>'}).join(''):'<figure class="st-shot"><div class="fr mono">Screenshot \u2014 to be added</div></figure><figure class="st-shot"><div class="fr mono">Screenshot \u2014 to be added</div></figure>';
    sec('Gallery','<div class="st-gal">'+gal+'</div>'+(shots.length?'':note('Real screenshots will replace these frames. The illustration above is a simplified sketch.')),'wide');
    sec('Results &amp; outcomes',x.outcomes?x.outcomes.map(function(c){return '<p>'+esc(c)+'</p>'}).join(''):note('Outcomes will be added once they are available.'));

    var flip=card.classList.contains('p2');
    art.innerHTML='<div class="wrap">'
      +'<div class="mono st-mast st-r" style="--d:0"><span>The Jenny Edition \u00b7 Featured Story '+no+' / '+total+'</span><span>'+esc(date)+'</span></div>'
      +'<div class="g st-hero'+(flip?' st-flip':'')+'">'
      +'<figure class="st-fig"><div class="st-ph" id="st-img" style="--ar:'+ar.toFixed(4)+'" role="img" aria-label="'+esc(title)+' illustration"></div><figcaption class="cp st-r" style="--d:5">'+esc(cap)+'</figcaption></figure>'
      +'<div class="st-head"><p class="mono mut st-r" style="--d:1;margin:0">'+esc(cat)+' \u00b7 '+esc(yr)+'</p>'
      +'<h1 id="st-title" class="st-r" style="--d:2" tabindex="-1">'+esc(title)+'</h1>'
      +'<p class="st-dek st-r" style="--d:3">'+esc(dek)+'</p>'
      +'<dl class="st-meta st-r" style="--d:4"><div><dt class="mono">Category</dt><dd>'+esc(cat)+'</dd></div><div><dt class="mono">Year</dt><dd>'+esc(yr)+'</dd></div><div><dt class="mono">Built with</dt><dd>'+esc(stack.join(' \u00b7 '))+'</dd></div><div><dt class="mono">Byline</dt><dd>Jenny Joy Orquiola</dd></div></dl></div>'
      +'</div>'
      +secs.join('')
      +'<div class="st-end st-r"><span class="mono">\u2014 End of story \u2014</span><button type="button" class="lk fill st-back2" data-close>Back to stories <span class="arw" aria-hidden="true">\u2191</span></button></div>'
      +'</div>';
    img=d.getElementById('st-img');
    img.appendChild(card.querySelector('.ph img,.ph svg').cloneNode(true));
    mid.textContent='Featured Story '+no+' / '+total;
    story.setAttribute('aria-label',title+' \u2014 project story');
  }

  function reveal(){
    var els=[].slice.call(art.querySelectorAll('.st-r'));
    if(rm()||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
    io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{root:sc,threshold:.1});
    els.forEach(function(e){io.observe(e)});
  }

  /* ---------- open: card image expands into the article ---------- */
  function openStory(card,o){
    o=o||{};
    if(window.__mw&&card.closest('#more-works'))window.__mw(true);
    if(busy||cur)return;
    busy=true;pendCl=false;
    if(o.pushed)pushed=true;
    var idx=cards.indexOf(card),ph=card.querySelector('.ph'),R=ph.getBoundingClientRect();
    var inView=R.width>0&&R.bottom>0&&R.top<innerHeight;
    var fly=!o.instant&&!rm()&&inView;
    lastFocus=card.querySelector('.im');
    savedY=o.instant?null:scrollY;
    render(card,idx,(R.width&&R.height)?R.width/R.height:1.3333);
    cur=card;
    h.classList.add('so-lock');mainEl.inert=true;hd.inert=true;
    story.inert=false;story.classList.add('is-open');sc.scrollTop=0;
    card.classList.add('story-src');h.classList.add('so-fade');
    var done;
    if(fly){
      var F=img.getBoundingClientRect(),s=R.width/F.width,dx=R.left-F.left,dy=R.top-F.top;
      story.classList.add('flying');sc.style.overflow='hidden';
      story.style.setProperty('--base','.3s');
      bg.animate([{opacity:0},{opacity:1}],{duration:520,easing:'ease-out'});
      done=img.animate([{transformOrigin:'0 0',transform:'translate('+dx+'px,'+dy+'px) scale('+s+')'},{transformOrigin:'0 0',transform:'none'}],{duration:760,easing:EASE}).finished;
    }else{
      var t=rm()?200:420;
      story.style.setProperty('--base','0s');
      bg.animate([{opacity:0},{opacity:1}],{duration:t,easing:'ease-out'});
      done=sc.animate([{opacity:0},{opacity:1}],{duration:t,easing:'ease-out'}).finished;
    }
    reveal();
    var fin=function(){
      story.classList.remove('flying');sc.style.overflow='';
      story.style.setProperty('--base','0s');busy=false;
      var tt=d.getElementById('st-title');if(tt)tt.focus({preventScroll:true});
      if(pendCl){pendCl=false;requestClose()}else sync();
    };
    done.then(fin,fin);
  }

  /* ---------- close: article flies back into its card ---------- */
  async function runClose(card,ph){
    if(rm()){
      h.classList.remove('so-fade');
      await Promise.all([sc.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'}).finished,bg.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'}).finished]);
      if(savedY!=null&&Math.abs(scrollY-savedY)>1)scrollTo({top:savedY,behavior:'instant'});
      return;
    }
    var up=sc.scrollTop>4?toTop(sc,Math.min(560,260+sc.scrollTop*.12)):Promise.resolve();
    await Promise.all([up,wait(300)]);
    if(savedY!=null&&Math.abs(scrollY-savedY)>1)scrollTo({top:savedY,behavior:'instant'});
    await raf2();
    var R=ph.getBoundingClientRect();
    if(R.bottom<0||R.top>innerHeight){scrollTo({top:scrollY+R.top-(innerHeight-R.height)/2,behavior:'instant'});await raf2();R=ph.getBoundingClientRect()}
    var F=img.getBoundingClientRect(),s=R.width/F.width,dx=R.left-F.left,dy=R.top-F.top;
    story.classList.add('flying');h.classList.remove('so-fade');
    bg.animate([{opacity:1},{opacity:0}],{duration:560,delay:140,easing:'ease-in-out',fill:'forwards'});
    await img.animate([{transformOrigin:'0 0',transform:'none'},{transformOrigin:'0 0',transform:'translate('+dx+'px,'+dy+'px) scale('+s+')'}],{duration:700,easing:EASE,fill:'forwards'}).finished;
  }
  function closeStory(){
    if(busy||!cur)return;
    busy=true;pushed=false;
    var card=cur,ph=card.querySelector('.ph');
    if(io){io.disconnect();io=null}
    story.classList.add('leaving');sc.style.overflow='hidden';
    var fin=function(){
      card.classList.remove('story-src');
      story.classList.remove('is-open','leaving','flying');
      [bg,img,sc].forEach(function(e){if(e&&e.getAnimations)e.getAnimations().forEach(function(a){a.cancel()})});
      sc.style.overflow='';sc.scrollTop=0;art.innerHTML='';img=null;
      h.classList.remove('so-lock','so-fade');
      mainEl.inert=false;hd.inert=false;story.inert=true;
      if(lastFocus)lastFocus.focus({preventScroll:true});
      cur=null;busy=false;pendCl=false;savedY=null;
      sync();
    };
    runClose(card,ph).then(fin,fin);
  }
  function requestClose(){
    if(!cur)return;
    if(busy){pendCl=true;return}
    if(pushed){
      pushed=false;
      try{history.back()}catch(e){closeStory();return}
      setTimeout(function(){if(cur&&!busy)closeStory()},400);
    }else{
      try{if(want())history.replaceState(null,'',location.pathname+location.search)}catch(e){}
      closeStory();
    }
  }
  /* keep the open/closed state in step with the URL (browser back / forward) */
  function sync(){
    if(busy)return;
    var w=want();
    if(cur){if(w!==cur.dataset.story){pushed=false;closeStory()}}
    else if(w){var c=cards.filter(function(x){return x.dataset.story===w})[0];if(c)openStory(c,{pushed:true})}
  }

  d.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a');if(!a)return;
    var card=a.closest('.pj[data-story]');if(!card)return;
    if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    if(busy||cur)return;
    try{history.pushState({story:card.dataset.story},'','#story-'+card.dataset.story);pushed=true}catch(x){pushed=false}
    openStory(card);
  });
  story.addEventListener('click',function(e){if(e.target.closest('[data-close]'))requestClose()});
  d.addEventListener('keydown',function(e){
    if(!cur)return;
    if(e.key==='Escape'){e.preventDefault();requestClose();return}
    if(e.key==='Tab'){
      var f=[].slice.call(story.querySelectorAll('button,a[href],[tabindex="0"]'));
      if(!f.length){e.preventDefault();return}
      var first=f[0],last=f[f.length-1];
      if(e.shiftKey&&(d.activeElement===first||d.activeElement===sc||d.activeElement===d.getElementById('st-title'))){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&d.activeElement===last){e.preventDefault();first.focus()}
    }
  });
  addEventListener('popstate',sync);

  /* direct link to a story (e.g. #story-mmsc) opens it with a simple fade */
  var w0=want();
  if(w0){var c0=cards.filter(function(x){return x.dataset.story===w0})[0];if(c0)openStory(c0,{instant:true})}
})();