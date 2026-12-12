/* ===== Công cụ tương tác ===== */
(function(){
'use strict';
var U = AWSX.U;

AWSX.route('cong-cu', function(){
  var h = '<div class="page wide"><div class="ph"><span class="eyebrow">Sáu công cụ</span><h1>Công cụ luyện tập</h1>'+
    '<p>Những phần kiến thức dễ hiểu sai nhất của CLF-C02 — CIDR, downtime theo SLA, ranh giới trách nhiệm, NAT — được dựng thành công cụ để bạn tự thử thay vì học thuộc.</p></div>';

  h += '<div class="grid" style="gap:16px;grid-template-columns:repeat(auto-fit,minmax(380px,1fr))">';

  /* 1. CIDR */
  h += '<section class="tool" id="t-cidr"><h3>Máy tính CIDR và subnet</h3>'+
    '<p class="sub">Nhập một dải CIDR để xem phần network, phần host, dải địa chỉ, và số IP thực sự dùng được trong một subnet của AWS.</p>'+
    '<div class="row" style="gap:10px;align-items:flex-end">'+
      '<div class="field" style="flex:1;min-width:150px"><label for="cidrIn">Dải CIDR</label><input id="cidrIn" type="text" value="10.0.1.0/24" spellcheck="false"></div>'+
      '<div class="field" style="flex:1;min-width:150px"><label for="cidrPf">Tiền tố <span id="pfLbl" class="mono">/24</span></label><input id="cidrPf" type="range" min="8" max="30" value="24"></div>'+
    '</div>'+
    '<div><div class="eyebrow" style="margin-bottom:6px">32 bit — <span style="color:var(--blue)">xanh = network</span>, <span style="color:var(--accent)">vàng = host</span></div>'+
      '<div class="bits" id="cidrBits"></div></div>'+
    '<div class="out" id="cidrOut"></div>'+
    '<div class="note tip" style="font-size:13px"><span class="nt">Nhớ</span><p>AWS giữ lại <b>5 địa chỉ</b> trong mỗi subnet: network, VPC router, DNS resolver, một địa chỉ dự trữ và broadcast. Subnet nhỏ nhất AWS cho phép là <span class="mono">/28</span>.</p></div>'+
    '</section>';

  /* 2. SLA */
  h += '<section class="tool" id="t-sla"><h3>Downtime theo mức SLA</h3>'+
    '<p class="sub">Mỗi số chín thêm vào làm thời gian ngừng giảm khoảng mười lần — và chi phí để đạt được thì tăng rất nhanh. Kéo thanh để thấy khoảng cách đó.</p>'+
    '<div class="field"><label for="slaIn">Tỉ lệ sẵn sàng <span id="slaLbl" class="mono">99,9%</span></label>'+
      '<input id="slaIn" type="range" min="0" max="7" step="1" value="2"></div>'+
    '<div class="out" id="slaOut"></div>'+
    '<div class="tw"><table class="t"><thead><tr><th>Mức</th><th class="mono">Tỉ lệ</th><th class="mono">Mỗi năm</th></tr></thead><tbody>'+
      '<tr><td>Ba số chín</td><td class="mono">99,9%</td><td class="mono">8,77 giờ</td></tr>'+
      '<tr><td>Bốn số chín</td><td class="mono">99,99%</td><td class="mono">52,6 phút</td></tr>'+
      '<tr><td>Năm số chín</td><td class="mono">99,999%</td><td class="mono">5,26 phút</td></tr>'+
    '</tbody></table></div></section>';

  /* 3. Shared Responsibility */
  h += '<section class="tool" id="t-srm"><h3>Phân loại trách nhiệm</h3>'+
    '<p class="sub">Mười hai hạng mục thật trong Shared Responsibility Model. Chọn bên chịu trách nhiệm cho từng hạng mục — đây là dạng câu hỏi chiếm phần lớn miền bảo mật.</p>'+
    '<div id="srmBody"></div></section>';

  /* 4. TCP handshake */
  h += '<section class="tool" id="t-tcp"><h3>Bắt tay ba bước của TCP</h3>'+
    '<p class="sub">Đi từng bước để thấy vì sao cần đúng ba bước, và sequence number thay đổi thế nào ở mỗi bước.</p>'+
    '<div class="steps" id="tcpSteps"></div>'+
    '<div id="tcpFig"></div>'+
    '<div class="note why" style="font-size:13px" id="tcpNote"></div></section>';

  /* 5. NAT */
  h += '<section class="tool" id="t-nat"><h3>Ba kiểu NAT</h3>'+
    '<p class="sub">Static NAT, Dynamic NAT và PAT dịch địa chỉ theo ba cách khác nhau. Chọn kiểu để xem bảng dịch và tương đương trên AWS.</p>'+
    '<div class="steps" id="natSteps"></div>'+
    '<div id="natBody"></div></section>';

  /* 6. Support picker */
  h += '<section class="tool" id="t-sup"><h3>Chọn gói AWS Support</h3>'+
    '<p class="sub">Tích những yêu cầu bạn có. Công cụ sẽ chỉ ra gói thấp nhất đáp ứng được — đúng cách mà đề thi đặt câu hỏi.</p>'+
    '<div id="supBody"></div></section>';

  h += '</div></div>';
  AWSX.render(h, '<b>Công cụ</b>');

  initCidr(); initSla(); initSrm(); initTcp(); initNat(); initSup();
});

/* ---------- 1. CIDR ---------- */
function initCidr(){
  var inp = U.$('#cidrIn'), rng = U.$('#cidrPf');

  function parse(s){
    var m = /^\s*(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\s*(?:\/\s*(\d{1,2}))?\s*$/.exec(s);
    if(!m) return null;
    var o = [+m[1],+m[2],+m[3],+m[4]];
    if(o.some(function(x){ return x > 255; })) return null;
    var pf = m[5] === undefined ? +rng.value : +m[5];
    if(pf < 0 || pf > 32) return null;
    return { o:o, pf:pf };
  }
  function toInt(o){ return ((o[0]<<24)>>>0) + (o[1]<<16) + (o[2]<<8) + o[3]; }
  function toIp(n){ return [(n>>>24)&255, (n>>>16)&255, (n>>>8)&255, n&255].join('.'); }

  function paint(){
    var p = parse(inp.value);
    if(!p){ U.$('#cidrOut').innerHTML = '<div style="grid-template-columns:1fr"><span style="color:var(--bad)">Không đọc được. Thử dạng <span class="mono">10.0.1.0/24</span>.</span></div>';
      U.$('#cidrBits').innerHTML = ''; return; }
    rng.value = p.pf; U.$('#pfLbl').textContent = '/'+p.pf;

    var net = p.pf === 0 ? 0 : (toInt(p.o) & (0xFFFFFFFF << (32-p.pf))) >>> 0;
    var size = Math.pow(2, 32-p.pf);
    var last = net + size - 1;

    /* bit */
    var bits = '', n = 0;
    for(var oi=0; oi<4; oi++){
      bits += '<span class="oct">';
      for(var b=7; b>=0; b--){
        var v = (p.o[oi] >> b) & 1;
        bits += '<span class="bit '+(n < p.pf ? 'net' : 'host')+'">'+v+'</span>';
        n++;
      }
      bits += '</span>';
    }
    U.$('#cidrBits').innerHTML = bits;

    var awsUsable = Math.max(0, size - 5);
    var row = function(k,v,note){ return '<div><span>'+k+'</span><b>'+v+(note?' <span style="color:var(--ink-3);font-weight:400">'+note+'</span>':'')+'</b></div>'; };
    U.$('#cidrOut').innerHTML =
      row('Dải CIDR', toIp(net)+'/'+p.pf) +
      row('Địa chỉ đầu', toIp(net), '(network)') +
      row('Địa chỉ cuối', toIp(last), '(broadcast)') +
      row('Tổng số IP', size.toLocaleString('vi-VN')) +
      row('Dùng được trên AWS', awsUsable.toLocaleString('vi-VN'), '(trừ 5 địa chỉ AWS giữ)') +
      row('Subnet mask', toIp(p.pf===0?0:((0xFFFFFFFF << (32-p.pf))>>>0))) +
      row('Bit network / host', p.pf + ' / ' + (32-p.pf)) +
      row('Hợp lệ cho VPC', (p.pf>=16 && p.pf<=28) ? '<span style="color:var(--good)">Có</span>' : '<span style="color:var(--bad)">Không</span>', p.pf<16 ? '(VPC cần /16 tới /28)' : (p.pf>28 ? '(subnet nhỏ nhất là /28)' : ''));
  }
  inp.addEventListener('input', paint);
  rng.addEventListener('input', function(){
    var p = parse(inp.value);
    if(p) inp.value = p.o.join('.') + '/' + rng.value;
    paint();
  });
  paint();
}

/* ---------- 2. SLA ---------- */
function initSla(){
  var LV = [
    [90, '90%'], [99, '99%'], [99.9, '99,9%'], [99.95, '99,95%'],
    [99.99, '99,99%'], [99.995, '99,995%'], [99.999, '99,999%'], [99.9999, '99,9999%']
  ];
  var rng = U.$('#slaIn');
  function human(sec){
    if(sec >= 86400) return (sec/86400).toFixed(2).replace('.',',')+' ngày';
    if(sec >= 3600) return (sec/3600).toFixed(2).replace('.',',')+' giờ';
    if(sec >= 60) return (sec/60).toFixed(2).replace('.',',')+' phút';
    return sec.toFixed(1).replace('.',',')+' giây';
  }
  function paint(){
    var lv = LV[+rng.value], pct = lv[0], down = (100-pct)/100;
    U.$('#slaLbl').textContent = lv[1];
    var row = function(k,v){ return '<div><span>'+k+'</span><b>'+v+'</b></div>'; };
    U.$('#slaOut').innerHTML =
      row('Downtime mỗi năm', human(down*365*24*3600)) +
      row('Downtime mỗi tháng', human(down*30*24*3600)) +
      row('Downtime mỗi tuần', human(down*7*24*3600)) +
      row('Downtime mỗi ngày', human(down*24*3600));
  }
  rng.addEventListener('input', paint);
  paint();
}

/* ---------- 3. Shared Responsibility ---------- */
function initSrm(){
  var ITEMS = [
    ['An ninh vật lý của data center', 'aws'],
    ['Vá hệ điều hành của EC2 instance', 'cus'],
    ['Vá database engine của Amazon RDS', 'aws'],
    ['Cấu hình Security Group và Network ACL', 'cus'],
    ['Bảo trì và thay thế phần cứng máy chủ', 'aws'],
    ['Phân loại dữ liệu và quyết định ai được xem', 'cus'],
    ['Tạo IAM user, role và viết policy', 'cus'],
    ['Vận hành hypervisor và lớp ảo hoá', 'aws'],
    ['Đặt quyền truy cập cho S3 bucket', 'cus'],
    ['Nhân bản dữ liệu S3 qua nhiều Availability Zone', 'aws'],
    ['Mã hoá dữ liệu phía client trước khi tải lên', 'cus'],
    ['Vận hành hạ tầng Region, AZ và Edge Location', 'aws']
  ];
  var order = U.shuffle(ITEMS.map(function(_,i){ return i; }));
  var answers = {};

  function paint(){
    var done = Object.keys(answers).length;
    var right = Object.keys(answers).filter(function(k){ return answers[k] === ITEMS[k][1]; }).length;
    var h = '<div class="row" style="justify-content:space-between;margin-bottom:12px">'+
      '<span class="pill'+(done===ITEMS.length ? (right===ITEMS.length?' on':'') : '')+'">đúng '+right+' / '+done+' đã chọn</span>'+
      '<button class="btn sm" id="srmReset">Làm lại</button></div>';
    h += '<div style="display:flex;flex-direction:column;gap:7px">';
    order.forEach(function(ix){
      var it = ITEMS[ix], a = answers[ix];
      var cls = a ? (a === it[1] ? 'ok' : 'no') : '';
      h += '<div class="chipitem '+cls+'" style="cursor:default;justify-content:space-between;gap:10px">'+
        '<span style="flex:1;min-width:0">'+U.esc(it[0])+'</span>';
      if(a){
        h += '<span class="pill '+(a===it[1]?'d3':'d2')+'">'+(it[1]==='aws'?'AWS':'Khách hàng')+(a===it[1]?'':' (bạn chọn '+(a==='aws'?'AWS':'Khách hàng')+')')+'</span>';
      } else {
        h += '<span class="row" style="gap:5px;flex:0 0 auto"><button class="btn sm" data-a="aws" data-ix="'+ix+'">AWS</button>'+
          '<button class="btn sm" data-a="cus" data-ix="'+ix+'">Khách hàng</button></span>';
      }
      h += '</div>';
    });
    h += '</div>';
    if(done === ITEMS.length){
      h += '<div class="note '+(right===ITEMS.length?'tip':'trap')+'" style="margin-top:12px;font-size:13px"><span class="nt">Kết quả</span>'+
        '<p>'+(right===ITEMS.length
          ? 'Đúng cả 12. Ranh giới bạn đang dùng là đúng: AWS lo hạ tầng và phần mềm nền của dịch vụ managed; bạn lo dữ liệu, định danh, cấu hình và mọi thứ bên trong hệ điều hành mà bạn kiểm soát.'
          : 'Ba hạng mục luôn thuộc khách hàng ở mọi dịch vụ: <b>phân loại dữ liệu</b>, <b>cấu hình IAM</b>, <b>thiết lập firewall ở mức tài nguyên</b>. Và một hạng mục luôn thuộc AWS: <b>an ninh vật lý của data center</b>.')+'</p></div>';
    }
    U.$('#srmBody').innerHTML = h;
    U.$('#srmBody').addEventListener('click', function(e){
      var b = e.target.closest('[data-a]');
      if(b){ answers[+b.getAttribute('data-ix')] = b.getAttribute('data-a'); paint(); return; }
      if(e.target.id === 'srmReset'){ answers = {}; order = U.shuffle(ITEMS.map(function(_,i){ return i; })); paint(); }
    });
  }
  paint();
}

/* ---------- 4. TCP handshake ---------- */
function initTcp(){
  var STEPS = [
    { n:'1 · SYN', note:'Client gửi một segment có cờ <b>SYN</b> kèm một sequence number ngẫu nhiên gọi là <span class="mono">cs</span>. Lúc này client mới chỉ nói "tôi muốn mở kết nối", chưa biết server có nghe không.',
      c:'tcp/23060', s:'tcp/443', dir:1, lab:'SYN · seq = cs' },
    { n:'2 · SYN-ACK', note:'Server tăng <span class="mono">cs</span> lên 1, chọn sequence riêng <span class="mono">ss</span>, rồi gửi segment có <b>cả SYN và ACK</b>: seq = ss, ack = cs+1. Server đã xác nhận nghe được client, nhưng chưa biết client có nghe được mình.',
      c:'tcp/23060', s:'tcp/443', dir:-1, lab:'SYN+ACK · seq = ss · ack = cs+1' },
    { n:'3 · ACK', note:'Client tăng <span class="mono">ss</span> lên 1, gửi segment <b>ACK</b>: seq = cs+2, ack = ss+1. Giờ cả hai bên đều biết bên kia nghe được — vòng xác nhận khép lại. Đây chính là lý do cần đúng ba bước, không phải hai.',
      c:'tcp/23060', s:'tcp/443', dir:1, lab:'ACK · seq = cs+2 · ack = ss+1' },
    { n:'4 · Kết nối mở', note:'Kết nối được tạo. Client có thể gửi data. Mỗi segment từ đây đều gắn vào kết nối này để kiểm tra lỗi, sắp xếp thứ tự và truyền lại khi cần — những việc mà Layer 3 không làm.',
      c:'tcp/23060', s:'tcp/443', dir:2, lab:'DATA →' }
  ];
  var cur = 0;
  function paint(){
    U.$('#tcpSteps').innerHTML = STEPS.map(function(s,i){
      return '<button class="stepbtn'+(i===cur?' on':'')+'" data-s="'+i+'">'+s.n+'</button>';
    }).join('');
    var s = STEPS[cur];
    var arrow = s.dir === 1
      ? '<path d="M150 62 L430 62" stroke="var(--accent)" stroke-width="2" marker-end="url(#tp)"/>'
      : (s.dir === -1 ? '<path d="M430 62 L150 62" stroke="var(--blue)" stroke-width="2" marker-end="url(#tp2)"/>'
      : '<path d="M150 54 L430 54" stroke="var(--good)" stroke-width="2" marker-end="url(#tp3)"/><path d="M430 72 L150 72" stroke="var(--good)" stroke-width="2" marker-end="url(#tp4)"/>');
    U.$('#tcpFig').innerHTML = '<figure class="fig"><svg viewBox="0 0 580 118" role="img" aria-label="Sơ đồ bắt tay ba bước">'+
      '<defs>'+
      '<marker id="tp" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="var(--accent)"/></marker>'+
      '<marker id="tp2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="var(--blue)"/></marker>'+
      '<marker id="tp3" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="var(--good)"/></marker>'+
      '<marker id="tp4" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="var(--good)"/></marker>'+
      '</defs>'+
      '<g font-family="IBM Plex Mono, monospace" font-size="11">'+
      '<rect x="8" y="38" width="138" height="48" rx="7" fill="var(--surface)" stroke="var(--line-strong)"/>'+
      '<text x="77" y="58" text-anchor="middle" fill="var(--ink)" font-size="12">Client</text>'+
      '<text x="77" y="74" text-anchor="middle" fill="var(--ink-3)">'+s.c+'</text>'+
      '<rect x="434" y="38" width="138" height="48" rx="7" fill="var(--surface)" stroke="var(--line-strong)"/>'+
      '<text x="503" y="58" text-anchor="middle" fill="var(--ink)" font-size="12">Server</text>'+
      '<text x="503" y="74" text-anchor="middle" fill="var(--ink-3)">'+s.s+'</text>'+
      arrow +
      '<text x="290" y="26" text-anchor="middle" fill="var(--ink-2)" font-size="11.5">'+s.lab+'</text>'+
      '<text x="290" y="106" text-anchor="middle" fill="var(--ink-3)" font-size="10">cổng tạm thời của client · cổng tin cậy 443 của server</text>'+
      '</g></svg></figure>';
    U.$('#tcpNote').innerHTML = '<span class="nt">'+s.n+'</span><p>'+s.note+'</p>';
    U.$('#tcpSteps').addEventListener('click', function(e){
      var b = e.target.closest('[data-s]'); if(!b) return;
      cur = +b.getAttribute('data-s'); paint();
    });
  }
  paint();
}

/* ---------- 5. NAT ---------- */
function initNat(){
  var MODES = [
    { k:'Static NAT', aws:'Internet Gateway với Elastic IP',
      d:'Một private IP được gán cố định cho một public IP. Mapping hai chiều nên <b>bên ngoài khởi tạo kết nối vào được</b> — đó chính là cơ chế của một EC2 có Elastic IP trong public subnet, và cũng là lý do nó cần Security Group chặt.',
      rows:[['10.0.0.123','—','144.56.6.16','—'],['10.0.0.10','—','144.56.6.17','—']],
      hdr:['Private IP','Private Port','Public IP','Public Port'] },
    { k:'Dynamic NAT', aws:'Ít dùng trực tiếp trên AWS',
      d:'Public IP được cấp phát tạm thời từ một pool. Ở mỗi thời điểm vẫn là <b>1:1</b>, nhưng nhiều thiết bị dùng chung một public IP <em>theo thời gian</em>. Hạn chế lớn nhất: nếu pool cạn thì truy cập ra ngoài bị lỗi.',
      rows:[['10.0.0.10','—','52.95.36.67','—'],['10.0.0.42','—','52.95.36.66','—'],['10.0.0.44','—','<span style="color:var(--bad)">pool cạn</span>','—']],
      hdr:['Private IP','Private Port','Public IP','Public Port'] },
    { k:'PAT', aws:'NAT Gateway',
      d:'Nhiều private IP dùng <b>một</b> public IP, phân biệt bằng <b>public port</b>. Thiết bị NAT ghi nhớ cả source IP và source port. Vì bảng chỉ có entry cho kết nối do bên trong khởi tạo, <b>Internet không thể tự vào</b> — đây là tác dụng phụ có lợi khiến private subnet an toàn hơn.',
      rows:[['10.0.0.42','32768','52.95.36.67','1337'],['10.0.0.43','32769','52.95.36.67','1338'],['10.0.0.44','32768','52.95.36.67','1339']],
      hdr:['Private IP','Private Port','Public IP','Public Port'] }
  ];
  var cur = 2;
  function paint(){
    U.$('#natSteps').innerHTML = MODES.map(function(m,i){
      return '<button class="stepbtn'+(i===cur?' on':'')+'" data-n="'+i+'">'+m.k+'</button>';
    }).join('');
    var m = MODES[cur];
    var h = '<div class="note why" style="font-size:13px"><span class="nt">'+m.k+' · trên AWS là '+U.esc(m.aws)+'</span><p>'+m.d+'</p></div>';
    h += '<div class="tw" style="margin-top:12px"><table class="t"><thead><tr>'+
      m.hdr.map(function(x){ return '<th class="mono">'+x+'</th>'; }).join('')+'</tr></thead><tbody>'+
      m.rows.map(function(r){ return '<tr>'+r.map(function(c){ return '<td class="mono">'+c+'</td>'; }).join('')+'</tr>'; }).join('')+
      '</tbody></table></div>';
    h += '<div class="note" style="margin-top:12px;font-size:13px"><span class="nt">Chỉ cho IPv4</span><p>NAT không dùng cho IPv6 vì IPv6 không thiếu địa chỉ. Với IPv6, AWS dùng <b>Egress-Only Internet Gateway</b> để đạt hiệu quả tương đương: ra được, không vào được.</p></div>';
    U.$('#natBody').innerHTML = h;
    U.$('#natSteps').addEventListener('click', function(e){
      var b = e.target.closest('[data-n]'); if(!b) return;
      cur = +b.getAttribute('data-n'); paint();
    });
  }
  paint();
}

/* ---------- 6. Support picker ---------- */
function initSup(){
  var PLANS = ['Basic','Developer','Business','Enterprise'];
  var NEED = [
    ['Chỉ cần tài liệu, whitepaper và forum', 0],
    ['Xem được AWS Health Dashboard', 0],
    ['Gửi email cho kỹ sư AWS trong giờ làm việc', 1],
    ['Nhiều hơn một người được mở ticket', 2],
    ['Hỗ trợ 24/7 qua điện thoại và chat', 2],
    ['Toàn bộ các kiểm tra của Trusted Advisor', 2],
    ['Hỗ trợ cấu hình phần mềm của bên thứ ba', 2],
    ['Phản hồi trong 1 giờ khi production sập', 2],
    ['Được chỉ định Technical Account Manager riêng', 3],
    ['Phản hồi trong 15 phút cho hệ thống business-critical', 3]
  ];
  var PRICE = ['0 USD', 'từ 29 USD/tháng', 'từ 100 USD/tháng', 'từ 15.000 USD/tháng'];
  var picked = {};
  function paint(){
    var need = 0, any = false;
    Object.keys(picked).forEach(function(k){ if(picked[k]){ any = true; need = Math.max(need, NEED[k][1]); } });
    var h = '<div style="display:flex;flex-direction:column;gap:6px">';
    NEED.forEach(function(nd, i){
      h += '<label class="chipitem" style="cursor:pointer;gap:9px"><input type="checkbox" data-n="'+i+'"'+(picked[i]?' checked':'')+' style="accent-color:var(--accent);width:16px;height:16px;flex:0 0 auto">'+
        '<span style="flex:1">'+U.esc(nd[0])+'</span></label>';
    });
    h += '</div>';
    h += '<div class="note '+(any?'tip':'')+'" style="margin-top:13px;font-size:13px"><span class="nt">Gói thấp nhất đáp ứng</span>'+
      '<p>'+(any
        ? '<b style="font-size:15px">AWS '+PLANS[need]+'</b> — '+PRICE[need]+'.'+
          (need===0 ? ' Mọi AWS account đều có gói này, không mất phí.' : '')+
          (need===2 ? ' Business là mốc quan trọng nhất trong đề thi: đây là gói thấp nhất có hỗ trợ 24/7 qua điện thoại và đủ các kiểm tra Trusted Advisor.' : '')+
          (need===3 ? ' Chỉ Enterprise có TAM riêng và mức phản hồi 15 phút.' : '')+
          (need===1 ? ' Developer chỉ có email, trong giờ làm việc, và giới hạn một contact.' : '')
        : 'Chọn một hoặc nhiều yêu cầu ở trên để xem gói phù hợp.')+'</p></div>';
    U.$('#supBody').innerHTML = h;
    U.$('#supBody').addEventListener('change', function(e){
      var c = e.target.closest('[data-n]'); if(!c) return;
      picked[+c.getAttribute('data-n')] = c.checked; paint();
    });
  }
  paint();
}
})();
