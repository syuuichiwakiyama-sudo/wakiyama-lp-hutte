
document.querySelectorAll('section').forEach(el=>{
 el.style.opacity=0;
 const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.style.opacity=1;e.target.style.transition='1s';}})
 });
 io.observe(el);
});
