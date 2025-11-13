
(function(){
  const els = document.querySelectorAll('.fade-up');
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); e.target.style.willChange='auto'; } });
  }, {threshold:.12});
  els.forEach(el=>io.observe(el));
})();
function go(href){ location.href = href; }
