/* ===== Các trang: tổng quan, lộ trình, module, bài học, từ điển, flashcard ===== */
(function(){
'use strict';
var U = AWSX.U, P = AWSX.P, S = AWSX.S;

function pill(d){ var dm = AWSX.domains[d]; return '<span class="pill '+dm.cls+'">'+U.esc(dm.name)+'</span>'; }
function meter(a,b,cls){ return '<div class="meter'+(cls?' '+cls:'')+'"><i style="width:'+U.pct(a,b)+'%"></i></div>'; }

/* ---------------- Tổng quan ---------------- */
AWSX.route('tong-quan', function(){
  var all = P.allStat(), cards = P.cardStat(), ex = AWSX.S.exams, wrong = P.wrongQs();
  var nextId = AWSX.order.filter(function(i){ return !S.done[i]; })[0];
  var next = nextId ? AWSX.lessons[nextId] : null;
  var answered = Object.keys(S.qa).length;
  var best = ex.reduce(function(m,e){ return Math.max(m, e.score); }, 0);

  var h = '<div class="page">';
  h += '<div class="ph"><span class="eyebrow">AWS Certified Cloud Practitioner · CLF-C02</span>'+
       '<h1>Ôn tập có hệ thống, hiểu bản chất trước khi học thuộc</h1>'+
       '<p>Toàn bộ nội dung bám theo 8 buổi slide của khoá học, bổ sung những phần đề CLF-C02 có hỏi mà slide chưa phủ. Mỗi bài đều giải thích <em>vì sao</em> AWS thiết kế như vậy, kèm bẫy thường gặp trong đề.</p></div>';

  /* thẻ số liệu */
  h += '<div class="grid g4" style="margin-bottom:14px">';
  h += '<div class="tile blue"><span class="stripe"></span><span class="k">Bài đã học</span><span class="v">'+all.done+'<span style="font-size:15px;color:var(--ink-3)"> / '+all.total+'</span></span>'+meter(all.done,all.total,'b')+'</div>';
  h += '<div class="tile good"><span class="stripe"></span><span class="k">Flashcard thuộc</span><span class="v">'+cards.mastered+'<span style="font-size:15px;color:var(--ink-3)"> / '+cards.total+'</span></span>'+meter(cards.mastered,cards.total,'g')+'</div>';
  h += '<div class="tile"><span class="stripe"></span><span class="k">Câu đã làm</span><span class="v">'+answered+'<span style="font-size:15px;color:var(--ink-3)"> / '+AWSX.questions.length+'</span></span>'+meter(answered,AWSX.questions.length)+'</div>';
  h += '<div class="tile '+(best>=700?'good':(best?'warn':''))+'"><span class="stripe"></span><span class="k">Điểm thi thử cao nhất</span><span class="v">'+(best||'—')+'</span><span class="s">'+(best?(best>=700?'vượt mốc 700':'cần thêm '+(700-best)+' điểm'):'chưa thi thử lần nào')+'</span></div>';
  h += '</div>';

  /* bước tiếp theo */
  h += '<div class="grid g2" style="margin-bottom:26px">';
  if(next){
    var nm = AWSX.module(next.mod);
    h += '<div class="card pad-lg"><span class="eyebrow">Tiếp tục từ đây</span>'+
      '<h3 style="font-size:17px;margin:7px 0 4px">'+U.esc(next.title)+'</h3>'+
      '<p style="font-size:13.5px;color:var(--ink-2);margin-bottom:12px">'+U.esc(next.sub)+'</p>'+
      '<div class="row"><a class="btn primary" href="#bai-'+next.id+'">Mở bài học</a>'+
      '<span class="pill">'+nm.n+' · '+U.esc(nm.title)+'</span><span class="pill">'+next.mins+' phút</span></div></div>';
  } else {
    h += '<div class="card pad-lg"><span class="eyebrow">Đã học hết</span><h3 style="font-size:17px;margin:7px 0 4px">Bạn đã đi qua cả '+all.total+' bài</h3>'+
      '<p style="font-size:13.5px;color:var(--ink-2);margin-bottom:12px">Giai đoạn này nên dành cho thi thử và sổ câu sai.</p>'+
      '<div class="row"><a class="btn primary" href="#thi-thu">Thi thử 65 câu</a><a class="btn" href="#so-cau-sai">Sổ câu sai</a></div></div>';
  }
  h += '<div class="card pad-lg"><span class="eyebrow">Việc nên làm hôm nay</span><div style="display:flex;flex-direction:column;gap:9px;margin-top:10px">';
  h += '<div class="row" style="gap:8px"><a class="btn sm" href="#flashcard">Ôn flashcard</a><span style="font-size:13px;color:var(--ink-2)">'+(cards.total-cards.mastered)+' thẻ chưa vào hộp cuối</span></div>';
  h += '<div class="row" style="gap:8px"><a class="btn sm" href="#luyen-de">Luyện đề theo chủ đề</a><span style="font-size:13px;color:var(--ink-2)">'+(AWSX.questions.length-answered)+' câu chưa làm</span></div>';
  h += '<div class="row" style="gap:8px"><a class="btn sm'+(wrong.length?'':' ')+'" href="#so-cau-sai">Sổ câu sai</a><span style="font-size:13px;color:var(--ink-2)">'+(wrong.length? wrong.length+' câu đang chờ ôn lại':'chưa có câu nào sai')+'</span></div>';
  h += '</div></div></div>';

  /* mức nắm theo miền */
  h += '<div class="ph" style="margin-bottom:14px"><span class="eyebrow">Mức nắm theo miền kiến thức</span><h2 style="font-size:19px">Bốn miền của đề thi</h2>'+
       '<p style="font-size:13.5px">Một câu được tính là nắm được khi bạn trả lời đúng và không còn nằm trong sổ câu sai.</p></div>';
  h += '<div class="grid g4" style="margin-bottom:26px">';
  ['D1','D2','D3','D4'].forEach(function(d){
    var dm = AWSX.domains[d], st = P.domainStat(d);
    h += '<div class="card"><div class="dhead">'+pill(d)+'<span class="pill" style="flex:0 0 auto">'+dm.weight+'%</span></div>'+
      '<div class="mrow"><span class="lbl" style="font-size:12.5px">Nắm được</span><span class="val">'+st.ok+'/'+st.total+'</span>'+meter(st.ok, st.total, st.ok/st.total>=0.8?'g':(st.ok?'w':''))+'</div>'+
      '<div style="font-size:12px;color:var(--ink-3);margin-top:7px">đã thử '+st.tried+' câu</div>'+
      '<a class="btn sm" style="margin-top:11px" href="#quiz-'+d+'">Luyện miền này</a></div>';
  });
  h += '</div>';

  /* tiến độ module */
  h += '<div class="ph" style="margin-bottom:14px"><span class="eyebrow">Tiến độ '+AWSX.modules.length+' module</span><h2 style="font-size:19px">Lộ trình</h2></div>';
  h += '<div class="grid g3" style="margin-bottom:26px">';
  AWSX.modules.forEach(function(m){
    var st = P.modStat(m.id);
    h += '<a class="card" style="text-decoration:none;color:inherit" href="#mod-'+m.id+'">'+
      '<div class="row" style="justify-content:space-between;margin-bottom:7px"><span class="eyebrow">Module '+m.n+'</span><span class="val mono" style="font-size:11.5px;color:var(--ink-3)">'+st.done+'/'+st.total+'</span></div>'+
      '<div style="font-size:14px;font-weight:600;line-height:1.35;margin-bottom:9px">'+U.esc(m.title)+'</div>'+
      meter(st.done, st.total, st.done>=st.total?'g':'') + '</a>';
  });
  h += '</div>';

  /* lịch sử thi thử */
  if(ex.length){
    h += '<div class="ph" style="margin-bottom:14px"><span class="eyebrow">Lịch sử thi thử</span><h2 style="font-size:19px">'+ex.length+' lần thi</h2></div>';
    h += '<div class="card pad-lg"><div class="bars" style="margin-bottom:12px">';
    ex.slice(-24).forEach(function(e){
      var hgt = Math.max(6, Math.round((e.score-100)/900*100));
      h += '<i class="'+(e.score>=700?'p':'f')+'" style="height:'+hgt+'%" title="'+U.date(e.at)+' — '+e.score+' điểm"></i>';
    });
    h += '</div><div class="row" style="font-size:12.5px;color:var(--ink-3);justify-content:space-between">'+
      '<span>lần thi cũ nhất</span><span class="mono">mốc đạt 700 · cao nhất '+best+'</span><span>mới nhất</span></div></div>';
  }
  h += '</div>';
  AWSX.render(h, '<b>Tổng quan</b>');
});

/* ---------------- Lộ trình ---------------- */
AWSX.route('lo-trinh', function(){
  var all = P.allStat();
  var h = '<div class="page"><div class="ph"><span class="eyebrow">'+AWSX.modules.length+' module · '+AWSX.order.length+' bài · '+AWSX.order.reduce(function(s,i){return s+AWSX.lessons[i].mins;},0)+' phút đọc</span>'+
    '<h1>Lộ trình học</h1><p>Thứ tự dưới đây đi từ khái niệm nền tới dịch vụ cụ thể. Nếu đang gấp, ưu tiên module 04 và 06–09 vì chúng phủ 64% đề thi.</p></div>';
  h += '<div class="card pad-lg" style="margin-bottom:22px"><div class="mrow"><span class="lbl">Toàn bộ chương trình</span><span class="val">'+all.done+'/'+all.total+' bài · '+U.pct(all.done,all.total)+'%</span>'+meter(all.done,all.total,'b')+'</div></div>';
  h += '<div class="grid" style="gap:12px">';
  AWSX.modules.forEach(function(m){
    var st = P.modStat(m.id), ls = AWSX.modLessons(m.id);
    var mins = ls.reduce(function(s,l){ return s+l.mins; }, 0);
    h += '<a class="modcard" href="#mod-'+m.id+'"><span class="idx">'+m.n+'</span>'+
      '<span><h3>'+U.esc(m.title)+'</h3><p>'+U.esc(m.blurb)+'</p>'+
      '<span class="meta">'+pill(m.domain)+'<span class="pill">Slide '+U.esc(m.src)+'</span><span class="pill">'+ls.length+' bài · '+mins+' phút</span></span></span>'+
      '<span class="right"><span class="pill'+(st.done>=st.total && st.total?' on':'')+'">'+st.done+'/'+st.total+'</span>'+meter(st.done,st.total,st.done>=st.total?'g':'')+'</span></a>';
  });
  h += '</div></div>';
  AWSX.render(h, '<b>Lộ trình học</b>');
});

/* ---------------- Module ---------------- */
AWSX.route('mod', function(id){
  var m = AWSX.module(id);
  if(!m) return AWSX.routes['lo-trinh']();
  var ls = AWSX.modLessons(id), st = P.modStat(id), cs = P.cardStat(id);
  var qn = AWSX.questions.filter(function(q){ return q.m===id; }).length;
  var h = '<div class="page"><div class="ph"><span class="eyebrow">Module '+m.n+' · theo slide '+U.esc(m.src)+'</span>'+
    '<h1>'+U.esc(m.title)+'</h1><p>'+U.esc(m.blurb)+'</p>'+
    '<div class="row" style="margin-top:4px">'+pill(m.domain)+'<span class="pill">'+ls.length+' bài</span><span class="pill">'+cs.total+' flashcard</span><span class="pill">'+qn+' câu hỏi</span></div></div>';
  h += '<div class="grid g3" style="margin-bottom:22px">';
  h += '<div class="card"><div class="mrow"><span class="lbl">Bài đã học</span><span class="val">'+st.done+'/'+st.total+'</span>'+meter(st.done,st.total,'b')+'</div></div>';
  h += '<div class="card"><div class="mrow"><span class="lbl">Flashcard thuộc</span><span class="val">'+cs.mastered+'/'+cs.total+'</span>'+meter(cs.mastered,cs.total,'g')+'</div>'+
       '<a class="btn sm" style="margin-top:11px" href="#flashcard-'+id+'">Ôn flashcard</a></div>';
  h += '<div class="card"><span class="eyebrow">Kiểm tra lại</span><p style="font-size:13px;color:var(--ink-2);margin:6px 0 11px">'+qn+' câu hỏi của riêng module này, có giải thích ngay sau mỗi câu.</p>'+
       '<a class="btn sm" href="#quiz-'+id+'">Luyện đề module</a></div>';
  h += '</div>';
  h += '<div class="llist">';
  ls.forEach(function(l){
    var done = P.lessonDone(l.id);
    h += '<a class="litem'+(done?' done':'')+'" href="#bai-'+l.id+'"><span class="chk">✓</span>'+
      '<span><span class="t">'+U.esc(l.title)+'</span><span class="d">'+U.esc(l.sub)+'</span></span>'+
      '<span class="mins">'+l.mins+'′</span></a>';
  });
  h += '</div></div>';
  AWSX.render(h, '<a href="#lo-trinh" style="color:var(--ink-3);text-decoration:none">Lộ trình</a> / <b>'+U.esc(m.title)+'</b>');
});

/* ---------------- Bài học ---------------- */
AWSX.route('bai', function(id){
  var l = AWSX.lessons[id];
  if(!l) return AWSX.routes['lo-trinh']();
  var m = AWSX.module(l.mod), ls = AWSX.modLessons(l.mod);
  var ix = ls.map(function(x){return x.id;}).indexOf(id);
  var prev = ls[ix-1], next = ls[ix+1];
  var done = P.lessonDone(id);

  /* thêm id cho h2 để làm mục lục */
  var n = 0, toc = [];
  var body = l.body.replace(/<h2>([\s\S]*?)<\/h2>/g, function(_, t){
    n++; var hid = 'sec'+n; toc.push({id:hid, t:U.plain(t)});
    return '<h2 id="'+hid+'">'+t+'</h2>';
  });

  var h = '<div class="page"><div class="lesson"><div>';
  h += '<div class="ph" style="margin-bottom:18px"><span class="eyebrow">Module '+m.n+' · bài '+(ix+1)+'/'+ls.length+' · '+l.mins+' phút</span>'+
    '<h1 style="font-size:26px">'+U.esc(l.title)+'</h1><p>'+U.esc(l.sub)+'</p></div>';
  h += '<article class="prose">'+body+'</article>';
  h += '<div class="lessonfoot">';
  h += '<button class="btn '+(done?'':'primary')+'" id="doneBtn">'+(done?'✓ Đã học — bỏ dấu':'Đánh dấu đã học')+'</button>';
  if(prev) h += '<a class="btn" href="#bai-'+prev.id+'">← '+U.esc(prev.title.length>26?prev.title.slice(0,26)+'…':prev.title)+'</a>';
  if(next) h += '<a class="btn" href="#bai-'+next.id+'">'+U.esc(next.title.length>26?next.title.slice(0,26)+'…':next.title)+' →</a>';
  else h += '<a class="btn" href="#quiz-'+l.mod+'">Luyện đề module '+m.n+' →</a>';
  h += '</div></div>';

  /* rail */
  h += '<aside class="rail">';
  if(toc.length){
    h += '<div><h4>Trong bài này</h4><nav class="toc">';
    toc.forEach(function(t){ h += '<a href="#'+t.id+'" data-sec="'+t.id+'">'+U.esc(t.t)+'</a>'; });
    h += '</nav></div>';
  }
  h += '<div class="railbox"><h4>Bài trong module</h4><div style="display:flex;flex-direction:column;gap:4px">';
  ls.forEach(function(x,i){
    var on = x.id===id;
    h += '<a href="#bai-'+x.id+'" style="text-decoration:none;font-size:12.8px;line-height:1.4;color:'+(on?'var(--accent)':'var(--ink-2)')+';font-weight:'+(on?'600':'400')+'">'+
      '<span class="mono" style="color:var(--ink-3);font-size:11px">'+(i+1)+'.</span> '+U.esc(x.title)+(P.lessonDone(x.id)?' <span style="color:var(--good)">✓</span>':'')+'</a>';
  });
  h += '</div></div>';
  h += '<div class="railbox"><h4>Kiểm tra nhanh</h4><p style="font-size:12.8px;color:var(--ink-2);margin-bottom:10px">Làm vài câu của module này để biết đã hiểu chưa.</p>'+
    '<a class="btn sm" href="#quiz-'+l.mod+'">Luyện đề module</a></div>';
  h += '</aside></div></div>';

  AWSX.render(h, '<a href="#mod-'+m.id+'" style="color:var(--ink-3);text-decoration:none">'+U.esc(m.title)+'</a> / <b>'+U.esc(l.title)+'</b>');

  U.$('#doneBtn').addEventListener('click', function(){
    P.toggleLesson(id);
    U.toast(P.lessonDone(id) ? 'Đã đánh dấu học xong' : 'Đã bỏ dấu');
    AWSX.routes['bai'](id);
  });
  /* đánh dấu mục lục khi cuộn */
  var secs = toc.map(function(t){ return document.getElementById(t.id); }).filter(Boolean);
  if(secs.length && 'IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(!en.isIntersecting) return;
        U.$$('.toc a').forEach(function(a){ a.classList.toggle('on', a.getAttribute('data-sec') === en.target.id); });
      });
    }, { rootMargin:'-80px 0px -70% 0px' });
    secs.forEach(function(s){ io.observe(s); });
  }
});

