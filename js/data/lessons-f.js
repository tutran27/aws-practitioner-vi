/* ===== Bài bổ sung: các phần nằm ngoài slide mà đề CLF-C02 có hỏi ===== */

AWSX.addLessons('m4', [
{
id:'m4-14', title:'Chọn đúng lớp bảo vệ', sub:'Sáu lớp lọc traffic, mỗi lớp chặn được thứ mà lớp khác không thấy', mins:10,
body:`
<p class="lead">AWS có sáu cơ chế lọc traffic khác nhau, và đề thi thường cho một tình huống rồi hỏi dùng cái nào. Cách trả lời nhanh không phải học thuộc từng dịch vụ, mà là hỏi: <strong>mối đe doạ này nhìn thấy được ở tầng nào?</strong></p>

<h2>Đường đi của một request và các chốt chặn</h2>
<figure class="fig">
<svg viewBox="0 0 660 128" role="img" aria-label="Sáu lớp lọc traffic theo thứ tự">
 <g font-family="Inter, sans-serif" font-size="10.5">
  <rect x="6" y="40" width="86" height="44" rx="6" fill="var(--surface)" stroke="var(--line-strong)"/>
  <text x="49" y="60" text-anchor="middle" fill="var(--ink)" font-size="11">Internet</text>
  <text x="49" y="75" text-anchor="middle" fill="var(--ink-3)">người dùng</text>

  <rect x="104" y="40" width="80" height="44" rx="6" fill="var(--bad-soft)" stroke="var(--bad)"/>
  <text x="144" y="60" text-anchor="middle" fill="var(--bad)" font-size="11">Shield</text>
  <text x="144" y="75" text-anchor="middle" fill="var(--ink-3)">L3 · L4</text>

  <rect x="196" y="40" width="80" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)"/>
  <text x="236" y="60" text-anchor="middle" fill="var(--warn)" font-size="11">WAF</text>
  <text x="236" y="75" text-anchor="middle" fill="var(--ink-3)">L7</text>

  <rect x="288" y="40" width="88" height="44" rx="6" fill="var(--blue-soft)" stroke="var(--blue)"/>
  <text x="332" y="60" text-anchor="middle" fill="var(--blue)" font-size="11">NACL</text>
  <text x="332" y="75" text-anchor="middle" fill="var(--ink-3)">mức subnet</text>

  <rect x="388" y="40" width="98" height="44" rx="6" fill="var(--good-soft)" stroke="var(--good)"/>
  <text x="437" y="60" text-anchor="middle" fill="var(--good)" font-size="11">Security Group</text>
  <text x="437" y="75" text-anchor="middle" fill="var(--ink-3)">mức ENI</text>

  <rect x="498" y="40" width="88" height="44" rx="6" fill="var(--surface)" stroke="var(--line-strong)"/>
  <text x="542" y="60" text-anchor="middle" fill="var(--ink)" font-size="11">Ứng dụng</text>
  <text x="542" y="75" text-anchor="middle" fill="var(--ink-3)">của bạn</text>

  <path d="M92 62 L100 62" stroke="var(--ink-3)" stroke-width="1.3"/>
  <path d="M184 62 L192 62" stroke="var(--ink-3)" stroke-width="1.3"/>
  <path d="M276 62 L284 62" stroke="var(--ink-3)" stroke-width="1.3"/>
  <path d="M376 62 L384 62" stroke="var(--ink-3)" stroke-width="1.3"/>
  <path d="M486 62 L494 62" stroke="var(--ink-3)" stroke-width="1.3"/>
  <text x="330" y="22" text-anchor="middle" fill="var(--ink-3)">càng sang phải càng gần ứng dụng, và càng hiểu rõ nội dung request</text>
  <text x="330" y="110" text-anchor="middle" fill="var(--ink-3)">Network Firewall lọc toàn bộ traffic ra vào VPC · DNS Firewall lọc truy vấn tên miền đi ra</text>
 </g>
</svg>
<figcaption>Sáu lớp không thay thế nhau. Mỗi lớp nhìn thấy một loại thông tin khác nhau, nên chặn được một loại tấn công khác nhau.</figcaption>
</figure>

<h2>Lớp nào thấy được gì</h2>
<div class="tw"><table class="t">
<thead><tr><th>Lớp</th><th>Nhìn thấy</th><th>Chặn được</th><th>Không chặn được</th></tr></thead>
<tbody>
<tr><td><strong>AWS Shield</strong></td><td>Khối lượng và đặc điểm gói tin ở tầng mạng</td><td>Tấn công làm nghẽn băng thông: SYN flood, UDP reflection, amplification</td><td>Một request hợp lệ về hình thức nhưng chứa mã độc</td></tr>
<tr><td><strong>AWS WAF</strong></td><td>Toàn bộ nội dung HTTP: URL, header, cookie, body</td><td>SQL injection, XSS, bot quét, chặn theo quốc gia, giới hạn tần suất</td><td>Giao thức không phải HTTP; tấn công thể tích quá lớn</td></tr>
<tr><td><strong>Network ACL</strong></td><td>IP, port, protocol</td><td>Một dải IP cụ thể — <em>lớp duy nhất có luật DENY</em></td><td>Nội dung request; không phân biệt được theo Security Group</td></tr>
<tr><td><strong>Security Group</strong></td><td>IP, port, protocol, và <em>Security Group nguồn</em></td><td>Mở đúng cổng cho đúng nhóm tài nguyên</td><td>Không chặn được IP xấu vì chỉ có luật ALLOW</td></tr>
<tr><td><strong>Network Firewall</strong></td><td>Toàn bộ traffic ra vào VPC, có trạng thái, đọc được cả nội dung</td><td>Luật chi tiết ở mức VPC: chặn theo tên miền, theo chữ ký tấn công, lọc cả traffic đi ra</td><td>Không thay thế WAF cho ứng dụng web công khai</td></tr>
<tr><td><strong>Route 53 Resolver DNS Firewall</strong></td><td>Truy vấn DNS phát ra từ VPC</td><td>Malware trong mạng gọi về máy chủ điều khiển</td><td>Traffic không dùng DNS, ví dụ kết nối thẳng tới IP</td></tr>
</tbody></table></div>

<h2>Sáu tình huống và đáp án</h2>
<div class="tw"><table class="t">
<thead><tr><th>Tình huống</th><th>Chọn</th><th>Vì sao không chọn cái khác</th></tr></thead>
<tbody>
<tr><td>Form đăng nhập bị dò mật khẩu hàng nghìn lần mỗi phút từ nhiều IP</td><td><strong>WAF</strong> với rate-based rule</td><td>Shield không thấy đây là đăng nhập; NACL không chặn nổi vì IP thay đổi liên tục</td></tr>
<tr><td>Một địa chỉ IP cụ thể liên tục quét cổng hệ thống</td><td><strong>Network ACL</strong> với luật DENY</td><td>Security Group chỉ có luật ALLOW nên không viết được luật chặn</td></tr>
<tr><td>Web server cần cho app server gọi vào port 8080, mà app server do Auto Scaling tạo ra liên tục</td><td><strong>Security Group</strong> tham chiếu Security Group nguồn</td><td>Dùng IP thì mỗi lần scale phải sửa luật — không khả thi</td></tr>
<tr><td>Băng thông bị nghẽn vì lượng truy cập giả khổng lồ, cần được hoàn tiền phần chi phí tăng thêm</td><td><strong>Shield Advanced</strong></td><td>Shield Standard đã chặn nhưng không có bảo vệ chi phí và không có đội ứng cứu</td></tr>
<tr><td>Một EC2 bị nhiễm mã độc, đang gọi ra tên miền lạ</td><td><strong>DNS Firewall</strong></td><td>Security Group outbound chặn được nhưng phải biết trước IP; tên miền độc hại đổi IP liên tục</td></tr>
<tr><td>Công ty có 40 account, cần mọi account đều áp cùng một bộ luật WAF</td><td><strong>Firewall Manager</strong></td><td>Cấu hình WAF từng account vừa tốn công vừa dễ lệch chuẩn</td></tr>
</tbody></table></div>

<h2>KMS hay CloudHSM</h2>
<p>Câu hỏi về mã hoá cũng theo cùng logic — chọn theo <em>ai được phép chạm vào khoá</em>:</p>
<div class="kv">
  <div><b>AWS KMS</b><span>AWS vận hành hạ tầng khoá, bạn kiểm soát chính sách. Tích hợp sẵn với hầu hết dịch vụ nên bật mã hoá chỉ là một ô tích. Đây là lựa chọn mặc định cho gần như mọi trường hợp</span></div>
  <div><b>AWS CloudHSM</b><span>Module phần cứng <strong>dành riêng cho bạn</strong>, đạt FIPS 140-2 Level 3, và <strong>AWS không có quyền truy cập khoá</strong>. Đổi lại bạn tự chịu trách nhiệm sao lưu và vận hành; mất khoá là mất dữ liệu, không ai khôi phục được</span></div>
</div>
<div class="note trap"><span class="nt">Từ khoá quyết định</span>
<p>Đề nói <strong>"quy định buộc tổ chức phải là bên duy nhất kiểm soát khoá"</strong>, <strong>"single-tenant HSM"</strong> hoặc <strong>"FIPS 140-2 Level 3"</strong> → <strong>CloudHSM</strong>. Mọi trường hợp khác, kể cả khi đề nói "cần quản lý khoá mã hoá" một cách chung chung → <strong>KMS</strong>.</p></div>
`
}
]);

