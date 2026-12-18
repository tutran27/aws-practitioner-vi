/* ===== Lõi ứng dụng: trạng thái, điều hướng, tìm kiếm ===== */
(function(){
'use strict';
var KEY = 'awsx.clf.v1';
var DEF = { done:{}, cards:{}, qa:{}, wrong:[], exams:[], theme:null, seen:{} };

var S;
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e){ S = {}; }
Object.keys(DEF).forEach(function(k){ if(S[k] === undefined) S[k] = (typeof DEF[k]==='object' && DEF[k]!==null) ? (Array.isArray(DEF[k])?[]:{}) : DEF[k]; });
AWSX.S = S;
AWSX.save = function(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} };

/* ---------- helpers ---------- */
var U = AWSX.U = {
  esc: function(s){ return String(s==null?'':s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); },
  plain: function(s){ return String(s==null?'':s).replace(/<[^>]*>/g,''); },
  pct: function(a,b){ return b ? Math.round(a/b*100) : 0; },
  $: function(sel, root){ return (root||document).querySelector(sel); },
  $$: function(sel, root){ return Array.prototype.slice.call((root||document).querySelectorAll(sel)); },
  shuffle: function(arr){ var a = arr.slice(), i, j, t;
    for(i=a.length-1;i>0;i--){ j = Math.floor(Math.random()*(i+1)); t=a[i]; a[i]=a[j]; a[j]=t; } return a; },
  date: function(ts){ var d = new Date(ts);
    return ('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2)+' '+('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2); },
  toast: function(msg){ var t = U.$('#toast'); if(!t) return; t.textContent = msg; t.classList.add('on');
    clearTimeout(U._tt); U._tt = setTimeout(function(){ t.classList.remove('on'); }, 2200); },
  dial: function(value, max, pass){
    var r = 68, c = 2*Math.PI*r, frac = Math.max(0, Math.min(1, (value-100)/(max-100)));
    var ok = value >= pass;
    return '<div class="dial"><svg viewBox="0 0 170 170" aria-hidden="true">'+
      '<circle cx="85" cy="85" r="'+r+'" fill="none" stroke="var(--surface-3)" stroke-width="11"/>'+
      '<circle cx="85" cy="85" r="'+r+'" fill="none" stroke="'+(ok?'var(--good)':'var(--bad)')+'" stroke-width="11" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+(c*(1-frac))+'"/>'+
      '</svg><div class="mid"><b style="color:'+(ok?'var(--good)':'var(--bad)')+'">'+value+'</b><span>'+(ok?'ĐẠT':'CHƯA ĐẠT')+'</span></div></div>';
  }
};

/* ---------- progress ---------- */
var P = AWSX.P = {
  lessonDone: function(id){ return !!S.done[id]; },
  toggleLesson: function(id){ if(S.done[id]) delete S.done[id]; else S.done[id] = Date.now(); AWSX.save(); },
  modStat: function(mod){ var ls = AWSX.modLessons(mod);
    return { done: ls.filter(function(l){ return S.done[l.id]; }).length, total: ls.length }; },
  allStat: function(){ return { done: Object.keys(S.done).length, total: AWSX.order.length }; },
  cardBox: function(id){ return S.cards[id] || 0; },
  setCardBox: function(id, b){ S.cards[id] = Math.max(0, Math.min(3, b)); AWSX.save(); },
  cardStat: function(mod){ var cs = AWSX.cards.filter(function(c){ return !mod || c.m===mod; });
    return { mastered: cs.filter(function(c){ return (S.cards[c.i]||0) >= 3; }).length, total: cs.length }; },
  logAnswer: function(q, ok){
    var r = S.qa[q.i] || {ok:0,no:0}; if(ok) r.ok++; else r.no++; S.qa[q.i] = r;
    var w = S.wrong.indexOf(q.i);
    if(!ok){ if(w < 0) S.wrong.push(q.i); }
    else if(w >= 0) S.wrong.splice(w,1);
    AWSX.save();
  },
  domainStat: function(d){
    var qs = AWSX.questions.filter(function(q){ return q.d===d; });
    var ok=0, tried=0;
    qs.forEach(function(q){ var r=S.qa[q.i]; if(r && (r.ok+r.no)){ tried++; if(r.ok>0 && S.wrong.indexOf(q.i)<0) ok++; } });
    return { ok:ok, tried:tried, total:qs.length };
  },
  wrongQs: function(){ return S.wrong.map(function(i){ return AWSX.questions.filter(function(q){return q.i===i;})[0]; }).filter(Boolean); },
  reset: function(){ Object.keys(DEF).forEach(function(k){ S[k] = Array.isArray(DEF[k]) ? [] : (typeof DEF[k]==='object'&&DEF[k]!==null?{}:DEF[k]); }); AWSX.save(); }
};

