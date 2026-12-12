/* ===== Module 07 — Tính toán ===== */
AWSX.addLessons('m7', [
{
id:'m7-1', title:'Amazon EC2 — nền tảng', sub:'Máy chủ ảo trên cloud: thành phần và đặc tính', mins:8,
body:`
<p class="lead">Amazon Elastic Compute Cloud (EC2) là dịch vụ web cung cấp hệ thống máy chủ có khả năng thay đổi kích thước trên cloud. So với làm điều tương tự ở on-premise, nó dễ dàng hơn rất nhiều — vì bạn không phải mua, lắp, hay bảo trì gì.</p>

<h2>Một instance gồm những gì</h2>
<p>Khi tạo EC2, bạn thực chất đang chọn một tổ hợp các thành phần y như khi mua một máy chủ thật:</p>
<div class="kv">
  <div><b>Processor</b><span>vCPU — số lõi ảo, quyết định khả năng tính toán</span></div>
  <div><b>Memory</b><span>RAM, tính bằng GiB</span></div>
  <div><b>Storage</b><span>EBS volume gắn qua mạng, hoặc instance store gắn trực tiếp vào máy chủ vật lý</span></div>
  <div><b>Ethernet</b><span>Network interface (ENI), nơi gắn IP và Security Group</span></div>
  <div><b>Operating System</b><span>Chọn từ AMI: Amazon Linux, Ubuntu, Windows Server, Red Hat…</span></div>
  <div><b>Power</b><span>Phần duy nhất bạn không phải nghĩ tới — AWS lo</span></div>
</div>

<h2>Sáu đặc tính cần nhớ</h2>
<div class="tw"><table class="t">
<thead><tr><th>Đặc tính</th><th>Ý nghĩa và hệ quả</th></tr></thead>
<tbody>
<tr><td><strong>Là IaaS</strong></td><td>Cung cấp máy ảo gọi là <em>instance</em>. Bạn chịu trách nhiệm hệ điều hành, bản vá, phần mềm — đúng theo Shared Responsibility Model</td></tr>
<tr><td><strong>Mặc định là private</strong></td><td>EC2 chạy trong VPC. Không ra được Internet và Internet không vào được, cho tới khi bạn cấu hình IGW, route và Security Group</td></tr>
<tr><td><strong>AZ resilient</strong></td><td>Instance nằm trong <strong>một AZ</strong>. AZ sập thì instance sập. Muốn chịu lỗi, phải chạy nhiều instance ở nhiều AZ</td></tr>
<tr><td><strong>Cấu hình riêng từng máy</strong></td><td>Mỗi instance có thể chỉ định cấu hình khác nhau — khác instance type, khác AMI, khác storage</td></tr>
<tr><td><strong>Lưu dữ liệu</strong></td><td>Tại chính nó (instance store) hoặc trên <strong>EBS</strong> gắn qua mạng</td></tr>
<tr><td><strong>Tính tiền theo giây</strong></td><td>On-demand billing <strong>per second</strong> với Linux (tối thiểu 60 giây). Windows và một số AMI thương mại tính theo giờ</td></tr>
</tbody></table></div>

<div class="note why"><span class="nt">Vì sao tính theo giây là quan trọng</span>
<p>Nó đổi hẳn cách thiết kế. Một job xử lý dữ liệu chạy 4 phút trên 100 instance có giá gần bằng chạy 400 phút trên 1 instance — nhưng xong nhanh hơn 100 lần. Mô hình này gọi là <em>scale out để rút ngắn thời gian</em>, và ở on-premise nó không khả thi vì bạn đã trả tiền cho máy rồi.</p></div>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Instance ở trạng thái <strong>stopped</strong> thì <em>không</em> bị tính phí compute, nhưng <strong>vẫn bị tính phí EBS volume</strong> gắn vào nó và phí Elastic IP nếu có. Nhiều người tưởng tắt máy là hết tiền hoàn toàn. Đề thi có hỏi điểm này.</p></div>
`
},
{
id:'m7-2', title:'Vòng đời và cách kết nối EC2', sub:'Bốn trạng thái, key pair, và ba cách vào máy', mins:8,
body:`
<p class="lead">Hiểu vòng đời giúp bạn biết lúc nào bị tính tiền, lúc nào dữ liệu còn, lúc nào dữ liệu mất. Đây là nhóm chi tiết mà đề thi hỏi rất cụ thể.</p>

<h2>Bốn trạng thái chính</h2>
<div class="tw"><table class="t">
<thead><tr><th>Trạng thái</th><th>Nghĩa</th><th>Tính phí compute?</th><th>Dữ liệu trên EBS</th></tr></thead>
<tbody>
<tr><td><strong>Launch → Pending</strong></td><td>Đang khởi tạo từ AMI</td><td>Chưa</td><td>Đang tạo</td></tr>
<tr><td><strong>Running</strong></td><td>Đang chạy bình thường</td><td>Có</td><td>Còn</td></tr>
<tr><td><strong>Stopped</strong></td><td>Đã tắt. Có thể start lại</td><td><strong>Không</strong>, nhưng vẫn tính phí EBS</td><td><strong>Còn</strong></td></tr>
<tr><td><strong>Terminated</strong></td><td>Đã xoá vĩnh viễn, không khôi phục được</td><td>Không</td><td><strong>Mất</strong> nếu volume có <em>Delete on Termination</em> bật</td></tr>
</tbody></table></div>
<div class="note warn"><span class="nt">Ba điều xảy ra khi stop rồi start lại</span>
<ul>
<li>Instance có thể chạy trên <strong>máy chủ vật lý khác</strong> (vẫn trong cùng AZ).</li>
<li><strong>Public IP tự động đổi</strong>. Private IP thì giữ nguyên. Muốn IP không đổi, dùng Elastic IP.</li>
<li>Dữ liệu trên <strong>instance store bị mất</strong>. Dữ liệu trên EBS vẫn còn.</li>
</ul></div>

<h2>Key pair và SSH</h2>
<p>EC2 dùng mã hoá bất đối xứng để xác thực. Khi tạo key pair:</p>
<ul>
<li><strong>Public key</strong> được AWS đặt vào instance, trong file <code>~/.ssh/authorized_keys</code>.</li>
<li><strong>Private key</strong> được tải về máy bạn <strong>đúng một lần</strong>. AWS không giữ bản sao. Mất là không lấy lại được.</li>
<li>Khi SSH, client chứng minh nó có private key tương ứng, mà không gửi private key đi.</li>
</ul>

<h2>Ba cách kết nối vào instance</h2>
<div class="tw"><table class="t">
<thead><tr><th>Cách</th><th>Yêu cầu</th><th>Ưu điểm</th></tr></thead>
<tbody>
<tr><td><strong>SSH / RDP trực tiếp</strong></td><td>Public IP, port 22 hoặc 3389 mở trong Security Group, có private key</td><td>Cách truyền thống, dùng được mọi client</td></tr>
<tr><td><strong>EC2 Instance Connect</strong></td><td>Qua Console, AWS đẩy một key tạm thời sống 60 giây</td><td>Không phải giữ private key lâu dài</td></tr>
<tr><td><strong>Systems Manager Session Manager</strong></td><td>Instance có SSM Agent và IAM role phù hợp</td><td><strong>Không cần mở port nào, không cần public IP, không cần key pair</strong>. Mọi phiên được ghi log vào CloudTrail. Đây là cách an toàn nhất</td></tr>
</tbody></table></div>
<div class="note tip"><span class="nt">Thực hành tốt</span>
<p>Trong hệ thống thật, hãy dùng <strong>Session Manager</strong>. Nó loại bỏ hoàn toàn nhu cầu có bastion host, nhu cầu mở port 22 ra Internet, và nhu cầu quản lý key cho từng người. Nếu đề thi hỏi cách truy cập instance ở private subnet một cách an toàn nhất, đây là đáp án.</p></div>

<h2>User data</h2>
<p>User data là một script bạn truyền vào lúc launch, và instance chạy script đó <strong>một lần duy nhất</strong> khi boot lần đầu. Dùng để cài phần mềm, kéo code, cấu hình ban đầu. Đây là cách biến một AMI chung thành một server có chức năng cụ thể, và là mảnh ghép giúp Auto Scaling tạo được instance sẵn sàng phục vụ ngay.</p>
`
},
{
id:'m7-3', title:'AMI và họ instance', sub:'Chọn đúng máy cho đúng việc', mins:8,
body:`
<p class="lead">Hai quyết định lúc tạo EC2: <strong>chạy phần mềm gì</strong> (AMI) và <strong>chạy trên cấu hình nào</strong> (instance type). Đề thi không hỏi chi tiết từng type, nhưng hỏi nguyên tắc chọn.</p>

<h2>Amazon Machine Image (AMI)</h2>
<div class="kv">
  <div><b>Là gì</b><span>Một khuôn mẫu chứa hệ điều hành, phần mềm đã cài sẵn, và cấu hình volume. Instance được "đúc" ra từ AMI</span></div>
  <div><b>Phạm vi</b><span>AMI thuộc <strong>một Region</strong>. Muốn dùng ở Region khác phải <em>copy</em> sang</span></div>
  <div><b>Nguồn</b><span>AMI của AWS, AMI của cộng đồng, AMI từ AWS Marketplace (có thể kèm phí giấy phép), hoặc AMI bạn tự tạo</span></div>
  <div><b>Tự tạo</b><span>Cấu hình xong một instance rồi tạo AMI từ nó. Lần sau launch là có ngay máy đã cài sẵn — rút ngắn thời gian khởi động, hữu ích cho Auto Scaling. Cách này gọi là <em>golden image</em></span></div>
</div>

<h2>Năm họ instance</h2>
<div class="tw"><table class="t">
<thead><tr><th>Họ</th><th>Chữ cái</th><th>Tối ưu cho</th><th>Ví dụ dùng</th></tr></thead>
<tbody>
<tr><td><strong>General Purpose</strong></td><td class="mono">T, M, A</td><td>Cân bằng CPU, RAM, mạng</td><td>Web server, ứng dụng vừa, môi trường dev</td></tr>
<tr><td><strong>Compute Optimized</strong></td><td class="mono">C</td><td>Tỉ lệ CPU cao so với RAM</td><td>Xử lý theo lô, mã hoá, máy chủ game, HPC</td></tr>
<tr><td><strong>Memory Optimized</strong></td><td class="mono">R, X, z</td><td>RAM lớn</td><td>Database trong bộ nhớ, phân tích dữ liệu lớn, SAP HANA</td></tr>
<tr><td><strong>Storage Optimized</strong></td><td class="mono">I, D, H</td><td>Đọc ghi đĩa cục bộ rất nhanh</td><td>NoSQL, data warehouse, Elasticsearch</td></tr>
<tr><td><strong>Accelerated Computing</strong></td><td class="mono">P, G, Inf, Trn</td><td>GPU hoặc chip chuyên dụng</td><td>Huấn luyện và suy luận học máy, dựng hình, phân tích video</td></tr>
</tbody></table></div>

<h2>Đọc tên một instance type</h2>
<p>Với <span class="mono">m6g.2xlarge</span>:</p>
<ul>
<li><span class="mono">m</span> — họ general purpose.</li>
<li><span class="mono">6</span> — thế hệ thứ 6. Thế hệ mới thường vừa nhanh hơn vừa rẻ hơn, nên nâng thế hệ là cách tối ưu chi phí dễ nhất.</li>
<li><span class="mono">g</span> — thuộc tính thêm. <span class="mono">g</span> là chip Graviton của AWS (ARM, hiệu năng trên giá tốt hơn), <span class="mono">n</span> là mạng tăng cường, <span class="mono">d</span> là có đĩa NVMe cục bộ.</li>
<li><span class="mono">2xlarge</span> — kích cỡ. Mỗi bậc lên thì vCPU và RAM nhân đôi, và giá cũng nhân đôi.</li>
</ul>

<div class="note tip"><span class="nt">Burstable — họ T</span>
<p>Instance họ <span class="mono">t3</span>, <span class="mono">t4g</span> hoạt động theo tín dụng CPU: lúc tải thấp nó tích luỹ credit, lúc cần thì tiêu credit để chạy vượt mức baseline. Rất hợp cho tải không đều như web nội bộ hoặc môi trường dev. Nhưng nếu tải cao <em>liên tục</em>, credit cạn và hiệu năng bị giới hạn — lúc đó phải chuyển sang họ M hoặc C.</p></div>
`
},
{
id:'m7-4', title:'Năm mô hình giá của EC2', sub:'On-Demand, Reserved, Savings Plans, Spot, Dedicated', mins:10,
body:`
<p class="lead">Đây là nhóm câu hỏi xuất hiện chắc chắn trong đề, ở cả miền 3 và miền 4. Nguyên tắc quyết định: <strong>độ dự đoán được của tải</strong> và <strong>khả năng chịu bị ngắt</strong>.</p>

<h2>Năm mô hình</h2>
<div class="tw"><table class="t">
<thead><tr><th>Mô hình</th><th>Tiết kiệm</th><th>Cam kết</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><strong>On-Demand</strong></td><td>—</td><td>Không</td><td>Tải không dự đoán được, môi trường thử nghiệm, ứng dụng mới chưa biết nhu cầu. Linh hoạt nhất, đắt nhất</td></tr>
<tr><td><strong>Reserved Instances (RI)</strong></td><td>Tới ~72%</td><td>1 hoặc 3 năm, gắn với một <em>loại instance</em> cụ thể</td><td>Tải ổn định và biết trước, ví dụ database production chạy 24/7</td></tr>
<tr><td><strong>Savings Plans</strong></td><td>Tới ~72%</td><td>1 hoặc 3 năm, cam kết theo <strong>mức chi tiêu mỗi giờ</strong> (USD/giờ) thay vì theo loại instance</td><td>Tải ổn định nhưng muốn linh hoạt đổi instance type, đổi Region, hoặc dùng cả Lambda và Fargate</td></tr>
<tr><td><strong>Spot Instances</strong></td><td>Tới ~90%</td><td>Không</td><td>Công việc <strong>chịu được bị ngắt</strong>: xử lý theo lô, dựng hình, phân tích dữ liệu, test tự động. AWS có thể thu hồi với thông báo trước 2 phút</td></tr>
<tr><td><strong>Dedicated Host / Dedicated Instance</strong></td><td>Không — đắt hơn</td><td>Tuỳ chọn</td><td>Yêu cầu tuân thủ buộc không dùng chung phần cứng, hoặc giấy phép phần mềm tính theo socket/lõi vật lý</td></tr>
</tbody></table></div>

<h2>Reserved Instances so với Savings Plans</h2>
<p>Hai cái này rất hay bị hỏi phân biệt:</p>
<div class="tw"><table class="t">
<thead><tr><th></th><th>Reserved Instances</th><th>Savings Plans</th></tr></thead>
<tbody>
<tr><td><strong>Cam kết theo</strong></td><td>Một cấu hình instance cụ thể trong một Region</td><td>Một mức chi tiêu USD/giờ</td></tr>
<tr><td><strong>Linh hoạt</strong></td><td>Standard RI ít linh hoạt; Convertible RI đổi được loại nhưng tiết kiệm ít hơn</td><td><strong>Linh hoạt hơn</strong> — áp dụng tự động cho instance phù hợp bất kể type hay size</td></tr>
<tr><td><strong>Áp dụng cho</strong></td><td>Chủ yếu EC2, RDS, ElastiCache, Redshift, OpenSearch</td><td>Compute Savings Plans áp dụng cho <strong>EC2, Lambda và Fargate</strong></td></tr>
<tr><td><strong>Bán lại được</strong></td><td>Standard RI bán được trên Reserved Instance Marketplace</td><td>Không bán lại được</td></tr>
</tbody></table></div>
<div class="note tip"><span class="nt">Khuyến nghị hiện nay</span>
<p>Với hệ thống mới, AWS thường khuyến nghị <strong>Savings Plans</strong> vì nó linh hoạt hơn và bao cả serverless. Reserved Instances vẫn có giá trị khi bạn chắc chắn về cấu hình và muốn bán lại được phần chưa dùng.</p></div>

<h2>Ba cách trả tiền cho RI và Savings Plans</h2>
<ul>
<li><strong>All Upfront</strong> — trả hết trước, tiết kiệm nhiều nhất.</li>
<li><strong>Partial Upfront</strong> — trả một phần trước, phần còn lại trả hằng tháng.</li>
<li><strong>No Upfront</strong> — không trả trước, tiết kiệm ít nhất trong ba cách.</li>
</ul>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Câu hỏi: "Ứng dụng xử lý video theo lô, có thể chạy lại nếu bị ngắt, cần chi phí thấp nhất" → <strong>Spot</strong>. Đáp án sai hấp dẫn là Reserved, vì nhiều người thấy "chi phí thấp nhất" là nghĩ tới RI. Từ khoá quyết định là <em>có thể chạy lại nếu bị ngắt</em>.</p>
<p>Ngược lại: "database production chạy liên tục 3 năm tới, cần chi phí thấp nhất" → <strong>Reserved hoặc Savings Plans</strong>, tuyệt đối không phải Spot vì database không chịu được bị thu hồi.</p></div>
`
},
{
id:'m7-5', title:'Auto Scaling', sub:'Tự động thêm và bớt instance theo tải', mins:8,
body:`
<p class="lead">Auto Scaling là nơi đặc tính Rapid Elasticity của cloud trở thành hiện thực. Không có nó, bạn vẫn phải tự đoán dung lượng — tức là vẫn mang nhược điểm của data center truyền thống lên cloud.</p>

<h2>Thành phần của một Auto Scaling Group (ASG)</h2>
<div class="kv">
  <div><b>Launch Template</b><span>Khuôn mẫu để tạo instance mới: AMI nào, instance type nào, Security Group nào, user data gì</span></div>
  <div><b>Ba con số</b><span><strong>Minimum</strong> — số instance ít nhất luôn giữ. <strong>Desired</strong> — số mong muốn hiện tại. <strong>Maximum</strong> — trần trên, để chi phí không vượt kiểm soát</span></div>
  <div><b>Subnet</b><span>Danh sách subnet ở nhiều AZ. ASG tự phân bố instance đều giữa các AZ — đây là cách bạn có tính sẵn sàng cao</span></div>
  <div><b>Health check</b><span>Kiểm tra theo trạng thái EC2 hoặc theo health check của Load Balancer. Instance không khoẻ bị huỷ và thay bằng instance mới</span></div>
</div>

<h2>Bốn loại chính sách scaling</h2>
<div class="tw"><table class="t">
<thead><tr><th>Loại</th><th>Cách hoạt động</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><strong>Target Tracking</strong></td><td>Bạn đặt một mục tiêu, ví dụ CPU trung bình 50%. ASG tự thêm bớt để giữ gần mức đó</td><td>Lựa chọn mặc định, đơn giản và hiệu quả nhất</td></tr>
<tr><td><strong>Step Scaling</strong></td><td>Thêm bớt theo bậc tuỳ mức vượt ngưỡng: CPU > 70% thêm 1, CPU > 90% thêm 3</td><td>Cần phản ứng mạnh hơn khi tải tăng đột ngột</td></tr>
<tr><td><strong>Scheduled Scaling</strong></td><td>Thay đổi số lượng theo lịch đã biết trước</td><td>Tải có quy luật: giờ hành chính đông, cuối tuần vắng</td></tr>
<tr><td><strong>Predictive Scaling</strong></td><td>Dùng học máy phân tích lịch sử để dự báo và scale <em>trước</em> khi tải tới</td><td>Tải theo chu kỳ nhưng cần sẵn sàng ngay từ đầu đợt cao điểm</td></tr>
</tbody></table></div>

<div class="note why"><span class="nt">Vì sao cần cả ASG và ELB</span>
<p>Hai thứ làm hai việc không thể thay nhau. <strong>ELB</strong> phân phối tải tới các instance đang có và loại instance hỏng ra khỏi vòng phục vụ. <strong>ASG</strong> thay đổi <em>số lượng</em> instance và thay thế instance hỏng bằng instance mới. Chỉ có ELB thì khi quá tải bạn vẫn hết tài nguyên; chỉ có ASG thì không ai điều phối request tới các instance mới.</p></div>

<h2>Hai lợi ích vượt ra ngoài hiệu năng</h2>
<ul>
<li><strong>Tiết kiệm chi phí.</strong> Giảm số instance khi tải xuống là tiết kiệm trực tiếp. Scale xuống quan trọng không kém scale lên.</li>
<li><strong>Tự phục hồi.</strong> ASG với minimum = 1 sẽ tự thay thế instance chết, dù không có nhu cầu scale nào. Đây là cách rẻ nhất để có self-healing.</li>
</ul>

<div class="note trap"><span class="nt">Liên quan tới chi phí</span>
<p>Có hai dịch vụ tên gần giống: <strong>EC2 Auto Scaling</strong> chỉ quản lý instance EC2; <strong>AWS Auto Scaling</strong> quản lý scaling cho nhiều dịch vụ cùng lúc — EC2, ECS, DynamoDB, Aurora. Đề thi hiếm khi phân biệt sâu, nhưng biết thì an tâm hơn.</p></div>
`
},
{
id:'m7-6', title:'AWS Lambda và serverless', sub:'Chạy code mà không quản máy chủ', mins:9,
body:`
<p class="lead">Serverless không có nghĩa là không có server, mà là <strong>bạn không nhìn thấy và không quản lý server nào</strong>. Bạn nộp code; AWS lo phần còn lại, kể cả việc scale từ 0 lên hàng nghìn lượt chạy song song.</p>

<h2>AWS Lambda</h2>
<div class="kv">
  <div><b>Mô hình</b><span>Bạn viết một <em>function</em>. Function được chạy khi có một <em>event</em> kích hoạt, chạy xong thì môi trường biến mất</span></div>
  <div><b>Tính tiền</b><span>Theo <strong>số lần gọi</strong> và theo <strong>thời gian chạy × bộ nhớ cấp phát</strong>, làm tròn tới milisecond. Không gọi thì <strong>không mất tiền</strong></span></div>
  <div><b>Giới hạn thời gian</b><span>Tối đa <strong>15 phút</strong> cho một lần chạy. Việc lâu hơn phải chia nhỏ hoặc dùng Fargate, Batch</span></div>
  <div><b>Scaling</b><span>Tự động, không cần cấu hình gì. Mười nghìn request đồng thời thì có mười nghìn môi trường chạy song song</span></div>
  <div><b>Stateless</b><span>Không giữ trạng thái giữa các lần gọi. Dữ liệu cần lưu phải đẩy ra S3, DynamoDB hoặc database</span></div>
  <div><b>Quyền</b><span>Qua <strong>execution role</strong> — một IAM role mà Lambda assume để gọi dịch vụ khác</span></div>
</div>

<h2>Những gì kích hoạt Lambda</h2>
<ul>
<li><strong>API Gateway</strong> — một request HTTP tới thì Lambda chạy. Đây là nền tảng của API serverless.</li>
<li><strong>S3</strong> — có file mới tải lên thì xử lý ngay, ví dụ tạo ảnh thumbnail.</li>
<li><strong>DynamoDB Streams</strong> — có bản ghi đổi thì xử lý.</li>
<li><strong>SQS, SNS, EventBridge</strong> — có tin nhắn hoặc sự kiện thì xử lý.</li>
<li><strong>EventBridge Scheduler</strong> — chạy theo lịch, thay thế cron.</li>
</ul>

<h2>Lambda so với EC2</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>Lambda</th><th>EC2</th></tr></thead>
<tbody>
<tr><td><strong>Quản lý hệ điều hành</strong></td><td>Không có gì để quản</td><td>Bạn vá, bạn cấu hình</td></tr>
<tr><td><strong>Tiền khi rảnh</strong></td><td>0</td><td>Vẫn tính phí khi đang chạy mà không ai dùng</td></tr>
<tr><td><strong>Thời gian chạy</strong></td><td>Tối đa 15 phút</td><td>Không giới hạn</td></tr>
<tr><td><strong>Phù hợp</strong></td><td>Tải thưa thớt hoặc rất biến động, xử lý theo sự kiện, tác vụ ngắn</td><td>Tải liên tục đều, ứng dụng cần trạng thái hoặc cần kiểm soát hệ điều hành</td></tr>
</tbody></table></div>
<div class="note why"><span class="nt">Khi nào Lambda đắt hơn EC2</span>
<p>Nếu tải chạy liên tục 24/7 ở mức cao, Lambda thường đắt hơn một EC2 Reserved Instance tương đương. Lambda thắng rõ rệt ở hai đầu: tải <em>rất thưa</em> (gần như miễn phí) và tải <em>rất biến động</em> (không phải trả tiền cho công suất dự phòng).</p></div>

<h2>Nhóm dịch vụ serverless hay đi cùng nhau</h2>
<p>Một kiến trúc serverless điển hình: <strong>CloudFront</strong> phục vụ nội dung tĩnh từ <strong>S3</strong>, <strong>API Gateway</strong> nhận request động và gọi <strong>Lambda</strong>, Lambda đọc ghi <strong>DynamoDB</strong>, các công việc dài được đẩy vào <strong>SQS</strong>, và <strong>Step Functions</strong> điều phối các bước phức tạp.</p>
<div class="note trap"><span class="nt">Mẹo đọc đề</span>
<p>Từ khoá <strong>"least operational overhead"</strong>, <strong>"không muốn quản lý server"</strong>, <strong>"chỉ trả tiền khi dùng"</strong> → nghĩ ngay tới Lambda, Fargate, DynamoDB, S3, Aurora Serverless. Đây là nhóm đáp án đúng trong rất nhiều câu.</p></div>
`
},
{
id:'m7-7', title:'Container trên AWS', sub:'ECS, EKS, Fargate, ECR — và chọn dịch vụ compute', mins:9,
body:`
<p class="lead">Container đóng gói ứng dụng cùng toàn bộ thứ nó cần để chạy, nên "chạy được trên máy tôi" cũng chạy được ở mọi nơi. AWS có hai dịch vụ điều phối container và một cách chạy chúng mà không cần máy chủ.</p>

<h2>Container so với máy ảo</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>Máy ảo (EC2)</th><th>Container</th></tr></thead>
<tbody>
<tr><td><strong>Chứa</strong></td><td>Cả một hệ điều hành đầy đủ</td><td>Chỉ ứng dụng và thư viện của nó, dùng chung kernel của máy chủ</td></tr>
<tr><td><strong>Dung lượng</strong></td><td>Hàng GB</td><td>Hàng chục tới hàng trăm MB</td></tr>
<tr><td><strong>Thời gian khởi động</strong></td><td>Hàng chục giây tới vài phút</td><td>Dưới một giây</td></tr>
<tr><td><strong>Mức cách ly</strong></td><td>Cao hơn</td><td>Thấp hơn, nhưng đủ cho hầu hết trường hợp</td></tr>
</tbody></table></div>

<h2>Bốn dịch vụ</h2>
<div class="kv">
  <div><b>Amazon ECR</b><span><strong>Elastic Container Registry</strong> — nơi lưu container image, giống Docker Hub nhưng riêng tư và tích hợp IAM. Quét lỗ hổng image qua Inspector</span></div>
  <div><b>Amazon ECS</b><span><strong>Elastic Container Service</strong> — bộ điều phối container của riêng AWS. Đơn giản hơn, tích hợp sâu với các dịch vụ AWS khác. Chọn nếu bạn chỉ chạy trên AWS</span></div>
  <div><b>Amazon EKS</b><span><strong>Elastic Kubernetes Service</strong> — Kubernetes được quản lý. Chọn nếu đội đã biết Kubernetes, hoặc cần chạy đa cloud và hybrid với cùng một công cụ</span></div>
  <div><b>AWS Fargate</b><span><strong>Không phải</strong> một bộ điều phối. Nó là <em>chế độ chạy serverless</em> cho ECS và EKS: bạn không quản lý EC2 nào, chỉ khai báo CPU và RAM cho mỗi task</span></div>
</div>

<h2>Hai chế độ chạy container</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>EC2 launch type</th><th>Fargate launch type</th></tr></thead>
<tbody>
<tr><td><strong>Bạn quản lý</strong></td><td>Cụm EC2: vá hệ điều hành, theo dõi dung lượng cụm, scale cụm</td><td>Không gì cả</td></tr>
<tr><td><strong>Tính tiền</strong></td><td>Theo instance EC2, dù container có chạy hay không</td><td>Theo CPU và RAM mà task thực sự yêu cầu, theo thời gian chạy</td></tr>
<tr><td><strong>Phù hợp</strong></td><td>Tải đều, cần tối ưu chi phí ở quy mô lớn, cần quyền truy cập máy chủ</td><td>Tải biến động, đội nhỏ, muốn ít việc vận hành</td></tr>
</tbody></table></div>

<h2>Chọn dịch vụ compute — bảng quyết định</h2>
<div class="tw"><table class="t">
<thead><tr><th>Nhu cầu</th><th>Chọn</th></tr></thead>
<tbody>
<tr><td>Cần toàn quyền trên hệ điều hành, phần mềm đặc thù, hoặc ứng dụng cũ</td><td><strong>EC2</strong></td></tr>
<tr><td>Chỉ muốn đưa code lên và có ngay hạ tầng theo best practice, không muốn thiết kế</td><td><strong>Elastic Beanstalk</strong> — nó tự dựng EC2, ELB, ASG; bạn vẫn thấy và sửa được chúng. Miễn phí, chỉ trả tiền tài nguyên bên dưới</td></tr>
<tr><td>Cần một máy chủ ảo đơn giản giá cố định hằng tháng, kiểu VPS</td><td><strong>Amazon Lightsail</strong> — gói gọn compute, storage, network, có blueprint WordPress và LAMP sẵn</td></tr>
<tr><td>Ứng dụng đã đóng gói container, đội biết Kubernetes</td><td><strong>EKS</strong>, chạy trên Fargate hoặc EC2</td></tr>
<tr><td>Ứng dụng container, chỉ chạy trên AWS, muốn đơn giản</td><td><strong>ECS</strong> với <strong>Fargate</strong></td></tr>
<tr><td>Hàm ngắn chạy theo sự kiện, dưới 15 phút</td><td><strong>Lambda</strong></td></tr>
<tr><td>Hàng nghìn job xử lý theo lô, cần xếp hàng và tự cấp phát tài nguyên</td><td><strong>AWS Batch</strong></td></tr>
<tr><td>Phải chạy tại data center của mình nhưng dùng API AWS</td><td><strong>AWS Outposts</strong></td></tr>
</tbody></table></div>
`
}
]);

