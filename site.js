(function(){var h=document.querySelector('header.site'),t=document.querySelector('.navtoggle'),d=document.querySelector('.hasdrop');
if(t){t.addEventListener('click',function(){var o=h.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});}
if(d){var b=d.querySelector('button');b.addEventListener('click',function(){var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){d.classList.remove('open');b.setAttribute('aria-expanded','false');}});}})();
