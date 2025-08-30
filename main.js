
document.addEventListener('DOMContentLoaded', ()=>{
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('mainNav');
  if(btn) btn.addEventListener('click', ()=> nav.classList.toggle('open'));

  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('fade-up'); obs.unobserve(e.target); } });
  }, {threshold:0.12});
  document.querySelectorAll('.section, .card, .banner-card, .profile-img').forEach(el=>obs.observe(el));
});
