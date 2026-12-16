// Legal, support and account pages: language and the language menu.
// Language: ?lang=de|en forces it, else the last choice (shared with the landing page, key "sm-lang"),
// else the browser language. Only a click on a language saves the choice, as on the landing page.
(function(){
  var root=document.documentElement,body=document.body;
  var btn=document.getElementById('lang-btn'),list=document.getElementById('lang-list');
  function setLang(l){
    var en=l==='en';
    body.classList.remove('show-de','show-en');
    body.classList.add('show-'+l);
    root.lang=l;
    document.querySelectorAll('[data-en]').forEach(function(el){
      if(el.dataset.de===undefined)el.dataset.de=el.innerHTML;
      el.innerHTML=en?el.dataset.en:el.dataset.de;
    });
    document.querySelectorAll('[data-en-label]').forEach(function(el){
      if(el.dataset.deLabel===undefined)el.dataset.deLabel=el.getAttribute('aria-label');
      el.setAttribute('aria-label',en?el.dataset.enLabel:el.dataset.deLabel);
    });
    if(root.dataset.titleEn){
      if(root.dataset.titleDe===undefined)root.dataset.titleDe=document.title;
      document.title=en?root.dataset.titleEn:root.dataset.titleDe;
    }
    document.querySelectorAll('[data-cur]').forEach(function(el){el.textContent=l.toUpperCase();});
    document.querySelectorAll('button[data-lang]').forEach(function(b){b.setAttribute('aria-current',b.dataset.lang===l?'true':'false');});
  }
  function menu(open){if(!list)return;list.hidden=!open;btn.setAttribute('aria-expanded',open);}
  var q=/[?&]lang=(de|en)\b/.exec(location.search),saved=null;
  try{saved=localStorage.getItem('sm-lang');}catch(e){}
  setLang(q?q[1]:(saved==='de'||saved==='en'?saved:(/^de\b/i.test(navigator.language||'de')?'de':'en')));
  if(btn)btn.addEventListener('click',function(e){e.stopPropagation();menu(list.hidden);});
  document.addEventListener('click',function(e){if(!e.target.closest('.lang'))menu(false);});
  addEventListener('keydown',function(e){if(e.key==='Escape')menu(false);});
  document.querySelectorAll('button[data-lang]').forEach(function(b){b.addEventListener('click',function(){
    try{localStorage.setItem('sm-lang',b.dataset.lang);}catch(e){}
    setLang(b.dataset.lang);menu(false);
  });});
})();