/* ---------------- Từ điển dịch vụ ---------------- */
AWSX.route('tu-dien', function(){
  var cats = []; AWSX.glossary.forEach(function(g){ if(cats.indexOf(g.c)<0) cats.push(g.c); });
  var h = '<div class="page wide"><div class="ph"><span class="eyebrow">'+AWSX.glossary.length+' dịch vụ và khái niệm</span>'+
    '<h1>Từ điển dịch vụ AWS</h1><p>Mỗi mục có một câu nói nó làm gì, cộng một mẹo nhận diện trong đề thi. Đây là trang nên đọc lại cuối cùng trước khi thi.</p></div>';
  h += '<div class="row" style="margin-bottom:14px"><input type="text" id="glIn" placeholder="Tìm tên dịch vụ hoặc từ khoá…" style="max-width:320px;font-family:var(--f-sans)" autocomplete="off"></div>';
  h += '<div class="filters" id="glF"><button class="fbtn on" data-c="">Tất cả</button>'+
    cats.map(function(c){ return '<button class="fbtn" data-c="'+U.esc(c)+'">'+U.esc(c)+'</button>'; }).join('')+'</div>';
  h += '<div class="gl" id="glList"></div></div>';
  AWSX.render(h, '<b>Từ điển dịch vụ</b>');

  var cat = '', q = '';
  function paint(){
    var ql = q.trim().toLowerCase();
    var items = AWSX.glossary.filter(function(g){
      if(cat && g.c !== cat) return false;
      if(!ql) return true;
      return (g.n+' '+g.d+' '+g.t+' '+g.c).toLowerCase().indexOf(ql) >= 0;
    });
    var box = U.$('#glList');
    if(!items.length){ box.innerHTML = '<div class="empty">Không có mục nào khớp.</div>'; return; }
    box.innerHTML = items.map(function(g){
      return '<div class="glc"><div class="nm">'+U.esc(g.n)+' <span class="pill">'+U.esc(g.c)+'</span></div>'+
        '<div class="ds">'+U.esc(g.d)+'</div>'+
        (g.t ? '<div class="tp"><span>Mẹo thi</span><span>'+U.esc(g.t)+'</span></div>' : '')+'</div>';
    }).join('');
  }
  U.$('#glIn').addEventListener('input', function(){ q = this.value; paint(); });
  U.$('#glF').addEventListener('click', function(e){
    var b = e.target.closest('.fbtn'); if(!b) return;
    cat = b.getAttribute('data-c');
    U.$$('.fbtn', this).forEach(function(x){ x.classList.toggle('on', x===b); });
    paint();
  });
  paint();
});

