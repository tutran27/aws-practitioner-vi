/* ===== Bài từ slide Day 10–22 ===== */

AWSX.addLessons('m6', [
{
id:'m6-11', title:'Thiết kế dải IP cho VPC', sub:'Chia /16 thành các tier và AZ sao cho còn chỗ mở rộng', mins:10,
body:`
<p class="lead">Slide buổi 12 đưa ra một kiến trúc mẫu rất đáng học thuộc cách làm, không phải thuộc con số: VPC <span class="mono">10.16.0.0/16</span> chia thành 12 subnet theo <strong>bốn tier × ba AZ</strong>, cộng một khoảng dự phòng. Đây là cách thiết kế mạng mà mọi hệ thống nghiêm túc đều dùng.</p>

<h2>Kiến trúc mẫu</h2>
<div class="tw"><table class="t">
<thead><tr><th>AZ</th><th>Reserved</th><th>Database</th><th>Application</th><th>Web</th></tr></thead>
<tbody>
<tr><td><strong>A</strong></td><td class="mono">10.16.0.0/20</td><td class="mono">10.16.16.0/20</td><td class="mono">10.16.32.0/20</td><td class="mono">10.16.48.0/20</td></tr>
<tr><td><strong>B</strong></td><td class="mono">10.16.64.0/20</td><td class="mono">10.16.80.0/20</td><td class="mono">10.16.96.0/20</td><td class="mono">10.16.112.0/20</td></tr>
<tr><td><strong>C</strong></td><td class="mono">10.16.128.0/20</td><td class="mono">10.16.144.0/20</td><td class="mono">10.16.160.0/20</td><td class="mono">10.16.176.0/20</td></tr>
</tbody></table></div>
<p>Phần từ <span class="mono">10.16.192.0</span> trở đi để trống — gọi là <strong>SPARE</strong>, dành cho AZ thứ tư hoặc tier mới sau này.</p>

<h2>Ba nguyên tắc rút ra</h2>
<div class="kv">
  <div><b>Chia theo tier</b><span>Mỗi lớp của ứng dụng có subnet riêng, nên gắn được route table và NACL riêng. Database không bao giờ vô tình lọt vào subnet có đường ra Internet</span></div>
  <div><b>Nhân theo AZ</b><span>Mỗi tier lặp lại ở mọi AZ. Đây là điều kiện bắt buộc để chịu được mất một AZ</span></div>
  <div><b>Chừa chỗ trống</b><span>Dùng hết dải ngay từ đầu là sai lầm đắt nhất, vì <strong>CIDR của VPC không thu nhỏ hay đổi được</strong> sau khi tạo — chỉ thêm được dải phụ</span></div>
</div>

<h2>Năm địa chỉ AWS giữ lại, nói chính xác</h2>
<p>Với subnet <span class="mono">10.16.16.0/20</span> (trải từ <span class="mono">10.16.16.0</span> tới <span class="mono">10.16.31.255</span>):</p>
<div class="tw"><table class="t">
<thead><tr><th>Địa chỉ</th><th class="mono">Giá trị</th><th>Vai trò</th></tr></thead>
<tbody>
<tr><td>Network</td><td class="mono">10.16.16.0</td><td>Địa chỉ mạng, luôn bị giữ</td></tr>
<tr><td>Network + 1</td><td class="mono">10.16.16.1</td><td><strong>VPC Router</strong> — cổng ra của subnet</td></tr>
<tr><td>Network + 2</td><td class="mono">10.16.16.2</td><td>Dự trữ cho <strong>DNS</strong> (Route 53 Resolver)</td></tr>
<tr><td>Network + 3</td><td class="mono">10.16.16.3</td><td>Dự trữ cho nhu cầu tương lai của AWS</td></tr>
<tr><td>Broadcast</td><td class="mono">10.16.31.255</td><td>Địa chỉ cuối subnet</td></tr>
</tbody></table></div>
<p>Một <span class="mono">/20</span> có 4.096 địa chỉ, nên còn <strong>4.091</strong> dùng được.</p>

<h2>Quy tắc subnet cần nhớ</h2>
<ul>
<li><strong>1 subnet nằm trong đúng 1 AZ</strong>; một AZ chứa được 0 hoặc nhiều subnet.</li>
<li>Các subnet trong cùng VPC <strong>không được chồng lấn dải IP</strong>.</li>
<li>Các subnet trong cùng một VPC <strong>mặc định giao tiếp được với nhau</strong> — nhờ route <em>local</em> không xoá được.</li>
<li>Có thể gán thêm dải IPv6 cho subnet.</li>
</ul>

<h2>Hai kiểu tenancy của VPC</h2>
<div class="kv">
  <div><b>Default tenancy</b><span>Instance chạy trên phần cứng dùng chung. Mỗi instance vẫn chọn được tenancy riêng khi tạo</span></div>
  <div><b>Dedicated tenancy</b><span>Mọi instance trong VPC bắt buộc chạy trên phần cứng dành riêng. <strong>Đặt ở mức VPC thì không đổi về default được</strong>, và giá cao hơn đáng kể</span></div>
</div>
<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Đề hỏi "subnet <span class="mono">/20</span> có bao nhiêu IP dùng được" → <strong>4.091</strong>, không phải 4.096. Và hỏi "có thể thu nhỏ CIDR của VPC không" → <strong>không</strong>, chỉ thêm được dải phụ.</p></div>
`
},
{
id:'m6-12', title:'VPC Router, Route Table và DHCP Option Set', sub:'Ba thành phần nền của mọi VPC, trong đó một cái ít người biết', mins:9,
body:`
<p class="lead">Ba thành phần này luôn tồn tại trong mọi VPC, kể cả khi bạn chưa đụng tới chúng. Hiểu chúng là hiểu vì sao traffic đi được chỗ này mà không đi được chỗ kia.</p>

<h2>VPC Router</h2>
<p>Đây là một router ảo nằm bên trong VPC, do AWS vận hành:</p>
<ul>
<li><strong>Luôn sẵn sàng</strong> — có mặt trên toàn bộ AZ của Region đó.</li>
<li><strong>Tự mở rộng</strong> — bạn không phải quản trị hiệu suất của nó.</li>
<li>Có một interface trên <strong>mọi subnet</strong>, luôn ở địa chỉ <span class="mono">subnet + 1</span>. Subnet <span class="mono">10.16.32.0/20</span> thì router ở <span class="mono">10.16.32.1</span>.</li>
<li>Nó nối trực tiếp với on-premise tại gateway, và với mạng public tại public network gateway.</li>
<li>Hành vi của nó <strong>do route table điều khiển</strong> — bản thân router không có cấu hình gì để bạn sửa.</li>
</ul>

<h2>Route Table</h2>
<div class="kv">
  <div><b>Main route table</b><span>Mỗi VPC tạo ra đều có sẵn <strong>một Main RT</strong>. Subnet nào không gắn RT riêng thì dùng Main RT</span></div>
  <div><b>Custom route table</b><span>Bạn tự tạo rồi gắn vào subnet. Khi gắn, subnet đó <strong>rời khỏi Main RT</strong> — một subnet chỉ thuộc một RT tại một thời điểm</span></div>
  <div><b>Quan hệ</b><span>Subnet gắn với <strong>đúng một</strong> RT; một RT gắn được cho <strong>nhiều</strong> subnet</span></div>
  <div><b>Nội dung</b><span>Mỗi dòng gồm Destination (dải đích) và Target (nơi chuyển tới). Route <em>local</em> cho CIDR của VPC luôn có và không xoá được</span></div>
</div>
<div class="note tip"><span class="nt">Thực hành tốt</span>
<p>Đừng sửa Main RT để mở Internet. Hãy để Main RT ở trạng thái mặc định (chỉ có route local) và tạo <strong>custom RT riêng cho public subnet</strong>. Như vậy subnet mới tạo mà quên gắn RT sẽ là private theo mặc định — sai sót nghiêng về phía an toàn.</p></div>

<h2>DHCP Option Set</h2>
<p>DHCP — Dynamic Host Configuration Protocol — là giao thức tự cấp phát địa chỉ IP và các thông số mạng cho thiết bị. Trong VPC, <strong>DHCP Option Set</strong> là nơi khai báo những thông số đó.</p>
<div class="tw"><table class="t">
<thead><tr><th>Nội dung khai báo</th><th>Ý nghĩa</th></tr></thead>
<tbody>
<tr><td><strong>DNS Servers</strong></td><td><span class="mono">AmazonProvidedDNS</span> (mặc định) hoặc DNS server riêng của bạn</td></tr>
<tr><td><strong>Domain name</strong></td><td>Hậu tố tên miền gán cho instance</td></tr>
<tr><td><strong>NTP Servers</strong></td><td>Máy chủ đồng bộ thời gian</td></tr>
<tr><td><strong>NetBIOS</strong></td><td>Dành cho môi trường Windows cũ</td></tr>
</tbody></table></div>
<p>Ba tính chất quyết định, đề có thể hỏi:</p>
<ul>
<li>Một VPC gắn được <strong>tối đa một Option Set</strong>. Một Option Set gắn được cho <strong>không hoặc nhiều</strong> VPC.</li>
<li><strong>Option Set không sửa được.</strong> Muốn đổi thì tạo cái mới rồi gán lại — đây là điểm bất ngờ nhất với người mới.</li>
<li>Gán Option Set mới có hiệu lực ngay, nhưng <strong>instance đang chạy chỉ nhận thông số mới sau khi DHCP renew</strong>, và việc đó khá tốn thời gian. Khởi động lại instance là cách nhanh nhất.</li>
</ul>
<div class="note why"><span class="nt">Khi nào thực sự cần đụng tới</span>
<p>Hầu hết hệ thống dùng <span class="mono">AmazonProvidedDNS</span> và không bao giờ phải chạm vào Option Set. Nó chỉ cần khi bạn có <strong>DNS server riêng</strong> — ví dụ Active Directory on-premise phải phân giải tên miền nội bộ — hoặc cần một domain name tuỳ chỉnh cho instance.</p></div>
`
},
{
id:'m6-13', title:'Ephemeral port và tham chiếu Security Group', sub:'Hai chi tiết quyết định việc cấu hình NACL và SG đúng hay sai', mins:10,
body:`
<p class="lead">Bài m6-5 đã so sánh Security Group với NACL. Bài này đi vào hai chi tiết mà slide buổi 13 nhấn mạnh và đề thi khai thác: <strong>dải cổng tạm thời</strong> và <strong>khả năng tham chiếu logic</strong> của Security Group.</p>

<h2>Vì sao NACL luôn cần hai luật cho một kết nối</h2>
<p>Một kết nối từ web server tới database gồm hai chiều, và vì NACL là stateless nên mỗi chiều cần luật riêng:</p>
<div class="tw"><table class="t">
<thead><tr><th>Phía</th><th>Chiều</th><th>Cổng</th></tr></thead>
<tbody>
<tr><td rowspan="2"><strong>Subnet Web</strong></td><td>OUT</td><td>cổng ứng dụng của database, ví dụ <span class="mono">tcp/3306</span></td></tr>
<tr><td>IN</td><td><strong>ephemeral port</strong> — cổng phản hồi quay về</td></tr>
<tr><td rowspan="2"><strong>Subnet Database</strong></td><td>IN</td><td><span class="mono">tcp/3306</span></td></tr>
<tr><td>OUT</td><td><strong>ephemeral port</strong></td></tr>
</tbody></table></div>

<h2>Ephemeral port là gì và dải nào</h2>
<p>Ephemeral port là cổng được hệ điều hành cấp <strong>tạm thời</strong> cho phía khởi tạo kết nối. Vấn đề: <strong>mỗi nền tảng dùng một dải khác nhau</strong>.</p>
<div class="tw"><table class="t">
<thead><tr><th>Nền tảng</th><th class="mono">Dải cổng tạm thời</th></tr></thead>
<tbody>
<tr><td>Amazon Linux kernel</td><td class="mono">32768 – 61000</td></tr>
<tr><td>Windows Server 2008 trở lên</td><td class="mono">49152 – 65535</td></tr>
<tr><td>Elastic Load Balancing</td><td class="mono">1024 – 65535</td></tr>
<tr><td>NAT Gateway</td><td class="mono">1024 – 65535</td></tr>
<tr><td>AWS Lambda</td><td class="mono">1024 – 65535</td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Hệ quả thực tế</span>
<p>Nếu hệ thống của bạn có cả Linux, Windows, ELB và NAT Gateway thì dải hẹp nhất không đủ cho tất cả. Vì vậy luật NACL trong thực tế thường mở <span class="mono">1024–65535</span> — dải rộng nhất. Đây cũng là lý do nhiều người kết luận rằng NACL <em>không phải</em> công cụ tốt để kiểm soát chi tiết: nó buộc phải mở rộng cổng. Việc kiểm soát chi tiết nên để cho Security Group.</p></div>

<h2>Custom NACL mặc định chặn tất cả</h2>
<p>Khác với NACL mặc định của VPC (cho phép mọi traffic), một NACL bạn tự tạo chỉ có đúng hai luật:</p>
<ul>
<li>Một luật INBOUND <span class="mono">*</span> → <strong>DENY</strong> mọi thứ.</li>
<li>Một luật OUTBOUND <span class="mono">*</span> → <strong>DENY</strong> mọi thứ.</li>
</ul>
<p>Luật được duyệt <strong>theo số thứ tự từ nhỏ tới lớn, và dừng ngay khi khớp</strong>. Dấu <span class="mono">*</span> là luật cuối cùng, không khớp luật nào trước đó thì bị từ chối. Vì dừng ở luật đầu tiên khớp, nên đặt một luật DENY ở số nhỏ sẽ chặn trước cả luật ALLOW ở số lớn hơn.</p>

<h2>Security Group tham chiếu logic — điểm mạnh nhất</h2>
<p>Security Group không chỉ nhận IP và CIDR, nó nhận cả <strong>tài nguyên logic</strong>:</p>
<div class="kv">
  <div><b>Tham chiếu SG khác</b><span>Luật của <code>sg-database</code>: cho phép <span class="mono">tcp/3306</span> từ <code>sg-app</code>. Khi Auto Scaling tạo instance mới thuộc <code>sg-app</code>, nó <strong>tự động được phép</strong> — không phải sửa luật nào. Nếu dùng IP thì mỗi lần scale phải cập nhật, điều không khả thi</span></div>
  <div><b>Self reference</b><span>Security Group tham chiếu <strong>chính nó</strong>: mọi tài nguyên gắn SG này đều nói chuyện được với nhau. Dùng cho cụm ứng dụng cần giao tiếp nội bộ — cụm database, cụm cache, node trong một cluster. IP thay đổi thế nào cũng không ảnh hưởng</span></div>
</div>

<h2>SG gắn vào ENI, không gắn vào instance</h2>
<p>Đây là cách nói chính xác, và nó giải thích vài hành vi:</p>
<ul>
<li>Quan hệ giữa SG và ENI là <strong>N–N</strong>: một ENI gắn nhiều SG, một SG gắn cho nhiều ENI.</li>
<li>Một instance có nhiều ENI thì <strong>mỗi ENI có bộ SG riêng</strong> — đó là cách làm máy dual-homed.</li>
<li>Khi nhiều SG cùng gắn vào một ENI, quyền được <strong>gộp lại</strong> theo kiểu cộng dồn. Và vì SG không có luật DENY, <strong>không luật nào ghi đè được luật khác</strong>.</li>
</ul>
<div class="note tip"><span class="nt">Tóm tắt một câu</span>
<p><strong>NACL → Subnet</strong>, còn <strong>SG → ENI → Instance</strong>. Khi đề mô tả việc kiểm soát ở mức "toàn bộ một lớp mạng" thì nghĩ NACL; mức "một nhóm tài nguyên cụ thể" thì nghĩ Security Group.</p></div>
`
}
]);

