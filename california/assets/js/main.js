(function(){
  var toggle=document.querySelector('.nav-toggle'),nav=document.querySelector('.main-nav');
  if(toggle&&nav){toggle.addEventListener('click',function(){nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open'));});}
  var top=document.querySelector('.to-top');
  window.addEventListener('scroll',function(){if(top)top.classList.toggle('show',window.scrollY>600);},{passive:true});
  if(top)top.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});});
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.12});
    els.forEach(function(el){io.observe(el);});
  }else{els.forEach(function(el){el.classList.add('in');});}
  // count-up stats
  document.querySelectorAll('[data-count]').forEach(function(el){
    var end=parseInt(el.getAttribute('data-count'),10),suf=el.getAttribute('data-suffix')||'',done=false;
    var run=function(){if(done)return;done=true;var t0=null;var step=function(t){if(!t0)t0=t;var p=Math.min((t-t0)/1600,1);el.textContent=Math.floor(end*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(step);};requestAnimationFrame(step);};
    if('IntersectionObserver' in window){new IntersectionObserver(function(en,o){if(en[0].isIntersecting){run();o.disconnect();}}).observe(el);}else run();
  });
  // demo form handler (replace with WordPress form block after import)
  document.querySelectorAll('form[data-demo]').forEach(function(f){
    f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('button');if(b){b.textContent='Thank you! We will call you shortly.';b.disabled=true;}});
  });
})();