/* ---------------- Flashcard ---------------- */
AWSX.route('flashcard', function(mod){
  if(!mod){
    var h = '<div class="page"><div class="ph"><span class="eyebrow">'+AWSX.cards.length+' thẻ · hệ thống Leitner ba hộp</span>'+
      '<h1>Flashcard</h1><p>Thẻ bạn trả lời được sẽ lên hộp cao hơn và xuất hiện thưa dần; thẻ trả lời sai quay về hộp đầu. Mục tiêu là đưa trên 80% thẻ của mỗi module lên hộp cuối.</p></div>';
    var cs = P.cardStat();
    h += '<div class="card pad-lg" style="margin-bottom:20px"><div class="mrow"><span class="lbl">Toàn bộ bộ thẻ</span><span class="val">'+cs.mastered+'/'+cs.total+' thẻ ở hộp cuối</span>'+meter(cs.mastered,cs.total,'g')+'</div>'+
      '<div class="row" style="margin-top:14px"><a class="btn primary" href="#flashcard-all">Ôn trộn toàn bộ</a><a class="btn" href="#flashcard-weak">Chỉ thẻ chưa thuộc</a></div></div>';
    h += '<div class="grid g3">';
    AWSX.modules.forEach(function(m){
      var st = P.cardStat(m.id);
      if(!st.total) return;
      h += '<a class="card" style="text-decoration:none;color:inherit" href="#flashcard-'+m.id+'">'+
        '<div class="row" style="justify-content:space-between;margin-bottom:7px"><span class="eyebrow">Module '+m.n+'</span><span class="mono" style="font-size:11.5px;color:var(--ink-3)">'+st.mastered+'/'+st.total+'</span></div>'+
        '<div style="font-size:14px;font-weight:600;line-height:1.35;margin-bottom:9px">'+U.esc(m.title)+'</div>'+meter(st.mastered,st.total,'g')+'</a>';
    });
    h += '</div></div>';
    AWSX.render(h, '<b>Flashcard</b>');
    return;
  }

  var deck;
  if(mod === 'all') deck = AWSX.cards.slice();
  else if(mod === 'weak') deck = AWSX.cards.filter(function(c){ return P.cardBox(c.i) < 3; });
  else deck = AWSX.cards.filter(function(c){ return c.m === mod; });
  if(!deck.length){
    AWSX.render('<div class="page"><div class="empty">Không còn thẻ nào trong nhóm này. <a href="#flashcard">Quay lại</a></div></div>', '<b>Flashcard</b>');
    return;
  }
  /* xếp theo hộp: hộp thấp lên trước, rồi trộn trong từng hộp */
  var g = [[],[],[],[]];
  deck.forEach(function(c){ g[P.cardBox(c.i)].push(c); });
  deck = U.shuffle(g[0]).concat(U.shuffle(g[1]), U.shuffle(g[2]), U.shuffle(g[3]));

  var i = 0, flipped = false;
  var label = mod==='all' ? 'Toàn bộ' : (mod==='weak' ? 'Thẻ chưa thuộc' : (AWSX.module(mod)||{}).title);

  function paint(){
    var c = deck[i], box = P.cardBox(c.i);
    var h = '<div class="page"><div class="ph" style="margin-bottom:18px"><span class="eyebrow">Flashcard · '+U.esc(label)+'</span>'+
      '<div class="row" style="justify-content:space-between"><h1 style="font-size:21px">Thẻ '+(i+1)+' / '+deck.length+'</h1>'+
      '<span class="pill'+(box>=3?' on':'')+'">hộp '+(box+1)+' / 4</span></div></div>';
    h += '<div class="fcwrap"><div class="fc'+(flipped?' flip':'')+'" id="fc">'+
      '<div class="fcin">'+
        '<div class="fcface"><div class="top"><span class="eyebrow">Mặt trước</span></div><div class="mid"><div class="q">'+c.q+'</div></div>'+
          '<div style="font-size:12.5px;color:var(--ink-3)">Bấm vào thẻ hoặc nhấn phím cách để xem đáp án</div></div>'+
        '<div class="fcface back"><div class="top"><span class="eyebrow">Đáp án</span></div><div class="mid"><div class="a">'+c.a+'</div></div>'+
          '<div style="font-size:12.5px;color:var(--ink-3)">Phím 1 — chưa thuộc · phím 2 — thuộc rồi</div></div>'+
      '</div></div>';
    h += '<div class="row" style="justify-content:center;gap:10px">'+
      '<button class="btn" id="no">Chưa thuộc</button>'+
      '<button class="btn primary" id="ok">Thuộc rồi</button>'+
      '<button class="btn ghost" id="skip">Bỏ qua</button></div>';
    h += '<div class="meter g"><i style="width:'+U.pct(i, deck.length)+'%"></i></div>';
    h += '<div class="row" style="justify-content:center"><a class="btn ghost sm" href="#flashcard">← Chọn bộ thẻ khác</a></div>';
    h += '</div></div>';
    AWSX.render(h, '<a href="#flashcard" style="color:var(--ink-3);text-decoration:none">Flashcard</a> / <b>'+U.esc(label)+'</b>');

    U.$('#fc').addEventListener('click', function(){ flipped = !flipped; this.classList.toggle('flip', flipped); });
    U.$('#ok').addEventListener('click', function(){ P.setCardBox(deck[i].i, P.cardBox(deck[i].i)+1); step(); });
    U.$('#no').addEventListener('click', function(){ P.setCardBox(deck[i].i, 0); step(); });
    U.$('#skip').addEventListener('click', step);
    document.onkeydown = function(e){
      if(!U.$('#pal').hidden) return;
      if(e.key === ' '){ e.preventDefault(); var f = U.$('#fc'); if(f){ flipped = !flipped; f.classList.toggle('flip', flipped); } }
      else if(e.key === '2'){ e.preventDefault(); P.setCardBox(deck[i].i, P.cardBox(deck[i].i)+1); step(); }
      else if(e.key === '1'){ e.preventDefault(); P.setCardBox(deck[i].i, 0); step(); }
      else if(e.key === 'ArrowRight'){ e.preventDefault(); step(); }
    };
  }
  function step(){
    i++; flipped = false;
    if(i >= deck.length){
      document.onkeydown = null;
      var st = P.cardStat(mod==='all'||mod==='weak' ? null : mod);
      AWSX.render('<div class="page"><div class="ph"><span class="eyebrow">Xong lượt ôn</span><h1>Hết '+deck.length+' thẻ</h1>'+
        '<p>Đang có '+st.mastered+' / '+st.total+' thẻ ở hộp cuối. Những thẻ bạn đánh "chưa thuộc" đã về hộp đầu và sẽ lên trước trong lượt sau.</p></div>'+
        '<div class="row"><a class="btn primary" href="#flashcard-'+mod+'">Ôn lại bộ này</a><a class="btn" href="#flashcard">Chọn bộ khác</a>'+
        '<a class="btn" href="#luyen-de">Chuyển sang luyện đề</a></div></div>', '<b>Flashcard</b>');
      return;
    }
    paint();
  }
  document.onkeydown = null;
  paint();
});
})();
