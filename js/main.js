(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  $('#yr').textContent=new Date().getFullYear();

  // nav
  var nav=$('#nav'),burger=$('#burger'),links=$('#links');
  addEventListener('scroll',function(){nav.classList.toggle('s',scrollY>10)},{passive:true});
  burger.onclick=function(){var o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
  $$('a',links).forEach(function(a){a.onclick=function(){links.classList.remove('open');burger.setAttribute('aria-expanded',false)}});

  // build work section
  function card(p,cls){
    var b=document.createElement('button');
    b.className='card '+cls;b.dataset.cat=p.cat;b.dataset.title=p.title;b.type='button';
    b.setAttribute('aria-label','Play '+p.title);
    var media;
    if(p.drive){b.dataset.drive=p.drive;b.classList.add('dv');media='<img loading="lazy" alt="" src="'+p.poster+'" onerror="this.remove()"><span class="dvl">Watch</span>'}
    else{b.dataset.src=p.src;media='<video muted loop playsinline preload="none" poster="'+p.poster+'" data-src="'+p.src+'"></video>'}
    b.innerHTML=media+'<span class="play"></span><span class="cap"><em>'+p.label+'</em>'+p.title+'</span>';
    return b;
  }
  $('#featured').appendChild(card(FEATURED,'wide'));
  var gal=$('#gallery');
  PROJECTS.forEach(function(p){gal.appendChild(card(p,p.v?'v':'h'))});
  var fl=$('#filters');
  CATS.forEach(function(c,i){var b=document.createElement('button');b.textContent=c[1];b.dataset.f=c[0];if(!i)b.className='on';fl.appendChild(b)});
  var fc=$('[data-featured-count]');if(fc)fc.dataset.count=PROJECTS.length+1;

  // reveal + counters
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
    $$('[data-count]',e.target).forEach(count);
  })},{threshold:.1});
  $$('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
  function count(el){if(el.done)return;el.done=1;var n=+el.dataset.count,p=el.hasAttribute('data-plus')?'+':'',t=0;
    var id=setInterval(function(){t++;el.textContent=Math.round(n*t/30)+p;if(t>=30)clearInterval(id)},35)}

  // hover previews (local videos)
  var cards=$$('.card');
  cards.forEach(function(card){
    var v=$('video',card);
    if(v){
      card.addEventListener('mouseenter',function(){if(!v.src)v.src=v.dataset.src;var p=v.play();if(p&&p.catch)p.catch(function(){})});
      card.addEventListener('mouseleave',function(){v.pause();v.currentTime=0});
    }
    card.addEventListener('click',function(){openLb(card)});
  });

  // lightbox
  var lb=$('#lb'),lbv=$('#lbv'),lbf=$('#lbf'),lbt=$('#lbt');
  function openLb(c){
    cards.forEach(function(x){var v=$('video',x);if(v)v.pause()});
    if(c.dataset.drive){lbv.style.display='none';lbf.style.display='block';lbf.src='https://drive.google.com/file/d/'+c.dataset.drive+'/preview'}
    else{lbf.style.display='none';lbv.style.display='block';lbv.src=c.dataset.src;lbv.play().catch(function(){})}
    lbt.textContent=c.dataset.title;lb.classList.add('on');lb.setAttribute('aria-hidden','false');
  }
  function closeLb(){lb.classList.remove('on');lb.setAttribute('aria-hidden','true');lbv.pause();lbv.removeAttribute('src');lbv.load();lbf.removeAttribute('src')}
  $('#lbx').onclick=closeLb;lb.onclick=function(e){if(e.target===lb||e.target.classList.contains('lb-in'))closeLb()};
  addEventListener('keydown',function(e){if(e.key==='Escape')closeLb()});

  // filters
  fl.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    $$('button',fl).forEach(function(x){x.classList.remove('on')});b.classList.add('on');
    var f=b.dataset.f;$$('#gallery .card').forEach(function(c){
      c.classList.toggle('hide',f!=='all'&&c.dataset.cat!==f);
      c.style.animation='none';c.offsetHeight;c.style.animation='';
    });
  });
})();
