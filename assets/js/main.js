
document.addEventListener('DOMContentLoaded',()=>{
 const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('nav');
 if(toggle&&nav)toggle.addEventListener('click',()=>{let open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
 document.querySelectorAll('.has-dropdown > a').forEach(a=>a.addEventListener('click',e=>{
  if(matchMedia('(max-width:850px)').matches){e.preventDefault();a.parentElement.classList.toggle('open');}
 }));
 const path=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('nav a').forEach(a=>{if(a.getAttribute('href')===path)a.classList.add('active')});
});