/* ===== Module 08 — Lưu trữ & cơ sở dữ liệu ===== */
AWSX.addLessons('m8', [
{
id:'m8-1', title:'Ba kiểu lưu trữ', sub:'Block, File, Object — và vì sao chúng không thay thế nhau', mins:9,
body:`
<p class="lead">Mọi dịch vụ lưu trữ của AWS đều rơi vào một trong ba kiểu. Chọn sai kiểu là lỗi kiến trúc đắt nhất trong nhóm lưu trữ, và đây là nhóm câu hỏi rất hay gặp.</p>

<h2>Ba kiểu</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>Block Storage</th><th>File Storage</th><th>Object Storage</th></tr></thead>
<tbody>
<tr><td><strong>Cấu trúc</strong></td><td>Dữ liệu được lưu thành các <strong>khối (block)</strong>, sắp xếp tuỳ ý</td><td>Dữ liệu được quản lý dưới dạng <strong>tệp theo cây thư mục</strong> (parent-child)</td><td>Dữ liệu được quản lý dưới dạng <strong>đối tượng</strong>, lưu trong cấu trúc <strong>phẳng</strong></td></tr>
<tr><td><strong>Truy cập</strong></td><td>Hệ điều hành gắn vào như một ổ đĩa rồi tự định dạng file system</td><td>Giao diện đơn giản để tạo, xoá và sắp xếp tập tin; nhiều máy mount cùng lúc</td><td>Qua <strong>khoá (key)</strong> duy nhất, bằng API RESTful trên HTTP</td></tr>
<tr><td><strong>Điểm mạnh</strong></td><td>Hiệu suất cao và độ trễ thấp; biết chính xác khối cần thay đổi nên <strong>sửa được tại chỗ</strong>; toàn vẹn dữ liệu</td><td>Dễ chia sẻ và làm việc chung; có quyền hạn, lịch sử thay đổi; phù hợp file nhỏ truy cập ngẫu nhiên</td><td>Mở rộng gần như vô hạn; có lập chỉ mục nên dễ quản lý và tìm kiếm; dễ tối ưu và cân bằng</td></tr>
<tr><td><strong>Dùng cho</strong></td><td>Ổ hệ điều hành, database, dữ liệu giao dịch, HPC, máy ảo</td><td>Hệ thống quản lý tài liệu, công cụ phối hợp, phân tích dữ liệu chung</td><td>Dữ liệu lớn phi cấu trúc: ảnh, video, bản sao lưu, data lake, dữ liệu IoT</td></tr>
<tr><td><strong>Dịch vụ AWS</strong></td><td><strong>EBS</strong> — Elastic Block Store</td><td><strong>EFS</strong> — Elastic File System</td><td><strong>S3</strong> — Simple Storage Service</td></tr>
</tbody></table></div>

<h2>Điểm khác biệt quyết định: sửa tại chỗ</h2>
<div class="note why"><span class="nt">Vì sao không thể đặt database trên S3</span>
<p>Object storage <strong>không sửa được một phần của object</strong>. Muốn đổi một byte trong file 1 GB, bạn phải tải lên lại cả 1 GB. Database thì ghi vài trăm byte mỗi giao dịch, hàng nghìn lần mỗi giây — nên nó bắt buộc cần block storage, nơi ghi đúng khối cần ghi.</p>
<p>Ngược lại, nếu bạn lưu hàng trăm triệu ảnh trên EBS, bạn sẽ phải tự quản lý dung lượng, tự nhân bản sang AZ khác, tự xây cơ chế truy cập qua HTTP — tức là tự làm lại S3, kém hơn và đắt hơn.</p></div>

<h2>Cách chọn trong ba câu hỏi</h2>
<ol>
<li><strong>Có cần hệ điều hành gắn nó như một ổ đĩa không?</strong> Có → block (EBS). Ví dụ ổ boot, database tự cài.</li>
<li><strong>Có cần nhiều máy cùng đọc ghi một hệ thống tệp chung không?</strong> Có → file (EFS hoặc FSx).</li>
<li><strong>Còn lại</strong> — dữ liệu được ghi một lần và đọc nhiều lần, truy cập qua HTTP, cần mở rộng không giới hạn → object (S3).</li>
</ol>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Câu hỏi: "Nhiều EC2 instance cần cùng đọc và ghi một thư mục dữ liệu chung" → <strong>EFS</strong>. Đáp án sai hấp dẫn là EBS, nhưng một EBS volume thông thường <em>chỉ gắn vào một instance tại một thời điểm</em> và chỉ trong cùng AZ. EBS Multi-Attach có nhưng rất hạn chế và cần file system đặc biệt.</p></div>
`
},
{
id:'m8-2', title:'Amazon EBS', sub:'Loại volume, snapshot, và những giới hạn phải nhớ', mins:9,
body:`
<p class="lead">EBS cung cấp block storage gắn vào EC2 qua mạng. Điểm cốt lõi phải nhớ: <strong>EBS volume nằm trong một Availability Zone</strong>, và đó là nguồn của hầu hết câu hỏi về EBS trong đề.</p>

<h2>Đặc tính</h2>
<div class="kv">
  <div><b>Phạm vi AZ</b><span>Volume thuộc một AZ. Chỉ gắn được vào instance <strong>trong cùng AZ</strong>. Mất AZ là mất volume</span></div>
  <div><b>Tồn tại độc lập</b><span>Volume sống độc lập với instance. Instance terminate thì volume vẫn còn, nếu bạn tắt <em>Delete on Termination</em></span></div>
  <div><b>Thay đổi khi đang chạy</b><span>Tăng dung lượng, đổi loại volume, đổi IOPS mà không cần dừng instance</span></div>
  <div><b>Mã hoá</b><span>Bật mã hoá bằng KMS. Mã hoá cả dữ liệu khi lưu, khi truyền giữa instance và volume, và cả snapshot</span></div>
  <div><b>Tính tiền</b><span>Theo <strong>GB dung lượng đã cấp phát</strong> mỗi tháng — không phải theo dung lượng đã dùng. Cấp 500 GB mà chỉ dùng 10 GB thì vẫn trả tiền 500 GB</span></div>
</div>

<h2>Bốn loại volume</h2>
<div class="tw"><table class="t">
<thead><tr><th>Loại</th><th>Nền tảng</th><th>Tối ưu cho</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><strong>gp3 / gp2</strong><br>General Purpose SSD</td><td>SSD</td><td>Cân bằng giá và hiệu năng</td><td>Lựa chọn mặc định: ổ boot, ứng dụng vừa, database nhỏ. <strong>gp3</strong> rẻ hơn và cho đặt IOPS độc lập với dung lượng</td></tr>
<tr><td><strong>io2 / io1</strong><br>Provisioned IOPS SSD</td><td>SSD</td><td>IOPS cao nhất và độ trễ thấp nhất</td><td>Database giao dịch lớn, ứng dụng quan trọng cần hiệu năng đảm bảo. Đắt nhất</td></tr>
<tr><td><strong>st1</strong><br>Throughput Optimized HDD</td><td>HDD</td><td>Thông lượng tuần tự cao</td><td>Big data, log xử lý, data warehouse. <strong>Không dùng làm ổ boot</strong></td></tr>
<tr><td><strong>sc1</strong><br>Cold HDD</td><td>HDD</td><td>Giá thấp nhất</td><td>Dữ liệu ít truy cập, lưu trữ lạnh. Không dùng làm ổ boot</td></tr>
</tbody></table></div>
<div class="note tip"><span class="nt">Cách nhớ</span>
<p><strong>SSD cho IOPS</strong> — nhiều thao tác đọc ghi nhỏ và ngẫu nhiên, như database. <strong>HDD cho throughput</strong> — đọc ghi tuần tự khối lượng lớn, như quét toàn bộ file log. Nếu đề nói "truy cập ngẫu nhiên", chọn SSD; nếu nói "đọc tuần tự dữ liệu lớn", chọn HDD.</p></div>

<h2>Snapshot — chìa khoá của mọi câu hỏi EBS</h2>
<ul>
<li>Snapshot là bản sao lưu điểm thời gian của volume, <strong>lưu trên S3</strong>, nên phạm vi là <strong>Region</strong> chứ không phải AZ.</li>
<li><strong>Incremental</strong> — chỉ những block đã thay đổi từ snapshot trước được lưu thêm. Nên snapshot thứ hai rẻ hơn nhiều so với snapshot đầu.</li>
<li>Từ snapshot bạn tạo volume mới <strong>ở bất kỳ AZ nào</strong>, và copy snapshot sang <strong>Region khác</strong>.</li>
</ul>
<div class="note why"><span class="nt">Vì sao điều này trả lời rất nhiều câu hỏi</span>
<p>Mọi vấn đề của EBS liên quan tới việc nó bị khoá trong một AZ, và <strong>snapshot là cách duy nhất để vượt ra</strong>:</p>
<ul>
<li>Dời volume sang AZ khác → tạo snapshot, tạo volume mới từ snapshot ở AZ đích.</li>
<li>Bảo vệ dữ liệu khi AZ sập → snapshot định kỳ.</li>
<li>Khắc phục thảm hoạ đa Region → copy snapshot sang Region khác.</li>
<li>Nhân bản môi trường → tạo AMI từ snapshot.</li>
</ul></div>

<h2>Instance Store — đừng lẫn với EBS</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>EBS</th><th>Instance Store</th></tr></thead>
<tbody>
<tr><td><strong>Vị trí</strong></td><td>Gắn qua mạng</td><td>Gắn trực tiếp vào máy chủ vật lý</td></tr>
<tr><td><strong>Hiệu năng</strong></td><td>Rất tốt</td><td>Nhanh hơn — không qua mạng</td></tr>
<tr><td><strong>Bền vững</strong></td><td><strong>Bền</strong> — tồn tại qua stop/start và terminate</td><td><strong>Tạm thời</strong> — mất khi instance stop hoặc terminate, hoặc khi phần cứng lỗi</td></tr>
<tr><td><strong>Dùng cho</strong></td><td>Mọi dữ liệu cần giữ</td><td>Cache, scratch, dữ liệu tạm có thể tái tạo</td></tr>
</tbody></table></div>
`
},
{
id:'m8-3', title:'EFS và FSx', sub:'Hệ thống tệp chia sẻ cho Linux và Windows', mins:7,
body:`
<p class="lead">Khi nhiều máy cần cùng đọc và ghi một hệ thống tệp, block storage không giải được. Đây là lúc dùng file storage.</p>

<h2>Amazon EFS — Elastic File System</h2>
<div class="kv">
  <div><b>Giao thức</b><span>NFS — dành cho Linux. Windows không mount trực tiếp được</span></div>
  <div><b>Truy cập đồng thời</b><span><strong>Hàng nghìn</strong> EC2 instance mount cùng lúc, cùng đọc cùng ghi</span></div>
  <div><b>Phạm vi</b><span><strong>Region resilient</strong> — dữ liệu được nhân bản qua nhiều AZ. Khác hẳn EBS</span></div>
  <div><b>Dung lượng</b><span><strong>Tự co giãn</strong> từ vài KB tới petabyte. Không phải cấp phát trước</span></div>
  <div><b>Tính tiền</b><span>Theo <strong>dung lượng thực sự dùng</strong> — khác EBS tính theo dung lượng cấp phát</span></div>
  <div><b>Storage class</b><span>Standard và <strong>Infrequent Access (IA)</strong>. Có lifecycle tự chuyển file ít dùng sang IA để tiết kiệm</span></div>
</div>
<p>Dùng cho: thư mục chung của nhiều web server, nội dung do người dùng tải lên, môi trường phát triển chung, workflow xử lý dữ liệu nhiều bước.</p>

<h2>Amazon FSx — bốn loại</h2>
<div class="tw"><table class="t">
<thead><tr><th>Loại</th><th>Giao thức</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><strong>FSx for Windows File Server</strong></td><td>SMB</td><td>Ứng dụng Windows cần file share thật, tích hợp Active Directory, có ACL của Windows</td></tr>
<tr><td><strong>FSx for Lustre</strong></td><td>Lustre</td><td>HPC, học máy, mô phỏng — cần thông lượng hàng trăm GB/s. Tích hợp được với S3</td></tr>
<tr><td><strong>FSx for NetApp ONTAP</strong></td><td>NFS, SMB, iSCSI</td><td>Đã dùng NetApp on-premise và muốn giữ nguyên công cụ, tính năng</td></tr>
<tr><td><strong>FSx for OpenZFS</strong></td><td>NFS</td><td>Đã dùng ZFS và cần snapshot, clone của ZFS</td></tr>
</tbody></table></div>

<div class="note trap"><span class="nt">Mẹo đọc đề</span>
<p>Từ khoá <strong>"Linux", "NFS", "nhiều instance cùng ghi"</strong> → <strong>EFS</strong>. Từ khoá <strong>"Windows", "SMB", "Active Directory"</strong> → <strong>FSx for Windows File Server</strong>. Từ khoá <strong>"HPC", "machine learning", "thông lượng cực cao"</strong> → <strong>FSx for Lustre</strong>.</p></div>
`
},
{
id:'m8-4', title:'Amazon S3 — bucket và object', sub:'Nền tảng lưu trữ quan trọng nhất của AWS', mins:10,
body:`
<p class="lead">S3 là nền tảng lưu trữ toàn cầu — regional based và region resilient. Nó là dịch vụ public, dữ liệu không giới hạn, nhiều người dùng đồng thời, và chứa được mọi thứ: phim, âm thanh, ảnh, văn bản, tập dữ liệu lớn. Truy cập được qua UI, CLI, API và HTTP.</p>

<h2>Object — đơn vị dữ liệu</h2>
<p>Một object gồm hai phần cơ bản và một số thuộc tính:</p>
<div class="kv">
  <div><b>Key</b><span>Tên định danh object, ví dụ <span class="mono">monkey.jpg</span> hoặc <span class="mono">Animal/Monkey.jpg</span>. <strong>Phải là duy nhất</strong> trong bucket</span></div>
  <div><b>Value</b><span>Nội dung lưu trữ bên trong. Kích thước từ <strong>0 byte tới 5 TB</strong></span></div>
  <div><b>Version ID</b><span>Nếu bật versioning, mỗi phiên bản có một ID riêng</span></div>
  <div><b>Metadata</b><span>Thông tin kèm theo: content type, thời gian tạo, và metadata tuỳ chỉnh của bạn</span></div>
  <div><b>Access Control</b><span>Quyền truy cập ở mức object</span></div>
</div>

<h2>Bucket — nơi chứa object</h2>
<ul>
<li>Bucket thuộc <strong>một Region</strong>. Dữ liệu cố định ở Region đó, không bị di dời trừ khi bạn chủ động cấu hình hoặc di dời.</li>
<li><strong>Không giới hạn số lượng object</strong> trong một bucket.</li>
<li>Có thể tạo <strong>100 bucket</strong> mỗi account theo mặc định, nâng được lên <strong>1000</strong> qua yêu cầu.</li>
</ul>

<h2>Quy tắc đặt tên bucket — đề thi có hỏi</h2>
<div class="tw"><table class="t">
<thead><tr><th>Quy tắc</th><th>Chi tiết</th></tr></thead>
<tbody>
<tr><td><strong>Duy nhất toàn cầu</strong></td><td>Tên không được trùng với bucket thuộc <em>bất kỳ</em> AWS account nào trên thế giới — không chỉ account của bạn</td></tr>
<tr><td><strong>Độ dài</strong></td><td>Từ <strong>3 tới 63 ký tự</strong></td></tr>
<tr><td><strong>Ký tự</strong></td><td>Chỉ chữ <strong>thường</strong>, chữ số, dấu gạch ngang và dấu chấm. <strong>Không chứa dấu gạch dưới</strong> <span class="mono">_</span></td></tr>
<tr><td><strong>Ký tự đầu</strong></td><td>Bắt đầu bằng một chữ cái thường hoặc một chữ số</td></tr>
<tr><td><strong>Không giống IP</strong></td><td>Không được có định dạng như địa chỉ IP, ví dụ <span class="mono">1.1.1.1</span></td></tr>
</tbody></table></div>
<div class="note why"><span class="nt">Vì sao tên phải duy nhất toàn cầu</span>
<p>Vì mỗi bucket có một URL công khai dạng <span class="gloss">https://tên-bucket.s3.region.amazonaws.com</span>. Tên bucket là phần của tên miền, nên nó phải duy nhất trên toàn Internet — giống như tên miền website không thể trùng nhau.</p></div>

<h2>Folder trong S3 là một ảo giác</h2>
<p>S3 có cấu trúc <strong>phẳng</strong>, không có thư mục thật. Khi bạn thấy "folder" <span class="mono">Animal/</span> trong Console, thực chất đó chỉ là các object có key bắt đầu bằng <span class="mono">Animal/</span>:</p>
<ul>
<li><span class="mono">Animal/Monkey.jpg</span></li>
<li><span class="mono">Animal/Monkey1.jpg</span></li>
</ul>
<p>Phần <span class="mono">Animal/</span> gọi là <strong>prefix</strong>. Console chỉ hiển thị nó như cây thư mục cho dễ nhìn.</p>
<div class="note tip"><span class="nt">Hệ quả thực tế</span>
<p>Vì không có thư mục thật, "đổi tên một folder" trong S3 thực chất là copy toàn bộ object sang key mới rồi xoá key cũ. Với hàng triệu object, việc đó rất tốn thời gian. Hãy thiết kế cấu trúc prefix cẩn thận từ đầu — ví dụ <span class="gloss">năm/tháng/ngày/</span> cho dữ liệu theo thời gian.</p></div>
`
},
{
id:'m8-5', title:'S3 storage class và lifecycle', sub:'Trả tiền theo tần suất truy cập thực tế', mins:10,
body:`
<p class="lead">S3 có nhiều lớp lưu trữ với giá rất khác nhau. Nguyên lý đánh đổi: <strong>giá lưu trữ thấp hơn thì phí truy xuất cao hơn và thời gian lấy lại lâu hơn</strong>. Đây là nhóm câu hỏi hay gặp cả ở miền 3 và miền 4.</p>

<h2>Các lớp lưu trữ</h2>
<div class="tw"><table class="t">
<thead><tr><th>Lớp</th><th>Tần suất truy cập</th><th>Thời gian lấy</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><strong>S3 Standard</strong></td><td>Thường xuyên</td><td>Tức thì</td><td>Dữ liệu đang dùng: website, ứng dụng, phân tích. Giá lưu trữ cao nhất, không phí truy xuất</td></tr>
<tr><td><strong>S3 Intelligent-Tiering</strong></td><td><strong>Không biết trước</strong></td><td>Tức thì</td><td>S3 tự theo dõi và chuyển object giữa các tầng. Có phí theo dõi nhỏ mỗi object. Lựa chọn an toàn khi không rõ mẫu truy cập</td></tr>
<tr><td><strong>S3 Standard-IA</strong></td><td>Ít — khoảng một lần mỗi tháng</td><td>Tức thì</td><td>Sao lưu, dữ liệu cũ nhưng vẫn cần ngay khi gọi. Có phí truy xuất; tối thiểu 30 ngày lưu</td></tr>
<tr><td><strong>S3 One Zone-IA</strong></td><td>Ít</td><td>Tức thì</td><td>Rẻ hơn Standard-IA khoảng 20% vì chỉ lưu ở <strong>một AZ</strong>. Chỉ dùng cho dữ liệu <em>tái tạo được</em></td></tr>
<tr><td><strong>S3 Glacier Instant Retrieval</strong></td><td>Rất ít — vài lần mỗi năm</td><td>Tức thì (milisecond)</td><td>Ảnh y tế, tài liệu lưu trữ cần lấy ngay khi hiếm khi cần. Tối thiểu 90 ngày</td></tr>
<tr><td><strong>S3 Glacier Flexible Retrieval</strong></td><td>Rất ít</td><td><strong>Phút tới giờ</strong></td><td>Lưu trữ dài hạn, chấp nhận chờ. Tối thiểu 90 ngày</td></tr>
<tr><td><strong>S3 Glacier Deep Archive</strong></td><td>Gần như không bao giờ</td><td><strong>12 tới 48 giờ</strong></td><td><strong>Rẻ nhất</strong>. Lưu trữ theo quy định pháp lý 7–10 năm. Tối thiểu 180 ngày</td></tr>
</tbody></table></div>

<div class="note why"><span class="nt">Độ bền của mọi lớp là như nhau</span>
<p>Mọi lớp đều có độ bền <strong>99,999999999%</strong> (mười một số chín). Khác biệt nằm ở <em>tính khả dụng</em> và <em>thời gian lấy lại</em>, không phải ở nguy cơ mất dữ liệu. Ngoại lệ duy nhất là One Zone-IA: nó cũng bền như vậy <em>nhưng chỉ ở một AZ</em>, nên mất AZ là mất dữ liệu.</p></div>

<h2>Lifecycle policy</h2>
<p>Thay vì chuyển lớp bằng tay, bạn viết một quy tắc tự động theo tuổi của object. Ví dụ điển hình cho log:</p>
<ol>
<li>Ngày 0–30: <strong>S3 Standard</strong> — đang được truy vấn và điều tra.</li>
<li>Ngày 30: chuyển sang <strong>Standard-IA</strong> — hiếm khi xem.</li>
<li>Ngày 90: chuyển sang <strong>Glacier Flexible Retrieval</strong> — chỉ giữ cho kiểm toán.</li>
<li>Ngày 365: chuyển sang <strong>Glacier Deep Archive</strong>.</li>
<li>Ngày 2555 (7 năm): <strong>xoá</strong> — hết nghĩa vụ lưu trữ.</li>
</ol>
<div class="note tip"><span class="nt">Đây là câu trả lời cho rất nhiều câu hỏi tối ưu chi phí</span>
<p>Từ khoá <strong>"dữ liệu ít được truy cập sau một thời gian", "tự động giảm chi phí lưu trữ", "tuân thủ quy định giữ dữ liệu N năm"</strong> → <strong>S3 Lifecycle policy</strong>. Nếu đề thêm "không biết mẫu truy cập" → <strong>Intelligent-Tiering</strong>.</p></div>

<h2>Những phí kèm theo cần biết</h2>
<ul>
<li><strong>Lưu trữ</strong> — theo GB mỗi tháng, khác nhau theo lớp.</li>
<li><strong>Request</strong> — theo số lần PUT, GET, LIST. Lớp lạnh có phí request cao hơn.</li>
<li><strong>Truy xuất (retrieval)</strong> — chỉ áp dụng với IA và Glacier, tính theo GB lấy ra.</li>
<li><strong>Truyền dữ liệu ra (data transfer out)</strong> — dữ liệu đi từ S3 ra Internet. Dữ liệu <em>vào</em> S3 thì miễn phí.</li>
</ul>
<div class="note trap"><span class="nt">Bẫy chi phí phổ biến</span>
<p>Chuyển một triệu object nhỏ sang Glacier có thể <em>đắt hơn</em> là để nguyên, vì phí chuyển lớp tính theo số object cộng với mức tối thiểu 40 KB cho mỗi object ở Glacier. Lifecycle hiệu quả nhất với object lớn, không phải với vô số object nhỏ.</p></div>
`
},
{
id:'m8-6', title:'S3 bảo mật, versioning và static website', sub:'Nguyên nhân của phần lớn sự cố lộ dữ liệu trên báo', mins:9,
body:`
<p class="lead">S3 mặc định <strong>private</strong>. Mọi vụ lộ dữ liệu S3 từng lên báo đều là do cấu hình của khách hàng, không phải do AWS — đây chính là Shared Responsibility Model trong thực tế.</p>

<h2>Bốn cách kiểm soát truy cập</h2>
<div class="tw"><table class="t">
<thead><tr><th>Cơ chế</th><th>Mức</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><strong>IAM policy</strong></td><td>Gắn vào user, group, role</td><td>Kiểm soát "danh tính này được làm gì với những bucket nào". Cách chính trong cùng account</td></tr>
<tr><td><strong>Bucket policy</strong></td><td>Gắn vào bucket, dạng resource-based</td><td>Cho phép truy cập <strong>chéo account</strong>, hoặc công khai một phần bucket. Có mục <code>Principal</code></td></tr>
<tr><td><strong>ACL</strong></td><td>Bucket hoặc object</td><td>Cơ chế cũ. AWS khuyến nghị <strong>tắt hẳn</strong> và dùng policy</td></tr>
<tr><td><strong>Block Public Access</strong></td><td>Account hoặc bucket</td><td>Công tắc chặn mọi truy cập công khai, <strong>ghi đè mọi policy và ACL</strong>. Bật theo mặc định với bucket mới</td></tr>
</tbody></table></div>
<div class="note tip"><span class="nt">Thứ tự an toàn khi cần công khai nội dung</span>
<p>Đừng mở Block Public Access rồi mở bucket cho công khai. Cách đúng là đặt <strong>CloudFront</strong> phía trước với <strong>Origin Access Control</strong>: bucket vẫn hoàn toàn private, chỉ CloudFront đọc được, và người dùng truy cập qua CloudFront. Vừa an toàn hơn, vừa nhanh hơn, vừa rẻ hơn vì giảm phí truyền dữ liệu ra.</p></div>

<h2>Versioning</h2>
<ul>
<li>Bật versioning thì mỗi lần ghi tạo một <strong>phiên bản mới</strong>, phiên bản cũ vẫn giữ.</li>
<li>Xoá một object chỉ tạo một <strong>delete marker</strong>; dữ liệu thật vẫn còn và khôi phục được.</li>
<li>Một khi đã bật, versioning <strong>không thể tắt hoàn toàn</strong>, chỉ có thể tạm dừng (suspend).</li>
<li>Bạn trả tiền cho <em>tất cả</em> phiên bản. Nên dùng lifecycle để xoá phiên bản cũ sau N ngày.</li>
</ul>
<p><strong>MFA Delete</strong> yêu cầu mã MFA khi xoá vĩnh viễn một phiên bản — lớp bảo vệ cuối chống xoá do nhầm hoặc do kẻ tấn công.</p>

<h2>Object Lock — bất biến</h2>
<p>Object Lock cho phép áp dụng mô hình <strong>WORM</strong> (Write Once Read Many): object <em>không thể</em> bị xoá hoặc sửa trong khoảng thời gian đã đặt, kể cả bởi root user. Dùng khi quy định pháp lý bắt buộc giữ bản ghi bất biến, hoặc để chống ransomware.</p>

<h2>Replication</h2>
<div class="kv">
  <div><b>CRR</b><span><strong>Cross-Region Replication</strong> — nhân bản sang bucket ở Region khác. Dùng cho khắc phục thảm hoạ, tuân thủ, giảm độ trễ cho người dùng vùng khác</span></div>
  <div><b>SRR</b><span><strong>Same-Region Replication</strong> — nhân bản trong cùng Region, ví dụ gom log từ nhiều account về một bucket, hoặc tách môi trường production và test</span></div>
</div>
<p>Replication yêu cầu bật versioning ở cả hai bucket.</p>

<h2>S3 Static Website Hosting</h2>
<p>S3 có thể phục vụ trực tiếp một website tĩnh — HTML, CSS, JavaScript, ảnh. Không chạy được code phía server như PHP hay Node.js.</p>
<ul>
<li>Chi phí rất thấp, và <strong>tự động mở rộng</strong> tới lượng truy cập bất kỳ mà không cần cấu hình gì.</li>
<li>Kết hợp với <strong>CloudFront</strong> để có HTTPS, tên miền riêng và tốc độ toàn cầu.</li>
<li>Đây là mảnh ghép lưu trữ của kiến trúc serverless: S3 cho phần tĩnh, API Gateway và Lambda cho phần động.</li>
</ul>
`
},
{
id:'m8-7', title:'Storage Gateway và sao lưu', sub:'Nối lưu trữ on-premise với AWS', mins:7,
body:`
<p class="lead">Nhóm dịch vụ này dành cho tình huống hybrid: hệ thống vẫn ở data center nhưng muốn dùng dung lượng và độ bền của AWS.</p>

<h2>AWS Storage Gateway — ba loại</h2>
<div class="tw"><table class="t">
<thead><tr><th>Loại</th><th>Máy on-premise thấy nó như</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><strong>File Gateway</strong></td><td>Một file share NFS hoặc SMB</td><td>Ứng dụng ghi file như bình thường, dữ liệu thực chất nằm trên S3. Dùng để mở rộng dung lượng file server</td></tr>
<tr><td><strong>Volume Gateway</strong></td><td>Một ổ đĩa iSCSI</td><td><em>Cached mode</em>: dữ liệu chính ở S3, cache nóng ở local. <em>Stored mode</em>: dữ liệu chính ở local, sao lưu sang S3</td></tr>
<tr><td><strong>Tape Gateway</strong></td><td>Một thư viện băng từ ảo (VTL)</td><td>Thay thế hệ thống băng từ vật lý mà <strong>không đổi phần mềm sao lưu</strong> đang dùng. Băng ảo lưu trong Glacier</td></tr>
</tbody></table></div>
<div class="note tip"><span class="nt">Mẹo đọc đề</span>
<p>Từ khoá <strong>"muốn bỏ băng từ vật lý nhưng giữ nguyên phần mềm backup"</strong> → <strong>Tape Gateway</strong>. Đây là một câu hỏi rất đặc trưng và dễ nhận ra.</p></div>

<h2>AWS DataSync</h2>
<p>Dịch vụ đồng bộ dữ liệu khối lượng lớn qua mạng, giữa on-premise và AWS, hoặc giữa các dịch vụ lưu trữ AWS. Khác Storage Gateway: DataSync là công cụ <strong>di chuyển dữ liệu theo đợt hoặc theo lịch</strong>, không phải một lớp lưu trữ mà ứng dụng dùng hằng ngày.</p>

<h2>AWS Backup</h2>
<p>Nơi quản lý tập trung sao lưu cho nhiều dịch vụ trong một chỗ: EBS, EFS, RDS, DynamoDB, FSx, Storage Gateway, EC2.</p>
<ul>
<li><strong>Backup plan</strong> — một chính sách: sao lưu bao lâu một lần, giữ bao lâu, có copy sang Region khác hay không.</li>
<li>Gắn chính sách vào tài nguyên theo <strong>tag</strong>, nên tài nguyên mới có đúng tag sẽ tự được sao lưu.</li>
<li><strong>Backup Vault Lock</strong> làm bản sao lưu bất biến — chống ransomware và chống xoá do nhầm.</li>
</ul>
<div class="note trap"><span class="nt">Phân biệt ba dịch vụ truyền dữ liệu</span>
<ul>
<li><strong>Snow Family</strong> — gửi thiết bị vật lý. Dùng khi dữ liệu quá lớn so với đường truyền, và là lần chuyển một lượt.</li>
<li><strong>DataSync</strong> — qua mạng, lặp lại được, theo lịch.</li>
<li><strong>Storage Gateway</strong> — không phải để di chuyển, mà là lớp lưu trữ hybrid dùng thường xuyên.</li>
</ul></div>
`
},
{
id:'m8-8', title:'Amazon RDS và Aurora', sub:'Database quan hệ được quản lý', mins:9,
body:`
<p class="lead">RDS lo toàn bộ phần vận hành database quan hệ: cài đặt, vá, sao lưu, phục hồi, nhân bản. Bạn chỉ còn lo schema, truy vấn và dữ liệu — đây chính là ví dụ rõ nhất của PaaS.</p>

<h2>Sáu engine của RDS</h2>
<p>MySQL, PostgreSQL, MariaDB, Oracle, Microsoft SQL Server, và <strong>Amazon Aurora</strong>.</p>

<h2>RDS làm gì thay bạn</h2>
<ul>
<li>Cài đặt và cấu hình database engine.</li>
<li><strong>Vá</strong> hệ điều hành và engine trong cửa sổ bảo trì bạn chọn.</li>
<li><strong>Sao lưu tự động</strong> hằng ngày, giữ 1–35 ngày, và cho phép <em>point-in-time recovery</em> tới bất kỳ giây nào trong khoảng đó.</li>
<li>Theo dõi qua CloudWatch, gửi cảnh báo.</li>
</ul>
<div class="note warn"><span class="nt">RDS không làm gì</span>
<p>RDS <strong>không cho bạn truy cập hệ điều hành</strong> và không cho quyền <code>SUPERUSER</code> đầy đủ. Nếu ứng dụng cần cài extension đặc biệt hoặc cần vào máy chủ, bạn phải tự cài database trên EC2 — và khi đó quay lại IaaS với toàn bộ trách nhiệm vận hành.</p></div>

<h2>Multi-AZ so với Read Replica — cặp hay bị lẫn</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>Multi-AZ Deployment</th><th>Read Replica</th></tr></thead>
<tbody>
<tr><td><strong>Mục đích</strong></td><td><strong>Tính sẵn sàng cao</strong></td><td><strong>Hiệu năng đọc</strong></td></tr>
<tr><td><strong>Nhân bản</strong></td><td>Đồng bộ (synchronous)</td><td>Không đồng bộ (asynchronous) — có độ trễ nhỏ</td></tr>
<tr><td><strong>Đọc được từ bản phụ?</strong></td><td><strong>Không</strong> — standby chỉ ngồi chờ</td><td><strong>Có</strong> — đó là mục đích của nó</td></tr>
<tr><td><strong>Khi primary chết</strong></td><td>Tự động failover sang standby, DNS tự trỏ lại</td><td>Không tự failover; phải tự nâng replica thành primary</td></tr>
<tr><td><strong>Vị trí</strong></td><td>AZ khác trong cùng Region</td><td>Cùng AZ, AZ khác, hoặc <strong>Region khác</strong></td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Bẫy kinh điển</span>
<p>Đề nói "database quá tải vì quá nhiều truy vấn báo cáo" → <strong>Read Replica</strong>. Đề nói "cần database tiếp tục hoạt động khi một AZ gặp sự cố" → <strong>Multi-AZ</strong>. Nhiều người chọn ngược vì cả hai đều "có thêm một bản database".</p></div>

<h2>Amazon Aurora</h2>
<div class="kv">
  <div><b>Là gì</b><span>Database quan hệ do AWS tự phát triển, <strong>tương thích MySQL và PostgreSQL</strong>. Ứng dụng hiện có thường chuyển sang được mà không sửa code</span></div>
  <div><b>Hiệu năng</b><span>AWS tuyên bố nhanh gấp khoảng 5 lần MySQL và 3 lần PostgreSQL tiêu chuẩn</span></div>
  <div><b>Lưu trữ</b><span>Dữ liệu được lưu <strong>6 bản trên 3 AZ</strong>, tự co giãn tới 128 TB. Chịu được mất 2 bản mà vẫn ghi được, mất 3 bản mà vẫn đọc được</span></div>
  <div><b>Read replica</b><span>Tới 15 replica, độ trễ nhân bản rất thấp</span></div>
  <div><b>Aurora Serverless</b><span>Tự co giãn dung lượng tính toán theo tải, kể cả về gần 0. Dùng cho tải không đều hoặc môi trường dev</span></div>
</div>
<p>Aurora đắt hơn RDS MySQL ở cùng kích cỡ instance, nhưng thường tổng chi phí thấp hơn nhờ hiệu năng cao hơn và ít việc vận hành hơn.</p>
`
},
{
id:'m8-9', title:'DynamoDB và các database chuyên biệt', sub:'NoSQL, cache, data warehouse và nhóm chuyên dụng', mins:10,
body:`
<p class="lead">Không phải mọi dữ liệu đều phù hợp với bảng quan hệ. AWS có một dịch vụ database cho từng loại hình dữ liệu, và đề thi hỏi "dùng cái nào cho dữ liệu nào".</p>

<h2>Amazon DynamoDB</h2>
<div class="kv">
  <div><b>Loại</b><span>NoSQL key-value và document, hoàn toàn <strong>serverless</strong> — không có instance nào để chọn hay quản</span></div>
  <div><b>Hiệu năng</b><span>Độ trễ một chữ số milisecond ở mọi quy mô. Mở rộng tới hàng triệu request mỗi giây</span></div>
  <div><b>Phạm vi</b><span>Region resilient — tự nhân bản qua nhiều AZ. Có <strong>Global Tables</strong> để nhân bản đa Region với khả năng ghi ở nhiều nơi</span></div>
  <div><b>Hai chế độ giá</b><span><strong>On-demand</strong> — trả theo request, phù hợp tải không dự đoán được. <strong>Provisioned</strong> — cấp trước số đơn vị đọc ghi, rẻ hơn khi tải ổn định</span></div>
  <div><b>Tính năng</b><span><strong>DynamoDB Streams</strong> phát sự kiện khi dữ liệu đổi, thường dùng để kích hoạt Lambda. <strong>DAX</strong> là lớp cache trong bộ nhớ cho DynamoDB, đưa độ trễ về micro giây</span></div>
</div>
<div class="note why"><span class="nt">DynamoDB so với RDS</span>
<p>DynamoDB rất nhanh với việc <em>lấy bản ghi theo khoá</em>, nhưng không làm được JOIN và truy vấn linh hoạt như SQL. Nên nếu bài toán cần báo cáo đa chiều, quan hệ phức tạp, giao dịch nhiều bảng → chọn RDS. Nếu cần tra cứu theo khoá ở quy mô cực lớn với độ trễ cực thấp — giỏ hàng, session người dùng, bảng xếp hạng game, dữ liệu IoT → chọn DynamoDB.</p></div>

<h2>Amazon ElastiCache</h2>
<p>Cache trong bộ nhớ, hỗ trợ <strong>Redis</strong> và <strong>Memcached</strong>. Dùng để giảm tải database bằng cách lưu kết quả truy vấn hay dùng, lưu session, hoặc làm bảng xếp hạng thời gian thực.</p>
<ul>
<li><strong>Redis</strong> — có bền vững dữ liệu, replica, cấu trúc dữ liệu phức tạp, pub/sub. Chọn khi cần tính năng.</li>
<li><strong>Memcached</strong> — đơn giản, đa luồng, dễ scale ngang. Chọn khi chỉ cần cache thuần.</li>
</ul>
<p>Lưu ý: ElastiCache <em>không</em> thay thế database — nếu cache mất thì dữ liệu phải lấy lại được từ nguồn.</p>

<h2>Amazon Redshift</h2>
<p><strong>Data warehouse</strong> cho phân tích. Dùng lưu trữ theo cột và xử lý song song khối lượng lớn (MPP), nên quét hàng tỷ dòng rất nhanh.</p>
<div class="note tip"><span class="nt">OLTP so với OLAP</span>
<ul>
<li><strong>OLTP</strong> — giao dịch trực tuyến: nhiều thao tác ghi nhỏ, mỗi lần chạm ít dòng. Dùng <strong>RDS</strong> hoặc <strong>DynamoDB</strong>.</li>
<li><strong>OLAP</strong> — phân tích: ít truy vấn nhưng mỗi truy vấn quét rất nhiều dòng. Dùng <strong>Redshift</strong>.</li>
</ul>
<p>Đề thi nhận diện qua từ khoá: "báo cáo kinh doanh", "kho dữ liệu", "phân tích lịch sử nhiều năm" → Redshift.</p></div>

<h2>Nhóm database chuyên biệt</h2>
<div class="tw"><table class="t">
<thead><tr><th>Dịch vụ</th><th>Loại dữ liệu</th><th>Ví dụ dùng</th></tr></thead>
<tbody>
<tr><td><strong>Amazon DocumentDB</strong></td><td>Document, tương thích MongoDB</td><td>Ứng dụng đã viết cho MongoDB</td></tr>
<tr><td><strong>Amazon Neptune</strong></td><td><strong>Graph</strong> — quan hệ giữa các thực thể</td><td>Mạng xã hội, gợi ý sản phẩm, phát hiện gian lận</td></tr>
<tr><td><strong>Amazon Timestream</strong></td><td><strong>Time series</strong> — dữ liệu theo thời gian</td><td>Chỉ số IoT, dữ liệu cảm biến, metric vận hành</td></tr>
<tr><td><strong>Amazon Keyspaces</strong></td><td>Tương thích Apache Cassandra</td><td>Ứng dụng đã viết cho Cassandra</td></tr>
<tr><td><strong>Amazon MemoryDB</strong></td><td>Redis có độ bền dữ liệu</td><td>Cần tốc độ của Redis nhưng phải là nguồn dữ liệu chính</td></tr>
<tr><td><strong>Amazon QLDB</strong></td><td>Ledger — sổ ghi bất biến có thể xác minh bằng mật mã</td><td>Lịch sử giao dịch cần chứng minh không bị sửa</td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Cách nhớ nhanh</span>
<p>Nghe <strong>"mối quan hệ, mạng lưới, gợi ý"</strong> → Neptune. Nghe <strong>"dữ liệu theo thời gian, cảm biến, IoT metric"</strong> → Timestream. Nghe <strong>"MongoDB"</strong> → DocumentDB. Nghe <strong>"Cassandra"</strong> → Keyspaces. Nghe <strong>"không thể sửa, có thể xác minh"</strong> → QLDB.</p></div>
`
}
]);