AWSX.addLessons('m7', [
{
id:'m7-9', title:'ENI, địa chỉ IP và AMI', sub:'Ba thành phần quanh một EC2 instance mà đề hỏi khá chi tiết', mins:10,
body:`
<p class="lead">Slide buổi 14 đi sâu vào ba thứ gắn liền với EC2 nhưng tồn tại độc lập với nó. Hiểu điểm "tồn tại độc lập" này là hiểu phần lớn câu hỏi về chúng.</p>

<h2>Elastic Network Interface</h2>
<p>ENI là card mạng ảo. Mọi thứ liên quan tới mạng của instance thực ra gắn vào ENI chứ không gắn vào instance.</p>
<div class="tw"><table class="t">
<thead><tr><th>Thành phần</th><th>Quan hệ</th></tr></thead>
<tbody>
<tr><td><strong>Primary private IPv4</strong></td><td>Mỗi ENI có đúng một, <strong>không đổi được</strong> suốt đời ENI</td></tr>
<tr><td><strong>Secondary private IPv4</strong></td><td>Thêm bớt tuỳ ý, quan hệ 1–N</td></tr>
<tr><td><strong>Elastic IP</strong></td><td>Gắn 1–1 với một private IPv4</td></tr>
<tr><td><strong>Security Group</strong></td><td>Quan hệ N–N với ENI</td></tr>
<tr><td><strong>MAC address</strong></td><td>Mỗi ENI một địa chỉ MAC</td></tr>
</tbody></table></div>
<p>Một instance có <strong>primary ENI</strong> không tháo rời được, cộng các ENI phụ gắn thêm hoặc tháo ra khi đang chạy. ENI phụ <strong>di chuyển được sang instance khác trong cùng AZ</strong>, mang theo cả IP, MAC và Security Group của nó.</p>
<div class="note why"><span class="nt">Instance dual-homed</span>
<p>Gắn hai ENI thuộc hai subnet khác nhau cho một instance thì nó có mặt ở cả hai mạng. Ứng dụng thực tế: tách <strong>mạng quản trị</strong> khỏi mạng phục vụ; chạy thiết bị bảo mật ảo kiểm tra traffic giữa hai subnet; hoặc giữ một license phần mềm gắn với địa chỉ MAC — khi instance hỏng, tháo ENI gắn sang máy mới là license vẫn chạy.</p></div>

<h2>Ba loại địa chỉ IP</h2>
<div class="tw"><table class="t">
<thead><tr><th>Loại</th><th>Đặc điểm</th><th>Lưu ý</th></tr></thead>
<tbody>
<tr><td><strong>Private IPv4</strong></td><td>Dùng giao tiếp nội bộ trong VPC</td><td>Không đổi qua stop/start</td></tr>
<tr><td><strong>Public IPv4</strong></td><td>Cấp tự động nếu subnet bật, truy cập được từ Internet</td><td><strong>Đổi mỗi lần stop rồi start</strong>; hệ điều hành không bao giờ nhìn thấy địa chỉ này</td></tr>
<tr><td><strong>Elastic IP</strong></td><td>Public IPv4 tĩnh thuộc về account bạn</td><td>Gắn 1–1 với một instance; <strong>mặc định tối đa 5 EIP mỗi Region</strong>, muốn hơn phải xin AWS</td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Hai điều về Elastic IP</span>
<ul>
<li><strong>Chỉ miễn phí khi đang gắn vào một instance đang chạy.</strong> Cấp rồi để không thì bị tính phí — đây là một trong những khoản lãng phí phổ biến nhất.</li>
<li>Thực hành tốt hơn là <strong>không gán EIP cho instance</strong>, mà đặt Load Balancer phía trước rồi trỏ tên miền tới DNS của nó qua Route 53. Khi đó thay instance tuỳ ý mà địa chỉ không đổi.</li>
</ul></div>

<h2>Amazon Machine Image</h2>
<p>AMI là khuôn mẫu gồm hệ điều hành cộng phần mềm đã cài sẵn. Bốn tính chất hay bị hỏi:</p>
<div class="kv">
  <div><b>Regional, không phải global</b><span>AMI thuộc một Region. Muốn dùng ở Region khác phải <strong>copy</strong> sang</span></div>
  <div><b>Mặc định private</b><span>Chỉ chủ sở hữu dùng được (<em>implicit permission</em>). Muốn chia sẻ thì cấp quyền cho account cụ thể (<em>explicit permission</em>), hoặc đặt public</span></div>
  <div><b>Block device mapping</b><span>Phần khai báo volume nào sẽ gắn vào instance lúc khởi tạo, và volume nào là root. Nó quyết định instance sinh ra có mấy ổ đĩa và kích cỡ bao nhiêu</span></div>
  <div><b>Golden image</b><span>Cấu hình xong một instance rồi tạo AMI từ nó. Lần sau launch là có ngay máy cài sẵn — rút ngắn thời gian khởi động, rất quan trọng với Auto Scaling</span></div>
</div>

<h2>Năm điều khi copy AMI sang Region khác</h2>
<ol>
<li>Các snapshot EBS phía sau cũng được copy theo.</li>
<li>Bản sao có <strong>AMI ID khác</strong> với bản gốc.</li>
<li><strong>Không có ràng buộc</strong> giữa AMI nguồn và AMI đích — xoá cái này không ảnh hưởng cái kia.</li>
<li><strong>Không mất phí</strong> cho thao tác copy (vẫn trả phí lưu trữ snapshot ở Region đích).</li>
<li><strong>Không copy được AMI mua từ AWS Marketplace.</strong></li>
</ol>

<h2>Instance type đọc thế nào</h2>
<p>Một instance type xác định processor, memory, loại local storage, tỉ lệ tài nguyên, băng thông mạng, kiến trúc hệ thống và các tính năng kèm theo. Với <span class="mono">m6g.2xlarge</span>: <strong>m</strong> là họ, <strong>6</strong> là thế hệ, <strong>g</strong> là thuộc tính thêm (chip Graviton), <strong>2xlarge</strong> là kích cỡ.</p>
<div class="note warn"><span class="nt">Điểm cần nhớ</span>
<p><strong>Không đổi được instance type mà không dừng máy.</strong> Việc đổi bắt buộc stop → change → start, nên luôn có downtime. Đây là lý do scale out (thêm máy) được ưa dùng hơn scale up trong hệ thống cần liên tục.</p></div>
`
},
{
id:'m7-10', title:'Docker và mô hình đối tượng của ECS', sub:'Từ vấn đề "chạy được trên máy tôi" tới Cluster, Service và Task', mins:11,
body:`
<p class="lead">Slide buổi 15 bắt đầu từ một tình huống quen: code chạy được trên máy dev nhưng hỏng trên máy khác, vì khác hệ điều hành, khác thư viện, khác phần cứng. Container sinh ra để xoá bỏ sự khác biệt đó.</p>

<h2>Máy ảo so với container</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>Virtual Machine</th><th>Container</th></tr></thead>
<tbody>
<tr><td><strong>Chứa</strong></td><td>Cả một hệ điều hành đầy đủ cho mỗi máy</td><td>Chỉ ứng dụng và thư viện của nó; dùng chung kernel của host</td></tr>
<tr><td><strong>Kích thước</strong></td><td>Hàng GB, mất thời gian khởi động</td><td>Hàng chục tới hàng trăm MB, khởi động dưới một giây</td></tr>
<tr><td><strong>Cách ly</strong></td><td>Tốt hơn — mỗi VM độc lập hoàn toàn</td><td>Kém hơn vì chung kernel, nhưng đủ cho hầu hết trường hợp</td></tr>
<tr><td><strong>Mật độ</strong></td><td>Ít máy trên một server</td><td>Rất nhiều container trên một server</td></tr>
</tbody></table></div>

<h2>Bốn thành phần của Docker</h2>
<ul>
<li><strong>Docker Client</strong> — nơi bạn gõ lệnh.</li>
<li><strong>Docker Daemon</strong> — xử lý lệnh, build và chạy container.</li>
<li><strong>Image</strong> — khuôn mẫu chỉ đọc dùng để tạo container. Build xong thì đẩy lên registry.</li>
<li><strong>Registry</strong> — kho lưu image. Công khai thì có Docker Hub; trên AWS là <strong>Amazon ECR</strong>.</li>
</ul>

<h2>Amazon ECR</h2>
<div class="kv">
  <div><b>Cấu trúc</b><span>Mỗi AWS account có <strong>một public registry và một private registry</strong>. Registry chứa nhiều <em>repository</em>, mỗi repository chứa nhiều <em>image</em>, mỗi image có thể mang nhiều <em>tag</em></span></div>
  <div><b>Phân quyền</b><span>Tích hợp IAM — kiểm soát ai được push, ai được pull</span></div>
  <div><b>Quét lỗ hổng</b><span>Hai mức: <strong>basic</strong> và <strong>enhanced</strong> (dùng Amazon Inspector)</span></div>
  <div><b>Nhân bản</b><span>Replication cross-Region và cross-account</span></div>
  <div><b>Quan sát</b><span>Metric gần thời gian thực về auth, push, pull đẩy sang CloudWatch; lời gọi API ghi vào CloudTrail; sự kiện đẩy sang EventBridge</span></div>
</div>

<h2>Mô hình đối tượng của ECS — phần hay bị hỏi nhất</h2>
<p>ECS có năm khái niệm xếp lồng nhau. Nhớ đúng thứ tự là trả lời được hầu hết câu hỏi:</p>
<div class="tw"><table class="t">
<thead><tr><th>Khái niệm</th><th>Khai báo gì</th></tr></thead>
<tbody>
<tr><td><strong>Container Definition</strong></td><td>Dùng image nào, mở port nào, biến môi trường gì. Đây là mức nhỏ nhất</td></tr>
<tr><td><strong>Task Definition</strong></td><td>Một hoặc nhiều Container Definition, cộng CPU, RAM, launch type, hệ điều hành, và <strong>Task Role</strong>. Đây là "bản thiết kế" của một đơn vị chạy</td></tr>
<tr><td><strong>Task Role</strong></td><td>IAM role mà task đảm nhận để gọi dịch vụ AWS khác. Tương đương instance profile của EC2 — <strong>cách đúng để container có quyền</strong>, thay vì nhúng access key</td></tr>
<tr><td><strong>Service</strong></td><td>Chạy bao nhiêu bản sao của một Task Definition, giữ tính sẵn sàng, tự khởi động lại khi task chết, nối vào Load Balancer</td></tr>
<tr><td><strong>Cluster</strong></td><td>Nhóm chứa các task và service. Cluster có thể là Fargate, EC2 Linux hoặc EC2 Windows</td></tr>
</tbody></table></div>
<div class="note why"><span class="nt">Task khác Service thế nào</span>
<p><strong>Task</strong> là một lần chạy — khởi động, làm việc, kết thúc. Hợp với job xử lý theo lô. <strong>Service</strong> giữ cho một số lượng task luôn sống — task chết thì tạo task mới. Hợp với ứng dụng web phải chạy liên tục. Đề mô tả "ứng dụng cần luôn có 3 bản chạy" là nói tới Service.</p></div>

<h2>EC2 mode hay Fargate</h2>
<p>Slide đưa ra bốn quy tắc chọn rất gọn:</p>
<div class="tw"><table class="t">
<thead><tr><th>Tình huống</th><th>Chọn</th></tr></thead>
<tbody>
<tr><td>Workload lớn, muốn tự tuỳ chỉnh giá và cấu hình máy</td><td><strong>EC2 mode</strong></td></tr>
<tr><td>Workload lớn nhưng quan tâm chi phí vận hành</td><td><strong>Fargate</strong></td></tr>
<tr><td>Workload nhỏ hoặc chỉ chạy theo thời điểm</td><td><strong>Fargate</strong></td></tr>
<tr><td>Job theo lô, chạy tuần tự</td><td><strong>Fargate</strong></td></tr>
</tbody></table></div>
<p>Với Fargate, bạn không cấp phát EC2 nào; Fargate tính toán tài nguyên mỗi container cần rồi tạo hạ tầng dùng riêng để chạy chúng, và bạn <strong>chỉ trả tiền cho phần thực sự dùng</strong>.</p>

<h2>EKS trong một dòng</h2>
<p><strong>EKS = Kubernetes trừ đi phần cài đặt, quản lý và vận hành cluster.</strong> Chọn EKS khi đội đã quen Kubernetes hoặc cần chạy cùng một cách trên nhiều môi trường; chọn ECS khi chỉ chạy trên AWS và muốn đơn giản.</p>
`
}
]);