AWSX.addLessons('m7', [
{
id:'m7-8', title:'Beanstalk, Lightsail, Batch và Outposts', sub:'Bốn cách chạy workload mà slide không nhắc tới', mins:10,
body:`
<p class="lead">Ngoài EC2, Lambda và container, AWS còn bốn dịch vụ compute xuất hiện đều trong đề. Điểm chung: mỗi cái đánh đổi <strong>quyền kiểm soát</strong> lấy <strong>công sức vận hành</strong> theo một cách riêng.</p>

<h2>AWS Elastic Beanstalk</h2>
<p>Bạn đưa lên một file code — JAR, ZIP, hoặc Docker image — và Beanstalk tự dựng hạ tầng phía dưới: EC2, Elastic Load Balancer, Auto Scaling Group, Security Group, và tuỳ chọn cả RDS.</p>
<div class="kv">
  <div><b>Điểm mấu chốt</b><span>Hạ tầng nó dựng ra là <strong>tài nguyên thật trong account của bạn</strong>. Bạn vẫn SSH vào EC2 được, vẫn sửa Auto Scaling được. Đây là điểm khác hẳn với một PaaS đóng kín</span></div>
  <div><b>Chi phí</b><span>Bản thân Beanstalk <strong>miễn phí</strong>. Bạn chỉ trả tiền cho EC2, ELB và các tài nguyên nó tạo ra</span></div>
  <div><b>Nền tảng hỗ trợ</b><span>Java, .NET, PHP, Node.js, Python, Ruby, Go, Docker</span></div>
  <div><b>Triển khai</b><span>Có sẵn nhiều kiểu: all at once, rolling, rolling with additional batch, immutable, blue/green</span></div>
</div>
<div class="note why"><span class="nt">Beanstalk không phải CloudFormation</span>
<p>Cả hai đều dựng hạ tầng, nhưng ngược hướng nhau. <strong>CloudFormation</strong> là IaC: bạn mô tả chính xác muốn gì trong template, nó tạo đúng như vậy. <strong>Beanstalk</strong> là PaaS: bạn chỉ đưa code, nó tự quyết kiến trúc theo khuôn mẫu. Đề hỏi "muốn triển khai nhanh mà không cần thiết kế hạ tầng" → Beanstalk; hỏi "muốn mô tả và phiên bản hoá hạ tầng" → CloudFormation.</p></div>

<h2>Amazon Lightsail</h2>
<p>Lightsail gói compute, storage, băng thông truyền dữ liệu và địa chỉ IP tĩnh vào <strong>một mức giá cố định hằng tháng</strong>, bắt đầu từ vài USD.</p>
<ul>
<li>Có <strong>blueprint</strong> cài sẵn: WordPress, LAMP, Node.js, Magento, cPanel.</li>
<li>Giao diện riêng, đơn giản hơn Console của EC2 rất nhiều — ít lựa chọn hơn nên ít chỗ sai hơn.</li>
<li>Có cả database được quản lý, load balancer và container service ở quy mô nhỏ.</li>
<li>Khi hệ thống lớn lên, Lightsail instance <strong>nâng cấp lên EC2 được</strong>.</li>
</ul>
<div class="note tip"><span class="nt">Nhận ra trong đề</span>
<p>Từ khoá <strong>"người mới bắt đầu"</strong>, <strong>"giá cố định dễ dự đoán"</strong>, <strong>"website đơn giản"</strong>, <strong>"ít kinh nghiệm về AWS"</strong> → Lightsail. Nếu đề nhấn vào khả năng tuỳ biến hoặc tích hợp sâu với dịch vụ khác thì đó là EC2.</p></div>

<h2>AWS Batch</h2>
<p>Batch chạy hàng nghìn job tính toán theo lô. Bạn nộp job vào một <em>job queue</em>, Batch tự chọn loại instance phù hợp, tự cấp phát, chạy xong tự tắt.</p>
<div class="tw"><table class="t">
<thead><tr><th></th><th>AWS Batch</th><th>AWS Lambda</th></tr></thead>
<tbody>
<tr><td><strong>Thời gian chạy</strong></td><td>Không giới hạn</td><td>Tối đa 15 phút</td></tr>
<tr><td><strong>Quy mô job</strong></td><td>Job nặng, cần nhiều CPU hoặc GPU</td><td>Tác vụ ngắn, nhẹ</td></tr>
<tr><td><strong>Xếp hàng</strong></td><td>Có hàng đợi và độ ưu tiên sẵn</td><td>Phải tự dựng bằng SQS</td></tr>
<tr><td><strong>Tiết kiệm</strong></td><td>Chạy được trên <strong>Spot</strong> — rất hợp vì job lô chịu được bị ngắt</td><td>Trả theo thời gian chạy</td></tr>
</tbody></table></div>
<p>Dùng cho: dựng hình, phân tích gen, mô phỏng tài chính, xử lý hàng loạt video, huấn luyện mô hình theo lô.</p>

<h2>AWS Outposts</h2>
<p>Tủ rack phần cứng AWS đặt trong data center của khách hàng. Đã nói ở module 02 dưới góc độ hạ tầng; ở đây là góc độ compute:</p>
<ul>
<li>Chạy được <strong>EC2, EBS, ECS, EKS, RDS, S3 on Outposts</strong> ngay tại chỗ, dùng cùng API và cùng công cụ như trên cloud.</li>
<li>AWS lo việc giao, lắp, vá và thay thế phần cứng. Bạn lo điện, mạng và chỗ đặt.</li>
<li>Vẫn nối với Region cha, nên dùng được các dịch vụ chỉ có trên cloud.</li>
</ul>
<p>Dùng khi độ trễ tới Region quá cao cho ứng dụng tại nhà máy, hoặc khi quy định buộc dữ liệu không được rời khỏi toà nhà.</p>

<h2>AWS Launch Wizard</h2>
<p>Một dịch vụ nhỏ nhưng có trong từ điển dịch vụ: nó hỏi bạn vài câu về ứng dụng của bên thứ ba cần triển khai — thường là <strong>SAP</strong> hoặc <strong>Microsoft SQL Server</strong> — rồi tự tính ra cấu hình tài nguyên phù hợp và dựng bằng CloudFormation. Nó không phải nơi chạy ứng dụng, chỉ là trình hướng dẫn cấp phát.</p>

<div class="note trap"><span class="nt">Bảng quyết định cuối cùng</span>
<ul>
<li>Cần toàn quyền hệ điều hành → <strong>EC2</strong></li>
<li>Chỉ muốn đưa code lên, không muốn thiết kế hạ tầng, nhưng vẫn muốn thấy và sửa được hạ tầng → <strong>Elastic Beanstalk</strong></li>
<li>Muốn một VPS giá cố định, cài sẵn WordPress → <strong>Lightsail</strong></li>
<li>Hàm ngắn chạy theo sự kiện → <strong>Lambda</strong></li>
<li>Container, không muốn quản máy chủ → <strong>ECS hoặc EKS trên Fargate</strong></li>
<li>Hàng nghìn job lô, chạy lâu, cần xếp hàng → <strong>Batch</strong></li>
<li>Phải chạy trong data center của mình → <strong>Outposts</strong></li>
</ul></div>
`
}
]);

