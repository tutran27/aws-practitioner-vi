/* ===== Module 05 — Mạng máy tính nền tảng ===== */
AWSX.addLessons('m5', [
{
id:'m5-1', title:'Network, LAN và WAN', sub:'Các thiết bị cơ bản và việc chúng thực sự làm', mins:8,
body:`
<p class="lead">Một network gồm hai hoặc nhiều thiết bị kết nối với nhau. Mục đích: chia sẻ tài nguyên và tệp, giao tiếp giữa chúng, bảo mật thông qua phân quyền, và giảm chi phí vì có thể cài đặt phần mềm theo nhóm.</p>

<h2>Năm thiết bị trong một mạng nội bộ</h2>
<div class="tw"><table class="t">
<thead><tr><th>Thiết bị</th><th>Việc nó làm</th><th>Điểm cần nhớ</th></tr></thead>
<tbody>
<tr><td><strong>Modem</strong><br>Bộ điều chế</td><td>Giải mã tín hiệu Internet từ nhà cung cấp để thiết bị điện tử hiểu được</td><td>Cầu nối giữa nhà bạn và nhà mạng</td></tr>
<tr><td><strong>Router</strong><br>Bộ định tuyến</td><td>Chia sẻ Internet đến các thiết bị khác, giảm tải lưu lượng mạng</td><td>Phụ thuộc vào modem. Làm việc ở <strong>Layer 3</strong>, quyết định theo địa chỉ IP</td></tr>
<tr><td><strong>Switch</strong><br>Thiết bị chuyển mạch</td><td>Phân biệt các thiết bị thông qua địa chỉ MAC để biết dữ liệu cần đến đâu. Tại một thời điểm có thể vừa nhận vừa gửi</td><td>Làm việc ở <strong>Layer 2</strong>. Đây là thiết bị thông minh thay thế Hub</td></tr>
<tr><td><strong>Hub</strong><br>Trung tâm kết nối</td><td>Tại một thời điểm chỉ cho phép chuyển tin <em>hoặc</em> nhận tin. Không phân biệt đích đến, tất cả các cổng nhận thông tin như nhau</td><td>Làm việc ở <strong>Layer 1</strong>. Đã lỗi thời vì gây tắc nghẽn và không bảo mật</td></tr>
<tr><td><strong>Adapter</strong><br>Card mạng</td><td>Gửi và nhận chuỗi bit qua môi trường truyền dẫn</td><td>Nơi địa chỉ MAC được ghi vào</td></tr>
</tbody></table></div>

<div class="note why"><span class="nt">Vì sao Switch thắng Hub</span>
<p>Hub lặp lại tín hiệu ra mọi cổng. Nên nếu máy A gửi cho máy B, thì máy C và D cũng nhận được — vừa lãng phí băng thông, vừa là lỗ hổng bảo mật. Và vì Hub chỉ làm một việc tại một thời điểm, càng nhiều máy càng nhiều xung đột. Switch học địa chỉ MAC của từng cổng nên gửi đúng nơi, và cho phép nhiều cặp máy nói chuyện song song.</p></div>

<h2>LAN và WAN</h2>
<div class="kv">
  <div><b>LAN</b><span><strong>Local Area Network</strong> — mạng trong phạm vi hẹp: một nhà, một tầng, một toà nhà. Thiết bị trong cùng LAN nói chuyện trực tiếp bằng địa chỉ MAC ở Layer 2</span></div>
  <div><b>WAN</b><span><strong>Wide Area Network</strong> — nối nhiều LAN cách xa nhau lại với nhau, thông qua định tuyến ở Layer 3. Internet là WAN lớn nhất</span></div>
</div>

<div class="note tip"><span class="nt">Liên hệ với AWS</span>
<p>Các khái niệm này không bị bỏ đi khi lên cloud, chúng chỉ trở thành ảo. Một <strong>VPC</strong> giống một mạng riêng bạn thuê; <strong>subnet</strong> giống phân đoạn LAN; <strong>route table</strong> làm đúng việc của router; <strong>Security Group</strong> làm việc của firewall trên từng máy. Học kỹ module này sẽ khiến module 06 trở nên hiển nhiên.</p></div>
`
},
{
id:'m5-2', title:'Mô hình OSI 7 lớp', sub:'Bản đồ để định vị mọi vấn đề mạng', mins:9,
body:`
<p class="lead">OSI chia việc truyền dữ liệu thành bảy lớp, mỗi lớp chỉ lo một việc và chỉ nói chuyện với lớp ngay trên và ngay dưới nó. Ích lợi thực tế: khi có sự cố, bạn xác định được nó thuộc lớp nào và không mất thời gian tìm sai chỗ.</p>

<h2>Bảy lớp, từ trên xuống</h2>
<div class="tw"><table class="t">
<thead><tr><th>Lớp</th><th>Tên</th><th>Nhiệm vụ</th><th>Đơn vị dữ liệu</th></tr></thead>
<tbody>
<tr><td class="mono">7</td><td><strong>Application</strong></td><td>Các giao thức và ứng dụng giúp giao tiếp giữa con người và môi trường mạng</td><td>Data</td></tr>
<tr><td class="mono">6</td><td><strong>Presentation</strong></td><td>Phiên dịch và chuyển đổi cú pháp, ngữ nghĩa của dữ liệu khi truyền; mã hoá và nén</td><td>Data</td></tr>
<tr><td class="mono">5</td><td><strong>Session</strong></td><td>Thiết lập và duy trì các phiên làm việc giữa các đối tượng ở cùng một thời điểm</td><td>Data</td></tr>
<tr><td class="mono">4</td><td><strong>Transport</strong></td><td>Vận chuyển gói tin giữa các máy chủ (end-to-end). Kiểm soát lỗi và luồng tin</td><td>Segment</td></tr>
<tr><td class="mono">3</td><td><strong>Network</strong></td><td>Điều phối đường đi của gói tin trong cùng một mạng hoặc khác mạng</td><td>Packet</td></tr>
<tr><td class="mono">2</td><td><strong>Data Link</strong></td><td>Kiểm soát luồng, lỗi và tạo/gỡ khung thông tin (frame) khi di chuyển giữa Layer 1 và Layer 3</td><td>Frame</td></tr>
<tr><td class="mono">1</td><td><strong>Physical</strong></td><td>Đảm bảo yêu cầu truyền/nhận tin — chuỗi bit — thông qua adapter</td><td>Bit</td></tr>
</tbody></table></div>

<div class="note tip"><span class="nt">Cách nhớ</span>
<p>Từ dưới lên: <strong>P</strong>hysical, <strong>D</strong>ata link, <strong>N</strong>etwork, <strong>T</strong>ransport, <strong>S</strong>ession, <strong>P</strong>resentation, <strong>A</strong>pplication. Câu tiếng Anh thường dùng: <em>Please Do Not Throw Sausage Pizza Away</em>.</p></div>

<h2>Nguyên lý đóng gói</h2>
<p>Khi dữ liệu đi xuống, mỗi lớp bọc thêm một lớp vỏ (header) rồi chuyển xuống lớp dưới. Khi tới đích, mỗi lớp bóc đúng lớp vỏ của mình rồi chuyển lên. Đó là lý do:</p>
<ul>
<li><strong>Segment</strong> của Layer 4 được đóng gói bên trong <strong>Packet</strong> của Layer 3.</li>
<li><strong>Packet</strong> được đóng gói bên trong <strong>Frame</strong> của Layer 2.</li>
<li><strong>Frame</strong> được biến thành chuỗi bit ở Layer 1.</li>
</ul>

<h2>Những lớp quan trọng cho bài thi AWS</h2>
<p>CLF-C02 không hỏi chi tiết OSI, nhưng ba lớp sau xuất hiện gián tiếp rất nhiều:</p>
<div class="kv">
  <div><b>Layer 3 / 4</b><span>Security Group và NACL làm việc ở đây — chúng lọc theo IP, port và protocol. <strong>Network Load Balancer</strong> cũng ở Layer 4</span></div>
  <div><b>Layer 7</b><span><strong>Application Load Balancer</strong> và <strong>AWS WAF</strong> làm việc ở đây — chúng đọc được đường dẫn URL, header, nội dung HTTP</span></div>
</div>
<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Câu hỏi "cần định tuyến theo đường dẫn URL, ví dụ <code>/api</code> đi tới một nhóm server và <code>/images</code> đi tới nhóm khác" → bắt buộc là <strong>Application Load Balancer</strong> ở Layer 7. Network Load Balancer ở Layer 4 không đọc được URL vì nó chỉ thấy IP và port.</p></div>
`
},
{
id:'m5-3', title:'Layer 1 — Physical', sub:'Bit, môi trường truyền và vấn đề xung đột', mins:6,
body:`
<p class="lead">Layer 1 chỉ làm một việc: biến dữ liệu thành tín hiệu vật lý và đẩy ra đường truyền. Nó không biết gì về địa chỉ, không biết gì về thứ tự, không biết gì về lỗi.</p>

<h2>Ba môi trường truyền</h2>
<ul>
<li><strong>Copper</strong> — cáp đồng. Truyền bằng điện. Rẻ, dễ lắp, nhưng bị nhiễu và giới hạn khoảng cách.</li>
<li><strong>Fibre</strong> — cáp quang. Truyền bằng ánh sáng. Băng thông rất cao, đi xa, không bị nhiễu điện từ.</li>
<li><strong>Wifi</strong> — sóng radio. Tiện, nhưng băng thông dùng chung và dễ nhiễu.</li>
</ul>
<p>Dữ liệu ở lớp này chỉ là chuỗi binary: <span class="mono">0 1 0 1 0 1 1 0 0 0 1 0</span>.</p>

<h2>Hub và vấn đề tắc nghẽn</h2>
<p>Hub là thiết bị Layer 1 điển hình, với hai tính chất:</p>
<ol>
<li>Trong một thời điểm chỉ cho phép chuyển tin <strong>hoặc</strong> nhận tin.</li>
<li>Không phân biệt đích đến — tất cả các cổng nhận thông tin như nhau, <em>kể cả khi tín hiệu đó là lỗi</em>.</li>
</ol>
<p>Hệ quả: khi nhiều thiết bị truyền tin qua lại cho nhau cùng thời điểm thì xảy ra tắc nghẽn. Và vì Layer 1 chưa có thiết bị phân phối truy cập cũng như chưa có cách xác định điểm tắc nghẽn, không ai biết vấn đề đến từ đâu.</p>

<div class="note why"><span class="nt">Đây là lý do cần Layer 2</span>
<p>Layer 1 không có khái niệm "gói tin của ai gửi cho ai". Nên không thể phát hiện xung đột, không thể gửi lại đúng chỗ, không thể biết tín hiệu nào dành cho mình. Layer 2 ra đời để thêm vào ba thứ đó: <strong>địa chỉ</strong>, <strong>khung dữ liệu có ranh giới rõ ràng</strong>, và <strong>cơ chế phát hiện xung đột</strong>.</p></div>
`
},
{
id:'m5-4', title:'Layer 2 — Data Link', sub:'Địa chỉ MAC, frame, và vì sao Switch thay thế Hub', mins:9,
body:`
<p class="lead">Layer 2 thêm hai thứ quan trọng vào Layer 1: <strong>địa chỉ MAC</strong> để biết gửi cho ai, và <strong>frame</strong> để dữ liệu có ranh giới rõ ràng. Đây là lớp mà mạng nội bộ thực sự hoạt động.</p>

<h2>Địa chỉ MAC</h2>
<p>MAC (Media Access Control) là địa chỉ vật lý gắn với một network interface. Quan hệ quan trọng:</p>
<div class="kv">
  <div><b>MAC ↔ Interface</b><span>Quan hệ <strong>1–1</strong>: mỗi network interface có đúng một địa chỉ MAC</span></div>
  <div><b>Device ↔ MAC</b><span>Quan hệ <strong>1–N</strong>: một thiết bị có thể có nhiều interface nên có nhiều MAC. Ví dụ laptop có cả cổng Ethernet và wifi</span></div>
</div>
<p>MAC viết dạng sáu cặp hex: <span class="mono">1a:32:ff:c2:7c:57</span>.</p>

<h2>Frame chứa gì</h2>
<ul>
<li><strong>Địa chỉ MAC nguồn</strong> — ai gửi.</li>
<li><strong>Địa chỉ MAC đích</strong> — gửi cho ai.</li>
<li><strong>Data</strong> — phần nội dung, thường là một IP packet hoặc một ARP request.</li>
</ul>

<h2>Quá trình gửi một frame</h2>
<ol>
<li>Máy bên trái muốn gửi dữ liệu đến <span class="mono">1a:32:ff:c2:7c:57</span>. Layer 2 tạo ra frame F1 với MAC nguồn và MAC đích.</li>
<li>Layer 2 kiểm tra xem thiết bị truyền có đang rảnh hay không.</li>
<li>Nếu rảnh, Layer 1 nhận frame, chuyển đổi thành chuỗi bit và truyền tải.</li>
<li>Layer 1 của máy nhận lấy chuỗi bit, dựng lại frame rồi chuyển lên Layer 2 của nó.</li>
<li>Layer 2 máy nhận kiểm tra MAC đích. Nếu đúng là mình thì bóc lấy phần data; nếu không thì bỏ.</li>
<li>Khi muốn trả lời, máy nhận tạo frame F2 theo quy trình ngược lại.</li>
<li>Nếu <strong>xảy ra va chạm</strong> — hai máy truyền cùng thời điểm — thì cả hai cùng gián đoạn lại một khoảng thời gian <strong>ngẫu nhiên</strong> rồi thử lại.</li>
</ol>
<div class="note why"><span class="nt">Vì sao khoảng chờ phải ngẫu nhiên</span>
<p>Nếu cả hai máy chờ đúng một khoảng thời gian cố định rồi gửi lại, chúng sẽ va chạm lần nữa, rồi lần nữa, mãi mãi. Khoảng chờ ngẫu nhiên đảm bảo xác suất hai máy lại trùng nhau giảm dần theo mỗi lần thử.</p></div>

<h2>Layer 2 với Hub so với Layer 2 với Switch</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>Qua Hub</th><th>Qua Switch</th></tr></thead>
<tbody>
<tr><td><strong>Hiểu frame?</strong></td><td>Không. Hub là thiết bị Layer 1, nó không biết frame là gì</td><td>Có. Switch phân giải được cả MAC và frame</td></tr>
<tr><td><strong>Gửi đi đâu?</strong></td><td>Gửi lại frame cho <em>tất cả</em> các máy, giống nhau</td><td>Tra bảng địa chỉ MAC và gửi qua đúng cổng riêng. Nếu MAC chưa có trong bảng thì mới gửi đến tất cả các cổng</td></tr>
<tr><td><strong>Song song?</strong></td><td>Không. Chỉ nhận <em>hoặc</em> truyền tại một thời điểm, nên phản hồi cùng lúc sẽ gây sự cố</td><td>Có. Nhiều cặp máy nói chuyện đồng thời</td></tr>
<tr><td><strong>Bảo mật</strong></td><td>Kém — mọi máy thấy mọi frame</td><td>Tốt hơn — frame chỉ tới đúng cổng đích</td></tr>
</tbody></table></div>
<p>Bảng địa chỉ MAC của switch <strong>ban đầu trống</strong>. Switch học dần: mỗi lần nhận một frame, nó ghi nhận MAC nguồn ứng với cổng nào. Sau một thời gian ngắn, bảng đầy đủ và switch gần như không còn phải broadcast.</p>
`
},
{
id:'m5-5', title:'Layer 3 — IP và định tuyến', sub:'Vì sao cần IP khi đã có MAC', mins:8,
body:`
<p class="lead">Layer 2 chỉ dùng được cho mạng nội bộ phạm vi hẹp. Nếu khoảng cách xa, các mạng phải được kết nối từ điểm đến điểm — và đó là việc của Layer 3.</p>

<h2>Internet Protocol làm gì</h2>
<p>IP là giao thức Layer 3 sử dụng <strong>địa chỉ IP</strong> và <strong>routing</strong> để di chuyển dữ liệu giữa các mạng LAN thông qua kết nối point-to-point trực tiếp.</p>
<div class="note why"><span class="nt">Vì sao MAC không đủ</span>
<p>Địa chỉ MAC <em>phẳng</em> — nó không mang thông tin về vị trí. Biết MAC <span class="mono">1a:32:ff:c2:7c:57</span> không cho bạn biết thiết bị đó ở Hà Nội hay Tokyo. Muốn định tuyến toàn cầu, router sẽ phải lưu bảng chứa hàng tỷ địa chỉ MAC — bất khả thi. Địa chỉ IP thì <em>có cấu trúc</em>: nó gồm phần network và phần host, nên router chỉ cần biết đường tới một network, không cần biết từng máy.</p></div>

<h2>Router thay frame ở mỗi chặng</h2>
<p>Đây là điểm cốt lõi và nhiều người hiểu sai. Khi một packet đi qua nhiều mạng:</p>
<ul>
<li><strong>IP packet không đổi</strong> trong suốt hành trình — địa chỉ IP nguồn và đích giữ nguyên.</li>
<li><strong>Frame bị xoá và tạo lại</strong> ở mỗi chặng. Các thiết bị router (Layer 3) xoá những gói frame và thêm mới lại chúng qua mỗi bước nhảy vị trí.</li>
</ul>
<p>Lý do: frame dùng địa chỉ MAC, và MAC chỉ có nghĩa trong phạm vi một mạng nội bộ. Khi packet sang mạng khác, nó cần một frame mới với MAC của chặng tiếp theo.</p>

<figure class="fig">
<svg viewBox="0 0 660 130" role="img" aria-label="Packet giữ nguyên, frame đổi qua từng chặng">
 <g font-family="IBM Plex Mono, monospace" font-size="10">
  <rect x="10" y="48" width="104" height="44" rx="6" fill="var(--surface)" stroke="var(--line-strong)"/>
  <text x="62" y="68" text-anchor="middle" fill="var(--ink)" font-size="11">Máy A</text>
  <text x="62" y="83" text-anchor="middle" fill="var(--ink-3)">LAN 1</text>
  <rect x="190" y="48" width="90" height="44" rx="6" fill="var(--blue-soft)" stroke="var(--blue)"/>
  <text x="235" y="74" text-anchor="middle" fill="var(--blue)" font-size="11">Router 1</text>
  <rect x="356" y="48" width="90" height="44" rx="6" fill="var(--blue-soft)" stroke="var(--blue)"/>
  <text x="401" y="74" text-anchor="middle" fill="var(--blue)" font-size="11">Router 2</text>
  <rect x="522" y="48" width="128" height="44" rx="6" fill="var(--surface)" stroke="var(--line-strong)"/>
  <text x="586" y="68" text-anchor="middle" fill="var(--ink)" font-size="11">Máy B</text>
  <text x="586" y="83" text-anchor="middle" fill="var(--ink-3)">LAN 3</text>

  <path d="M114 70 L186 70" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#a2)"/>
  <path d="M280 70 L352 70" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#a2)"/>
  <path d="M446 70 L518 70" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#a2)"/>
  <text x="150" y="62" text-anchor="middle" fill="var(--accent)">Frame 1</text>
  <text x="316" y="62" text-anchor="middle" fill="var(--accent)">Frame 2</text>
  <text x="482" y="62" text-anchor="middle" fill="var(--accent)">Frame 3</text>
  <text x="330" y="20" text-anchor="middle" fill="var(--good)" font-size="11">IP Packet — không đổi từ A tới B</text>
  <path d="M120 28 L540 28" stroke="var(--good)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="330" y="118" text-anchor="middle" fill="var(--ink-3)">Frame được tạo lại ở mỗi chặng vì MAC chỉ có nghĩa trong một mạng</text>
 </g>
 <defs><marker id="a2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
  <path d="M0 0 L7 3.5 L0 7 z" fill="var(--accent)"/></marker></defs>
</svg>
<figcaption>Tầng 3 lo đường đi toàn trình; tầng 2 lo từng chặng. Đó là lý do hai lớp này không thay thế nhau.</figcaption>
</figure>
`
},
{
id:'m5-6', title:'Cấu trúc địa chỉ IPv4 và IPv6', sub:'Phần network, phần host, và không gian địa chỉ', mins:9,
body:`
<p class="lead">Một địa chỉ IPv4 gồm <strong>32 bit</strong>, viết thành bốn số thập phân cách nhau bởi dấu chấm, mỗi số có giá trị từ 0 đến 255 vì mỗi số đại diện cho 8 bit.</p>

<h2>Hai phần của một địa chỉ IP</h2>
<p>Mọi địa chỉ IP đều gồm một phần là <strong>network</strong> và phần còn lại là <strong>host</strong>. Nếu hai địa chỉ IP có phần network giống nhau thì chúng cùng chung một mạng; ngược lại thì khác mạng.</p>
<div class="fig">
<p class="mono" style="font-size:14px;overflow-x:auto">133 . 33 . &nbsp;&nbsp;3 . &nbsp;&nbsp;7<br>10000101 . 00100001 . 00000011 . 00000111</p>
<figcaption>Với tiền tố /16, hai octet đầu là network, hai octet sau là host. Vậy <span class="mono">133.33.3.7</span> và <span class="mono">133.33.33.37</span> cùng mạng, nhưng khác host.</figcaption>
</div>

<h2>Cách đổi một octet sang binary</h2>
<p>Mỗi octet có 8 vị trí với trọng số giảm dần: 128, 64, 32, 16, 8, 4, 2, 1. Bật bit nào thì cộng trọng số đó.</p>
<div class="tw"><table class="t">
<thead><tr><th>Trọng số</th><th class="mono">128</th><th class="mono">64</th><th class="mono">32</th><th class="mono">16</th><th class="mono">8</th><th class="mono">4</th><th class="mono">2</th><th class="mono">1</th></tr></thead>
<tbody><tr><td><strong>133 =</strong></td><td class="mono">1</td><td class="mono">0</td><td class="mono">0</td><td class="mono">0</td><td class="mono">0</td><td class="mono">1</td><td class="mono">0</td><td class="mono">1</td></tr></tbody>
</table></div>
<p>128 + 4 + 1 = 133. Trang này có công cụ hiển thị binary trực quan cho bất kỳ địa chỉ nào, trong mục Công cụ.</p>

<h2>Không gian địa chỉ</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>IPv4</th><th>IPv6</th></tr></thead>
<tbody>
<tr><td><strong>Số bit</strong></td><td class="mono">32</td><td class="mono">128</td></tr>
<tr><td><strong>Số địa chỉ</strong></td><td class="mono">2³² = 4.294.967.296</td><td class="mono">2¹²⁸ ≈ 3,4 × 10³⁸</td></tr>
<tr><td><strong>Cách viết</strong></td><td>Bốn số thập phân: <span class="mono">192.168.1.1</span></td><td>Tám nhóm hex: <span class="mono">2001:0db8::1</span></td></tr>
</tbody></table></div>
<p>Để cảm nhận độ lớn: dân số thế giới khoảng 8 tỷ người, nhưng IPv4 chỉ có khoảng 4,3 tỷ địa chỉ. Còn không gian IPv6 tương đương khoảng <span class="mono">79.228.163.000.000.000.000.000.000.000</span> lần toàn bộ Internet IPv4.</p>

<h2>Cấu trúc header của packet</h2>
<p>Hai phiên bản có cấu trúc header khác nhau. IPv4 có nhiều trường hơn và phức tạp hơn; IPv6 được thiết kế lại cho gọn và nhanh hơn khi router xử lý:</p>
<div class="tw"><table class="t">
<thead><tr><th>IPv4 header có</th><th>IPv6 header có</th></tr></thead>
<tbody>
<tr><td>Version, Header Length, Type of Service, Total Length</td><td>Version, Traffic Class, Flow Label</td></tr>
<tr><td>Identification, IP Flags, Fragment Offsets</td><td>Payload Length, Next Header, Hop Limit</td></tr>
<tr><td>Time to Live, Protocol, Header Checksum</td><td>—</td></tr>
<tr><td>Source IP, Destination IP, IP Options</td><td>Source IP, Destination IP</td></tr>
</tbody></table></div>
<p>Cả hai đều chứa phần DATA, và phần DATA đó chính là segment của Layer 4.</p>

<div class="note trap"><span class="nt">Liên hệ với AWS</span>
<p>Trong một <strong>VPC</strong> bạn phải chọn CIDR IPv4 bắt buộc, và có thể thêm một dải IPv6 tuỳ chọn. Một điểm đề thi có hỏi: <strong>NAT chỉ dành cho IPv4</strong>, không dùng cho IPv6 — với IPv6 thì AWS dùng Egress-Only Internet Gateway.</p></div>
`
},
{
id:'m5-7', title:'Subnet mask và các lớp địa chỉ', sub:'Phân chia network và host, lớp A tới E', mins:8,
body:`
<p class="lead">Subnet mask là thứ quyết định bao nhiêu bit trong địa chỉ IP dành cho network và bao nhiêu bit dành cho host. Chính nó chia IP vào các địa chỉ host và network.</p>

<h2>Năm lớp địa chỉ truyền thống</h2>
<div class="tw"><table class="t">
<thead><tr><th>Lớp</th><th>Dải</th><th>Số network</th><th>IP mỗi network</th><th>Dành cho</th></tr></thead>
<tbody>
<tr><td><strong>A</strong></td><td class="mono">0.0.0.0 → 127.255.255.255</td><td class="mono">128</td><td class="mono">16.777.216</td><td>Tổ chức rất lớn</td></tr>
<tr><td><strong>B</strong></td><td class="mono">128.0.0.0 → 191.255.255.255</td><td class="mono">16.384</td><td class="mono">65.536</td><td>Tổ chức vừa</td></tr>
<tr><td><strong>C</strong></td><td class="mono">192.0.0.0 → 223.255.255.255</td><td class="mono">2.097.152</td><td class="mono">256</td><td>Mạng nhỏ</td></tr>
<tr><td><strong>D</strong></td><td class="mono">224.0.0.0 → 239.255.255.255</td><td colspan="2" class="mono">—</td><td>Multicast</td></tr>
<tr><td><strong>E</strong></td><td class="mono">240.0.0.0 → 255.255.255.255</td><td colspan="2" class="mono">—</td><td>Nghiên cứu, dự trữ</td></tr>
</tbody></table></div>

<div class="note why"><span class="nt">Vì sao hệ thống lớp bị thay thế</span>
<p>Hệ thống lớp quá thô. Một công ty cần 300 địa chỉ sẽ phải lấy cả một lớp B với 65.536 địa chỉ, vì lớp C chỉ có 256 là không đủ. Hơn 65.000 địa chỉ bị bỏ trống. Đó chính là lý do <strong>CIDR</strong> ra đời năm 1993 — nội dung bài tiếp theo.</p></div>

<h2>Các dải IP riêng (private)</h2>
<p>Ba dải sau được dành riêng cho mạng nội bộ, không định tuyến được trên Internet. Đây là dải bạn dùng khi tạo VPC:</p>
<div class="kv">
  <div><b>10.0.0.0/8</b><span>10.0.0.0 → 10.255.255.255 — khoảng 16,7 triệu địa chỉ. Dải AWS khuyến nghị dùng cho VPC</span></div>
  <div><b>172.16.0.0/12</b><span>172.16.0.0 → 172.31.255.255 — khoảng 1 triệu địa chỉ. Default VPC của AWS nằm trong dải này</span></div>
  <div><b>192.168.0.0/16</b><span>192.168.0.0 → 192.168.255.255 — 65.536 địa chỉ. Dải mà router wifi gia đình thường dùng</span></div>
</div>
<div class="note trap"><span class="nt">Điểm thực tế quan trọng</span>
<p>Khi thiết kế nhiều VPC, hãy chọn các dải CIDR <strong>không trùng nhau</strong>. Hai VPC có CIDR trùng thì <em>không thể</em> peering với nhau — và sửa về sau rất đắt vì phải tạo lại VPC và dời toàn bộ tài nguyên.</p></div>
`
},
{
id:'m5-8', title:'CIDR và subnetting', sub:'Đọc được /16 tới /28 trong vài giây', mins:10,
body:`
<p class="lead">CIDR — Classless Inter-Domain Routing — là phương thức định vị địa chỉ IP giúp cải thiện việc phân bổ địa chỉ trong mạng. Nó thay hệ thống lớp cứng bằng một tiền tố linh hoạt.</p>

<h2>Cách đọc một ký hiệu CIDR</h2>
<p>Trong <span class="mono">192.168.0.0/24</span>: con số sau dấu gạch chéo là <strong>số bit dành cho network</strong>. Còn lại <span class="mono">32 − 24 = 8</span> bit dành cho host, nên có <span class="mono">2⁸ = 256</span> địa chỉ.</p>
<div class="note tip"><span class="nt">Công thức duy nhất cần nhớ</span>
<p>Số địa chỉ = <strong>2<sup>(32 − tiền tố)</sup></strong>. Và cứ giảm tiền tố đi 1 thì số địa chỉ <strong>nhân đôi</strong>.</p></div>

<h2>Bảng tra nhanh</h2>
<div class="tw"><table class="t">
<thead><tr><th>Tiền tố</th><th>Số IP</th><th>Ví dụ với 192.168.0.0</th></tr></thead>
<tbody>
<tr><td class="mono">/16</td><td class="mono">65.536</td><td class="mono">192.168.0.0 → 192.168.255.255</td></tr>
<tr><td class="mono">/17</td><td class="mono">32.768</td><td class="mono">192.168.0.0 → 192.168.127.255</td></tr>
<tr><td class="mono">/18</td><td class="mono">16.384</td><td class="mono">192.168.0.0 → 192.168.63.255</td></tr>
<tr><td class="mono">/19</td><td class="mono">8.192</td><td class="mono">192.168.0.0 → 192.168.31.255</td></tr>
<tr><td class="mono">/20</td><td class="mono">4.096</td><td class="mono">192.168.0.0 → 192.168.15.255</td></tr>
<tr><td class="mono">/21</td><td class="mono">2.048</td><td class="mono">192.168.0.0 → 192.168.7.255</td></tr>
<tr><td class="mono">/22</td><td class="mono">1.024</td><td class="mono">192.168.0.0 → 192.168.3.255</td></tr>
<tr><td class="mono">/23</td><td class="mono">512</td><td class="mono">192.168.0.0 → 192.168.1.255</td></tr>
<tr><td class="mono">/24</td><td class="mono">256</td><td class="mono">192.168.0.0 → 192.168.0.255</td></tr>
<tr><td class="mono">/25</td><td class="mono">128</td><td class="mono">192.168.0.0 → 192.168.0.127</td></tr>
<tr><td class="mono">/26</td><td class="mono">64</td><td class="mono">192.168.0.0 → 192.168.0.63</td></tr>
<tr><td class="mono">/27</td><td class="mono">32</td><td class="mono">192.168.0.0 → 192.168.0.31</td></tr>
<tr><td class="mono">/28</td><td class="mono">16</td><td class="mono">192.168.0.0 → 192.168.0.15</td></tr>
</tbody></table></div>

<h2>Subnetting — chia nhỏ một dải</h2>
<p>Một <span class="mono">/16</span> chia được thành hai <span class="mono">/17</span>, hoặc bốn <span class="mono">/18</span>, hoặc một <span class="mono">/17</span> cộng hai <span class="mono">/18</span>. Nguyên tắc: mỗi lần tăng tiền tố lên 1 thì bạn chia dải thành hai nửa bằng nhau.</p>

<h2>Năm địa chỉ AWS giữ lại trong mỗi subnet</h2>
<p>Đây là điểm rất thực tế và đề thi có hỏi. Trong mỗi subnet của VPC, AWS lấy <strong>5 địa chỉ</strong>. Với subnet <span class="mono">10.0.0.0/24</span>:</p>
<div class="kv">
  <div><b>10.0.0.0</b><span>Địa chỉ network — luôn bị giữ lại</span></div>
  <div><b>10.0.0.1</b><span>VPC router</span></div>
  <div><b>10.0.0.2</b><span>Amazon DNS resolver</span></div>
  <div><b>10.0.0.3</b><span>Dự trữ cho nhu cầu tương lai của AWS</span></div>
  <div><b>10.0.0.255</b><span>Địa chỉ broadcast — AWS không hỗ trợ broadcast nhưng vẫn giữ địa chỉ này</span></div>
</div>
<p>Nên một <span class="mono">/24</span> có 256 địa chỉ nhưng chỉ <strong>251</strong> dùng được. Và vì AWS yêu cầu subnet nhỏ nhất là <span class="mono">/28</span> (16 địa chỉ, dùng được 11), đừng chia subnet quá nhỏ.</p>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Câu hỏi dạng "subnet <span class="mono">/28</span> có bao nhiêu địa chỉ IP khả dụng trong AWS?" Đáp án là <strong>11</strong>, không phải 16, và cũng không phải 14 như trong mạng truyền thống (nơi chỉ giữ 2 địa chỉ). AWS giữ 5.</p></div>

<h2>Giới hạn CIDR của VPC</h2>
<ul>
<li>CIDR của VPC phải nằm giữa <span class="mono">/16</span> (65.536 địa chỉ) và <span class="mono">/28</span> (16 địa chỉ).</li>
<li>CIDR của VPC <strong>không thể thu nhỏ hoặc đổi</strong> sau khi tạo. Bạn chỉ có thể <em>thêm</em> dải CIDR phụ.</li>
<li>Subnet nằm trong CIDR của VPC và không được trùng nhau.</li>
</ul>
`
},
{
id:'m5-9', title:'Route table và quá trình định tuyến', sub:'Từng bước một packet đi qua ba mạng', mins:10,
body:`
<p class="lead">Router định tuyến packet từ nguồn đến đích bằng cách so sánh địa chỉ IP đích với <strong>route table</strong> của nó. Mỗi route cho biết nơi nào sẽ gửi packet đến.</p>

<h2>Route table hoạt động ra sao</h2>
<p>Một route table gồm nhiều dòng, mỗi dòng có hai cột:</p>
<div class="tw"><table class="t">
<thead><tr><th class="mono">Destination</th><th class="mono">Next Hop / Target</th><th>Nghĩa</th></tr></thead>
<tbody>
<tr><td class="mono">55.127.1.0/24</td><td class="mono">55.127.1.123</td><td>Đi tới mạng này thì chuyển cho thiết bị đó</td></tr>
<tr><td class="mono">51.223.10.0/24</td><td class="mono">52.67.78.1</td><td>Đi tới mạng này thì chuyển cho router kia</td></tr>
<tr><td class="mono">0.0.0.0/0</td><td class="mono">52.67.78.1</td><td><strong>Default route</strong> — mọi đích không khớp dòng nào ở trên thì đi lối này</td></tr>
</tbody></table></div>
<div class="note tip"><span class="nt">Quy tắc longest prefix match</span>
<p>Khi một địa chỉ đích khớp với nhiều dòng, router chọn dòng có <strong>tiền tố dài nhất</strong> — tức dòng cụ thể nhất. Ví dụ với đích <span class="mono">10.0.5.20</span>, nếu có cả <span class="mono">10.0.0.0/16</span> và <span class="mono">10.0.5.0/24</span>, router chọn <span class="mono">/24</span>. Quy tắc này áp dụng y nguyên cho route table của VPC trên AWS.</p></div>

<h2>Theo dõi một packet đi qua ba mạng</h2>
<p>Tình huống: máy D2 ở mạng Lam (<span class="mono">133.33.3.8</span>) gửi dữ liệu cho máy D3 ở mạng Xám (<span class="mono">119.18.35.60</span>), qua hai router R1 và R2.</p>
<ol>
<li>Frame được gửi đến D2. D2 tạo ra packet P2 chứa IP đích là D3.</li>
<li>Subnet mask và IP đích cho D2 biết <strong>D3 không nằm trong mạng Lam</strong>. Vậy packet phải đi ra ngoài qua router.</li>
<li>D2 dùng <strong>ARP</strong> để tìm địa chỉ MAC của R1. Packet P2 được đóng gói cùng frame F2 và chuyển từ D2 sang R1.</li>
<li>R1 <strong>xoá frame F2</strong>, chỉ giữ lại P2, và tra route table để tìm đường tới IP đích của D3.</li>
<li>R1 biết con đường tới mạng Xám. Nó tạo ra frame F3 mới, dùng R2 làm <em>next hop</em>. P2 không thay đổi, nằm bên trong F3.</li>
<li>R2 nhận F3, <strong>xoá frame F3</strong>, giữ lại P2.</li>
<li>R2 xác thực rằng IP đích của P2 nằm trong cùng network với D3, nên dùng ARP để lấy MAC của D3.</li>
<li>R2 tạo frame F4 với MAC đích của D3 và P2 bên trong. F4 chuyển tới D3.</li>
<li>P2 hoàn thành chuyến đi. Nội dung P2 giống hệt lúc rời D2.</li>
</ol>

<div class="note why"><span class="nt">ARP là gì</span>
<p><strong>Address Resolution Protocol</strong> là giao thức mạng dùng để tìm ra địa chỉ phần cứng — địa chỉ MAC — của thiết bị từ một địa chỉ IP. Nó là cầu nối giữa Layer 3 và Layer 2: bạn biết IP muốn gửi tới, nhưng để tạo frame bạn cần MAC, và ARP lấp khoảng trống đó.</p></div>

<div class="note trap"><span class="nt">Liên hệ với AWS</span>
<p>Trong VPC, mỗi subnet được gắn <strong>đúng một route table</strong>. Điều phân biệt subnet public và private chính là nội dung route table đó: có dòng <span class="mono">0.0.0.0/0 → Internet Gateway</span> hay không. Mọi route table của VPC đều có sẵn một route <em>local</em> cho CIDR của VPC — route này không thể xoá.</p></div>
`
},
{
id:'m5-10', title:'Ba vấn đề của Layer 3', sub:'Vì sao cần thêm Layer 4', mins:6,
body:`
<p class="lead">Ở Layer 3, packet có địa chỉ IP nguồn và đích, nhưng <strong>không có phương thức chia tách</strong> và <strong>không có cơ chế kiểm soát</strong>. Mỗi packet được định tuyến một cách độc lập với nhau. Từ đó sinh ra ba vấn đề.</p>

<h2>Ba vấn đề</h2>
<div class="tw"><table class="t">
<thead><tr><th>Vấn đề</th><th>Nguyên nhân</th><th>Hệ quả</th></tr></thead>
<tbody>
<tr><td><strong>Mất packet</strong></td><td>Layer 3 không đảm bảo giao tiếp tin cậy. Packet có thể bị mất trên đường di chuyển — router quá tải thì nó bỏ packet</td><td>Người nhận không biết là mình đã mất gì, và không có cách yêu cầu gửi lại</td></tr>
<tr><td><strong>Sai thứ tự</strong></td><td>Mỗi packet có thể đi một con đường khác nhau. Sự khác biệt về con đường có thể dẫn tới phá vỡ thứ tự của packet tại điểm đích</td><td>Dữ liệu tới đích nhưng không ghép lại đúng được. Layer 3 không có cơ chế sắp xếp</td></tr>
<tr><td><strong>Độ trễ</strong></td><td>Các packet đang được định tuyến có thể gây trễ cho các packet đang truyền đi</td><td>Thời gian tới đích không đều, khó dự đoán</td></tr>
</tbody></table></div>

<div class="note why"><span class="nt">Đây không phải thiết kế tồi</span>
<p>Layer 3 <em>chủ ý</em> đơn giản. Nếu mọi router phải theo dõi trạng thái của từng kết nối, nhớ xem packet nào đã tới, packet nào cần gửi lại, thì Internet không thể mở rộng tới quy mô hiện tại. Thiết kế đúng là đẩy sự phức tạp ra <strong>hai đầu</strong> của kết nối — và đó chính là việc của Layer 4.</p></div>

<h2>Layer 4 bổ sung gì</h2>
<ul>
<li><strong>Số thứ tự (sequence number)</strong> — để ghép lại đúng thứ tự dù packet tới lộn xộn.</li>
<li><strong>Xác nhận (acknowledgement)</strong> — để biết bên kia đã nhận được, và biết cái gì chưa nhận.</li>
<li><strong>Truyền lại</strong> — gửi lại những phần bị mất.</li>
<li><strong>Cổng (port)</strong> — để một máy chạy nhiều dịch vụ cùng lúc mà không lẫn vào nhau.</li>
<li><strong>Kiểm soát luồng</strong> — để bên gửi không đẩy nhanh hơn bên nhận xử lý được.</li>
</ul>
`
},
{
id:'m5-11', title:'Layer 4 — TCP, UDP và bắt tay ba bước', sub:'Chậm nhưng chắc chắn so với nhanh nhưng chưa chắc', mins:10,
body:`
<p class="lead">Layer 4 có hai giao thức chính, và chúng đánh đổi ngược nhau. Hiểu được sự đánh đổi này là hiểu được vì sao AWS có hai loại Load Balancer khác nhau.</p>

<h2>TCP so với UDP</h2>
<div class="tw"><table class="t">
<thead><tr><th>Tiêu chí</th><th>TCP — Transmission Control Protocol</th><th>UDP — User Datagram Protocol</th></tr></thead>
<tbody>
<tr><td><strong>Kết nối</strong></td><td>Định hướng kết nối — phải thiết lập trước khi gửi</td><td>Giao thức kém kết nối — gửi luôn, không thiết lập</td></tr>
<tr><td><strong>Kiểm tra lỗi</strong></td><td>Hỗ trợ kiểm tra lỗi và chịu trách nhiệm cung cấp dữ liệu</td><td>Chỉ thực hiện kiểm tra lỗi cơ bản nhất qua checksum</td></tr>
<tr><td><strong>Thứ tự</strong></td><td>Truyền dữ liệu theo thứ tự</td><td>Truyền <strong>không</strong> theo thứ tự. Nếu cần, lớp ứng dụng phải tự sắp xếp</td></tr>
<tr><td><strong>Truyền lại</strong></td><td>Có thể gửi lại packet nếu lỗi</td><td>Không thể truyền lại các packet</td></tr>
<tr><td><strong>Tốc độ</strong></td><td>Chậm hơn, khối lượng header nặng hơn</td><td>Nhanh và hiệu quả</td></tr>
<tr><td><strong>Dùng cho</strong></td><td>Web (HTTP/HTTPS), email, truyền tệp, SSH — nơi mất một byte là sai dữ liệu</td><td>DNS, video call, game thời gian thực, streaming — nơi trễ còn tệ hơn mất một chút</td></tr>
</tbody></table></div>
<p>Tóm gọn: TCP <strong>chậm nhưng chắc chắn</strong>; UDP <strong>nhanh nhưng chưa chắc</strong>.</p>

<h2>TCP Segment</h2>
<p>TCP segment được đóng gói bên trong IP packet. Nó <strong>không có IP nguồn hay IP đích</strong> — packet cung cấp hai thứ đó. Thay vào đó segment có:</p>
<ul>
<li><strong>Source Port</strong> và <strong>Destination Port</strong>.</li>
<li><strong>Sequence Number</strong> — số thứ tự của dữ liệu trong luồng.</li>
<li><strong>Acknowledgement</strong> — xác nhận đã nhận tới đâu.</li>
<li><strong>Flags</strong> — các cờ điều khiển: URG, ACK, PSH, RST, SYN, FIN.</li>
<li><strong>Window</strong> — kiểm soát luồng, cho bên kia biết mình còn nhận được bao nhiêu.</li>
<li><strong>Checksum</strong>, Urgent Pointer, Options, Padding, và DATA.</li>
</ul>

<h2>Cổng nguồn và cổng đích</h2>
<p>Một kết nối TCP được tạo giữa hai thiết bị thông qua <strong>cổng ngẫu nhiên của client</strong> và <strong>cổng được biết trước của server</strong>. Ví dụ client dùng <span class="mono">tcp/23060</span> — cổng tạm thời (ephemeral port) — để nói chuyện với <span class="mono">tcp/443</span> của server, là cổng tin cậy của HTTPS.</p>
<div class="note why"><span class="nt">Vì sao client phải dùng cổng ngẫu nhiên</span>
<p>Để một máy có thể mở nhiều kết nối tới cùng một server mà không lẫn. Mở ba tab cùng truy cập một website thì có ba cổng nguồn khác nhau, nên ba luồng dữ liệu về không bị trộn. Một kết nối được định danh bằng bộ bốn: IP nguồn, port nguồn, IP đích, port đích.</p></div>

<h2>Bắt tay ba bước — Three-Way Handshake</h2>
<ol>
<li><strong>Client gửi SYN.</strong> Client gửi một segment có cờ SYN, kèm một sequence number ngẫu nhiên gọi là <span class="mono">cs</span>.</li>
<li><strong>Server gửi SYN-ACK.</strong> Server tăng <span class="mono">cs</span> lên 1, chọn một sequence ngẫu nhiên của mình là <span class="mono">ss</span>, rồi gửi segment có cả cờ SYN và ACK: sequence = <span class="mono">ss</span>, acknowledge = <span class="mono">cs+1</span>.</li>
<li><strong>Client gửi ACK.</strong> Client tăng <span class="mono">ss</span> lên 1 và tăng tiếp <span class="mono">cs</span>, gửi segment ACK: sequence = <span class="mono">cs+2</span>, acknowledge = <span class="mono">ss+1</span>.</li>
<li><strong>Kết nối được tạo.</strong> Client có thể gửi data.</li>
</ol>
<div class="note tip"><span class="nt">Vì sao cần đúng ba bước</span>
<p>Hai bước không đủ: sau bước 2, client biết server đã nhận, nhưng <em>server chưa biết client đã nhận phản hồi của mình</em>. Bước 3 khép vòng xác nhận. Và việc dùng sequence number ngẫu nhiên khiến kẻ tấn công khó chèn dữ liệu vào một kết nối đang mở.</p>
<p>Trang này có công cụ xem từng bước bắt tay, trong mục Công cụ.</p></div>
<p>Các cờ khác dùng để thay đổi trạng thái kết nối. Ví dụ <strong>FIN</strong> dùng để đóng kết nối, <strong>ACK</strong> cho các xác nhận, <strong>SYN</strong> để đồng bộ số một cách tuần tự, <strong>RST</strong> để đặt lại kết nối một cách đột ngột.</p>
`
},
{
id:'m5-12', title:'Stateful và Stateless', sub:'Khái niệm quyết định sự khác nhau giữa Security Group và NACL', mins:8,
body:`
<p class="lead">Đây là bài quan trọng nhất của module này đối với bài thi AWS, vì nó giải thích trực tiếp sự khác biệt giữa Security Group và Network ACL — một trong những cặp hay được hỏi nhất.</p>

<h2>Một kết nối luôn có hai chiều</h2>
<p>Khi laptop của bạn ở cổng <span class="mono">tcp/23060</span> gọi tới server ở cổng <span class="mono">tcp/443</span>, có hai luồng dữ liệu:</p>
<ul>
<li><strong>Outbound</strong> — từ (LAPTOP-IP, tcp/23060) tới (SERVER-IP, tcp/443).</li>
<li><strong>Response</strong> — từ (SERVER-IP, tcp/443) về (LAPTOP-IP, tcp/23060).</li>
</ul>

<h2>Hai cách một firewall xử lý điều này</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>Stateless</th><th>Stateful</th></tr></thead>
<tbody>
<tr><td><strong>Xem xét</strong></td><td><strong>Hai thứ</strong>: luồng đi và luồng về, mỗi luồng cần một luật riêng</td><td><strong>Một thứ duy nhất</strong>: luồng đi</td></tr>
<tr><td><strong>Logic</strong></td><td>Mỗi packet được đánh giá độc lập. Firewall không nhớ gì về packet trước đó</td><td>Coi việc chấp thuận Outbound đồng nghĩa với chấp thuận Inbound Response. Firewall ghi nhớ kết nối đang mở</td></tr>
<tr><td><strong>Số luật cần viết</strong></td><td>Hai — và phải nhớ mở dải cổng tạm thời cho luồng về</td><td>Một</td></tr>
<tr><td><strong>Trên AWS</strong></td><td><strong>Network ACL</strong> — đặt ở mức subnet</td><td><strong>Security Group</strong> — đặt ở mức network interface</td></tr>
</tbody></table></div>

<div class="note why"><span class="nt">Hệ quả thực tế của stateless</span>
<p>Với NACL, nếu bạn chỉ mở inbound port 443 mà quên mở outbound dải cổng tạm thời (thường <span class="mono">1024–65535</span>), thì request vào được nhưng phản hồi không ra được — và từ phía người dùng trông như hệ thống treo. Đây là nguyên nhân lỗi cấu hình NACL phổ biến nhất, và cũng là một câu hỏi hay gặp.</p>
<p>Với Security Group, bạn chỉ cần mở inbound 443 là xong, vì nó tự cho phép phản hồi ra.</p></div>

<h2>Hai khác biệt nữa giữa SG và NACL</h2>
<ul>
<li><strong>Security Group chỉ có luật ALLOW.</strong> Không có cách nào viết "chặn IP này" trong Security Group. Muốn chặn một IP cụ thể, bắt buộc dùng NACL — vì NACL có cả ALLOW và DENY.</li>
<li><strong>NACL đánh giá luật theo số thứ tự</strong>, từ nhỏ đến lớn, và <em>dừng ở luật đầu tiên khớp</em>. Security Group thì gộp tất cả luật lại với nhau, không có thứ tự.</li>
</ul>
<p>Chi tiết đầy đủ về hai dịch vụ này nằm ở module 06.</p>
`
},
{
id:'m5-13', title:'NAT — Network Address Translation', sub:'Static NAT, Dynamic NAT và PAT', mins:10,
body:`
<p class="lead">NAT hỗ trợ cho sự thiếu hụt của địa chỉ IPv4, và cung cấp thêm lợi ích về bảo mật. Nó dịch địa chỉ IPv4 riêng (private) sang dạng công khai (public). Và một điểm đề thi có hỏi: <strong>NAT chỉ dùng cho IPv4</strong>, không dùng cho IPv6 — vì IPv6 không thiếu địa chỉ.</p>

<h2>Ba loại NAT</h2>
<div class="tw"><table class="t">
<thead><tr><th>Loại</th><th>Tỉ lệ dịch</th><th>Tương đương trên AWS</th></tr></thead>
<tbody>
<tr><td><strong>Static NAT</strong></td><td>1 private sang 1 địa chỉ public <strong>cố định</strong></td><td><strong>Internet Gateway (IGW)</strong> — với Elastic IP gắn vào một instance</td></tr>
<tr><td><strong>Dynamic NAT</strong></td><td>1 private sang 1 public <strong>đang rảnh</strong> lấy từ pool</td><td>Ít dùng trực tiếp trên AWS</td></tr>
<tr><td><strong>Port Address Translation (PAT)</strong></td><td><strong>Nhiều</strong> private sang <strong>1</strong> public, phân biệt bằng port</td><td><strong>NAT Gateway (NATGW)</strong></td></tr>
</tbody></table></div>

<h2>Static NAT — một đổi một, cố định</h2>
<p>Thiết bị NAT giữ một bảng mapping cố định giữa private IP và public IP. Luồng ra:</p>
<ol>
<li>Máy <span class="mono">10.0.0.123</span> tạo packet với SRC là private IP của nó và DST là đích bên ngoài.</li>
<li>Thiết bị NAT tra bảng: nếu có một public IP được gán cho private IP này, nó thay SRC thành public IP đó, ví dụ <span class="mono">144.56.6.16</span>.</li>
<li>Bên ngoài nhìn thấy packet đến từ <span class="mono">144.56.6.16</span>, và phản hồi về địa chỉ đó.</li>
</ol>
<p>Luồng về: packet vào được kiểm tra; nếu địa chỉ phù hợp được tìm thấy trong bảng NAT thì public IP được chuyển ngược lại thành private IP, và packet đi tới đúng máy.</p>
<div class="note why"><span class="nt">Vì sao static NAT cho phép truy cập từ ngoài vào</span>
<p>Vì mapping là <strong>cố định và hai chiều</strong>. Bên ngoài luôn biết địa chỉ public để tìm tới máy đó. Trên AWS, đây chính là cơ chế của một EC2 có Elastic IP trong public subnet — và đó cũng là lý do nó phơi ra Internet và cần Security Group chặt.</p></div>

<h2>Dynamic NAT — một đổi một, tạm thời</h2>
<p>Router giữ một NAT table mapping private IP tới public IP, nhưng các public IP được <strong>cấp phát tạm thời từ một public IP pool</strong>.</p>
<ul>
<li>Ở bất cứ thời điểm nào, mỗi public IP chỉ gán cho <strong>đúng một</strong> private IP — luôn là 1:1 trong khoảng thời gian còn hiệu lực.</li>
<li>Nhiều thiết bị có thể dùng chung một public IP <em>theo thời gian</em>, miễn là không chồng chéo.</li>
<li><strong>Nếu public IP pool bị quá tải</strong> thì các truy cập ra bên ngoài có thể bị lỗi — đây là hạn chế lớn nhất.</li>
</ul>

<h2>PAT — nhiều đổi một</h2>
<p>Đây là kiến trúc AWS áp dụng cho NAT Gateway. Thiết bị NAT ghi nhớ cả <strong>source IP</strong> và <strong>source port</strong>, rồi thay source IP bằng một public IP đơn và một public source port lấy từ pool. Điều này cho phép <strong>IP overloading</strong> — nhiều private IP chia sẻ một public IP.</p>
<div class="tw"><table class="t">
<thead><tr><th class="mono">Private IP</th><th class="mono">Private Port</th><th class="mono">Public IP</th><th class="mono">Public Port</th></tr></thead>
<tbody>
<tr><td class="mono">10.0.0.42</td><td class="mono">32768</td><td class="mono">52.95.36.67</td><td class="mono">1337</td></tr>
<tr><td class="mono">10.0.0.43</td><td class="mono">32769</td><td class="mono">52.95.36.67</td><td class="mono">1338</td></tr>
<tr><td class="mono">10.0.0.44</td><td class="mono">32768</td><td class="mono">52.95.36.67</td><td class="mono">1339</td></tr>
</tbody></table></div>
<p>Khi phản hồi quay về, thiết bị NAT dùng <strong>public port</strong> để tra bảng và biết phải chuyển ngược về private IP nào. Public port và public IP được dịch trở lại thành private port và private IP.</p>

<div class="note trap"><span class="nt">Điểm cốt lõi cho bài thi</span>
<p>PAT chỉ cho phép kết nối <strong>từ trong ra ngoài</strong>. Một thiết bị bên ngoài không thể tự khởi tạo kết nối vào, vì thiết bị NAT không có entry nào trong bảng cho kết nối đó. Đây chính là lý do <strong>NAT Gateway cho instance ở private subnet ra Internet để tải bản vá, nhưng Internet không vào được instance đó</strong>. Và vì sao NAT Gateway không phải là một biện pháp bảo mật thay thế cho Security Group — nó chỉ là tác dụng phụ có lợi của cơ chế dịch địa chỉ.</p></div>
`
}
]);