AWSX.addLessons('m8', [
{
id:'m8-10', title:'S3 static website hosting', sub:'Phục vụ web tĩnh chỉ bằng một bucket, và hai loại endpoint khác nhau', mins:9,
body:`
<p class="lead">S3 có thể phục vụ trực tiếp một website tĩnh mà không cần máy chủ nào. Slide buổi 10 nêu rõ vì sao cách này đáng dùng và giới hạn của nó.</p>

<h2>Vấn đề mà nó giải</h2>
<div class="tw"><table class="t">
<thead><tr><th>Với máy chủ truyền thống</th><th>Với S3 static hosting</th></tr></thead>
<tbody>
<tr><td>Cao tải cho máy chủ khi lượng truy cập tăng</td><td>Tự mở rộng, không phải cấu hình gì</td></tr>
<tr><td>Quy trình phát triển phức tạp: dev, test, UAT</td><td>Dễ triển khai, không phụ thuộc phần cứng</td></tr>
<tr><td>Rác hệ thống khi chiến dịch truyền thông thay đổi liên tục</td><td>Linh hoạt khi nhiều bên cùng cung cấp nội dung (marketing, sales)</td></tr>
</tbody></table></div>
<p>Phù hợp nhất cho: blog, landing page, chiến dịch ngắn hạn, website không gắn chặt với tên miền chính.</p>

<h2>Bốn bước triển khai</h2>
<ol>
<li>Tạo bucket mới và bật cấu hình hosting website.</li>
<li>Tải mã nguồn website lên bucket.</li>
<li>Áp bucket policy cho phép đọc công khai.</li>
<li>Truy cập qua website endpoint và kiểm thử.</li>
</ol>
<p>Hai file bắt buộc khai báo: <strong>index document</strong> (trang chủ) và <strong>error document</strong> (trang lỗi).</p>

<h2>REST API Endpoint so với Website Endpoint</h2>
<p>Mỗi bucket có <strong>hai địa chỉ khác nhau</strong>, và chúng hành xử khác hẳn. Đây là bảng đáng nhớ:</p>
<div class="tw"><table class="t">
<thead><tr><th></th><th>REST API Endpoint</th><th>Website Endpoint</th></tr></thead>
<tbody>
<tr><td><strong>Nội dung</strong></td><td>Hỗ trợ cả public và private</td><td>Chỉ public, chỉ cho phép đọc</td></tr>
<tr><td><strong>Định dạng trả về</strong></td><td>XML</td><td>HTML document</td></tr>
<tr><td><strong>Chuyển hướng</strong></td><td>Không hỗ trợ</td><td>Hỗ trợ cả mức object và mức bucket</td></tr>
<tr><td><strong>Phương thức</strong></td><td>Hỗ trợ mọi thao tác trên bucket và object</td><td>Chỉ <span class="mono">GET</span> và <span class="mono">HEAD</span></td></tr>
<tr><td><strong>Khi liệt kê</strong></td><td>Trả về danh sách object key</td><td>Trả về index document đã cấu hình</td></tr>
<tr><td><strong>SSL</strong></td><td><strong>Có hỗ trợ</strong></td><td><strong>Không hỗ trợ</strong></td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Hệ quả quan trọng nhất</span>
<p><strong>Website endpoint không hỗ trợ HTTPS.</strong> Muốn website tĩnh chạy HTTPS với tên miền riêng, bắt buộc đặt <strong>CloudFront</strong> phía trước và gắn chứng chỉ từ ACM. Đây cũng là lý do kiến trúc chuẩn luôn là <em>S3 + CloudFront</em> chứ không phải S3 đứng một mình.</p></div>

<h2>Tên miền riêng qua Route 53</h2>
<p>Trỏ tên miền tới website endpoint bằng bản ghi <strong>CNAME</strong> hoặc tốt hơn là <strong>Alias record</strong> của Route 53. Alias miễn phí khi trỏ tới tài nguyên AWS và dùng được ở gốc tên miền, điều mà CNAME không làm được.</p>
<div class="note warn"><span class="nt">Giới hạn cần nhớ</span>
<p>S3 chỉ phục vụ <strong>nội dung tĩnh</strong> — HTML, CSS, JavaScript, ảnh, file tải về. Không chạy được code phía server như PHP hay Node.js. Phần động phải để cho API Gateway và Lambda, hoặc một máy chủ riêng.</p></div>
`
},
{
id:'m8-11', title:'S3 Versioning và MFA Delete', sub:'Delete marker, xoá có chủ đích, và những ràng buộc không thể đảo ngược', mins:9,
body:`
<p class="lead">Versioning cho phép một bucket giữ nhiều phiên bản của cùng một object. Nghe đơn giản, nhưng hành vi khi xoá và các ràng buộc về chi phí là phần đề thi hỏi.</p>

<h2>Cách hoạt động</h2>
<ul>
<li>Bật ở <strong>mức bucket</strong>, không phải mức object.</li>
<li>Mỗi lần ghi đè tạo một <strong>version ID</strong> mới; các phiên bản cũ vẫn nằm nguyên.</li>
<li>Object đã có <em>trước khi</em> bật versioning mang version ID là <strong><span class="mono">NULL</span></strong>.</li>
<li>Rollback chỉ là việc chỉ định một version ID cũ.</li>
</ul>

<h2>Delete marker — điểm dễ hiểu sai nhất</h2>
<p>Khi bật versioning, lệnh <span class="mono">DELETE</span> <strong>không xoá dữ liệu</strong>. Nó đặt lên trên cùng một <strong>delete marker</strong>:</p>
<div class="tw"><table class="t">
<thead><tr><th>Thao tác</th><th>Kết quả</th></tr></thead>
<tbody>
<tr><td><span class="mono">DELETE</span> không kèm version ID</td><td>Tạo delete marker. Dữ liệu các phiên bản cũ <strong>vẫn còn nguyên</strong></td></tr>
<tr><td><span class="mono">GET</span> không kèm version ID</td><td>Nhận lỗi không tìm thấy — vì thứ trên cùng là delete marker</td></tr>
<tr><td><span class="mono">GET</span> có chỉ định version ID</td><td><strong>Vẫn đọc được</strong> phiên bản đó bình thường</td></tr>
<tr><td>Xoá chính delete marker</td><td>Object "sống lại" — phiên bản mới nhất trở lại trên cùng</td></tr>
<tr><td><span class="mono">DELETE</span> có chỉ định version ID</td><td>Xoá <strong>vĩnh viễn</strong> đúng phiên bản đó. Các phiên bản khác không ảnh hưởng</td></tr>
</tbody></table></div>

<h2>Bốn ràng buộc phải nhớ</h2>
<div class="kv">
  <div><b>Không tắt được</b><span>Versioning chỉ chuyển sang trạng thái <strong>suspended</strong>, không bao giờ trở về trạng thái chưa từng bật. Phiên bản cũ vẫn nằm đó</span></div>
  <div><b>Trả tiền cho mọi phiên bản</b><span>Dung lượng tính trên <strong>toàn bộ</strong> các version, không chỉ bản mới nhất. Một file 1 GB sửa 10 lần tốn 10 GB</span></div>
  <div><b>Muốn chi phí bằng 0</b><span>Phải <strong>xoá cả bucket</strong>. Đây là hệ quả trực tiếp của hai điều trên</span></div>
  <div><b>Thời gian kích hoạt</b><span>Khoảng <strong>15 phút</strong> để versioning có hiệu lực hoàn toàn sau khi bật</span></div>
</div>
<div class="note tip"><span class="nt">Cách kiểm soát chi phí</span>
<p>Dùng <strong>Lifecycle rule</strong> với hành động trên <em>noncurrent version</em>: chuyển phiên bản cũ sang lớp rẻ hơn sau N ngày, rồi xoá hẳn sau M ngày. Đây là cách giữ được khả năng khôi phục mà không để dung lượng phình vô hạn.</p></div>

<h2>MFA Delete</h2>
<p>Bật trong chính phần cấu hình versioning. Khi bật, cần mã MFA cho hai việc:</p>
<ul>
<li>Thay đổi trạng thái versioning của bucket.</li>
<li><strong>Xoá vĩnh viễn một version.</strong></li>
</ul>
<p>Với lời gọi API, phải truyền kèm số serial của thiết bị MFA và mã hiện tại.</p>
<div class="note why"><span class="nt">Vì sao đây là lớp phòng vệ cuối</span>
<p>Giả sử kẻ tấn công chiếm được credential có quyền <span class="mono">s3:*</span>. Với versioning, họ xoá object cũng chỉ tạo delete marker — dữ liệu còn. Với MFA Delete, họ <strong>không thể xoá vĩnh viễn phiên bản nào</strong> vì không có thiết bị MFA trong tay. Đây là biện pháp chống ransomware và chống xoá do nhầm lẫn ở mức mạnh nhất mà S3 có, cùng với Object Lock.</p></div>
`
},
{
id:'m8-12', title:'Mô hình dữ liệu và chọn database', sub:'Năm kiểu lưu trữ dữ liệu, và dịch vụ AWS tương ứng', mins:10,
body:`
<p class="lead">Slide buổi 16 dạy phần nền mà nhiều người bỏ qua: trước khi chọn dịch vụ, phải biết dữ liệu của mình <strong>có hình dạng gì</strong>. Mỗi kiểu dữ liệu có một mô hình lưu trữ phù hợp, và AWS có dịch vụ riêng cho từng mô hình.</p>

<h2>Năm mô hình dữ liệu</h2>
<div class="tw"><table class="t">
<thead><tr><th>Mô hình</th><th>Cấu trúc</th><th>Phù hợp cho</th><th>Dịch vụ AWS</th></tr></thead>
<tbody>
<tr><td><strong>Relational</strong><br><span class="gloss">quan hệ</span></td><td>Bảng có schema cố định: cột, kiểu dữ liệu và quan hệ được định nghĩa trước. Truy vấn bằng SQL</td><td>Dữ liệu có quan hệ chặt chẽ, giao dịch cần nhất quán tuyệt đối</td><td><strong>RDS</strong>, <strong>Aurora</strong>, Redshift</td></tr>
<tr><td><strong>Key-Value</strong></td><td>Chỉ có khoá và giá trị. Không có cấu trúc bên trong giá trị</td><td>Tra cứu cực nhanh theo khoá, quy mô rất lớn</td><td><strong>DynamoDB</strong>, ElastiCache</td></tr>
<tr><td><strong>Wide-Column</strong><br><span class="gloss">cột rộng</span></td><td>Lưu theo cột. <strong>Số lượng cột mỗi hàng có thể khác nhau</strong>, và mỗi cột có kiểu dữ liệu riêng</td><td>Dữ liệu thưa, hàng này có trường mà hàng khác không có</td><td><strong>Keyspaces</strong> (Cassandra), DynamoDB</td></tr>
<tr><td><strong>Document</strong></td><td>Không theo schema nào (<em>schema-free</em>). Mỗi document là một bản ghi, <strong>có thể lồng nhau</strong> và chứa mảng</td><td>Dữ liệu JSON, cấu trúc thay đổi theo thời gian</td><td><strong>DocumentDB</strong> (MongoDB), DynamoDB</td></tr>
<tr><td><strong>Graph</strong><br><span class="gloss">đồ thị</span></td><td>Lưu theo đỉnh và cạnh. Bản thân <strong>mối quan hệ cũng là dữ liệu</strong></td><td>Quan hệ phức tạp nhiều tầng là thứ cần truy vấn</td><td><strong>Neptune</strong></td></tr>
</tbody></table></div>

<h2>Khi nào mô hình quan hệ không còn hợp</h2>
<p>Ví dụ của slide: "SonLD sinh năm 199x làm tại phòng DA có mức lương x.xxx USD" — dữ liệu này rất hợp với bảng quan hệ vì mọi nhân viên đều có cùng bộ trường. Nhưng nếu mỗi bản ghi lại có số trường khác nhau, hoặc trường lồng trong trường, thì bảng cố định trở nên cồng kềnh — đó là lúc chuyển sang document hoặc wide-column.</p>
<div class="note why"><span class="nt">Vì sao graph đáng một dịch vụ riêng</span>
<p>Câu hỏi "bạn của bạn của bạn tôi là ai" trong database quan hệ cần nhiều phép JOIN lồng nhau, và càng nhiều tầng càng chậm theo cấp số. Graph database lưu sẵn mối quan hệ như một con trỏ, nên đi qua bao nhiêu tầng cũng gần như cùng tốc độ. Đó là lý do mạng xã hội, hệ gợi ý và phát hiện gian lận đều dùng graph — ba tình huống mà đề thi hay nêu để ám chỉ <strong>Neptune</strong>.</p></div>

<h2>Các loại storage của RDS</h2>
<div class="tw"><table class="t">
<thead><tr><th>Loại</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><strong>gp2 / gp3</strong> — General Purpose SSD</td><td>Lựa chọn mặc định, cân bằng giá và hiệu năng</td></tr>
<tr><td><strong>io1 / io2</strong> — Provisioned IOPS SSD</td><td>Cần IOPS cao và ổn định, database giao dịch lớn</td></tr>
<tr><td><strong>Magnetic</strong></td><td>Thế hệ cũ, dung lượng nhỏ. Không dùng cho hệ thống mới</td></tr>
</tbody></table></div>

<h2>Aurora so với RDS — bảng so sánh của slide</h2>
<div class="tw"><table class="t">
<thead><tr><th>Tiêu chí</th><th>Aurora</th><th>RDS</th></tr></thead>
<tbody>
<tr><td><strong>Tốc độ</strong></td><td>Nhanh hơn — khoảng <strong>5 lần MySQL</strong> và <strong>3 lần PostgreSQL</strong></td><td>Bằng engine gốc</td></tr>
<tr><td><strong>Engine hỗ trợ</strong></td><td>Chỉ tương thích MySQL và PostgreSQL</td><td>Sáu engine, gồm cả Oracle và SQL Server</td></tr>
<tr><td><strong>Lưu trữ</strong></td><td><strong>6 bản trên 3 AZ</strong>, tự co giãn tới 128 TiB</td><td>Một volume, phải chọn dung lượng trước</td></tr>
<tr><td><strong>Read replica</strong></td><td>Tới 15, độ trễ rất thấp</td><td>Tới 5, độ trễ cao hơn</td></tr>
<tr><td><strong>Phiên bản</strong></td><td>Chậm có bản engine mới nhất</td><td>Theo sát bản phát hành của engine gốc</td></tr>
<tr><td><strong>Quen thuộc</strong></td><td>Cần làm quen thêm</td><td>Giống hệt database bạn đã dùng</td></tr>
</tbody></table></div>
<p><strong>Aurora Serverless</strong> tự co giãn công suất theo tải và có thể về gần 0 khi không ai dùng — slide nêu con số tiết kiệm tới khoảng 90% so với cấp phát cố định cho tải không đều.</p>
<div class="note warn"><span class="nt">Một điểm hay nhầm</span>
<p>Aurora <strong>nằm trong danh sách engine của RDS</strong>, không phải một dịch vụ tách rời. Bạn tạo Aurora từ chính màn hình tạo RDS database.</p></div>
`
},
{
id:'m8-13', title:'AWS DMS chi tiết', sub:'Replication instance, endpoint, và ba kiểu tác vụ di chuyển', mins:9,
body:`
<p class="lead">Module 03 đã giới thiệu DMS ở mức khái niệm. Slide buổi 17 đi vào cách nó thực sự hoạt động — phần quyết định việc chọn đúng cấu hình trong đề thi.</p>

<h2>Vì sao di chuyển thay vì xây mới</h2>
<p>Slide đặt câu hỏi rất đáng suy nghĩ: tại sao không bỏ hệ thống cũ và xây mới hoàn toàn trên cloud? Ba lý do:</p>
<ul>
<li><strong>An toàn hơn</strong> — chỉ dời những thứ đã chạy ổn định và đã được kiểm chứng.</li>
<li><strong>Không mất chi phí nghiên cứu và đào tạo lại</strong> từ đầu.</li>
<li><strong>Nhanh hơn</strong> vì ít hạng mục phải làm hơn.</li>
</ul>

<h2>Ba thành phần của một tác vụ DMS</h2>
<div class="kv">
  <div><b>Replication Instance</b><span>Máy chủ thực thi quá trình di chuyển, nằm giữa nguồn và đích. Bạn chọn kích cỡ theo khối lượng dữ liệu</span></div>
  <div><b>Source Endpoint</b><span>Thông tin kết nối tới database nguồn</span></div>
  <div><b>Target Endpoint</b><span>Thông tin kết nối tới database đích</span></div>
</div>
<div class="note warn"><span class="nt">Ràng buộc bắt buộc</span>
<p><strong>Ít nhất một trong hai endpoint phải nằm trên AWS.</strong> DMS không dùng để chuyển dữ liệu giữa hai hệ thống đều ở ngoài AWS.</p></div>

<h2>Ba kiểu tác vụ — phần quyết định downtime</h2>
<div class="tw"><table class="t">
<thead><tr><th>Kiểu</th><th>Làm gì</th><th>Downtime</th></tr></thead>
<tbody>
<tr><td><strong>Full Load</strong></td><td>Chép toàn bộ dữ liệu hiện có một lần</td><td>Phải khoá ghi ở nguồn trong lúc chép, nếu không dữ liệu sẽ lệch</td></tr>
<tr><td><strong>CDC</strong><br><span class="gloss">Change Data Capture</span></td><td>Chỉ bắt và áp các thay đổi phát sinh</td><td>Dùng khi dữ liệu gốc đã được chép bằng cách khác</td></tr>
<tr><td><strong>Full Load + CDC</strong></td><td>Chép toàn bộ, rồi <strong>tiếp tục đồng bộ liên tục</strong> các thay đổi phát sinh trong lúc chép và sau đó</td><td><strong>Gần như bằng không</strong> — nguồn vẫn chạy bình thường, tới lúc sẵn sàng thì cắt sang đích</td></tr>
</tbody></table></div>
<div class="note tip"><span class="nt">Mẹo đọc đề</span>
<p>Đề nói <strong>"di chuyển database với downtime tối thiểu"</strong> hoặc <strong>"hệ thống phải tiếp tục hoạt động trong quá trình chuyển"</strong> → <strong>Full Load + CDC</strong>. Đây là cấu hình được hỏi nhiều nhất.</p></div>

<h2>Cùng loại hay khác loại database</h2>
<ul>
<li><strong>Cùng engine</strong> — ví dụ Oracle sang Oracle, MySQL sang Aurora MySQL: DMS làm được một mình.</li>
<li><strong>Khác engine</strong> — ví dụ Oracle sang PostgreSQL: cần thêm <strong>Schema Conversion Tool (SCT)</strong> để chuyển đổi schema, stored procedure và kiểu dữ liệu trước. DMS lo phần dữ liệu, SCT lo phần cấu trúc.</li>
<li>DMS cũng hỗ trợ đích <strong>không phải database</strong>, ví dụ đổ sang S3 — dùng để xây data lake từ hệ thống giao dịch.</li>
</ul>

<h2>DMS Serverless</h2>
<p>Phiên bản bỏ đi việc quản lý Replication Instance:</p>
<ul>
<li>Tự cấp phát và tự co giãn công suất theo khối lượng.</li>
<li>Tính sẵn sàng cao được tích hợp sẵn.</li>
<li>Trả tiền theo lượng dùng.</li>
<li>Bạn không còn phải ước lượng công suất, cấp phát, tối ưu chi phí, vá và quản lý replication engine.</li>
<li>Engine version của database được chọn tự động theo mặc định.</li>
</ul>
<div class="note trap"><span class="nt">Phân biệt với dịch vụ khác</span>
<p><strong>DMS</strong> dời <em>database</em>. <strong>DataSync</strong> dời <em>file</em>. <strong>Snow Family</strong> dời khối lượng rất lớn bằng thiết bị vật lý. <strong>Application Migration Service</strong> dời cả <em>máy chủ</em> theo chiến lược rehost.</p></div>
`
}
]);