AWSX.addLessons('m9', [
{
id:'m9-8', title:'Chọn dịch vụ nhắn tin và điều phối', sub:'SQS, SNS, EventBridge, Step Functions, Amazon MQ — bảy tình huống có lời giải', mins:11,
body:`
<p class="lead">Bài m9-4 đã giới thiệu năm dịch vụ này. Bài này đi sâu vào phần đề thi thực sự hỏi: cho một tình huống, chọn cái nào và <em>vì sao không chọn cái còn lại</em>.</p>

<h2>Ba câu hỏi để phân loại nhanh</h2>
<ol>
<li><strong>Một tin nhắn cần tới mấy nơi?</strong> Một nơi → hàng đợi. Nhiều nơi → phát tán.</li>
<li><strong>Bên nhận chủ động lấy hay bị đẩy tới?</strong> Lấy (pull) → SQS. Bị đẩy (push) → SNS, EventBridge.</li>
<li><strong>Có cần nhớ trạng thái qua nhiều bước không?</strong> Có → Step Functions.</li>
</ol>

<h2>Năm dịch vụ, khác nhau ở đâu</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>SQS</th><th>SNS</th><th>EventBridge</th><th>Step Functions</th><th>Amazon MQ</th></tr></thead>
<tbody>
<tr><td><strong>Mô hình</strong></td><td>Hàng đợi 1–1</td><td>Phát tán 1–N</td><td>Bus sự kiện có luật lọc</td><td>Máy trạng thái</td><td>Message broker chuẩn</td></tr>
<tr><td><strong>Chiều</strong></td><td>Pull</td><td>Push</td><td>Push</td><td>Điều phối</td><td>Cả hai</td></tr>
<tr><td><strong>Giao thức</strong></td><td>API riêng của AWS</td><td>API riêng của AWS</td><td>API riêng của AWS</td><td>API riêng của AWS</td><td><strong>AMQP, MQTT, STOMP, JMS</strong></td></tr>
<tr><td><strong>Lưu lại</strong></td><td>Tới 14 ngày</td><td>Không lưu</td><td>Không lưu (có archive tuỳ chọn)</td><td>Lưu trạng thái cả luồng</td><td>Tuỳ cấu hình broker</td></tr>
<tr><td><strong>Dùng khi</strong></td><td>Tách tải nặng khỏi luồng người dùng</td><td>Một sự kiện cần báo nhiều nơi</td><td>Phản ứng với sự kiện của AWS hoặc SaaS, chạy theo lịch</td><td>Quy trình nhiều bước, dài, cần theo dõi</td><td><strong>Chuyển ứng dụng cũ lên cloud mà không sửa code</strong></td></tr>
</tbody></table></div>

<div class="note why"><span class="nt">Vì sao Amazon MQ tồn tại</span>
<p>SQS và SNS dùng API riêng của AWS, nên ứng dụng muốn dùng phải sửa code. Rất nhiều hệ thống doanh nghiệp đã viết sẵn cho <strong>ActiveMQ</strong> hoặc <strong>RabbitMQ</strong> theo chuẩn JMS hay AMQP. Amazon MQ chạy chính hai broker đó dưới dạng dịch vụ được quản lý, nên ứng dụng chỉ cần đổi địa chỉ kết nối là chạy — đúng tinh thần chiến lược <em>rehost</em>. Nếu viết hệ thống mới thì chọn SQS và SNS vì chúng rẻ hơn, tự mở rộng và không cần quản broker.</p></div>

<h2>Bảy tình huống</h2>
<div class="tw"><table class="t">
<thead><tr><th>Tình huống</th><th>Chọn</th><th>Lý do loại cái khác</th></tr></thead>
<tbody>
<tr><td>Người dùng đặt hàng xong phải chờ hệ thống dựng hoá đơn PDF mất 40 giây</td><td><strong>SQS</strong></td><td>Đẩy việc nặng vào hàng đợi để trả lời người dùng ngay. SNS không hợp vì chỉ cần một worker xử lý</td></tr>
<tr><td>Khi đơn hàng được tạo, cần đồng thời gửi email, cập nhật kho và ghi vào hệ thống kế toán</td><td><strong>SNS</strong> phát tới ba đích</td><td>SQS chỉ cho một consumer nhận mỗi tin nhắn</td></tr>
<tr><td>Như trên, nhưng mỗi hệ thống xử lý với tốc độ khác nhau và không được mất tin nhắn khi tạm sập</td><td><strong>SNS → nhiều SQS</strong> (fan-out)</td><td>SNS đơn thuần đẩy thẳng, bên nhận sập là mất tin; thêm hàng đợi cho mỗi bên giải được</td></tr>
<tr><td>Cần chạy một báo cáo lúc 2 giờ sáng mỗi ngày</td><td><strong>EventBridge Scheduler</strong></td><td>Thay cron, không cần một EC2 chạy suốt chỉ để hẹn giờ</td></tr>
<tr><td>Cần phản ứng mỗi khi có EC2 instance chuyển sang trạng thái stopped</td><td><strong>EventBridge</strong></td><td>Đây là sự kiện do chính AWS phát ra; SQS và SNS không tự biết điều này</td></tr>
<tr><td>Quy trình duyệt khoản vay: kiểm tra hồ sơ, chấm điểm, chờ người duyệt tay, rồi giải ngân — mất vài ngày</td><td><strong>Step Functions</strong></td><td>Vượt xa giới hạn 15 phút của Lambda, lại cần nhớ đang ở bước nào và có nhánh rẽ</td></tr>
<tr><td>Ứng dụng Java cũ dùng JMS, cần chuyển lên AWS trong hai tháng, không được sửa code</td><td><strong>Amazon MQ</strong></td><td>SQS buộc phải viết lại phần nhắn tin — không kịp và rủi ro</td></tr>
</tbody></table></div>

<h2>Hai chi tiết của SQS hay bị hỏi</h2>
<div class="kv">
  <div><b>Dead-letter queue</b><span>Tin nhắn xử lý thất bại quá số lần cho phép sẽ được chuyển sang một hàng đợi riêng. Không có nó, một tin nhắn hỏng sẽ bị thử đi thử lại mãi và làm tắc hàng đợi chính</span></div>
  <div><b>Visibility timeout</b><span>Khi một consumer lấy tin nhắn, tin nhắn đó bị ẩn đi trong một khoảng thời gian thay vì bị xoá. Nếu consumer xử lý xong và xoá thì thôi; nếu nó chết giữa chừng, tin nhắn hiện lại cho consumer khác. Đây là cơ chế bảo đảm không mất việc</span></div>
</div>

<h2>Nới lỏng liên kết trong thực tế</h2>
<p>Một kiến trúc điển hình kết hợp nhiều dịch vụ: <strong>API Gateway</strong> nhận request và trả lời ngay, đẩy việc nặng vào <strong>SQS</strong>; một <strong>Auto Scaling Group</strong> đọc hàng đợi và scale theo số tin nhắn tồn đọng; khi xử lý xong, worker phát một sự kiện lên <strong>EventBridge</strong> để các hệ thống khác tự phản ứng. Không thành phần nào biết thành phần nào, nên thay thế hay nâng cấp từng phần được mà không đụng tới phần còn lại.</p>
`
},
{
id:'m9-9', title:'Đường ống dữ liệu trên AWS', sub:'Từ nguồn tới biểu đồ: dịch vụ nào đứng ở chặng nào', mins:11,
body:`
<p class="lead">Bài m9-5 liệt kê chín dịch vụ phân tích. Khó nhớ vì chúng trông rời rạc. Thực ra chúng xếp thành <strong>năm chặng của một đường ống</strong>, và mỗi dịch vụ chỉ làm đúng một chặng.</p>

<h2>Năm chặng</h2>
<figure class="fig">
<svg viewBox="0 0 660 112" role="img" aria-label="Năm chặng của đường ống dữ liệu">
 <g font-family="Inter, sans-serif" font-size="10">
  <rect x="6" y="34" width="112" height="50" rx="7" fill="var(--blue-soft)" stroke="var(--blue)"/>
  <text x="62" y="52" text-anchor="middle" fill="var(--blue)" font-size="11">1 · Thu nhận</text>
  <text x="62" y="67" text-anchor="middle" fill="var(--ink-3)">Kinesis · MSK</text>
  <text x="62" y="79" text-anchor="middle" fill="var(--ink-3)">DataSync · DMS</text>

  <rect x="134" y="34" width="112" height="50" rx="7" fill="var(--accent-soft)" stroke="var(--accent-line)"/>
  <text x="190" y="52" text-anchor="middle" fill="var(--accent)" font-size="11">2 · Lưu trữ</text>
  <text x="190" y="67" text-anchor="middle" fill="var(--ink-3)">S3 data lake</text>
  <text x="190" y="79" text-anchor="middle" fill="var(--ink-3)">Lake Formation</text>

  <rect x="262" y="34" width="112" height="50" rx="7" fill="var(--surface-2)" stroke="var(--line-strong)"/>
  <text x="318" y="52" text-anchor="middle" fill="var(--ink)" font-size="11">3 · Dọn dẹp</text>
  <text x="318" y="67" text-anchor="middle" fill="var(--ink-3)">Glue ETL</text>
  <text x="318" y="79" text-anchor="middle" fill="var(--ink-3)">Glue Data Catalog</text>

  <rect x="390" y="34" width="112" height="50" rx="7" fill="var(--good-soft)" stroke="var(--good)"/>
  <text x="446" y="52" text-anchor="middle" fill="var(--good)" font-size="11">4 · Truy vấn</text>
  <text x="446" y="67" text-anchor="middle" fill="var(--ink-3)">Athena · Redshift</text>
  <text x="446" y="79" text-anchor="middle" fill="var(--ink-3)">EMR · OpenSearch</text>

  <rect x="518" y="34" width="134" height="50" rx="7" fill="var(--warn-soft)" stroke="var(--warn)"/>
  <text x="585" y="52" text-anchor="middle" fill="var(--warn)" font-size="11">5 · Trình bày</text>
  <text x="585" y="67" text-anchor="middle" fill="var(--ink-3)">QuickSight</text>
  <text x="585" y="79" text-anchor="middle" fill="var(--ink-3)">dashboard, báo cáo</text>

  <path d="M118 59 L130 59" stroke="var(--ink-3)" stroke-width="1.3"/>
  <path d="M246 59 L258 59" stroke="var(--ink-3)" stroke-width="1.3"/>
  <path d="M374 59 L386 59" stroke="var(--ink-3)" stroke-width="1.3"/>
  <path d="M502 59 L514 59" stroke="var(--ink-3)" stroke-width="1.3"/>
  <text x="330" y="20" text-anchor="middle" fill="var(--ink-3)">mỗi dịch vụ chỉ làm đúng một chặng — nhớ theo chặng thay vì nhớ rời từng tên</text>
 </g>
</svg>
<figcaption>Đề thi thường mô tả một chặng rồi hỏi dịch vụ nào. Xác định đúng chặng là ra đáp án.</figcaption>
</figure>

<h2>Chặng 1 — thu nhận</h2>
<div class="tw"><table class="t">
<thead><tr><th>Dịch vụ</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><strong>Kinesis Data Streams</strong></td><td>Luồng thời gian thực, bạn tự viết code xử lý, nhiều consumer đọc cùng một dữ liệu</td></tr>
<tr><td><strong>Kinesis Data Firehose</strong></td><td>Luồng thời gian thực nhưng chỉ cần nạp thẳng vào S3, Redshift hoặc OpenSearch — không cần viết code</td></tr>
<tr><td><strong>Amazon MSK</strong></td><td>Hệ thống đã dùng Apache Kafka</td></tr>
<tr><td><strong>AWS DataSync</strong></td><td>Chuyển file khối lượng lớn từ on-premise, theo lịch</td></tr>
<tr><td><strong>AWS DMS</strong></td><td>Dữ liệu đến từ một database đang chạy</td></tr>
</tbody></table></div>
<div class="note tip"><span class="nt">Streams hay Firehose</span>
<p>Câu hỏi có <strong>"không cần viết code"</strong>, <strong>"nạp thẳng vào S3"</strong> → <strong>Firehose</strong>. Có <strong>"xử lý tuỳ biến"</strong>, <strong>"nhiều ứng dụng cùng đọc một luồng"</strong> → <strong>Data Streams</strong>.</p></div>

<h2>Chặng 2 — lưu trữ</h2>
<p><strong>S3</strong> gần như luôn là nơi chứa data lake: rẻ, không giới hạn dung lượng, mọi dịch vụ phân tích đều đọc được. <strong>AWS Lake Formation</strong> đứng trên S3 để làm hai việc mà S3 không làm: dựng data lake theo quy trình chuẩn, và <strong>phân quyền tới mức bảng, cột và dòng</strong> thay vì chỉ phân quyền theo đường dẫn object.</p>
<div class="note why"><span class="nt">Vì sao cần Lake Formation</span>
<p>Với bucket policy, bạn chỉ nói được "ai đọc được thư mục nào". Nhưng yêu cầu thực tế thường là "bộ phận marketing xem được bảng khách hàng nhưng không xem được cột số điện thoại". Đó là phân quyền ở mức dữ liệu, và Lake Formation sinh ra cho việc đó.</p></div>

<h2>Chặng 3 — dọn dẹp và lập mục lục</h2>
<p><strong>AWS Glue</strong> có hai phần tách biệt, đề thi hỏi cả hai:</p>
<ul>
<li><strong>Glue ETL</strong> — chạy job biến đổi dữ liệu, serverless, không phải dựng cụm.</li>
<li><strong>Glue Data Catalog</strong> — từ điển metadata trung tâm: bảng nào, cột nào, kiểu dữ liệu gì, nằm ở đâu trong S3. <strong>Crawler</strong> tự quét S3 và điền vào catalog. Athena, Redshift Spectrum và EMR đều đọc catalog này, nên khai báo một lần dùng được cho mọi công cụ.</li>
</ul>

<h2>Chặng 4 — truy vấn</h2>
<div class="tw"><table class="t">
<thead><tr><th>Dịch vụ</th><th>Mô hình</th><th>Chọn khi</th></tr></thead>
<tbody>
<tr><td><strong>Athena</strong></td><td>Serverless, SQL thẳng trên file S3, trả tiền theo lượng quét</td><td>Truy vấn thỉnh thoảng, không muốn dựng và nuôi hạ tầng</td></tr>
<tr><td><strong>Redshift</strong></td><td>Cụm data warehouse chạy liên tục</td><td>Báo cáo hằng ngày trên khối lượng rất lớn, nhiều người dùng đồng thời</td></tr>
<tr><td><strong>EMR</strong></td><td>Cụm Spark, Hadoop, Hive, Presto</td><td>Đã có code Spark, hoặc cần xử lý tuỳ biến vượt khả năng của SQL</td></tr>
<tr><td><strong>OpenSearch</strong></td><td>Chỉ mục tìm kiếm</td><td>Tìm kiếm toàn văn, phân tích log, cần kết quả tức thì theo từ khoá</td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Cặp bị lẫn nhiều nhất</span>
<p><strong>Athena so với Redshift</strong> — cùng chạy SQL nhưng khác hẳn về mô hình chi phí. Athena không có gì chạy khi bạn không truy vấn, nên <em>truy vấn thưa</em> thì rẻ hơn nhiều. Redshift có cụm chạy 24/7, nên <em>truy vấn liên tục</em> thì rẻ hơn tính trên mỗi truy vấn. Đề nhấn "ad-hoc", "thỉnh thoảng", "không muốn quản hạ tầng" → Athena.</p></div>

<h2>Chặng 5 — trình bày</h2>
<p><strong>Amazon QuickSight</strong> nối vào Athena, Redshift, RDS, S3 và nhiều nguồn khác để dựng dashboard cho người dùng nghiệp vụ, chia sẻ theo từng người, nhúng được vào ứng dụng. Đừng lẫn với <strong>CloudWatch Dashboards</strong> — cái đó dành cho metric vận hành kỹ thuật, không phải báo cáo kinh doanh.</p>

<h2>AWS Data Exchange</h2>
<p>Nằm ngoài đường ống: đây là chợ để <em>mua</em> tập dữ liệu của bên thứ ba — dữ liệu thời tiết, tài chính, dân số — và đưa thẳng vào S3 của bạn. Dùng khi bài toán cần dữ liệu mà công ty không tự thu thập được.</p>

<h2>Một ví dụ chạy từ đầu tới cuối</h2>
<p>Một sàn thương mại điện tử muốn biết sản phẩm nào được xem nhiều nhưng ít mua:</p>
<ol>
<li>Mỗi lượt xem sản phẩm đẩy một bản ghi vào <strong>Kinesis Data Firehose</strong>.</li>
<li>Firehose gom lại theo lô và ghi vào <strong>S3</strong>, phân thư mục theo <span class="mono">năm/tháng/ngày</span>.</li>
<li><strong>Glue Crawler</strong> quét S3, nhận ra schema, điền vào <strong>Data Catalog</strong>.</li>
<li>Đội phân tích chạy <strong>Athena</strong> để đối chiếu lượt xem với bảng đơn hàng.</li>
<li>Kết quả hiện trên dashboard <strong>QuickSight</strong> cho đội kinh doanh xem hằng tuần.</li>
</ol>
<p>Toàn bộ đường ống này <strong>không có máy chủ nào để quản lý</strong> — đó là lý do kiến trúc kiểu này rất phổ biến và hay xuất hiện trong đề.</p>
`
},
{
id:'m9-10', title:'Chọn dịch vụ AI phù hợp', sub:'Tám tình huống, và cách loại đáp án gần đúng', mins:9,
body:`
<p class="lead">Nhóm AI có nhiều dịch vụ tên na ná nhau, và đề thi khai thác đúng chỗ đó. Nguyên tắc chọn: <strong>luôn đi từ tầng cao nhất xuống</strong> — nếu có dịch vụ dùng sẵn giải được thì không bao giờ chọn SageMaker.</p>

<h2>Ba tầng, theo thứ tự nên xét</h2>
<div class="tw"><table class="t">
<thead><tr><th>Xét thứ</th><th>Tầng</th><th>Công sức</th><th>Chọn khi</th></tr></thead>
<tbody>
<tr><td class="mono">1</td><td><strong>AI dùng sẵn</strong> — Rekognition, Textract, Comprehend, Polly, Transcribe, Translate, Lex, Kendra, Personalize, Forecast, Fraud Detector</td><td>Gọi một API</td><td>Bài toán thuộc loại phổ biến đã có dịch vụ chuyên trách</td></tr>
<tr><td class="mono">2</td><td><strong>Generative AI</strong> — Bedrock, Amazon Q</td><td>Gọi API, tuỳ biến bằng dữ liệu của mình</td><td>Cần sinh văn bản, tóm tắt, hỏi đáp trên tài liệu, trợ lý hội thoại mở</td></tr>
<tr><td class="mono">3</td><td><strong>Tự xây</strong> — SageMaker</td><td>Chuẩn bị dữ liệu, huấn luyện, triển khai, theo dõi</td><td>Bài toán đặc thù của ngành mà không dịch vụ sẵn nào giải được</td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Bẫy phổ biến nhất của nhóm này</span>
<p>Đề mô tả một bài toán nghe có vẻ phức tạp rồi đặt <strong>SageMaker</strong> làm một đáp án. SageMaker gần như luôn <em>sai</em> trừ khi đề nói rõ là cần <strong>huấn luyện mô hình của riêng mình</strong>, hoặc mô tả một bài toán không khớp với bất kỳ dịch vụ sẵn nào. Lý do: SageMaker đòi hỏi dữ liệu huấn luyện, chuyên môn và thời gian — chọn nó khi đã có sẵn giải pháp là sai về mặt thiết kế.</p></div>

<h2>Tám tình huống</h2>
<div class="tw"><table class="t">
<thead><tr><th>Tình huống</th><th>Chọn</th><th>Đáp án gần đúng cần loại</th></tr></thead>
<tbody>
<tr><td>Trích số tiền và ngày từ 50.000 hoá đơn scan</td><td><strong>Textract</strong></td><td><em>Rekognition</em> đọc được chữ nhưng không hiểu cấu trúc biểu mẫu và bảng</td></tr>
<tr><td>Tự động gắn thẻ nội dung cho kho ảnh sản phẩm</td><td><strong>Rekognition</strong></td><td><em>Textract</em> chỉ dành cho tài liệu</td></tr>
<tr><td>Phân tích cảm xúc trong 100.000 đánh giá của khách hàng</td><td><strong>Comprehend</strong></td><td><em>Kendra</em> là tìm kiếm, không phân tích cảm xúc</td></tr>
<tr><td>Tạo audio cho bài báo để người dùng nghe thay vì đọc</td><td><strong>Polly</strong></td><td><em>Transcribe</em> làm chiều ngược lại</td></tr>
<tr><td>Tạo phụ đề cho video họp đã ghi</td><td><strong>Transcribe</strong></td><td><em>Translate</em> chỉ dịch văn bản có sẵn</td></tr>
<tr><td>Nhân viên hỏi bằng tiếng tự nhiên và nhận câu trả lời rút từ kho tài liệu nội bộ</td><td><strong>Kendra</strong> hoặc <strong>Amazon Q Business</strong></td><td><em>OpenSearch</em> trả về danh sách tài liệu, không trả lời thành câu</td></tr>
<tr><td>Chatbot đặt lịch hẹn qua hội thoại có kịch bản</td><td><strong>Lex</strong></td><td><em>Bedrock</em> dùng được nhưng Lex có sẵn quản lý hội thoại và slot</td></tr>
<tr><td>Xây trợ lý tóm tắt hợp đồng, tuỳ biến bằng kho hợp đồng của công ty</td><td><strong>Bedrock</strong></td><td><em>SageMaker</em> là tự huấn luyện từ đầu — thừa công sức khi foundation model đã làm được</td></tr>
</tbody></table></div>

<h2>Bedrock và Amazon Q khác nhau thế nào</h2>
<div class="kv">
  <div><b>Amazon Bedrock</b><span>Nền tảng cho <strong>lập trình viên</strong>: truy cập foundation model qua API để tự xây ứng dụng. Chọn mô hình, tuỳ biến bằng dữ liệu của mình, tự thiết kế trải nghiệm</span></div>
  <div><b>Amazon Q</b><span>Ứng dụng <strong>dùng được ngay</strong>, không cần lập trình. <em>Q Developer</em> hỗ trợ viết và rà soát code; <em>Q Business</em> trả lời câu hỏi dựa trên tài liệu nội bộ sau khi bạn kết nối nguồn dữ liệu</span></div>
</div>
<p>Cách nhớ: Bedrock là <em>nguyên liệu</em>, Amazon Q là <em>món đã nấu</em>.</p>

<h2>Điểm bảo mật hay bị hỏi</h2>
<p>Với Bedrock, <strong>dữ liệu bạn đưa vào không được dùng để huấn luyện mô hình gốc</strong> và không rời khỏi môi trường AWS của bạn. Đây là lý do doanh nghiệp chọn Bedrock thay vì gọi API của bên thứ ba, và đề thi có thể hỏi dưới dạng "dịch vụ nào cho phép dùng foundation model mà vẫn giữ dữ liệu trong môi trường của tổ chức".</p>
`
},
{
id:'m9-11', title:'CI/CD và công cụ nhà phát triển', sub:'Một đường ống triển khai từ commit tới production', mins:9,
body:`
<p class="lead">Bài m9-7 liệt kê các dịch vụ. Bài này ghép chúng thành một đường ống hoàn chỉnh, vì đề thi hỏi theo kiểu "khâu nào dùng dịch vụ nào".</p>

<h2>Bốn khâu của CI/CD</h2>
<div class="tw"><table class="t">
<thead><tr><th class="mono">Khâu</th><th>Việc</th><th>Dịch vụ</th></tr></thead>
<tbody>
<tr><td class="mono">1 · Source</td><td>Lưu mã nguồn, quản lý nhánh, review</td><td><strong>CodeCommit</strong> (hoặc GitHub, Bitbucket)</td></tr>
<tr><td class="mono">2 · Build</td><td>Biên dịch, chạy test, đóng gói artifact</td><td><strong>CodeBuild</strong>, lấy thư viện từ <strong>CodeArtifact</strong></td></tr>
<tr><td class="mono">3 · Deploy</td><td>Đưa phiên bản mới lên EC2, Lambda hoặc ECS</td><td><strong>CodeDeploy</strong></td></tr>
<tr><td class="mono">4 · Orchestrate</td><td>Nối ba khâu trên thành luồng tự động, có cổng phê duyệt</td><td><strong>CodePipeline</strong></td></tr>
</tbody></table></div>
<div class="note why"><span class="nt">Quan hệ giữa chúng</span>
<p>CodePipeline <em>không</em> tự build hay tự deploy. Nó là <strong>nhạc trưởng</strong>: phát hiện có commit mới, gọi CodeBuild, chờ kết quả, rồi gọi CodeDeploy. Đề hỏi "dịch vụ nào tự động hoá toàn bộ quy trình từ commit tới production" → CodePipeline. Hỏi "dịch vụ nào chạy unit test" → CodeBuild.</p></div>

<h2>Ba kiểu triển khai của CodeDeploy</h2>
<div class="tw"><table class="t">
<thead><tr><th>Kiểu</th><th>Cách làm</th><th>Đánh đổi</th></tr></thead>
<tbody>
<tr><td><strong>In-place</strong></td><td>Cập nhật thẳng lên các instance đang chạy, lần lượt từng nhóm</td><td>Rẻ nhất, nhưng trong lúc cập nhật thì công suất giảm và rollback chậm</td></tr>
<tr><td><strong>Blue/green</strong></td><td>Dựng một nhóm instance mới hoàn toàn, chuyển traffic sang khi đã sẵn sàng</td><td><strong>Rollback gần như tức thì</strong> — chỉ cần trỏ traffic về nhóm cũ. Đổi lại phải trả tiền cho hai nhóm trong lúc chuyển</td></tr>
<tr><td><strong>Canary</strong> / linear</td><td>Chuyển một phần nhỏ traffic sang bản mới trước, ví dụ 10%, theo dõi rồi mới chuyển hết</td><td>Phát hiện lỗi sớm với ít người dùng bị ảnh hưởng nhất; triển khai lâu hơn</td></tr>
</tbody></table></div>
<div class="note tip"><span class="nt">Từ khoá trong đề</span>
<p><strong>"không gián đoạn dịch vụ"</strong> và <strong>"rollback nhanh"</strong> → <strong>blue/green</strong>. <strong>"thử trên một phần nhỏ người dùng trước"</strong> → <strong>canary</strong>.</p></div>

<h2>Hai cách viết hạ tầng</h2>
<div class="kv">
  <div><b>CloudFormation</b><span>Template khai báo YAML hoặc JSON. Ai cũng đọc được, không cần biết lập trình, nhưng dài dòng với hạ tầng phức tạp</span></div>
  <div><b>AWS CDK</b><span>Viết hạ tầng bằng TypeScript, Python, Java hoặc C#, rồi CDK <strong>sinh ra template CloudFormation</strong>. Dùng được vòng lặp, hàm, lớp — nên hạ tầng lặp lại nhiều lần viết ngắn hơn hẳn</span></div>
</div>
<p><strong>AWS SAM</strong> là một biến thể rút gọn của CloudFormation dành riêng cho ứng dụng serverless, kèm công cụ chạy thử Lambda ngay trên máy cục bộ trước khi triển khai.</p>

<h2>Quan sát sau khi triển khai</h2>
<ul>
<li><strong>CloudWatch</strong> — hệ thống có khoẻ không, có vượt ngưỡng không.</li>
<li><strong>X-Ray</strong> — một request đi qua mười microservice thì chậm ở service nào. CloudWatch cho biết <em>có</em> chậm; X-Ray cho biết chậm <em>ở đâu</em>.</li>
<li><strong>CloudTrail</strong> — ai đã gọi API nào, khi nào.</li>
</ul>

<h2>Hai dịch vụ còn lại</h2>
<div class="kv">
  <div><b>AWS Amplify</b><span>Dựng và host ứng dụng web hoặc mobile full-stack: hosting frontend, xác thực người dùng, API, lưu trữ. Nối thẳng với kho Git, mỗi lần push là tự build và deploy. Hợp với ứng dụng frontend hiện đại hơn là CodePipeline</span></div>
  <div><b>AWS Cloud9</b><span>Môi trường phát triển chạy trong trình duyệt, đã cài sẵn AWS CLI và SDK. Hữu ích khi cần môi trường giống nhau cho cả nhóm, hoặc khi làm việc từ máy không cài được gì</span></div>
</div>

<div class="note trap"><span class="nt">Phân biệt ba thứ dễ lẫn</span>
<ul>
<li><strong>CodeArtifact</strong> lưu <em>thư viện và package</em> (npm, pip, Maven).</li>
<li><strong>Amazon ECR</strong> lưu <em>container image</em>.</li>
<li><strong>Amazon S3</strong> lưu <em>artifact build</em> và mọi thứ khác.</li>
</ul></div>
`
}
]);

