/* Shared colour settings for Plate Log and Lift Log (same site, so one choice styles both). */
(function(){
  var KEY='fit-theme';
  var COMBOS=[
    {id:'sunset',n:'Sunset',a1:'#ff5a5f',a2:'#ff9f43'},
    {id:'ocean',n:'Ocean',a1:'#2563eb',a2:'#06b6d4'},
    {id:'grape',n:'Grape',a1:'#7c3aed',a2:'#ec4899'},
    {id:'forest',n:'Forest',a1:'#059669',a2:'#84cc16'},
    {id:'lava',n:'Lava',a1:'#dc2626',a2:'#f59e0b'},
    {id:'midnight',n:'Midnight',a1:'#6d5dfc',a2:'#3b9bff'},
    {id:'candy',n:'Candy',a1:'#f43f5e',a2:'#a855f7'},
    {id:'steel',n:'Steel',a1:'#334155',a2:'#64748b'}
  ];
  function load(){try{return JSON.parse(localStorage.getItem(KEY)||'null')||{}}catch(e){return {}}}
  function save(t){try{localStorage.setItem(KEY,JSON.stringify(t))}catch(e){}}
  function apply(t){var r=document.documentElement;
    if(t.a1){r.style.setProperty('--a1',t.a1);r.style.setProperty('--a2',t.a2||t.a1)}else{r.style.removeProperty('--a1');r.style.removeProperty('--a2')}
    if(t.mode==='light'||t.mode==='dark')r.setAttribute('data-theme',t.mode);else r.removeAttribute('data-theme');
    var m=document.querySelectorAll('meta[name=theme-color]');if(t.mode==='dark')m.forEach(function(x){x.content='#0d1330'});else if(t.mode==='light')m.forEach(function(x){x.content='#f5f7ff'})}
  var cur=load();apply(cur);
  var css='.thm{display:grid;gap:10px}.thm-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}'+
    '.thm-c{min-height:64px;border-radius:14px;border:2px solid transparent;color:#fff;font:600 13px Inter,system-ui,sans-serif;display:flex;align-items:flex-end;padding:8px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.12)}'+
    '.thm-c[aria-pressed=true]{border-color:var(--ink);outline:2px solid var(--card);outline-offset:-4px}'+
    '.thm-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.thm-row label{margin:0;font-size:14px;color:var(--mute);display:flex;align-items:center;gap:8px}'+
    '.thm-row input[type=color]{width:52px;height:44px;padding:2px;border-radius:12px;min-height:0}'+
    '.thm-m{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.thm-m button{background:var(--card);border:1px solid var(--line);border-radius:12px;font-weight:600}'+
    '.thm-m button[aria-pressed=true]{background:linear-gradient(135deg,var(--a1),var(--a2));color:#fff;border-color:transparent}';
  var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
  function mount(el){if(!el)return;
    function draw(){var t=load();
      el.innerHTML='<div class="thm"><div class="thm-g">'+COMBOS.map(function(c){return '<button type="button" class="thm-c" data-c="'+c.id+'" aria-pressed="'+(t.a1===c.a1&&t.a2===c.a2)+'" style="background:linear-gradient(135deg,'+c.a1+','+c.a2+')">'+c.n+'</button>'}).join('')+'</div>'+
        '<div class="thm-row"><label>Custom <input type="color" id="thmA" value="'+(t.a1||getComputedStyle(document.documentElement).getPropertyValue('--a1').trim()||'#ff5a5f')+'" aria-label="First colour"></label><input type="color" id="thmB" value="'+(t.a2||getComputedStyle(document.documentElement).getPropertyValue('--a2').trim()||'#ff9f43')+'" aria-label="Second colour"><button type="button" class="sec" id="thmReset">App default</button></div>'+
        '<div class="thm-m">'+[['auto','Auto'],['light','Light'],['dark','Dark']].map(function(m){return '<button type="button" data-m="'+m[0]+'" aria-pressed="'+((t.mode||'auto')===m[0])+'">'+m[1]+'</button>'}).join('')+'</div></div>';
      el.querySelector('#thmA').oninput=el.querySelector('#thmB').oninput=function(){var t=load();t.a1=el.querySelector('#thmA').value;t.a2=el.querySelector('#thmB').value;save(t);apply(t);el.querySelectorAll('.thm-c').forEach(function(b){b.setAttribute('aria-pressed','false')})};
      el.querySelector('#thmReset').onclick=function(){var t=load();delete t.a1;delete t.a2;save(t);apply(t);draw()};
    }
    el.addEventListener('click',function(e){var b=e.target.closest('[data-c],[data-m]');if(!b)return;var t=load();
      if(b.dataset.c){var c=COMBOS.filter(function(x){return x.id===b.dataset.c})[0];t.a1=c.a1;t.a2=c.a2}else t.mode=b.dataset.m;save(t);apply(t);draw()});
    draw()}
  window.addEventListener('storage',function(e){if(e.key===KEY)apply(load())});
  window.FitTheme={mount:mount,apply:apply};
})();