AWSX.addLessons('m9', [
{
id:'m9-12', title:'CloudWatch: namespace, dimension và alarm', sub:'Cách metric được tổ chức, và ba tham số quyết định khi nào alarm kêu', mins:10,
body:`
<p class="lead">Bài m9-2 đã giới thiệu bốn thành phần của CloudWatch. Slide buổi 21 đi sâu vào cách metric được <strong>tổ chức</strong> và cách alarm được <strong>cấu hình</strong> — hai phần quyết định việc giám sát có dùng được hay không.</p>

<h2>Namespace — ngăn kéo chứa metric</h2>
<p>Namespace là tập hợp các metric liên quan tới nhau, giúp quản lý dễ hơn và kiểm soát truy cập được. Metric của dịch vụ AWS luôn theo mẫu <span class="mono">AWS/&lt;tên dịch vụ&gt;</span>:</p>
<ul>
<li><span class="mono">AWS/EC2</span> — chứa <span class="mono">CPUUtilization</span>, <span class="mono">NetworkIn</span>, <span class="mono">DiskReadOps</span>…</li>
<li><span class="mono">AWS/S3</span> — chứa <span class="mono">BucketSizeBytes</span>, <span class="mono">NumberOfObjects</span>…</li>
<li>Custom metric của bạn tự đặt namespace riêng, ví dụ <span class="mono">MyApp/Orders</span>.</li>
</ul>

<h2>Dimension — phân biệt các đối tượng có cùng metric</h2>
<p>Mọi EC2 instance đều có metric tên <span class="mono">CPUUtilization</span>. Vậy làm sao biết đó là CPU của máy nào? Câu trả lời là <strong>dimension</strong> — cặp tên và giá trị gắn kèm metric:</p>
<div class="tw"><table class="t">
<thead><tr><th class="mono">Dimension Name</th><th class="mono">Value</th><th>Tác dụng</th></tr></thead>
<tbody>
<tr><td class="mono">InstanceId</td><td class="mono">i-0a1b2c3d4e</td><td>Xem CPU của đúng một instance</td></tr>
<tr><td class="mono">InstanceType</td><td class="mono">t3.medium</td><td>Gộp CPU của mọi instance cùng loại</td></tr>
<tr><td class="mono">AutoScalingGroupName</td><td class="mono">web-asg</td><td>Xem CPU trung bình của cả nhóm</td></tr>
</tbody></table></div>
<div class="note why"><span class="nt">Vì sao điều này quan trọng</span>
<p>Alarm cho Auto Scaling phải đặt trên dimension <strong>AutoScalingGroupName</strong>, không phải trên từng InstanceId. Nếu đặt theo InstanceId, mỗi lần scale ra instance mới sẽ không có alarm nào theo dõi nó — và alarm cũ trỏ vào instance đã bị huỷ.</p></div>

<h2>CloudWatch Logs và metric filter</h2>
<p>CloudWatch Logs lưu trữ, giám sát và truy cập dữ liệu log. Nó là <strong>public service</strong>, nên kết nối được cả từ on-premise, và tích hợp sẵn với EC2, VPC Flow Logs, Lambda, CloudTrail, Route 53.</p>
<ul>
<li><strong>Log stream</strong> — các log event đến từ cùng một nguồn.</li>
<li><strong>Log group</strong> — nhóm các log stream có cùng cấu hình lưu trữ và phân quyền.</li>
<li><strong>Metric filter</strong> — biến dữ liệu log thành metric. Ví dụ đếm số dòng chứa chữ <span class="mono">ERROR</span> rồi tạo alarm trên con số đó.</li>
</ul>
<p>Metric filter là cầu nối quan trọng: nó cho phép <strong>cảnh báo dựa trên nội dung log</strong>, không chỉ dựa trên metric hạ tầng.</p>

<h2>Ba tham số của một alarm</h2>
<p>Đây là phần nhiều người cấu hình sai và alarm kêu nhầm liên tục:</p>
<div class="tw"><table class="t">
<thead><tr><th>Tham số</th><th>Nghĩa</th></tr></thead>
<tbody>
<tr><td><strong>Period</strong></td><td>Độ dài khoảng thời gian dùng để tính ra một mốc dữ liệu. Ví dụ 5 phút nghĩa là mỗi 5 phút sinh một điểm</td></tr>
<tr><td><strong>Evaluation Periods</strong></td><td>Số mốc dữ liệu gần nhất được xem xét mỗi lần đánh giá</td></tr>
<tr><td><strong>Datapoints to Alarm</strong></td><td>Trong số mốc đó, cần bao nhiêu mốc vượt ngưỡng thì alarm mới chuyển trạng thái</td></tr>
</tbody></table></div>
<div class="note tip"><span class="nt">Ví dụ cụ thể</span>
<p>Period 5 phút, Evaluation Periods 3, Datapoints to Alarm 2 nghĩa là: <em>trong 15 phút gần nhất, nếu có từ 2 trên 3 mốc vượt ngưỡng thì báo động.</em></p>
<p>Cấu hình "2 trên 3" này chống được <strong>cảnh báo giả</strong> do một đỉnh tải thoáng qua, trong khi vẫn phản ứng nhanh với vấn đề thật. Nếu đặt 1 trên 1, mọi đỉnh nhất thời đều làm alarm kêu và đội vận hành sẽ bắt đầu phớt lờ nó.</p></div>

<h2>Ba trạng thái của alarm</h2>
<ul>
<li><span class="mono">OK</span> — metric đang trong ngưỡng.</li>
<li><span class="mono">ALARM</span> — đã vượt ngưỡng theo điều kiện đã đặt.</li>
<li><span class="mono">INSUFFICIENT_DATA</span> — chưa đủ dữ liệu để kết luận, thường gặp lúc alarm mới tạo hoặc khi tài nguyên vừa khởi động.</li>
</ul>
<p>Khi chuyển sang <span class="mono">ALARM</span>, alarm kích hoạt hành động: gửi thông báo qua <strong>SNS</strong>, điều chỉnh <strong>Auto Scaling</strong>, hoặc stop, terminate, reboot, recover một EC2 instance.</p>

<h2>CloudWatch Events và EventBridge</h2>
<p>CloudWatch Events nhận thông báo từ sự kiện của AWS rồi kích hoạt Lambda hoặc gửi thông báo. Nó hoạt động theo <strong>event pattern</strong> (khớp mẫu sự kiện) hoặc <strong>schedule</strong> (theo lịch, thay cron).</p>
<p><strong>EventBridge</strong> là thế hệ sau của CloudWatch Events, bổ sung default event bus cùng các bus tuỳ chỉnh, và tích hợp với nguồn sự kiện từ SaaS bên ngoài. Hai cái dùng chung hạ tầng; AWS khuyến nghị dùng tên EventBridge cho hệ thống mới.</p>
`
},
{
id:'m9-13', title:'buildspec, appspec và cấu trúc Pipeline', sub:'Ba file và ba tầng khái niệm làm nên một đường ống CI/CD trên AWS', mins:11,
body:`
<p class="lead">Bài m9-11 đã dựng bức tranh bốn khâu của CI/CD. Slide buổi 22 đi vào <strong>các file cấu hình</strong> — phần mà người làm thật phải viết, và đề thi hỏi ở mức nhận biết file nào thuộc dịch vụ nào.</p>

<h2>CI và CD nghĩa là gì</h2>
<div class="kv">
  <div><b>CI — Continuous Integration</b><span>Mỗi thay đổi code được tự động build và test ngay, nên lỗi tích hợp lộ ra sớm thay vì dồn tới cuối dự án</span></div>
  <div><b>CD — Continuous Delivery / Deployment</b><span><em>Delivery</em>: luôn sẵn sàng để phát hành, nhưng bấm nút mới đi. <em>Deployment</em>: tự động lên production luôn</span></div>
</div>

<h2>CodeCommit so với GitHub</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>AWS CodeCommit</th><th>GitHub</th></tr></thead>
<tbody>
<tr><td><strong>Hỗ trợ Git</strong></td><td>Có</td><td>Có</td></tr>
<tr><td><strong>Code review</strong></td><td>Có</td><td>Có</td></tr>
<tr><td><strong>Public repository</strong></td><td><strong>Không</strong> — chỉ private</td><td>Có</td></tr>
<tr><td><strong>Hạ tầng</strong></td><td>Fully managed, không server, không phần mềm, không cập nhật, không giới hạn dung lượng</td><td>Do GitHub vận hành</td></tr>
<tr><td><strong>Mã hoá</strong></td><td>Tự động khi lưu và khi truyền</td><td>Có</td></tr>
<tr><td><strong>Tính phí</strong></td><td>Theo người dùng, dung lượng và số Git request. Free tier 5 người dùng</td><td>Theo gói</td></tr>
</tbody></table></div>

<h2>CodeBuild và file buildspec.yml</h2>
<p>CodeBuild là dịch vụ CI được quản lý hoàn toàn. Nó giải bài toán của máy build tự dựng: lúc tải cao thì nghẽn cổ chai, lúc tải thấp thì vẫn trả tiền cho máy nằm không. CodeBuild <strong>tự mở rộng khi nhiều việc, tự thu lại khi hết việc, và chỉ tính tiền tài nguyên tiêu thụ trong lúc build</strong>.</p>
<p>Cấu hình nằm trong file <strong><span class="mono">buildspec.yml</span></strong> đặt ở thư mục gốc của repository, gồm bốn phase theo đúng thứ tự:</p>
<div class="tw"><table class="t">
<thead><tr><th class="mono">Phase</th><th>Làm gì</th></tr></thead>
<tbody>
<tr><td class="mono">install</td><td>Cài các gói cần cho môi trường build — runtime, framework</td></tr>
<tr><td class="mono">pre_build</td><td>Đăng nhập registry, tải thư viện phụ thuộc</td></tr>
<tr><td class="mono">build</td><td>Các lệnh biên dịch và chạy test</td></tr>
<tr><td class="mono">post_build</td><td>Đóng gói kết quả, đẩy Docker image lên ECR</td></tr>
</tbody></table></div>
<p>Mục <span class="mono">artifacts</span> khai báo những gì được giữ lại và đưa sang bước sau. Kết quả build được lưu vào S3.</p>

<h2>CodeDeploy và file appspec.yml</h2>
<p>Điểm cốt lõi: <strong>CodeDeploy triển khai code, không triển khai hạ tầng.</strong> Nó đưa file, web, package, script, media lên EC2, máy on-premise, Lambda hoặc ECS. Với EC2 và on-premise cần cài <strong>CodeDeploy agent</strong> trên máy đích.</p>
<p>Cấu hình nằm trong <strong><span class="mono">appspec.yml</span></strong> (hoặc JSON), khai báo ba nhóm:</p>
<ul>
<li><strong>files</strong> — chép gì đi đâu (dành cho EC2 và on-premise).</li>
<li><strong>resources</strong> — tài nguyên đích (dành cho ECS và Lambda).</li>
<li><strong>permissions</strong> — quyền trên file sau khi chép (EC2 và on-premise).</li>
</ul>
<p>Và quan trọng nhất là <strong>lifecycle event hook</strong> — các điểm móc để chạy script của bạn, theo đúng thứ tự:</p>
<div class="fig"><p class="mono" style="font-size:12.5px;overflow-x:auto">ApplicationStop → DownloadBundle → BeforeInstall → Install → AfterInstall → ApplicationStart → ValidateService</p></div>
<div class="note tip"><span class="nt">Hook quan trọng nhất</span>
<p><strong><span class="mono">ValidateService</span></strong> là bước cuối, nơi bạn chạy kiểm tra xem bản vừa triển khai có thực sự hoạt động không. Nếu script ở bước này trả về lỗi, CodeDeploy đánh dấu triển khai thất bại và <strong>tự rollback</strong>. Không có hook này thì một bản lỗi vẫn được coi là triển khai thành công.</p></div>

<h2>CodePipeline: Pipeline, Stage, Action</h2>
<p>CodePipeline là công cụ Continuous Delivery, điều khiển con đường source → build → deploy. Ba tầng khái niệm:</p>
<div class="kv">
  <div><b>Pipeline</b><span>Toàn bộ đường ống từ đầu tới cuối</span></div>
  <div><b>Stage</b><span>Một giai đoạn, ví dụ Source, Build, Deploy. Chuyển tiếp giữa các stage <strong>có thể cần phê duyệt thủ công</strong></span></div>
  <div><b>Action</b><span>Việc cụ thể trong một stage. Các action chạy <strong>tuần tự hoặc song song</strong></span></div>
</div>
<p>Dữ liệu đi giữa các stage dưới dạng <strong>artifact</strong>: action nhận artifact đầu vào và sinh ra artifact đầu ra, tất cả lưu trong <strong>S3</strong>. Mỗi khi stage đổi trạng thái — Success, Failed, Cancelled — CodePipeline phát sự kiện sang <strong>EventBridge</strong>, từ đó gửi thông báo hoặc kích hoạt xử lý khác.</p>

<h2>Bảng tra nhanh ba file</h2>
<div class="tw"><table class="t">
<thead><tr><th class="mono">File</th><th>Thuộc dịch vụ</th><th>Khai báo</th></tr></thead>
<tbody>
<tr><td class="mono">buildspec.yml</td><td><strong>CodeBuild</strong></td><td>Bốn phase build và artifact</td></tr>
<tr><td class="mono">appspec.yml</td><td><strong>CodeDeploy</strong></td><td>File, resource, permission và lifecycle hook</td></tr>
<tr><td class="mono">template.yml</td><td><strong>CloudFormation</strong></td><td>Tài nguyên hạ tầng</td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Câu hỏi hay gặp</span>
<p>"File nào cấu hình quá trình build?" → <span class="mono">buildspec.yml</span>. "Dịch vụ nào thay thế được Jenkins cho khâu build?" → <strong>CodeBuild</strong>. "Dịch vụ nào thay thế được Ansible, Chef, Puppet cho khâu triển khai?" → <strong>CodeDeploy</strong>.</p></div>
`
},
{
id:'m9-14', title:'Giới hạn của SQS và SNS', sub:'Những con số quyết định kiến trúc có chạy được hay không', mins:8,
body:`
<p class="lead">Bài m9-8 đã dạy cách chọn giữa các dịch vụ nhắn tin. Slide buổi 21 bổ sung các <strong>giới hạn cứng</strong> — thứ quyết định việc một thiết kế có khả thi hay không, và đề thi có hỏi.</p>

<h2>Giới hạn của SQS</h2>
<div class="tw"><table class="t">
<thead><tr><th>Giới hạn</th><th>Giá trị</th><th>Hệ quả thiết kế</th></tr></thead>
<tbody>
<tr><td><strong>Kích thước message</strong></td><td><strong>256 KB</strong> tối đa</td><td>Dữ liệu lớn hơn phải để trên <strong>S3</strong> và chỉ gửi đường dẫn trong message</td></tr>
<tr><td><strong>Đơn vị tính request</strong></td><td>Mỗi <strong>64 KB</strong> tính là một request</td><td>Một message 256 KB bị tính thành 4 request</td></tr>
<tr><td><strong>Thao tác theo lô</strong></td><td>Tối đa <strong>10 message</strong> hoặc <strong>256 KB</strong> mỗi lô</td><td>Gửi theo lô giảm chi phí đáng kể so với gửi từng cái</td></tr>
<tr><td><strong>Thời gian lưu</strong></td><td>Tối đa <strong>14 ngày</strong></td><td>Consumer sập lâu hơn 14 ngày là mất message</td></tr>
</tbody></table></div>

<h2>Vòng đời một message</h2>
<ol>
<li>Producer gửi message vào queue.</li>
<li>Consumer nhận message để xử lý — message bị <strong>khoá (locked)</strong>, không ai khác nhận được. Đây chính là <em>visibility timeout</em>.</li>
<li>Xử lý xong thì consumer <strong>xoá</strong> message.</li>
<li>Xử lý thất bại hoặc consumer chết → hết thời gian khoá, message <strong>mở lại (unlock)</strong> cho consumer khác.</li>
<li>Thất bại quá số lần cho phép → chuyển sang <strong>Dead Letter Queue</strong> để điều tra, không làm tắc queue chính.</li>
</ol>
<div class="note why"><span class="nt">Vì sao cơ chế khoá thay vì xoá ngay</span>
<p>Nếu SQS xoá message ngay khi giao cho consumer, thì consumer chết giữa chừng là mất việc vĩnh viễn. Cơ chế khoá rồi chờ xác nhận bảo đảm <strong>mỗi việc được làm ít nhất một lần</strong>. Đổi lại, ứng dụng phải chịu được việc một message thỉnh thoảng được xử lý hai lần — đó là lý do xử lý nên <em>idempotent</em>.</p></div>
<p>Ngoài ra SQS cho phép gửi và đọc đồng thời, và mã hoá nội dung message bằng <strong>KMS</strong>.</p>

<h2>Giới hạn và đặc điểm của SNS</h2>
<ul>
<li>Cũng giới hạn message <strong>256 KB</strong>.</li>
<li>Là <strong>public AWS service</strong> — kết nối qua public endpoint, nên tài nguyên ở private subnet cần VPC Endpoint hoặc đường ra.</li>
<li><strong>SNS Topic</strong> là nền tảng của dịch vụ: nơi gắn permission và cấu hình. Publisher gửi message tới một topic; topic phân phát cho các <strong>subscriber</strong>.</li>
<li>Mô hình <strong>push-based, n–n</strong>, thông lượng cao.</li>
<li>Được chính các dịch vụ AWS dùng để thông báo — CloudWatch alarm và CloudFormation đều gửi qua SNS.</li>
</ul>

<h2>So sánh với Kinesis</h2>
<p>Slide đặt SQS và Kinesis cạnh nhau, và đây cũng là cặp đề thi hay hỏi:</p>
<div class="tw"><table class="t">
<thead><tr><th></th><th>SQS</th><th>Kinesis</th></tr></thead>
<tbody>
<tr><td><strong>Mục đích</strong></td><td>Hàng đợi công việc cho microservice, hệ phân tán, serverless</td><td>Thu thập, xử lý và phân tích <strong>luồng dữ liệu và video thời gian thực</strong></td></tr>
<tr><td><strong>Sau khi xử lý</strong></td><td>Message bị <strong>xoá</strong></td><td>Dữ liệu <strong>giữ lại</strong>, nhiều consumer đọc được cùng một dữ liệu</td></tr>
<tr><td><strong>Thứ tự</strong></td><td>Standard không bảo đảm; FIFO thì có</td><td>Bảo đảm thứ tự trong mỗi shard</td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Câu hỏi phân biệt</span>
<p>Mỗi việc cần <strong>một</strong> nơi xử lý và xử lý xong là xong → <strong>SQS</strong>. <strong>Nhiều</strong> hệ thống cùng phân tích một luồng dữ liệu liên tục → <strong>Kinesis</strong>.</p></div>
`
}
]);