AWSX.addLessons('m10', [
{
id:'m10-7', title:'Đọc hoá đơn và báo cáo chi phí', sub:'Hoá đơn gồm những gì, và dùng công cụ nào để trả lời câu hỏi nào', mins:10,
body:`
<p class="lead">Module này đã đi qua từng công cụ chi phí. Bài này ghép lại: <strong>với một câu hỏi về tiền cụ thể, mở công cụ nào</strong> — đây chính là cách đề thi đặt vấn đề.</p>

<h2>Một hoá đơn AWS gồm những gì</h2>
<div class="tw"><table class="t">
<thead><tr><th>Khoản mục</th><th>Tính theo</th><th>Hay bị bỏ sót</th></tr></thead>
<tbody>
<tr><td><strong>Compute</strong></td><td>Giờ hoặc giây chạy, theo từng loại instance</td><td>Instance quên tắt ở Region mà bạn không nhìn tới</td></tr>
<tr><td><strong>Storage</strong></td><td>GB mỗi tháng</td><td><strong>EBS volume của instance đã terminate</strong> nhưng volume không bị xoá theo</td></tr>
<tr><td><strong>Data transfer out</strong></td><td>GB đi ra Internet hoặc sang Region khác</td><td>Traffic qua NAT Gateway — tính cả phí giờ lẫn phí mỗi GB</td></tr>
<tr><td><strong>Request</strong></td><td>Số lần gọi API: PUT, GET, LIST của S3; số lần gọi Lambda</td><td>Hàng triệu request nhỏ trên lớp Glacier, nơi phí mỗi request cao hơn</td></tr>
<tr><td><strong>Địa chỉ IP nhàn rỗi</strong></td><td>Giờ</td><td><strong>Elastic IP đã cấp mà không gắn vào tài nguyên đang chạy</strong></td></tr>
<tr><td><strong>Marketplace</strong></td><td>Theo giấy phép phần mềm bên thứ ba</td><td>Nằm cùng hoá đơn AWS nên dễ tưởng là phí hạ tầng</td></tr>
<tr><td><strong>Support</strong></td><td>Phần trăm chi tiêu hằng tháng, có mức sàn</td><td>Gói Business tính theo bậc phần trăm chứ không phải 100 USD cố định</td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Ba thứ tốn tiền khi bạn tưởng đã tắt</span>
<ul>
<li><strong>EBS volume</strong> của instance đã stop hoặc đã terminate mà không bật <em>Delete on Termination</em>.</li>
<li><strong>Elastic IP</strong> không gắn vào gì.</li>
<li><strong>NAT Gateway</strong> — tính phí theo giờ kể cả khi không có traffic nào đi qua.</li>
</ul>
<p>Cả ba đều nằm trong các kiểm tra <em>Cost Optimization</em> của Trusted Advisor.</p></div>

<h2>Bốn công cụ, bốn câu hỏi khác nhau</h2>
<div class="tw"><table class="t">
<thead><tr><th>Câu hỏi của bạn</th><th>Công cụ</th><th>Vì sao không phải cái khác</th></tr></thead>
<tbody>
<tr><td>Tháng rồi tiêu bao nhiêu, dịch vụ nào tốn nhất, xu hướng thế nào?</td><td><strong>Cost Explorer</strong></td><td>Trực quan, lọc và nhóm nhanh, có dự đoán. Nhưng chi tiết tối đa tới mức ngày và dịch vụ</td></tr>
<tr><td>Chính xác từng tài nguyên, từng giờ, để chia lại chi phí cho 40 đội</td><td><strong>Cost and Usage Report</strong></td><td>Cost Explorer không đủ chi tiết. CUR cho từng dòng cho từng resource ID, từng giờ</td></tr>
<tr><td>Cảnh báo tôi trước khi vượt 200 USD, và tự dừng tài nguyên nếu vượt</td><td><strong>Budgets</strong> với Budget Action</td><td>Cost Explorer chỉ nhìn lại quá khứ, không hành động được</td></tr>
<tr><td>Kiến trúc này nếu triển khai sẽ tốn bao nhiêu mỗi tháng?</td><td><strong>Pricing Calculator</strong></td><td>Ba công cụ trên đều cần chi phí đã phát sinh; đây là công cụ duy nhất nhìn về phía trước</td></tr>
</tbody></table></div>

<h2>Cost and Usage Report nói kỹ hơn</h2>
<div class="kv">
  <div><b>Là gì</b><span>Tập dữ liệu chi tiết nhất AWS cung cấp — mỗi dòng là một tài nguyên trong một giờ, kèm hàng trăm cột: resource ID, loại dùng, Region, tag, mức giá áp dụng, phần được Savings Plans hay RI che</span></div>
  <div><b>Lưu ở đâu</b><span>AWS tự ghi vào một <strong>S3 bucket</strong> của bạn, định dạng CSV hoặc Parquet, cập nhật ít nhất một lần mỗi ngày</span></div>
  <div><b>Phân tích bằng gì</b><span>Dữ liệu quá lớn để mở bằng Excel. Cách chuẩn là <strong>Athena</strong> truy vấn thẳng trên S3, rồi <strong>QuickSight</strong> dựng dashboard — đúng đường ống dữ liệu ở module 09</span></div>
  <div><b>Khi nào cần</b><span>Khi tổ chức đủ lớn để phải chia lại chi phí nội bộ (chargeback hoặc showback), hoặc khi cần kiểm toán từng đồng</span></div>
</div>

<h2>Tag là điều kiện để mọi thứ trên hoạt động</h2>
<p>Không có tag thì CUR cũng chỉ nói "EC2 tốn 12.000 USD" mà không biết của ai. Quy trình đúng:</p>
<ol>
<li>Thống nhất bộ tag bắt buộc: <span class="mono">Project</span>, <span class="mono">Environment</span>, <span class="mono">Owner</span>, <span class="mono">CostCenter</span>.</li>
<li>Vào Billing Console bật chúng thành <strong>cost allocation tag</strong> — chưa bật thì tag không xuất hiện trong báo cáo chi phí.</li>
<li>Bắt buộc gắn tag bằng <strong>SCP</strong> (chặn tạo tài nguyên thiếu tag) hoặc phát hiện bằng <strong>AWS Config</strong>.</li>
</ol>
<div class="note warn"><span class="nt">Điểm hay bị hỏi</span>
<p>Cost allocation tag <strong>không áp dụng ngược về quá khứ</strong>. Bật hôm nay thì báo cáo chỉ có tag từ hôm nay trở đi. Đây là lý do nên thiết lập tag ngay từ ngày đầu mở account, không để tới khi hoá đơn đã lớn.</p></div>

<h2>Những khoản làm giảm hoá đơn</h2>
<ul>
<li><strong>Free Tier</strong> — trừ tự động, nhưng không chặn chi tiêu khi vượt hạn mức.</li>
<li><strong>Credits</strong> — từ chương trình khuyến mãi hoặc hỗ trợ khởi nghiệp, áp trước khi tính tiền thẻ.</li>
<li><strong>Savings Plans và Reserved Instances</strong> — hiện trên hoá đơn dưới dạng khoản che cho phần sử dụng tương ứng. Trong tổ chức dùng Organizations, phần cam kết chưa dùng hết ở một account được <strong>chia sẻ sang account khác</strong>.</li>
<li><strong>Volume discount</strong> — lượng dùng của mọi account trong tổ chức được cộng dồn khi tính bậc giá.</li>
</ul>

<h2>Ai được xem hoá đơn</h2>
<p>Theo mặc định, chỉ <strong>root user</strong> xem được trang Billing. Muốn IAM user xem được, root phải bật tuỳ chọn <em>IAM user and role access to Billing information</em> trong Account Settings, <em>rồi</em> gán policy phù hợp. Chỉ gán policy mà quên bật công tắc kia thì user vẫn bị từ chối — một lỗi cấu hình rất hay gặp và đề thi có hỏi.</p>
`
}
]);
