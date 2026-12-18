/* ===== Luyện đề và thi thử ===== */
(function(){
'use strict';
var U = AWSX.U, P = AWSX.P, S = AWSX.S;
var LETTER = ['A','B','C','D','E','F'];

function pill(d){ var dm = AWSX.domains[d]; return '<span class="pill '+dm.cls+'">'+U.esc(dm.name)+'</span>'; }
function meter(a,b,cls){ return '<div class="meter'+(cls?' '+cls:'')+'"><i style="width:'+U.pct(a,b)+'%"></i></div>'; }
function same(a,b){ if(a.length!==b.length) return false; var x=a.slice().sort(), y=b.slice().sort();
  return x.every(function(v,i){ return v===y[i]; }); }

/* ---------------- Trang chọn bộ đề ---------------- */
AWSX.route('luyen-de', function(){
  var wrong = P.wrongQs(), answered = Object.keys(S.qa).length;
  var h = '<div class="page"><div class="ph"><span class="eyebrow">'+AWSX.questions.length+' câu hỏi · có giải thích sau mỗi câu</span>'+
    '<h1>Luyện đề theo chủ đề</h1><p>Chế độ này hiện đáp án và lời giải ngay sau khi bạn trả lời, nên phù hợp lúc đang học. Khi đã học hết thì chuyển sang <a href="#thi-thu">thi thử</a> để tập chịu áp lực thời gian.</p></div>';

  h += '<div class="grid g3" style="margin-bottom:12px">';
  h += '<div class="card"><div class="mrow"><span class="lbl">Đã làm</span><span class="val">'+answered+'/'+AWSX.questions.length+'</span>'+meter(answered,AWSX.questions.length,'b')+'</div></div>';
  h += '<div class="card"><span class="eyebrow">Sổ câu sai</span><div style="font-size:24px;font-weight:600;margin:3px 0 2px">'+wrong.length+'<span style="font-size:14px;color:var(--ink-3)"> câu</span></div>'+
    '<a class="btn sm" style="margin-top:8px" href="#so-cau-sai"'+(wrong.length?'':' aria-disabled="true"')+'>Ôn lại câu sai</a></div>';
  h += '<div class="card"><span class="eyebrow">Trộn ngẫu nhiên</span><p style="font-size:13px;color:var(--ink-2);margin:6px 0 10px">30 câu lấy ngẫu nhiên từ toàn bộ ngân hàng.</p>'+
    '<a class="btn sm" href="#quiz-mix">Bắt đầu 30 câu</a></div>';
  h += '</div>';

  h += '<div class="ph" style="margin:24px 0 12px"><span class="eyebrow">Theo miền kiến thức</span><h2 style="font-size:19px">Bốn miền của đề thi</h2></div>';
  h += '<div class="grid g4" style="margin-bottom:24px">';
  ['D1','D2','D3','D4'].forEach(function(d){
    var dm = AWSX.domains[d], st = P.domainStat(d);
    h += '<a class="card" style="text-decoration:none;color:inherit" href="#quiz-'+d+'">'+
      '<div class="row" style="justify-content:space-between;margin-bottom:9px">'+pill(d)+'<span class="pill">'+dm.weight+'%</span></div>'+
      '<div class="mrow"><span class="lbl" style="font-size:12.5px">Nắm được</span><span class="val">'+st.ok+'/'+st.total+'</span>'+meter(st.ok,st.total,st.ok/st.total>=0.8?'g':(st.ok?'w':''))+'</div></a>';
  });
  h += '</div>';

  h += '<div class="ph" style="margin:0 0 12px"><span class="eyebrow">Theo module</span><h2 style="font-size:19px">'+AWSX.modules.length+' module</h2></div>';
  h += '<div class="grid g3">';
  AWSX.modules.forEach(function(m){
    var qs = AWSX.questions.filter(function(q){ return q.m===m.id; });
    if(!qs.length) return;
    var ok = qs.filter(function(q){ var r=S.qa[q.i]; return r && r.ok>0 && S.wrong.indexOf(q.i)<0; }).length;
    h += '<a class="card" style="text-decoration:none;color:inherit" href="#quiz-'+m.id+'">'+
      '<div class="row" style="justify-content:space-between;margin-bottom:7px"><span class="eyebrow">Module '+m.n+'</span><span class="mono" style="font-size:11.5px;color:var(--ink-3)">'+ok+'/'+qs.length+'</span></div>'+
      '<div style="font-size:14px;font-weight:600;line-height:1.35;margin-bottom:9px">'+U.esc(m.title)+'</div>'+meter(ok,qs.length,ok>=qs.length?'g':'')+'</a>';
  });
  h += '</div></div>';
  AWSX.render(h, '<b>Luyện đề</b>');
});

AWSX.route('so-cau-sai', function(){
  var qs = P.wrongQs();
  if(!qs.length){
    AWSX.render('<div class="page"><div class="ph"><span class="eyebrow">Sổ câu sai</span><h1>Sổ đang trống</h1>'+
      '<p>Mọi câu bạn từng trả lời sai đều được ghi vào đây cho tới khi bạn làm lại đúng. Hiện chưa có câu nào.</p></div>'+
      '<div class="row"><a class="btn primary" href="#luyen-de">Luyện đề theo chủ đề</a><a class="btn" href="#thi-thu">Thi thử</a></div></div>', '<b>Sổ câu sai</b>');
    return;
  }
  practice(U.shuffle(qs), 'Sổ câu sai', '#so-cau-sai');
});

/* ---------------- Chế độ luyện: một câu, phản hồi ngay ---------------- */
AWSX.route('quiz', function(arg){
  var qs, label;
  if(AWSX.domains[arg]){ qs = AWSX.questions.filter(function(q){ return q.d===arg; }); label = AWSX.domains[arg].name; }
  else if(arg === 'mix'){ qs = U.shuffle(AWSX.questions).slice(0,30); label = '30 câu trộn ngẫu nhiên'; }
  else if(AWSX.module(arg)){ qs = AWSX.questions.filter(function(q){ return q.m===arg; }); label = 'Module '+AWSX.module(arg).n+' · '+AWSX.module(arg).title; }
  else return AWSX.routes['luyen-de']();
  if(!qs.length) return AWSX.routes['luyen-de']();
  practice(arg === 'mix' ? qs : U.shuffle(qs), label, '#quiz-'+arg);
});

function practice(qs, label, selfHash){
  var i = 0, sel = [], locked = false, score = 0;

  function paint(){
    var q = qs[i];
    var h = '<div class="page"><div class="ph" style="margin-bottom:16px">'+
      '<span class="eyebrow">Luyện đề · '+U.esc(label)+'</span>'+
      '<div class="row" style="justify-content:space-between;align-items:flex-end">'+
        '<h1 style="font-size:21px">Câu '+(i+1)+' / '+qs.length+'</h1>'+
        '<span class="pill">đúng '+score+' / '+i+(i?' · '+U.pct(score,i)+'%':'')+'</span></div>'+
      meter(i, qs.length, 'b')+'</div>';

    h += '<div class="qbox"><div class="qmeta">'+pill(q.d)+
      '<span class="pill">'+(AWSX.module(q.m)?'Module '+AWSX.module(q.m).n:'')+'</span>'+
      (q.multi ? '<span class="pill on">Chọn '+q.a.length+' đáp án</span>' : '')+'</div>';
    h += '<div class="qstem">'+U.esc(q.q)+'</div>';
    h += '<div class="opts" id="opts">';
    q.o.forEach(function(o, ix){
      var cls = 'opt';
      if(locked){
        cls += ' locked';
        if(q.a.indexOf(ix) >= 0) cls += ' ok';
        else if(sel.indexOf(ix) >= 0) cls += ' no';
      } else if(sel.indexOf(ix) >= 0) cls += ' sel';
      h += '<button class="'+cls+'" data-i="'+ix+'"'+(locked?' disabled':'')+'><span class="mk">'+LETTER[ix]+'</span><span>'+U.esc(o)+'</span></button>';
    });
    h += '</div>';

    if(locked){
      var right = same(sel, q.a);
      h += '<div class="expl"><div class="verdict '+(right?'ok':'no')+'">'+(right?'✓ Chính xác':'✕ Chưa đúng')+
        '<span style="font-weight:400;color:var(--ink-3);font-size:13px">— đáp án '+q.a.map(function(x){return LETTER[x];}).join(', ')+'</span></div>'+
        '<div class="exbody">'+q.e+'</div>';
      var m = AWSX.module(q.m);
      if(m) h += '<div class="row"><a class="btn sm" href="#mod-'+m.id+'">Đọc lại module '+m.n+'</a></div>';
      h += '</div>';
    }

    h += '<div class="qnav">';
    if(!locked) h += '<button class="btn primary" id="check"'+(sel.length?'':' disabled')+'>Kiểm tra</button>';
    else if(i < qs.length-1) h += '<button class="btn primary" id="next">Câu tiếp theo →</button>';
    else h += '<button class="btn primary" id="next">Xem kết quả →</button>';
    h += '<a class="btn ghost" href="#luyen-de">Thoát</a></div>';
    h += '</div></div>';

    AWSX.render(h, '<a href="#luyen-de" style="color:var(--ink-3);text-decoration:none">Luyện đề</a> / <b>'+U.esc(label)+'</b>');

    U.$('#opts').addEventListener('click', function(e){
      var b = e.target.closest('.opt'); if(!b || locked) return;
      var ix = +b.getAttribute('data-i');
      if(q.multi){
        var p = sel.indexOf(ix);
        if(p >= 0) sel.splice(p,1);
        else if(sel.length < q.a.length) sel.push(ix);
        else U.toast('Câu này chỉ chọn '+q.a.length+' đáp án — bỏ chọn một ý trước');
      } else sel = [ix];
      paint();
    });
    var ck = U.$('#check');
    if(ck) ck.addEventListener('click', function(){
      if(q.multi && sel.length !== q.a.length){ U.toast('Cần chọn đúng '+q.a.length+' đáp án'); return; }
      locked = true;
      var right = same(sel, q.a);
      if(right) score++;
      P.logAnswer(q, right);
      paint();
    });
    var nx = U.$('#next');
    if(nx) nx.addEventListener('click', function(){
      i++; sel = []; locked = false;
      if(i >= qs.length) return finish();
      paint();
    });
  }

  function finish(){
    var pctv = U.pct(score, qs.length);
    var h = '<div class="page"><div class="ph"><span class="eyebrow">Kết quả · '+U.esc(label)+'</span>'+
      '<h1>Đúng '+score+' / '+qs.length+' câu — '+pctv+'%</h1>'+
      '<p>'+(pctv>=80 ? 'Mức này đủ chắc cho phần kiến thức vừa luyện. Có thể chuyển sang module tiếp theo hoặc thi thử.'
        : (pctv>=60 ? 'Còn một số điểm chưa chắc. Nên đọc lại các module liên quan tới câu bạn làm sai rồi luyện lại bộ này.'
        : 'Nên đọc lại bài học trước khi luyện tiếp — làm đề khi chưa hiểu bản chất sẽ thành học thuộc đáp án.'))+'</p></div>';
    h += '<div class="row" style="margin-bottom:22px"><a class="btn primary" href="'+selfHash+'">Luyện lại bộ này</a>'+
      '<a class="btn" href="#so-cau-sai">Sổ câu sai ('+P.wrongQs().length+')</a>'+
      '<a class="btn" href="#luyen-de">Chọn bộ khác</a></div>';
    AWSX.render(h, '<b>Kết quả</b>');
  }

  paint();
}

/* ---------------- Thi thử ---------------- */
AWSX.route('thi-thu', function(){
  var ex = S.exams;
  var h = '<div class="page"><div class="ph"><span class="eyebrow">Mô phỏng CLF-C02</span><h1>Thi thử</h1>'+
    '<p>65 câu trong 90 phút, không hiện đáp án cho tới khi nộp bài — giống phòng thi thật. Điểm được quy đổi về thang 100–1000 với mốc đạt là 700.</p></div>';
  h += '<div class="grid g2" style="margin-bottom:22px">';
  h += '<div class="card pad-lg"><span class="eyebrow">Luật thi</span><ul style="font-size:13.5px;color:var(--ink-2);margin:9px 0 0;padding-left:1.15em;line-height:1.75">'+
    '<li>65 câu, 90 phút — trung bình 83 giây mỗi câu.</li>'+
    '<li>Tỉ lệ câu theo miền bám đúng tỉ trọng đề thật: 24 / 30 / 34 / 12%.</li>'+
    '<li>Đánh dấu cờ câu chưa chắc rồi quay lại ở lượt hai.</li>'+
    '<li>Không có điểm âm — đừng bỏ trống câu nào.</li>'+
    '<li>Câu nhiều đáp án phải chọn đúng số lượng, không có điểm từng phần.</li></ul></div>';
  h += '<div class="card pad-lg"><span class="eyebrow">Lịch sử của bạn</span>';
  if(!ex.length) h += '<p style="font-size:13.5px;color:var(--ink-2);margin:9px 0 0">Chưa có lần thi nào. Nên thi thử lần đầu khi đã học xong khoảng 8 trong '+AWSX.modules.length+' module — thi quá sớm chỉ làm bạn mất tinh thần mà không thu được thông tin gì hữu ích.</p>';
  else {
    h += '<div class="bars" style="margin:12px 0 10px">';
    ex.slice(-20).forEach(function(e){
      h += '<i class="'+(e.score>=700?'p':'f')+'" style="height:'+Math.max(6,Math.round((e.score-100)/900*100))+'%" title="'+U.date(e.at)+' — '+e.score+'"></i>';
    });
    h += '</div><div class="tw"><table class="t"><thead><tr><th>Lần</th><th class="mono">Điểm</th><th class="mono">Đúng</th><th>Kết quả</th></tr></thead><tbody>';
    ex.slice(-6).reverse().forEach(function(e,k){
      h += '<tr><td class="mono">'+U.date(e.at)+'</td><td class="mono">'+e.score+'</td><td class="mono">'+e.correct+'/'+e.total+'</td>'+
        '<td>'+(e.score>=700?'<span class="pill d3">Đạt</span>':'<span class="pill d2">Chưa đạt</span>')+'</td></tr>';
    });
    h += '</tbody></table></div>';
  }
  h += '</div></div>';
  h += '<div class="row"><button class="btn primary" id="startEx">Bắt đầu thi thử 65 câu</button>'+
    '<button class="btn" id="startShort">Bài ngắn 20 câu · 25 phút</button></div></div>';
  AWSX.render(h, '<b>Thi thử</b>');
  U.$('#startEx').addEventListener('click', function(){ exam(65, 90); });
  U.$('#startShort').addEventListener('click', function(){ exam(20, 25); });
});

function pickExam(n){
  /* Chia theo trọng số đề thật bằng phương pháp phần dư lớn nhất, để tổng luôn
     đúng n mà không miền nào bị làm tròn mất suất — Math.round đơn lẻ hay ăn mất
     của D4 vì nó có trọng số nhỏ nhất. */
  var w = { D1:0.24, D2:0.30, D3:0.34, D4:0.12 }, want = {}, used = 0;
  var rem = Object.keys(w).map(function(d){
    var exact = n * w[d]; want[d] = Math.floor(exact); used += want[d];
    return { d:d, r: exact - want[d] };
  });
  rem.sort(function(a,b){ return b.r - a.r; });
  for(var k = 0; k < n - used; k++) want[rem[k % rem.length].d]++;
  var out = [];
  Object.keys(want).forEach(function(d){
    var pool = U.shuffle(AWSX.questions.filter(function(q){ return q.d===d; }));
    out = out.concat(pool.slice(0, want[d]));
  });
  if(out.length < n){
    var have = out.map(function(q){ return q.i; });
    out = out.concat(U.shuffle(AWSX.questions.filter(function(q){ return have.indexOf(q.i)<0; })).slice(0, n-out.length));
  }
  return U.shuffle(out);
}

function exam(n, minutes){
  var qs = pickExam(n);
  var answers = qs.map(function(){ return []; });
  var flags = qs.map(function(){ return false; });
  var cur = 0, left = minutes*60, timer = null, submitted = false;

  function fmt(s){ var m = Math.floor(s/60); return ('0'+m).slice(-2)+':'+('0'+(s%60)).slice(-2); }

  function grid(){
    return '<div class="qprog" id="grid">' + qs.map(function(q,ix){
      var cls = 'btn-g';
      var c = (answers[ix].length ? 'ans' : '') + (flags[ix] ? ' flag' : '') + (ix===cur ? ' cur' : '');
      return '<button class="'+c+'" data-g="'+ix+'" title="Câu '+(ix+1)+'">'+(ix+1)+'</button>';
    }).join('') + '</div>';
  }

  function paint(){
    var q = qs[cur], sel = answers[cur];
    var done = answers.filter(function(a){ return a.length; }).length;
    var h = '<div class="page"><div class="row" style="justify-content:space-between;margin-bottom:14px">'+
      '<span class="eyebrow">Thi thử · '+n+' câu</span>'+
      '<span class="row" style="gap:8px"><span class="pill">đã trả lời '+done+'/'+n+'</span>'+
      '<span class="timer'+(left<300?' low':'')+'" id="tm">'+fmt(left)+'</span></span></div>';
    h += meter(done, n, 'b');
    h += '<div style="height:14px"></div>' + grid();
    h += '<div class="qbox"><div class="qmeta"><span class="pill">Câu '+(cur+1)+' / '+n+'</span>'+pill(q.d)+
      (q.multi ? '<span class="pill on">Chọn '+q.a.length+' đáp án</span>' : '')+'</div>';
    h += '<div class="qstem">'+U.esc(q.q)+'</div><div class="opts" id="opts">';
    q.o.forEach(function(o, ix){
      h += '<button class="opt'+(sel.indexOf(ix)>=0?' sel':'')+'" data-i="'+ix+'"><span class="mk">'+LETTER[ix]+'</span><span>'+U.esc(o)+'</span></button>';
    });
    h += '</div><div class="qnav">'+
      '<button class="btn" id="prev"'+(cur?'':' disabled')+'>← Trước</button>'+
      '<button class="btn" id="nextq"'+(cur<n-1?'':' disabled')+'>Tiếp →</button>'+
      '<button class="btn'+(flags[cur]?' primary':'')+'" id="flag">'+(flags[cur]?'✓ Đã gắn cờ':'Gắn cờ xem lại')+'</button>'+
      '<span class="spacer" style="flex:1"></span>'+
      '<button class="btn primary" id="submit">Nộp bài</button></div></div></div>';
    AWSX.render(h, '<b>Thi thử — đang làm bài</b>');

    U.$('#opts').addEventListener('click', function(e){
      var b = e.target.closest('.opt'); if(!b) return;
      var ix = +b.getAttribute('data-i');
      if(q.multi){
        var p = sel.indexOf(ix);
        if(p>=0) sel.splice(p,1);
        else if(sel.length < q.a.length) sel.push(ix);
        else U.toast('Câu này chỉ chọn '+q.a.length+' đáp án');
      } else answers[cur] = [ix];
      paint();
    });
    U.$('#grid').addEventListener('click', function(e){
      var b = e.target.closest('[data-g]'); if(!b) return;
      cur = +b.getAttribute('data-g'); paint();
    });
    U.$('#prev').addEventListener('click', function(){ if(cur>0){ cur--; paint(); } });
    U.$('#nextq').addEventListener('click', function(){ if(cur<n-1){ cur++; paint(); } });
    U.$('#flag').addEventListener('click', function(){ flags[cur] = !flags[cur]; paint(); });
    U.$('#submit').addEventListener('click', function(){
      var blank = answers.filter(function(a){ return !a.length; }).length;
      if(blank && !this.dataset.warned){
        this.dataset.warned = '1';
        this.textContent = 'Vẫn nộp ('+blank+' câu trống)';
        U.toast('Còn '+blank+' câu chưa trả lời — bấm lần nữa để nộp');
        return;
      }
      grade();
    });
  }

  function tick(){
    left--;
    var t = U.$('#tm');
    if(t){ t.textContent = fmt(left); t.classList.toggle('low', left < 300); }
    if(left <= 0){ U.toast('Hết thời gian — bài được nộp tự động'); grade(); }
  }

  function grade(){
    if(submitted) return;
    submitted = true;
    clearInterval(timer);
    var correct = 0;
    qs.forEach(function(q, ix){
      var ok = same(answers[ix], q.a);
      if(ok) correct++;
      if(answers[ix].length) P.logAnswer(q, ok);
    });
    var score = Math.round(100 + (correct/n)*900);
    S.exams.push({ at: Date.now(), score: score, correct: correct, total: n });
    if(S.exams.length > 60) S.exams = S.exams.slice(-60);
    AWSX.save();

    /* thống kê theo miền */
    var byd = {};
    qs.forEach(function(q, ix){
      byd[q.d] = byd[q.d] || {ok:0,n:0};
      byd[q.d].n++;
      if(same(answers[ix], q.a)) byd[q.d].ok++;
    });

    var h = '<div class="page"><div class="ph"><span class="eyebrow">Kết quả thi thử · '+U.date(Date.now())+'</span>'+
      '<h1>Đúng '+correct+' / '+n+' câu</h1></div>';
    h += '<div class="grid g2" style="margin-bottom:22px"><div class="card pad-lg">'+U.dial(score, 1000, 700)+
      '<div style="text-align:center;font-size:13px;color:var(--ink-2);margin-top:12px">Thang 100–1000 · mốc đạt 700 · tương đương '+U.pct(correct,n)+'% số câu</div></div>';
    h += '<div class="card pad-lg"><span class="eyebrow">Theo miền kiến thức</span><div style="display:flex;flex-direction:column;gap:12px;margin-top:12px">';
    ['D1','D2','D3','D4'].forEach(function(d){
      var b = byd[d] || {ok:0,n:0}; if(!b.n) return;
      h += '<div class="mrow"><span class="lbl" style="font-size:13px">'+U.esc(AWSX.domains[d].name)+'</span>'+
        '<span class="val">'+b.ok+'/'+b.n+'</span>'+meter(b.ok,b.n, b.ok/b.n>=0.7?'g':(b.ok/b.n>=0.5?'w':'r'))+'</div>';
    });
    h += '</div><p style="font-size:13px;color:var(--ink-2);margin-top:14px">Miền nào dưới 70% thì nên đọc lại module tương ứng trước khi thi lần sau.</p></div></div>';

    h += '<div class="ph" style="margin-bottom:12px"><span class="eyebrow">Xem lại từng câu</span><h2 style="font-size:19px">'+(n-correct)+' câu làm sai</h2>'+
      '<p style="font-size:13.5px">Các câu sai đã được tự động đưa vào <a href="#so-cau-sai">sổ câu sai</a>.</p></div>';
    h += '<div style="display:flex;flex-direction:column;gap:12px">';
    qs.forEach(function(q, ix){
      var ok = same(answers[ix], q.a);
      if(ok) return;
      h += '<div class="qbox"><div class="qmeta"><span class="pill">Câu '+(ix+1)+'</span>'+pill(q.d)+
        (AWSX.module(q.m)?'<span class="pill">Module '+AWSX.module(q.m).n+'</span>':'')+'</div>';
      h += '<div class="qstem" style="font-size:15px">'+U.esc(q.q)+'</div><div class="opts" style="margin-top:10px">';
      q.o.forEach(function(o, oi){
        var cls = 'opt locked';
        if(q.a.indexOf(oi)>=0) cls += ' ok';
        else if(answers[ix].indexOf(oi)>=0) cls += ' no';
        h += '<div class="'+cls+'"><span class="mk">'+LETTER[oi]+'</span><span>'+U.esc(o)+'</span></div>';
      });
      h += '</div><div class="expl"><div class="exbody">'+q.e+'</div></div></div>';
    });
    if(correct === n) h += '<div class="card pad-lg" style="text-align:center;color:var(--good);font-weight:600">Không có câu nào sai.</div>';
    h += '</div>';
    h += '<div class="row" style="margin-top:24px"><a class="btn primary" href="#thi-thu">Thi thử lần nữa</a>'+
      '<a class="btn" href="#so-cau-sai">Ôn sổ câu sai</a><a class="btn" href="#lo-trinh">Về lộ trình</a></div></div>';
    AWSX.render(h, '<b>Kết quả thi thử</b>');
  }

  timer = setInterval(tick, 1000);
  window.addEventListener('hashchange', function stop(){ clearInterval(timer); window.removeEventListener('hashchange', stop); });
  paint();
}
})();