/* ---------- routing ---------- */
AWSX.routes = {};
AWSX.route = function(name, fn){ AWSX.routes[name] = fn; };
var view = null, crumbEl = null;

AWSX.render = function(html, crumb){
  view.innerHTML = html;
  crumb = crumb || '<b>Tổng quan</b>';
  crumb = crumb.replace(/^([\s\S]*?)(<b>)/, function(_, pre, b){ return pre ? '<span class="cup">'+pre+'</span>'+b : b; });
  crumbEl.innerHTML = crumb;
  view.scrollIntoView ? window.scrollTo(0,0) : null;
};

function parseHash(){
  var h = (location.hash || '').replace(/^#/, '');
  if(!h) return { name:'tong-quan', arg:'' };
  var m = h.match(/^(bai|mod|flashcard|quiz)-(.+)$/);
  if(m) return { name:m[1], arg:m[2] };
  return { name:h, arg:'' };
}

function dispatch(){
  document.onkeydown = null;
  var r = parseHash();
  var fn = AWSX.routes[r.name] || AWSX.routes['tong-quan'];
  try { fn(r.arg); }
  catch(e){ AWSX.render('<div class="page"><div class="empty">Không mở được trang này. '+U.esc(e.message)+'</div></div>'); }
  buildNav();
  var sb = U.$('#sidebar'); if(sb) sb.classList.remove('open');
  var sc = U.$('#scrim'); if(sc) sc.hidden = true;
}

/* ---------- sidebar ---------- */
var TOP = [
  ['tong-quan','Tổng quan','M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z'],
  ['lo-trinh','Lộ trình học','M3 5h14M3 10h14M3 15h9'],
  ['flashcard','Flashcard','M2 6a2 2 0 012-2h9a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2z'],
  ['luyen-de','Luyện đề','M5 3h10v14l-5-3-5 3z'],
  ['thi-thu','Thi thử','M10 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L2.2 7.7l5.4-.8z'],
  ['cong-cu','Công cụ','M8 2l1.5 3.5L13 7l-3.5 1.5L8 12 6.5 8.5 3 7l3.5-1.5zM14 11l.9 2.1 2.1.9-2.1.9L14 17l-.9-2.1-2.1-.9 2.1-.9z'],
  ['tu-dien','Từ điển dịch vụ','M4 3h8a2 2 0 012 2v12H6a2 2 0 01-2-2z']
];

function buildNav(){
  var cur = parseHash(), html = '';
  html += '<div style="display:flex;flex-direction:column;gap:2px">';
  TOP.forEach(function(t){
    var on = (cur.name===t[0]) || (cur.name==='bai' && t[0]==='lo-trinh') || (cur.name==='mod' && t[0]==='lo-trinh')
      || (cur.name==='quiz' && t[0]==='luyen-de') || (cur.name==='flashcard' && t[0]==='flashcard') || (cur.name==='so-cau-sai' && t[0]==='luyen-de');
    html += '<a class="nav-a'+(on?' active':'')+'" href="#'+t[0]+'">'+
      '<svg class="ic" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+t[2]+'"/></svg>'+
      U.esc(t[1])+'</a>';
  });
  html += '</div>';
  html += '<div class="navsec eyebrow">'+AWSX.modules.length+' module</div><div style="display:flex;flex-direction:column;gap:1px">';
  AWSX.modules.forEach(function(m){
    var st = P.modStat(m.id);
    var cls = st.done===0 ? '' : (st.done>=st.total ? 'done' : 'part');
    var on = (cur.name==='mod' && cur.arg===m.id) || (cur.name==='bai' && AWSX.lessons[cur.arg] && AWSX.lessons[cur.arg].mod===m.id);
    html += '<a class="nav-mod'+(on?' active':'')+'" href="#mod-'+m.id+'"><i>'+m.n+'</i><span>'+U.esc(m.title)+'</span><span class="dot '+cls+'" title="'+st.done+'/'+st.total+' bài"></span></a>';
  });
  html += '</div>';
  U.$('#nav').innerHTML = html;
}

/* ---------- command palette ---------- */
var palIdx = null, palSel = 0, palItems = [];
function buildIndex(){
  if(palIdx) return palIdx;
  palIdx = [];
  AWSX.order.forEach(function(id){
    var l = AWSX.lessons[id], m = AWSX.module(l.mod);
    palIdx.push({ t:l.title, c:'Bài học · '+m.n+' '+m.title, h:'#bai-'+l.id, k:(l.title+' '+l.sub+' '+U.plain(l.body).slice(0,1600)).toLowerCase() });
  });
  AWSX.glossary.forEach(function(g){
    palIdx.push({ t:g.n, c:'Dịch vụ · '+g.c, h:'#tu-dien', k:(g.n+' '+g.d+' '+g.t).toLowerCase() });
  });
  AWSX.modules.forEach(function(m){
    palIdx.push({ t:m.title, c:'Module '+m.n, h:'#mod-'+m.id, k:(m.title+' '+m.blurb).toLowerCase() });
  });
  return palIdx;
}
function palSearch(q){
  q = q.trim().toLowerCase();
  var res = U.$('#palRes');
  if(q.length < 2){ palItems = []; res.innerHTML = '<div class="palempty">Gõ ít nhất 2 ký tự để tìm trong '+AWSX.order.length+' bài học và '+AWSX.glossary.length+' dịch vụ.</div>'; return; }
  var terms = q.split(/\s+/);
  var hits = buildIndex().map(function(it){
    var sc = 0, tl = it.t.toLowerCase();
    terms.forEach(function(tm){
      if(tl.indexOf(tm) === 0) sc += 14;
      else if(tl.indexOf(tm) >= 0) sc += 9;
      else if(it.k.indexOf(tm) >= 0) sc += 2;
      else sc -= 20;
    });
    return { it:it, sc:sc };
  }).filter(function(x){ return x.sc > 0; }).sort(function(a,b){ return b.sc - a.sc; }).slice(0, 24);
  palItems = hits.map(function(x){ return x.it; });
  palSel = 0;
  if(!palItems.length){ res.innerHTML = '<div class="palempty">Không tìm thấy gì khớp với “'+U.esc(q)+'”.</div>'; return; }
  res.innerHTML = palItems.map(function(it,i){
    return '<a class="palr'+(i===0?' on':'')+'" href="'+it.h+'" data-i="'+i+'"><span class="eyebrow">'+(i+1)+'</span><span><span class="t">'+U.esc(it.t)+'</span><span class="c">'+U.esc(it.c)+'</span></span></a>';
  }).join('');
}
function palOpen(){
  var o = U.$('#pal'); o.hidden = false;
  var inp = U.$('#palIn'); inp.value = ''; palSearch(''); inp.focus();
}
function palClose(){ U.$('#pal').hidden = true; }
function palMove(d){
  if(!palItems.length) return;
  palSel = (palSel + d + palItems.length) % palItems.length;
  U.$$('.palr').forEach(function(a,i){ a.classList.toggle('on', i===palSel); });
  var on = U.$('.palr.on'); if(on && on.scrollIntoView) on.scrollIntoView({block:'nearest'});
}

/* ---------- theme ---------- */
function applyTheme(){
  var t = S.theme;
  if(t) document.documentElement.setAttribute('data-theme', t);
  else document.documentElement.removeAttribute('data-theme');
  var dark = t === 'dark' || (!t && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  var b = U.$('#themeBtn'); if(b) b.textContent = dark ? 'Nền sáng' : 'Nền tối';
}

/* ---------- init ---------- */
function init(){
  view = U.$('#view'); crumbEl = U.$('#crumb');
  applyTheme();

  U.$('#themeBtn').addEventListener('click', function(){
    var dark = document.documentElement.getAttribute('data-theme') === 'dark' ||
      (!document.documentElement.getAttribute('data-theme') && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    S.theme = dark ? 'light' : 'dark'; AWSX.save(); applyTheme();
  });
  U.$('#resetBtn').addEventListener('click', function(){
    if(view.querySelector('#confirmReset')){ P.reset(); U.toast('Đã xoá toàn bộ tiến độ'); dispatch(); return; }
    U.toast('Bấm lần nữa để xoá tiến độ — không thể hoàn tác');
    var mark = document.createElement('span'); mark.id = 'confirmReset'; mark.className='sr'; mark.textContent='x'; view.appendChild(mark);
    setTimeout(function(){ if(mark.parentNode) mark.parentNode.removeChild(mark); }, 4000);
  });
  U.$('#menuBtn').addEventListener('click', function(){
    U.$('#sidebar').classList.toggle('open'); U.$('#scrim').hidden = !U.$('#sidebar').classList.contains('open');
  });
  U.$('#scrim').addEventListener('click', function(){ U.$('#sidebar').classList.remove('open'); this.hidden = true; });

  U.$('#searchBtn').addEventListener('click', palOpen);
  U.$('#palIn').addEventListener('input', function(){ palSearch(this.value); });
  U.$('#pal').addEventListener('click', function(e){ if(e.target === this) palClose(); });
  U.$('#palRes').addEventListener('click', palClose);
  document.addEventListener('keydown', function(e){
    if((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')){ e.preventDefault(); palOpen(); return; }
    if(U.$('#pal').hidden) return;
    if(e.key === 'Escape') palClose();
    else if(e.key === 'ArrowDown'){ e.preventDefault(); palMove(1); }
    else if(e.key === 'ArrowUp'){ e.preventDefault(); palMove(-1); }
    else if(e.key === 'Enter'){ var a = U.$('.palr.on'); if(a){ location.hash = a.getAttribute('href'); palClose(); } }
  });

  window.addEventListener('hashchange', dispatch);
  dispatch();
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