/* ===== Module 06 — Mạng trên AWS ===== */
AWSX.addLessons('m6', [
{
id:'m6-1', title:'VPC là gì và ba vùng mạng', sub:'Public Internet Zone, AWS Public Zone, AWS Private Zone', mins:9,
body:`
<p class="lead">Slide của khoá học mở đầu bằng một phép so sánh rất sát: ở ký túc xá, thuê phòng, hay có nhà riêng. Cả ba đều là chỗ ở, khác nhau ở mức riêng tư và mức kiểm soát. Public cloud, VPC và private cloud cũng vậy.</p>

<h2>VPC — Virtual Private Cloud</h2>
<p>VPC là một mạng ảo riêng của bạn, nằm bên trong hạ tầng AWS. Nó cho bạn mức kiểm soát của mạng riêng (tự chia subnet, tự đặt route, tự đặt firewall) trên hạ tầng dùng chung của public cloud.</p>
<div class="kv">
  <div><b>Phạm vi</b><span>Một VPC thuộc <strong>một account</strong> và <strong>một Region</strong>. Một Region có thể có nhiều VPC</span></div>
  <div><b>Mặc định riêng tư</b><span>VPC là riêng tư và độc lập, <strong>trừ khi bạn cấu hình khác đi</strong>. Không có gì vào được từ Internet cho tới khi bạn chủ động mở</span></div>
  <div><b>Hai loại</b><span><strong>Default VPC</strong> — AWS tạo sẵn trong mỗi Region. <strong>Custom VPC</strong> — bạn tự tạo, kiểm soát hoàn toàn</span></div>
</div>

<h2>Ba vùng mạng — phần hay bị hiểu sai nhất</h2>
<div class="tw"><table class="t">
<thead><tr><th>Vùng</th><th>Gồm gì</th><th>Truy cập thế nào</th></tr></thead>
<tbody>
<tr><td><strong>Public Internet Zone</strong></td><td>Internet công cộng, các dịch vụ bên ngoài AWS</td><td>Truy cập vào AWS Public Zone thông qua Internet</td></tr>
<tr><td><strong>AWS Public Zone</strong></td><td>Các dịch vụ AWS có endpoint công khai: S3, DynamoDB, SQS, SNS. <strong>Nằm bên trong mạng AWS nhưng không nằm trong VPC của bạn</strong></td><td>Từ VPC đi qua Internet Gateway, hoặc từ Internet đi trực tiếp vào</td></tr>
<tr><td><strong>AWS Private Zone</strong></td><td>Các VPC của bạn và tài nguyên bên trong: EC2, RDS, ENI</td><td>Từ on-premise qua VPN hoặc Direct Connect. Từ Internet thì phải qua Internet Gateway và phải có cấu hình cho phép</td></tr>
</tbody></table></div>

<div class="note why"><span class="nt">Vì sao phân biệt Public Zone và Internet quan trọng</span>
<p>Khi một EC2 trong private subnet gọi tới S3, request đó <em>không</em> cần ra Internet — nó chỉ cần tới AWS Public Zone. Đó là lý do <strong>VPC Endpoint</strong> tồn tại: nó cho phép đi tới AWS Public Zone mà không qua Internet Gateway, nên vừa an toàn hơn, vừa không mất phí NAT Gateway.</p>
<p>Nếu không hiểu khái niệm này, bạn sẽ nghĩ mọi lời gọi tới S3 đều phải ra Internet — và sẽ trả tiền NAT Gateway không cần thiết.</p></div>

<h2>EC2 và Internet Gateway</h2>
<p>Một EC2 thuộc VPC có thể được gán <strong>public IP</strong>, và public IP đó được <em>translated</em> bởi Internet Gateway. Điểm quan trọng để hiểu đúng: hệ điều hành của instance <strong>không bao giờ thấy public IP của mình</strong>. Nếu bạn chạy <code>ifconfig</code> trong instance, bạn chỉ thấy private IP. IGW làm việc dịch địa chỉ ở phía ngoài — đúng như cơ chế static NAT ở module 05.</p>
`
},
{
id:'m6-2', title:'Default VPC và các thành phần của VPC', sub:'Những gì AWS tạo sẵn và danh mục đối tượng cần biết', mins:8,
body:`
<p class="lead">Mỗi Region có một Default VPC được AWS tạo sẵn để bạn chạy được EC2 ngay mà không phải thiết kế mạng. Tiện cho người mới, nhưng không nên dùng cho hệ thống thật.</p>

<h2>Đặc điểm của Default VPC</h2>
<div class="kv">
  <div><b>CIDR</b><span>Luôn mặc định là <span class="mono">172.31.0.0/16</span> ở mọi Region. Nghĩa là Default VPC của hai Region khác nhau <strong>trùng CIDR</strong>, nên không peering được với nhau</span></div>
  <div><b>Subnet</b><span>Luôn là <span class="mono">/20</span> cho mỗi AZ trong Region. Ví dụ <span class="mono">172.31.0.0/20</span>, <span class="mono">172.31.16.0/20</span>, <span class="mono">172.31.32.0/20</span></span></div>
  <div><b>Có sẵn</b><span>Internet Gateway, một Security Group mặc định, và một Network ACL mặc định cho phép mọi traffic</span></div>
  <div><b>Public IP</b><span>Subnet được cấu hình tự động gán public IPv4 cho instance tạo trong đó</span></div>
  <div><b>Xoá được</b><span>Có thể xoá và tạo lại Default VPC. Nếu xoá rồi muốn lại, có thể yêu cầu AWS tạo lại từ Console</span></div>
</div>
<div class="note trap"><span class="nt">Vì sao không nên dùng Default VPC cho production</span>
<ul>
<li>Mọi subnet đều là public — instance nào tạo ra cũng có public IP, trái với nguyên tắc chỉ phơi ra thứ cần phơi.</li>
<li>CIDR cố định <span class="mono">172.31.0.0/16</span> rất dễ trùng với mạng on-premise hoặc với VPC khác.</li>
<li>NACL mặc định cho phép tất cả, không có phân lớp bảo mật nào.</li>
</ul></div>

<h2>Danh mục thành phần của VPC</h2>
<p>Slide liệt kê các đối tượng xoay quanh VPC. Nhóm lại theo chức năng sẽ dễ nhớ hơn:</p>
<div class="tw"><table class="t">
<thead><tr><th>Nhóm</th><th>Thành phần</th><th>Việc nó làm</th></tr></thead>
<tbody>
<tr><td rowspan="2"><strong>Ra Internet</strong></td><td><strong>Internet Gateway</strong></td><td>Cổng hai chiều giữa VPC và Internet</td></tr>
<tr><td><strong>NAT Gateway</strong> / NAT Instance</td><td>Cho private subnet ra Internet một chiều</td></tr>
<tr><td rowspan="2"><strong>Nối với bên ngoài</strong></td><td><strong>Site-to-Site VPN</strong>, <strong>Customer Gateway</strong></td><td>Nối on-premise với VPC qua Internet, có mã hoá</td></tr>
<tr><td><strong>Direct Connect</strong></td><td>Đường truyền riêng từ data center tới AWS</td></tr>
<tr><td rowspan="2"><strong>Nối các mạng AWS</strong></td><td><strong>Transit Gateway</strong></td><td>Trung tâm nối nhiều VPC và nhiều kết nối on-premise</td></tr>
<tr><td><strong>VPC Endpoint</strong>, <strong>PrivateLink</strong></td><td>Tới dịch vụ AWS hoặc dịch vụ bên thứ ba mà không ra Internet</td></tr>
<tr><td><strong>Giao diện mạng</strong></td><td><strong>Elastic Network Interface (ENI)</strong></td><td>Card mạng ảo gắn vào instance. Mọi IP và Security Group thực chất gắn vào ENI chứ không gắn vào instance</td></tr>
<tr><td><strong>Phân phối tải</strong></td><td><strong>Elastic Load Balancer</strong></td><td>Phân phối request tới nhiều target ở nhiều AZ</td></tr>
<tr><td><strong>Quan sát</strong></td><td><strong>VPC Flow Logs</strong></td><td>Ghi lại metadata của traffic đi qua VPC: IP, port, có được chấp nhận hay bị từ chối. Không ghi nội dung</td></tr>
<tr><td><strong>Cửa vào ứng dụng</strong></td><td><strong>API Gateway</strong></td><td>Cổng quản lý API, có thể đặt trước Lambda hoặc dịch vụ trong VPC</td></tr>
</tbody></table></div>
`
},
{
id:'m6-3', title:'Subnet public và private', sub:'Internet Gateway, route table, và điều gì thực sự tạo ra sự khác biệt', mins:9,
body:`
<p class="lead">Không có ô tích nào gọi là "public subnet" trong AWS. Một subnet là public hay private <strong>chỉ phụ thuộc vào route table của nó</strong>. Hiểu đúng điều này là hiểu đúng toàn bộ kiến trúc mạng AWS.</p>

<h2>Ba điều kiện để một instance ra được Internet</h2>
<ol>
<li>VPC phải có một <strong>Internet Gateway</strong> được gắn vào.</li>
<li>Route table của subnet phải có dòng <span class="mono">0.0.0.0/0 → igw-xxxxx</span>.</li>
<li>Instance phải có <strong>public IP</strong> hoặc Elastic IP.</li>
</ol>
<p>Thiếu bất kỳ điều kiện nào thì instance không ra được Internet. Và Security Group cùng NACL phải cho phép nữa.</p>

<h2>So sánh hai loại subnet</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>Public subnet</th><th>Private subnet</th></tr></thead>
<tbody>
<tr><td><strong>Route table có</strong></td><td><span class="mono">0.0.0.0/0 → Internet Gateway</span></td><td><span class="mono">0.0.0.0/0 → NAT Gateway</span>, hoặc không có route ra ngoài nào</td></tr>
<tr><td><strong>Instance có public IP?</strong></td><td>Có</td><td>Không</td></tr>
<tr><td><strong>Internet vào được?</strong></td><td>Có, nếu SG cho phép</td><td>Không, không bao giờ</td></tr>
<tr><td><strong>Ra Internet được?</strong></td><td>Có, hai chiều</td><td>Có, một chiều qua NAT Gateway</td></tr>
<tr><td><strong>Đặt gì ở đây</strong></td><td>Load Balancer, bastion host, NAT Gateway</td><td>Application server, database, mọi thứ còn lại</td></tr>
</tbody></table></div>

<figure class="fig">
<svg viewBox="0 0 660 230" role="img" aria-label="Kiến trúc VPC hai lớp với public và private subnet">
 <g font-family="IBM Plex Mono, monospace" font-size="10">
  <rect x="10" y="22" width="640" height="196" rx="9" fill="none" stroke="var(--accent)" stroke-dasharray="5 4"/>
  <text x="22" y="16" fill="var(--accent)" font-size="10.5">VPC 10.0.0.0/16</text>
  <rect x="560" y="30" width="80" height="34" rx="6" fill="var(--good-soft)" stroke="var(--good)"/>
  <text x="600" y="51" text-anchor="middle" fill="var(--good)" font-size="10.5">IGW</text>

  <rect x="26" y="44" width="300" height="78" rx="7" fill="var(--good-soft)" stroke="var(--good)"/>
  <text x="38" y="62" fill="var(--good)" font-size="10.5">Public subnet 10.0.0.0/24 · AZ-a</text>
  <rect x="38" y="70" width="84" height="40" rx="5" fill="var(--surface)" stroke="var(--line-strong)"/>
  <text x="80" y="94" text-anchor="middle" fill="var(--ink)">ALB</text>
  <rect x="132" y="70" width="84" height="40" rx="5" fill="var(--surface)" stroke="var(--line-strong)"/>
  <text x="174" y="88" text-anchor="middle" fill="var(--ink)">NAT GW</text>
  <text x="174" y="102" text-anchor="middle" fill="var(--ink-3)" font-size="9">+ EIP</text>

  <rect x="26" y="134" width="300" height="74" rx="7" fill="var(--blue-soft)" stroke="var(--blue)"/>
  <text x="38" y="152" fill="var(--blue)" font-size="10.5">Private subnet 10.0.1.0/24 · AZ-a</text>
  <rect x="38" y="160" width="84" height="38" rx="5" fill="var(--surface)" stroke="var(--line-strong)"/>
  <text x="80" y="183" text-anchor="middle" fill="var(--ink)">EC2 app</text>
  <rect x="132" y="160" width="84" height="38" rx="5" fill="var(--surface)" stroke="var(--line-strong)"/>
  <text x="174" y="183" text-anchor="middle" fill="var(--ink)">RDS</text>

  <rect x="344" y="44" width="200" height="78" rx="7" fill="var(--good-soft)" stroke="var(--good)" stroke-dasharray="3 3"/>
  <text x="356" y="62" fill="var(--good)" font-size="10.5">Public subnet · AZ-b</text>
  <text x="444" y="92" text-anchor="middle" fill="var(--ink-3)">nhân đôi để chịu lỗi AZ</text>
  <rect x="344" y="134" width="200" height="74" rx="7" fill="var(--blue-soft)" stroke="var(--blue)" stroke-dasharray="3 3"/>
  <text x="356" y="152" fill="var(--blue)" font-size="10.5">Private subnet · AZ-b</text>
  <text x="444" y="178" text-anchor="middle" fill="var(--ink-3)">RDS standby</text>

  <path d="M174 160 L174 112" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#a3)"/>
  <path d="M216 90 L556 47" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#a3)"/>
 </g>
 <defs><marker id="a3" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
  <path d="M0 0 L7 3.5 L0 7 z" fill="var(--accent)"/></marker></defs>
</svg>
<figcaption>Kiến trúc hai lớp tiêu chuẩn. Instance ở private subnet đi ra Internet qua NAT Gateway nằm ở public subnet — đây là lý do NAT Gateway phải đặt ở public subnet.</figcaption>
</figure>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Câu hỏi: "NAT Gateway nên đặt ở subnet nào?" Đáp án là <strong>public subnet</strong>. Nghe nghịch lý vì nó phục vụ private subnet, nhưng NAT Gateway cần ra được Internet, nên bản thân nó phải ở nơi có route tới Internet Gateway.</p></div>
`
},
{
id:'m6-4', title:'NAT Gateway và Elastic IP', sub:'Cho private subnet ra Internet một chiều', mins:7,
body:`
<p class="lead">NAT Gateway là hiện thực của cơ chế PAT trên AWS: nhiều private IP đi ra ngoài qua một public IP duy nhất, và Internet không thể khởi tạo kết nối ngược vào.</p>

<h2>Đặc điểm</h2>
<div class="kv">
  <div><b>Managed</b><span>AWS lo mọi việc: tự scale tới hàng chục Gbps, tự dự phòng trong AZ. Bạn không phải vá hay theo dõi gì</span></div>
  <div><b>Phạm vi AZ</b><span>NAT Gateway nằm trong <strong>một AZ</strong>. Muốn chịu lỗi AZ, phải tạo một NAT Gateway ở <em>mỗi</em> AZ và trỏ route table của từng AZ tới NAT Gateway cùng AZ đó</span></div>
  <div><b>Cần Elastic IP</b><span>Mỗi NAT Gateway phải gắn một Elastic IP — địa chỉ public IPv4 tĩnh</span></div>
  <div><b>Chỉ IPv4</b><span>Với IPv6, AWS dùng <strong>Egress-Only Internet Gateway</strong> để đạt hiệu quả tương tự</span></div>
  <div><b>Có phí</b><span>Tính theo giờ hoạt động <em>cộng</em> theo mỗi GB dữ liệu đi qua. Đây là một trong những hạng mục chi phí hay bị bỏ sót</span></div>
</div>

<h2>NAT Gateway so với NAT Instance</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>NAT Gateway</th><th>NAT Instance</th></tr></thead>
<tbody>
<tr><td><strong>Quản lý</strong></td><td>AWS quản lý hoàn toàn</td><td>Bạn tự quản: một EC2 bạn tự vá, tự theo dõi</td></tr>
<tr><td><strong>Khả dụng</strong></td><td>Tự dự phòng trong AZ</td><td>Một instance là một điểm lỗi đơn lẻ</td></tr>
<tr><td><strong>Băng thông</strong></td><td>Tự scale</td><td>Giới hạn theo instance type</td></tr>
<tr><td><strong>Security Group</strong></td><td>Không gắn được</td><td>Gắn được, nên linh hoạt hơn trong một số trường hợp đặc biệt</td></tr>
</tbody></table></div>
<p>Lựa chọn mặc định hiện nay là NAT Gateway. NAT Instance chỉ còn dùng khi cần tính năng đặc thù hoặc cần tiết kiệm tối đa ở quy mô rất nhỏ.</p>

<h2>Elastic IP</h2>
<ul>
<li>Là địa chỉ public IPv4 <strong>tĩnh</strong>, thuộc về account của bạn, gắn và tháo được giữa các instance.</li>
<li>Public IP thường (auto-assigned) <strong>đổi mỗi lần instance stop rồi start lại</strong>. Elastic IP thì không đổi.</li>
<li><strong>Tính phí khi không dùng.</strong> Elastic IP đã cấp mà không gắn vào tài nguyên nào đang chạy sẽ bị tính phí — đây là một hạng mục Trusted Advisor hay cảnh báo.</li>
</ul>
<div class="note tip"><span class="nt">Thực hành tốt hơn</span>
<p>Thay vì dùng Elastic IP để có địa chỉ ổn định cho ứng dụng, hãy đặt một <strong>Load Balancer</strong> phía trước và trỏ tên miền tới DNS của nó bằng Route 53. Cách này vừa ổn định, vừa cho phép thay instance phía sau mà người dùng không biết.</p></div>
`
},
{
id:'m6-5', title:'Security Group và Network ACL', sub:'Hai lớp firewall, so sánh đầy đủ', mins:10,
body:`
<p class="lead">Đây là một trong những cặp được hỏi nhiều nhất trong cả bài thi. Hai thứ này không thay thế nhau — chúng là hai lớp bảo vệ ở hai mức khác nhau và hoạt động theo hai logic khác nhau.</p>

<h2>Bảng so sánh đầy đủ</h2>
<div class="tw"><table class="t">
<thead><tr><th>Tiêu chí</th><th>Security Group</th><th>Network ACL</th></tr></thead>
<tbody>
<tr><td><strong>Gắn vào</strong></td><td>Network interface (ENI) của instance, ELB, RDS…</td><td><strong>Subnet</strong> — áp dụng cho mọi tài nguyên trong subnet đó</td></tr>
<tr><td><strong>Trạng thái</strong></td><td><strong>Stateful</strong> — cho phép đi thì tự cho phép phản hồi về</td><td><strong>Stateless</strong> — phải viết luật riêng cho cả hai chiều</td></tr>
<tr><td><strong>Loại luật</strong></td><td>Chỉ <strong>ALLOW</strong></td><td>Cả <strong>ALLOW và DENY</strong></td></tr>
<tr><td><strong>Đánh giá luật</strong></td><td>Gộp tất cả luật, không có thứ tự. Một luật khớp là cho qua</td><td>Theo <strong>số thứ tự từ nhỏ đến lớn</strong>, dừng ở luật đầu tiên khớp</td></tr>
<tr><td><strong>Nguồn tham chiếu</strong></td><td>IP, CIDR, <strong>và một Security Group khác</strong> hoặc prefix list</td><td>Chỉ IP và CIDR</td></tr>
<tr><td><strong>Mặc định</strong></td><td>Từ chối mọi inbound, cho phép mọi outbound</td><td>NACL mặc định của VPC: cho phép tất cả cả hai chiều. NACL tự tạo: từ chối tất cả</td></tr>
<tr><td><strong>Số lượng áp dụng</strong></td><td>Một ENI gắn được nhiều Security Group, quyền được gộp lại</td><td>Một subnet gắn được <strong>đúng một</strong> NACL</td></tr>
</tbody></table></div>

<h2>Khả năng tham chiếu Security Group khác</h2>
<p>Đây là tính năng mạnh nhất của Security Group và không có ở NACL. Ví dụ:</p>
<ul>
<li><code>sg-web</code> cho phép inbound port 443 từ <span class="mono">0.0.0.0/0</span>.</li>
<li><code>sg-db</code> cho phép inbound port 3306 <strong>từ <code>sg-web</code></strong>.</li>
</ul>
<div class="note why"><span class="nt">Vì sao điều này quan trọng</span>
<p>Bạn không cần biết IP của các web server. Khi Auto Scaling thêm instance mới, instance đó tự động thuộc <code>sg-web</code> nên tự động được phép kết nối database — không phải sửa luật nào. Nếu dùng IP, mỗi lần scale bạn phải cập nhật luật, và điều đó không khả thi.</p></div>

<h2>Khi nào bắt buộc dùng NACL</h2>
<p>Vì Security Group chỉ có ALLOW, có một việc nó không làm được: <strong>chặn một IP cụ thể</strong>. Nếu cần chặn một địa chỉ đang tấn công bạn, bắt buộc dùng NACL với luật DENY.</p>

<h2>Thứ tự traffic đi qua</h2>
<p>Với một request từ Internet vào một instance ở public subnet:</p>
<ol>
<li>Internet Gateway</li>
<li><strong>NACL inbound</strong> của subnet</li>
<li><strong>Security Group inbound</strong> của instance</li>
<li>Instance xử lý</li>
<li><strong>Security Group outbound</strong> — tự động cho phép phản hồi vì stateful</li>
<li><strong>NACL outbound</strong> — phải có luật cho phép dải cổng tạm thời, vì stateless</li>
</ol>

<div class="note trap"><span class="nt">Ba bẫy kinh điển</span>
<ul>
<li><strong>Chỉ mở inbound 443 trên NACL.</strong> Request vào được, phản hồi không ra được vì NACL outbound chặn cổng tạm thời <span class="mono">1024–65535</span>. Hệ thống trông như treo.</li>
<li><strong>Dùng NACL để chặn theo Security Group.</strong> Không làm được — NACL chỉ hiểu IP.</li>
<li><strong>Tưởng Security Group chặn được IP xấu.</strong> Không — Security Group chỉ có ALLOW. Không viết được luật deny.</li>
</ul></div>
`
},
{
id:'m6-6', title:'Kết nối giữa các mạng AWS', sub:'VPC Endpoint, PrivateLink, Peering, Transit Gateway', mins:9,
body:`
<p class="lead">Bốn dịch vụ này giải quyết việc nối VPC với dịch vụ AWS, với VPC khác, hoặc với nhiều VPC cùng lúc. Đề thi hỏi chủ yếu ở mức "dùng cái nào cho tình huống nào".</p>

<h2>VPC Endpoint — tới dịch vụ AWS mà không ra Internet</h2>
<div class="tw"><table class="t">
<thead><tr><th>Loại</th><th>Cách hoạt động</th><th>Dịch vụ hỗ trợ</th><th>Phí</th></tr></thead>
<tbody>
<tr><td><strong>Gateway Endpoint</strong></td><td>Thêm một route vào route table trỏ tới prefix list của dịch vụ</td><td>Chỉ <strong>S3</strong> và <strong>DynamoDB</strong></td><td><strong>Miễn phí</strong></td></tr>
<tr><td><strong>Interface Endpoint</strong></td><td>Tạo một ENI với private IP trong subnet của bạn, dùng công nghệ PrivateLink</td><td>Hầu hết dịch vụ AWS khác</td><td>Tính theo giờ và theo dữ liệu</td></tr>
</tbody></table></div>
<div class="note tip"><span class="nt">Lợi ích thực tế</span>
<p>Một instance ở private subnet cần ghi log vào S3. Không có endpoint, traffic phải đi qua NAT Gateway — bạn trả phí NAT theo từng GB. Có <strong>Gateway Endpoint cho S3</strong>, traffic đi trực tiếp trong mạng AWS, <strong>miễn phí</strong> và không bao giờ ra Internet. Đây là cách tối ưu chi phí rất phổ biến và đề thi có hỏi.</p></div>

<h2>AWS PrivateLink</h2>
<p>PrivateLink cho phép bạn phơi dịch vụ <em>của mình</em> ra cho VPC khác hoặc cho khách hàng khác truy cập qua private IP, mà không cần peering và không cần ra Internet. Đây là cách các nhà cung cấp SaaS trên AWS bán dịch vụ cho khách hàng.</p>

<h2>VPC Peering</h2>
<div class="kv">
  <div><b>Là gì</b><span>Kết nối trực tiếp một-một giữa hai VPC. Hai VPC có thể ở khác account, khác Region</span></div>
  <div><b>Yêu cầu</b><span>CIDR của hai VPC <strong>không được trùng nhau</strong></span></div>
  <div><b>Không bắc cầu</b><span>Nếu A peering B và B peering C thì <strong>A không nói chuyện được với C</strong>. Peering không transitive</span></div>
  <div><b>Số kết nối</b><span>Với N VPC cần nối đầy đủ, bạn cần <span class="mono">N×(N−1)/2</span> kết nối. Với 10 VPC là 45 kết nối — không quản được</span></div>
</div>

<h2>AWS Transit Gateway</h2>
<p>Transit Gateway là trung tâm định tuyến dạng hub-and-spoke: mọi VPC và mọi kết nối on-premise đều gắn vào một Transit Gateway, và nó lo việc định tuyến giữa chúng.</p>
<div class="note why"><span class="nt">Vì sao Transit Gateway thắng peering ở quy mô lớn</span>
<p>Với 10 VPC, peering cần 45 kết nối và 45 cấu hình route. Transit Gateway cần <strong>10 attachment</strong> và một bảng route tập trung. Chi phí quản trị giảm theo cấp số, và nó <em>có</em> bắc cầu — mọi VPC nói chuyện được với nhau qua trung tâm.</p></div>

<div class="note trap"><span class="nt">Mẹo đọc đề</span>
<p><strong>Hai</strong> VPC cần nói chuyện → <strong>VPC Peering</strong>. <strong>Nhiều</strong> VPC cùng với on-premise, cần quản lý tập trung → <strong>Transit Gateway</strong>. Tới <strong>S3 hoặc DynamoDB</strong> mà không ra Internet, muốn <em>miễn phí</em> → <strong>Gateway Endpoint</strong>. Tới dịch vụ AWS khác không ra Internet → <strong>Interface Endpoint</strong>.</p></div>
`
},
{
id:'m6-7', title:'VPN và Direct Connect', sub:'Hai cách nối data center của bạn với AWS', mins:8,
body:`
<p class="lead">Khi cần nối on-premise với VPC, có hai lựa chọn với đặc tính rất khác nhau về thời gian triển khai, chi phí và chất lượng đường truyền.</p>

<div class="tw"><table class="t">
<thead><tr><th>Tiêu chí</th><th>Site-to-Site VPN</th><th>Direct Connect (DX)</th></tr></thead>
<tbody>
<tr><td><strong>Đường truyền</strong></td><td>Đi qua <strong>Internet công cộng</strong>, dữ liệu được mã hoá bằng IPsec</td><td><strong>Đường truyền riêng</strong> từ data center của bạn tới một AWS Direct Connect location</td></tr>
<tr><td><strong>Thời gian thiết lập</strong></td><td>Vài giờ — chỉ cấu hình phần mềm</td><td><strong>Vài tuần tới vài tháng</strong> — phải kéo cáp vật lý, làm việc với nhà cung cấp</td></tr>
<tr><td><strong>Băng thông</strong></td><td>Giới hạn theo đường Internet; mỗi tunnel khoảng 1,25 Gbps</td><td>1 Gbps, 10 Gbps, 100 Gbps, hoặc các mức nhỏ hơn qua đối tác</td></tr>
<tr><td><strong>Độ trễ</strong></td><td>Biến động theo tình trạng Internet</td><td>Ổn định và dự đoán được</td></tr>
<tr><td><strong>Chi phí</strong></td><td>Thấp</td><td>Cao — phí cổng và phí đường truyền</td></tr>
<tr><td><strong>Mã hoá</strong></td><td>Có sẵn, bắt buộc</td><td><strong>Không mã hoã theo mặc định</strong>. Cần mã hoá thì chạy VPN trên nền Direct Connect, hoặc dùng MACsec</td></tr>
</tbody></table></div>

<h2>Các thành phần của VPN</h2>
<ul>
<li><strong>Virtual Private Gateway (VGW)</strong> — đầu nối ở phía AWS, gắn vào VPC.</li>
<li><strong>Customer Gateway (CGW)</strong> — đại diện cho thiết bị VPN ở phía bạn.</li>
<li><strong>VPN Connection</strong> — kết nối giữa hai đầu, gồm <strong>hai tunnel</strong> để dự phòng.</li>
</ul>

<div class="note tip"><span class="nt">Thực hành tốt trong doanh nghiệp</span>
<p>Nhiều tổ chức dùng cả hai: <strong>Direct Connect làm đường chính</strong> cho hiệu năng ổn định, và <strong>VPN làm đường dự phòng</strong> cho trường hợp DX gặp sự cố. VPN rẻ nên chi phí dự phòng không đáng kể, mà rủi ro mất kết nối hoàn toàn thì bị loại bỏ.</p></div>

<div class="note trap"><span class="nt">Mẹo đọc đề</span>
<p>Từ khoá <strong>"cần kết nối ngay", "chi phí thấp", "tạm thời"</strong> → VPN. Từ khoá <strong>"băng thông cao ổn định", "độ trễ nhất quán", "lượng dữ liệu rất lớn và liên tục"</strong> → Direct Connect. Nếu đề nói "cần ngay nhưng dài hạn muốn đường riêng" thì đáp án thường là <strong>dùng VPN trước, triển khai DX song song</strong>.</p></div>

<h2>AWS Client VPN</h2>
<p>Khác với Site-to-Site VPN nối hai mạng, <strong>Client VPN</strong> cho từng người dùng cá nhân (laptop của nhân viên làm việc từ xa) kết nối vào VPC. Nếu đề nói về "nhân viên làm việc tại nhà cần truy cập tài nguyên private" thì đây là đáp án.</p>
`
},
{
id:'m6-8', title:'Route 53 và DNS', sub:'Phân giải tên miền, bảy chính sách định tuyến', mins:9,
body:`
<p class="lead">Amazon Route 53 là một dịch vụ web Domain Name System (DNS) có tính sẵn sàng và khả năng mở rộng cao. Nó làm ba việc: định tuyến yêu cầu của người dùng, cấu hình cân bằng tải, và chuyển hướng traffic.</p>

<h2>DNS làm gì</h2>
<p>DNS là hệ thống cơ sở dữ liệu <strong>phân tán</strong> giúp phân giải tên miền (hostname) sang địa chỉ IP. Lý do tồn tại rất đơn giản: tên miền dễ nhớ, còn IP là địa chỉ duy nhất cho một máy tính trên Internet nhưng khó nhớ.</p>
<ul>
<li>Cấp độ cao nhất trong DNS là <strong>Root</strong>.</li>
<li>Dưới root là các <strong>TLD — Top Level Domain</strong>: <span class="mono">.com</span>, <span class="mono">.net</span>, <span class="mono">.vn</span>. Các root được quản lý bởi các tổ chức khác nhau.</li>
<li>Dưới TLD là tên miền của bạn, rồi tới các bản ghi cụ thể.</li>
</ul>

<h2>Luồng một truy vấn</h2>
<ol>
<li>Người dùng gõ địa chỉ web. Trình duyệt gửi <strong>request</strong> tới DNS server.</li>
<li>DNS server trả về <strong>response</strong> chứa địa chỉ IP, ví dụ <span class="mono">185.230.63.171</span>.</li>
<li>Trình duyệt gửi request HTTP tới chính IP đó.</li>
<li>Web server xử lý và trả về nội dung.</li>
</ol>

<h2>Route 53 làm ba việc</h2>
<div class="kv">
  <div><b>Đăng ký tên miền</b><span>Route 53 cho phép bạn đăng ký tên miền cho dịch vụ của mình, trả phí theo năm</span></div>
  <div><b>Hosted zone</b><span>Nơi chứa các bản ghi DNS của một tên miền. Có public hosted zone (cho Internet) và private hosted zone (chỉ phân giải được trong VPC)</span></div>
  <div><b>Health check</b><span>Kiểm tra sức khoẻ của endpoint và tự động loại endpoint không khoẻ ra khỏi kết quả phân giải</span></div>
</div>

<h2>Bảy chính sách định tuyến</h2>
<div class="tw"><table class="t">
<thead><tr><th>Chính sách</th><th>Hoạt động</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><strong>Simple</strong></td><td>Một bản ghi trả về một hoặc nhiều giá trị, không có logic</td><td>Trường hợp đơn giản nhất, một endpoint duy nhất</td></tr>
<tr><td><strong>Weighted</strong></td><td>Chia traffic theo tỉ lệ bạn đặt, ví dụ 90% và 10%</td><td>Thử nghiệm A/B, triển khai dần phiên bản mới (canary)</td></tr>
<tr><td><strong>Latency-based</strong></td><td>Trả về endpoint có độ trễ thấp nhất với người dùng</td><td>Hệ thống nhiều Region, muốn người dùng tới nơi nhanh nhất</td></tr>
<tr><td><strong>Failover</strong></td><td>Trỏ tới endpoint chính; nếu health check thất bại thì chuyển sang endpoint dự phòng</td><td>Khắc phục thảm hoạ dạng active/passive</td></tr>
<tr><td><strong>Geolocation</strong></td><td>Trả về endpoint theo <em>vị trí địa lý</em> của người dùng</td><td>Nội dung theo quốc gia, ngôn ngữ, hoặc tuân thủ bản quyền theo lãnh thổ</td></tr>
<tr><td><strong>Geoproximity</strong></td><td>Theo khoảng cách địa lý, có thể dịch chuyển ranh giới bằng tham số <em>bias</em></td><td>Cần chủ động kéo nhiều hoặc ít traffic về một Region</td></tr>
<tr><td><strong>Multivalue answer</strong></td><td>Trả về nhiều IP cùng lúc, kèm health check, client tự chọn</td><td>Cân bằng tải đơn giản mà không cần Load Balancer</td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Cặp hay lẫn</span>
<p><strong>Latency-based</strong> chọn theo <em>thời gian phản hồi thực tế</em>. <strong>Geolocation</strong> chọn theo <em>vị trí người dùng</em>. Người ở Việt Nam có thể có latency thấp nhất tới Singapore, nhưng nếu yêu cầu là "người Việt phải xem nội dung tiếng Việt" thì phải dùng Geolocation. Đề thi phân biệt bằng việc đề nhấn vào <em>hiệu năng</em> hay nhấn vào <em>nội dung theo vùng</em>.</p></div>

<h2>Alias record — điểm riêng của Route 53</h2>
<p>Alias là loại bản ghi riêng của AWS, trỏ tên miền tới một tài nguyên AWS như ELB, CloudFront, S3 static website. Hai lợi thế so với bản ghi CNAME thường:</p>
<ul>
<li><strong>Miễn phí</strong> — truy vấn alias tới tài nguyên AWS không bị tính phí.</li>
<li><strong>Dùng được ở gốc tên miền</strong> (<span class="mono">example.com</span>), điều mà CNAME không làm được theo chuẩn DNS.</li>
</ul>
`
},
{
id:'m6-9', title:'CloudFront và Global Accelerator', sub:'Hai cách tăng tốc cho người dùng ở xa', mins:8,
body:`
<p class="lead">Cả hai dùng mạng biên toàn cầu của AWS, nhưng giải hai bài toán khác nhau: một cái <strong>cache nội dung</strong>, một cái <strong>tối ưu đường đi</strong>.</p>

<h2>Amazon CloudFront — CDN</h2>
<div class="kv">
  <div><b>Làm gì</b><span>Cache nội dung tại Edge Location gần người dùng. Lần đầu lấy từ origin, các lần sau trả thẳng từ edge</span></div>
  <div><b>Origin</b><span>S3 bucket, Application Load Balancer, EC2, hoặc bất kỳ web server nào kể cả ngoài AWS</span></div>
  <div><b>Phù hợp</b><span>Nội dung <strong>tĩnh</strong>: ảnh, video, CSS, JavaScript, file tải về. Cũng xử lý được nội dung động nhưng lợi ích ít hơn</span></div>
  <div><b>Lợi ích thêm</b><span>Giảm tải origin và giảm phí truyền dữ liệu ra; tích hợp WAF và Shield; hỗ trợ HTTPS với chứng chỉ ACM; chạy được code tại edge qua <strong>Lambda@Edge</strong> và CloudFront Functions</span></div>
  <div><b>TTL và invalidation</b><span>Mỗi object có thời gian sống trong cache. Muốn xoá sớm thì tạo một <em>invalidation</em></span></div>
</div>

<h2>AWS Global Accelerator</h2>
<div class="kv">
  <div><b>Làm gì</b><span>Cấp cho bạn <strong>hai địa chỉ IP tĩnh anycast</strong>. Người dùng kết nối tới IP đó và vào mạng AWS tại edge gần nhất, rồi đi tiếp bằng đường truyền riêng của AWS tới Region đích</span></div>
  <div><b>Không cache</b><span>Nó không lưu nội dung. Nó chỉ làm đường đi ngắn hơn và ổn định hơn</span></div>
  <div><b>Phù hợp</b><span>Ứng dụng <strong>không phải HTTP</strong>: game online, VoIP, IoT, MQTT, hoặc ứng dụng TCP/UDP tuỳ biến. Cũng phù hợp khi cần IP tĩnh để whitelist trong firewall của khách hàng</span></div>
  <div><b>Chuyển vùng nhanh</b><span>Khi một Region gặp sự cố, Global Accelerator chuyển traffic sang Region khác trong vài chục giây, nhanh hơn DNS failover vì không phụ thuộc TTL của DNS cache</span></div>
</div>

<div class="note trap"><span class="nt">Phân biệt bằng một câu hỏi</span>
<p>Nội dung có <strong>cache được</strong> không? Nếu có — ảnh, video, trang web tĩnh — thì <strong>CloudFront</strong>. Nếu không — mỗi request là duy nhất, hoặc không phải HTTP — thì <strong>Global Accelerator</strong>.</p>
<p>Và nếu đề nói "cần địa chỉ IP tĩnh để khách hàng đưa vào whitelist" thì chắc chắn là <strong>Global Accelerator</strong>, vì CloudFront không cho IP tĩnh.</p></div>
`
},
{
id:'m6-10', title:'Elastic Load Balancing', sub:'Bốn loại load balancer và vai trò trong kiến trúc', mins:8,
body:`
<p class="lead">Load Balancer phân phối traffic tới nhiều target ở nhiều AZ, tự loại bỏ target không khoẻ, và là thành phần không thể thiếu nếu muốn tính sẵn sàng cao.</p>

<h2>Bốn loại</h2>
<div class="tw"><table class="t">
<thead><tr><th>Loại</th><th>Lớp OSI</th><th>Hiểu được</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><strong>Application Load Balancer (ALB)</strong></td><td class="mono">7</td><td>HTTP, HTTPS, WebSocket, gRPC. Đọc được đường dẫn URL, host header, query string, cookie</td><td>Ứng dụng web và API. Định tuyến theo đường dẫn hoặc theo tên miền, chạy container, tích hợp WAF và Cognito</td></tr>
<tr><td><strong>Network Load Balancer (NLB)</strong></td><td class="mono">4</td><td>TCP, UDP, TLS. Chỉ thấy IP và port</td><td>Cần hiệu năng cực cao, hàng triệu request mỗi giây, độ trễ cực thấp; cần <strong>IP tĩnh</strong> cho mỗi AZ; giao thức không phải HTTP</td></tr>
<tr><td><strong>Gateway Load Balancer (GWLB)</strong></td><td class="mono">3</td><td>Mọi IP packet</td><td>Chèn thiết bị bảo mật của bên thứ ba — firewall, IDS/IPS — vào đường traffic</td></tr>
<tr><td><strong>Classic Load Balancer (CLB)</strong></td><td>4 và 7</td><td>Thế hệ cũ</td><td>Không dùng cho hệ thống mới. AWS đã đưa vào trạng thái legacy</td></tr>
</tbody></table></div>

<h2>Những đặc tính cần nhớ</h2>
<ul>
<li>ELB <strong>trải trên nhiều AZ</strong>. Bạn chọn subnet ở ít nhất hai AZ khi tạo, và ELB sẽ tạo node trong mỗi AZ đó.</li>
<li><strong>Health check</strong> kiểm tra từng target theo chu kỳ. Target không trả về kết quả tốt sẽ bị loại khỏi vòng phục vụ và tự được đưa lại khi khoẻ lại.</li>
<li>ELB cho bạn một <strong>tên DNS</strong>, không cho IP tĩnh — trừ NLB. Nên hãy trỏ tên miền tới DNS đó bằng alias record của Route 53.</li>
<li><strong>Target group</strong> là nhóm đích: có thể là EC2 instance, địa chỉ IP, Lambda function, hoặc container.</li>
<li>Dừng TLS tại ELB (<em>TLS termination</em>) giúp giảm tải cho server phía sau và quản lý chứng chỉ ở một nơi qua ACM.</li>
</ul>

<h2>Kết hợp với Auto Scaling</h2>
<p>ELB và Auto Scaling Group là một cặp. ELB phân phối tải; ASG thay đổi số lượng instance. Khi ASG tạo instance mới, nó tự đăng ký vào target group của ELB; khi ASG loại instance, nó tự huỷ đăng ký. Chi tiết về Auto Scaling nằm ở module 07.</p>

<div class="note trap"><span class="nt">Mẹo đọc đề</span>
<p>Từ khoá <strong>"định tuyến theo đường dẫn URL", "nhiều tên miền trên một load balancer", "microservice trên container"</strong> → ALB. Từ khoá <strong>"IP tĩnh", "UDP", "hàng triệu request mỗi giây", "độ trễ cực thấp"</strong> → NLB. Từ khoá <strong>"chèn firewall của bên thứ ba"</strong> → GWLB.</p></div>
`
}
]);
