/* ===== Module 09 — Giám sát, tự động hoá & dịch vụ ứng dụng ===== */
AWSX.addLessons('m9', [
{
id:'m9-1', title:'Bốn việc của một hệ thống giám sát', sub:'Collect, Monitor, Act, Analyze', mins:7,
body:`
<p class="lead">Slide của khoá học mở đầu module này bằng một tình huống rất quen: hệ thống chạy ổn suốt một thời gian dài, rồi một ngày nhiều người cùng báo lỗi — dịch vụ đơ, truy vấn thất bại, không vào được máy chủ — và đội vận hành không biết bắt đầu từ đâu.</p>

<h2>Vấn đề thật sự không phải lỗi, mà là mù thông tin</h2>
<p>Khi không có hệ thống giám sát, bạn chỉ biết có vấn đề <em>khi người dùng báo</em>. Lúc đó đã muộn, và bạn không có dữ liệu để biết vấn đề bắt đầu từ bao giờ, ở đâu, vì sao.</p>

<h2>Bốn việc cần làm</h2>
<div class="tw"><table class="t">
<thead><tr><th>Việc</th><th>Nội dung</th><th>Dịch vụ chính</th></tr></thead>
<tbody>
<tr><td><strong>Collect</strong><br>Thu thập</td><td>Thu thập những gì đang diễn ra, trạng thái của hệ thống: metric, log, sự kiện</td><td>CloudWatch, CloudWatch Agent, VPC Flow Logs</td></tr>
<tr><td><strong>Monitor</strong><br>Theo dõi</td><td>Xây dựng hệ thống quản trị, trực quan hoá các số liệu thu thập được, theo dõi sức khoẻ ứng dụng</td><td>CloudWatch Dashboards, CloudWatch Alarms</td></tr>
<tr><td><strong>Act</strong><br>Hành động</td><td>Tự động hoá các hành động để xử lý, cảnh báo, giảm thiểu rủi ro có thể xảy ra</td><td>SNS để thông báo, Auto Scaling để scale, EventBridge và Lambda để tự khắc phục</td></tr>
<tr><td><strong>Analyze</strong><br>Phân tích</td><td>Phân tích dữ liệu hiện có và các vấn đề đã xảy ra để tránh lặp lại trong tương lai</td><td>CloudWatch Logs Insights, CloudTrail, Athena</td></tr>
</tbody></table></div>

<div class="note why"><span class="nt">Vì sao bốn việc này phải đi cùng nhau</span>
<p>Thu thập mà không theo dõi thì chỉ tạo ra một kho dữ liệu không ai đọc. Theo dõi mà không có hành động tự động thì phải có người trực 24/7. Và nếu không phân tích sau sự cố thì sự cố sẽ lặp lại — chỉ là lần sau tốn thời gian hơn vì không ai còn nhớ lần trước đã xử lý thế nào.</p>
<p>Đây cũng chính là trụ cột <strong>Operational Excellence</strong> của Well-Architected Framework trong thực tế.</p></div>
`
},
{
id:'m9-2', title:'Amazon CloudWatch', sub:'Metric, alarm, log, dashboard và agent', mins:10,
body:`
<p class="lead">CloudWatch là dịch vụ thu thập, vận hành dữ liệu như log, metric và event rồi trực quan hoá chúng bằng dashboard một cách tự động. Nhờ đó bạn có góc nhìn tổng thể về AWS resource, ứng dụng và dịch vụ đang chạy trên AWS <em>hoặc on-premise</em>.</p>

<h2>Đặc tính</h2>
<div class="kv">
  <div><b>Chức năng cốt lõi</b><span>Ingestion, storage và management của metric</span></div>
  <div><b>Là dịch vụ public</b><span>Dùng public space endpoint. Nghĩa là tài nguyên ở private subnet cần route ra ngoài hoặc một VPC Endpoint để gửi dữ liệu lên</span></div>
  <div><b>Dịch vụ AWS</b><span>Tích hợp trực tiếp — bật là có metric ngay, không cần cài gì</span></div>
  <div><b>On-premise</b><span>Tích hợp qua <strong>Agent</strong> hoặc API, dưới dạng custom metric</span></div>
  <div><b>Ứng dụng</b><span>Cũng qua Agent hoặc API, dưới dạng custom metric</span></div>
  <div><b>Xem dữ liệu</b><span>Qua Console UI, CLI, API, hoặc Dashboard</span></div>
  <div><b>Alarm</b><span>Dùng để thông báo và thực thi hành động</span></div>
</div>

<h2>Bốn thành phần</h2>
<div class="tw"><table class="t">
<thead><tr><th>Thành phần</th><th>Là gì</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td><strong>Metrics</strong></td><td>Chuỗi số liệu theo thời gian</td><td><code>CPUUtilization</code>, <code>NetworkIn</code>, độ trễ, số lỗi, dung lượng bộ nhớ</td></tr>
<tr><td><strong>Logs</strong></td><td>Dòng log từ ứng dụng và dịch vụ, gom theo log group</td><td>Log của Lambda, log của ứng dụng web, VPC Flow Logs</td></tr>
<tr><td><strong>Alarms</strong></td><td>Theo dõi một metric so với ngưỡng, có ba trạng thái: OK, ALARM, INSUFFICIENT_DATA</td><td>CPU trên 80% trong 5 phút liên tiếp</td></tr>
<tr><td><strong>Dashboards</strong></td><td>Trang tuỳ chỉnh gom nhiều biểu đồ, xem được cả đa Region</td><td>Một trang tổng quan cho toàn hệ thống</td></tr>
</tbody></table></div>

<h2>Alarm làm được những gì</h2>
<p>Khi một alarm chuyển sang trạng thái ALARM, nó kích hoạt một hoặc nhiều hành động:</p>
<ul>
<li><strong>Amazon SNS</strong> — gửi email, SMS, hoặc gọi một webhook để thông báo cho đội vận hành.</li>
<li><strong>Auto Scaling</strong> — thêm hoặc bớt instance.</li>
<li><strong>EC2 action</strong> — stop, terminate, reboot hoặc recover instance.</li>
<li><strong>Lambda qua EventBridge</strong> — chạy code tự khắc phục.</li>
</ul>
<div class="note tip"><span class="nt">Metric quan trọng mà CloudWatch không có sẵn</span>
<p>CloudWatch nhìn EC2 từ bên ngoài, nên nó <strong>không thấy được bộ nhớ (memory) và dung lượng đĩa còn trống</strong> bên trong hệ điều hành. Muốn hai metric đó, bạn phải cài <strong>CloudWatch Agent</strong>. Đây là câu hỏi hay gặp và nhiều người trả lời sai vì tưởng mặc định đã có.</p></div>

<h2>CloudWatch Logs Insights</h2>
<p>Công cụ truy vấn log bằng cú pháp riêng, để tìm mẫu và thống kê trong hàng triệu dòng log. Dùng khi điều tra sự cố: tìm tất cả request lỗi 500 trong 30 phút qua, nhóm theo endpoint, sắp theo số lượng.</p>

<h2>Và nhớ lại ba dịch vụ dễ lẫn</h2>
<div class="tw"><table class="t">
<thead><tr><th>Dịch vụ</th><th>Câu hỏi nó trả lời</th></tr></thead>
<tbody>
<tr><td><strong>CloudWatch</strong></td><td>Hệ thống đang <em>khoẻ</em> không? Hiệu năng thế nào?</td></tr>
<tr><td><strong>CloudTrail</strong></td><td><em>Ai</em> đã làm gì, khi nào, từ đâu?</td></tr>
<tr><td><strong>AWS Config</strong></td><td><em>Cấu hình</em> hiện tại là gì và đã thay đổi thế nào?</td></tr>
</tbody></table></div>
`
},
{
id:'m9-3', title:'AWS Systems Manager', sub:'Quản trị đội máy ở quy mô lớn', mins:7,
body:`
<p class="lead">Systems Manager là bộ công cụ vận hành cho cả đội máy chủ — EC2, máy on-premise, và máy ở cloud khác. Nó giải bài toán: làm sao vá 500 máy, hoặc chạy một lệnh trên 500 máy, mà không SSH vào từng cái.</p>

<h2>Các tính năng quan trọng cho bài thi</h2>
<div class="tw"><table class="t">
<thead><tr><th>Tính năng</th><th>Làm gì</th></tr></thead>
<tbody>
<tr><td><strong>Session Manager</strong></td><td>Mở shell vào instance <strong>không cần mở port, không cần public IP, không cần key pair</strong>. Mọi phiên được ghi log. Cách truy cập an toàn nhất</td></tr>
<tr><td><strong>Patch Manager</strong></td><td>Vá hệ điều hành theo lịch và theo baseline, cho cả đội máy. Báo cáo máy nào đã vá, máy nào chưa</td></tr>
<tr><td><strong>Run Command</strong></td><td>Chạy một lệnh hoặc một script trên nhiều instance cùng lúc</td></tr>
<tr><td><strong>Parameter Store</strong></td><td>Lưu tham số cấu hình và bí mật. Bậc standard <strong>miễn phí</strong>, nhưng không tự xoay vòng như Secrets Manager</td></tr>
<tr><td><strong>Inventory</strong></td><td>Thu thập danh sách phần mềm đã cài trên từng máy</td></tr>
<tr><td><strong>State Manager</strong></td><td>Giữ máy ở một trạng thái cấu hình mong muốn, tự sửa khi bị lệch</td></tr>
<tr><td><strong>Automation</strong></td><td>Runbook tự động cho các tác vụ vận hành lặp lại</td></tr>
</tbody></table></div>

<div class="note why"><span class="nt">Vì sao Session Manager đáng chú ý nhất</span>
<p>Trong kiến trúc truyền thống, để vào máy ở private subnet bạn cần một <em>bastion host</em> ở public subnet với port 22 mở ra Internet. Bastion host là một mục tiêu tấn công, cần vá, cần quản lý key, và cần theo dõi. Session Manager <strong>loại bỏ hoàn toàn</strong> nhu cầu đó: instance chỉ cần có SSM Agent và một IAM role, không cần đường vào nào từ ngoài.</p></div>

<h2>AWS Service Catalog</h2>
<p>Service Catalog giải một mâu thuẫn quen thuộc: đội phát triển muốn tự cấp phát tài nguyên ngay, còn đội bảo mật muốn mọi thứ đúng chuẩn. Quản trị viên tạo sẵn một <strong>danh mục sản phẩm đã được phê duyệt</strong> — mỗi sản phẩm thực chất là một template CloudFormation, ví dụ "một EC2 đúng chuẩn công ty" hoặc "một VPC theo mẫu bảo mật đã duyệt".</p>
<div class="kv">
  <div><b>Portfolio</b><span>Nhóm các sản phẩm và gán quyền cho từng nhóm người dùng. Đội dev thấy danh mục khác đội phân tích dữ liệu</span></div>
  <div><b>Launch constraint</b><span>Người dùng triển khai sản phẩm bằng quyền của một IAM role do bạn chỉ định, nên họ <strong>không cần có quyền tạo EC2 trực tiếp</strong>. Đây là điểm mạnh nhất: cấp phát được mà không phải nới quyền</span></div>
  <div><b>Phiên bản</b><span>Mỗi sản phẩm có nhiều phiên bản; bạn cập nhật template rồi đẩy phiên bản mới cho những stack đã triển khai</span></div>
</div>
<div class="note trap"><span class="nt">Đừng lẫn với AWS Marketplace</span>
<p><strong>Service Catalog</strong> là danh mục <em>nội bộ</em> do chính quản trị viên của bạn soạn. <strong>Marketplace</strong> là chợ phần mềm của <em>bên thứ ba</em>. Đề hỏi "cho phép nhân viên tự triển khai tài nguyên nhưng chỉ theo cấu hình đã duyệt" → Service Catalog.</p></div>

<h2>AWS CloudShell</h2>
<p>Một shell Linux chạy ngay trong Console, đã cài sẵn AWS CLI, Python, Node.js và git, và <strong>đã được xác thực bằng chính danh tính bạn đang đăng nhập</strong>.</p>
<ul>
<li><strong>Không cần access key.</strong> Đây là điểm quan trọng nhất về mặt bảo mật: bạn chạy lệnh CLI mà không phải tạo và lưu credential dài hạn ở đâu cả.</li>
<li><strong>Miễn phí</strong>, có 1 GB lưu trữ cá nhân mỗi Region được giữ lại giữa các phiên.</li>
<li>Phiên tự đóng sau khoảng 20 phút không thao tác; mọi thứ ngoài thư mục home sẽ mất.</li>
</ul>
<div class="note warn"><span class="nt">CloudShell không phải cách vào EC2</span>
<p>CloudShell là môi trường để <em>gọi API của AWS</em>. Muốn vào bên trong một EC2 instance thì dùng <strong>Session Manager</strong>. Hai thứ này hay bị đặt cạnh nhau trong cùng một câu hỏi bốn lựa chọn.</p></div>
`
},
{
id:'m9-4', title:'Dịch vụ tích hợp ứng dụng', sub:'SQS, SNS, EventBridge, Step Functions, API Gateway', mins:9,
body:`
<p class="lead">Nhóm này giải một vấn đề kiến trúc: làm sao để các thành phần của hệ thống không phụ thuộc chặt vào nhau. Nguyên tắc gọi là <strong>loose coupling</strong> — nới lỏng liên kết.</p>

<h2>Vì sao cần nới lỏng liên kết</h2>
<div class="note why"><span class="nt">Vấn đề của liên kết chặt</span>
<p>Nếu dịch vụ A gọi trực tiếp dịch vụ B, thì B chết là A cũng lỗi. B chậm thì A chậm. B quá tải thì A phải chờ. Đặt một hàng đợi vào giữa thì A chỉ việc bỏ tin nhắn vào và đi tiếp; B xử lý theo tốc độ của nó. B có chết thì tin nhắn vẫn nằm đó chờ.</p></div>

<h2>Năm dịch vụ</h2>
<div class="tw"><table class="t">
<thead><tr><th>Dịch vụ</th><th>Mô hình</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><strong>Amazon SQS</strong><br>Simple Queue Service</td><td><strong>Hàng đợi</strong> — một tin nhắn, một người xử lý. Người gửi bỏ vào, người nhận chủ động lấy ra (pull)</td><td>Tách công việc nặng ra khỏi luồng người dùng: xử lý đơn hàng, dựng video, gửi email hàng loạt</td></tr>
<tr><td><strong>Amazon SNS</strong><br>Simple Notification Service</td><td><strong>Phát tán (pub/sub)</strong> — một tin nhắn, nhiều người nhận cùng lúc (push)</td><td>Thông báo: một sự kiện cần gửi tới email, SMS, Lambda và một hàng đợi SQS cùng lúc</td></tr>
<tr><td><strong>Amazon EventBridge</strong></td><td><strong>Bus sự kiện</strong> — định tuyến sự kiện theo luật dựa trên nội dung sự kiện</td><td>Kiến trúc hướng sự kiện; phản ứng với sự kiện của chính AWS; tích hợp với SaaS bên thứ ba; chạy theo lịch thay cron</td></tr>
<tr><td><strong>AWS Step Functions</strong></td><td><strong>Điều phối luồng công việc</strong> — máy trạng thái, có bước tuần tự, rẽ nhánh, song song, thử lại</td><td>Quy trình nhiều bước cần theo dõi trạng thái: duyệt đơn, xử lý dữ liệu nhiều pha, luồng nghiệp vụ dài hơn 15 phút</td></tr>
<tr><td><strong>Amazon API Gateway</strong></td><td><strong>Cổng API</strong> — nhận request HTTP, xác thực, giới hạn tần suất, rồi chuyển tới backend</td><td>Phơi Lambda hoặc dịch vụ trong VPC ra thành REST API hoặc WebSocket API</td></tr>
</tbody></table></div>

<h2>SQS — những chi tiết đề thi hỏi</h2>
<ul>
<li><strong>Standard queue</strong> — thông lượng gần như không giới hạn, nhưng tin nhắn có thể tới <em>không theo thứ tự</em> và có thể bị <em>lặp</em>. Ứng dụng phải chịu được điều đó.</li>
<li><strong>FIFO queue</strong> — đúng thứ tự và xử lý đúng một lần, nhưng thông lượng giới hạn hơn.</li>
<li><strong>Dead-letter queue</strong> — tin nhắn xử lý thất bại nhiều lần được đẩy sang một hàng đợi riêng để điều tra, thay vì làm tắc hàng đợi chính.</li>
<li>SQS thường kết hợp với Auto Scaling: số tin nhắn trong hàng đợi làm metric để quyết định scale.</li>
</ul>

<div class="note trap"><span class="nt">Phân biệt SQS và SNS</span>
<p>Câu hỏi quyết định: <strong>một tin nhắn cần tới mấy nơi?</strong></p>
<ul>
<li>Một nơi xử lý, và được xử lý <em>một lần</em> → <strong>SQS</strong>.</li>
<li>Nhiều nơi cùng nhận <em>cùng một</em> tin nhắn → <strong>SNS</strong>.</li>
<li>Cần cả hai — nhiều hệ thống nhận, và mỗi hệ thống có hàng đợi riêng để xử lý theo tốc độ của mình → mô hình <strong>fan-out</strong>: SNS phát tới nhiều SQS.</li>
</ul></div>
`
},
{
id:'m9-5', title:'Dịch vụ phân tích dữ liệu', sub:'Athena, Glue, Kinesis, QuickSight, EMR, OpenSearch', mins:9,
body:`
<p class="lead">Nhóm này biến dữ liệu thô thành câu trả lời. Ở mức Practitioner bạn chỉ cần biết mỗi dịch vụ làm gì và nhận ra nó qua từ khoá trong đề.</p>

<div class="tw"><table class="t">
<thead><tr><th>Dịch vụ</th><th>Làm gì</th><th>Nhận ra qua từ khoá</th></tr></thead>
<tbody>
<tr><td><strong>Amazon Athena</strong></td><td>Chạy truy vấn <strong>SQL trực tiếp trên dữ liệu trong S3</strong>, không cần nạp vào database nào. Serverless, trả tiền theo lượng dữ liệu quét</td><td>"truy vấn SQL trên file trong S3", "không muốn dựng hạ tầng", "ad-hoc query"</td></tr>
<tr><td><strong>AWS Glue</strong></td><td>Dịch vụ <strong>ETL</strong> serverless: trích xuất, biến đổi, nạp dữ liệu. Có <strong>Data Catalog</strong> làm từ điển metadata cho data lake, và crawler tự phát hiện schema</td><td>"ETL", "chuẩn bị dữ liệu", "catalog", "khám phá schema"</td></tr>
<tr><td><strong>Amazon Kinesis</strong></td><td>Thu nhận và xử lý dữ liệu <strong>streaming thời gian thực</strong>. <em>Data Streams</em> để xử lý tuỳ biến; <em>Data Firehose</em> để nạp thẳng vào S3, Redshift, OpenSearch</td><td>"thời gian thực", "streaming", "clickstream", "log liên tục", "dữ liệu IoT chảy vào"</td></tr>
<tr><td><strong>Amazon QuickSight</strong></td><td>Công cụ <strong>BI</strong> và dashboard trực quan, chia sẻ báo cáo cho người dùng nghiệp vụ</td><td>"dashboard cho lãnh đạo", "báo cáo trực quan", "business intelligence"</td></tr>
<tr><td><strong>Amazon EMR</strong></td><td>Chạy các framework big data mã nguồn mở được quản lý: Apache <strong>Spark</strong>, Hadoop, Hive, Presto</td><td>"Spark", "Hadoop", "cụm xử lý big data"</td></tr>
<tr><td><strong>Amazon OpenSearch Service</strong></td><td>Tìm kiếm và phân tích log, có Dashboards để trực quan hoá</td><td>"tìm kiếm toàn văn", "phân tích log tập trung", "Elasticsearch"</td></tr>
<tr><td><strong>AWS Lake Formation</strong></td><td>Dựng và phân quyền <strong>data lake</strong> trên S3 ở một chỗ</td><td>"data lake", "phân quyền dữ liệu theo cột và theo dòng"</td></tr>
<tr><td><strong>Amazon MSK</strong></td><td>Apache <strong>Kafka</strong> được quản lý</td><td>"Kafka"</td></tr>
<tr><td><strong>AWS Data Exchange</strong></td><td>Chợ để tìm, mua và dùng tập dữ liệu của bên thứ ba</td><td>"mua dữ liệu từ bên ngoài"</td></tr>
</tbody></table></div>

<div class="note tip"><span class="nt">Cặp hay bị lẫn nhất</span>
<p><strong>Athena so với Redshift</strong>: Athena truy vấn <em>trực tiếp file trong S3</em>, không cần nạp trước, trả tiền theo lần quét — phù hợp truy vấn không thường xuyên. Redshift là <em>kho dữ liệu</em> bạn nạp dữ liệu vào, có cụm chạy liên tục — phù hợp báo cáo thường xuyên trên khối lượng rất lớn. Đề nhấn "không muốn hạ tầng, truy vấn thỉnh thoảng" → Athena; nhấn "kho dữ liệu doanh nghiệp, báo cáo hằng ngày" → Redshift.</p>
<p><strong>Kinesis so với SQS</strong>: SQS là hàng đợi, tin nhắn bị xoá sau khi xử lý. Kinesis là luồng, dữ liệu giữ lại một khoảng thời gian và <em>nhiều consumer đọc được cùng một dữ liệu</em>. Đề nhấn "nhiều hệ thống cùng phân tích một luồng dữ liệu thời gian thực" → Kinesis.</p></div>
`
},
{
id:'m9-6', title:'Dịch vụ AI và máy học', sub:'SageMaker, Bedrock, và nhóm AI dùng sẵn', mins:8,
body:`
<p class="lead">CLF-C02 hỏi nhóm này ở mức nhận diện: dịch vụ nào làm việc gì. Cách nhớ hiệu quả là chia thành ba tầng theo mức độ bạn phải tự làm.</p>

<h2>Tầng 1 — Nền tảng để tự xây mô hình</h2>
<div class="kv">
  <div><b>Amazon SageMaker</b><span>Nền tảng đầy đủ để <strong>chuẩn bị dữ liệu, huấn luyện, tinh chỉnh và triển khai</strong> mô hình máy học của riêng bạn. Chọn khi bài toán đặc thù, không có dịch vụ sẵn nào giải được</span></div>
</div>

<h2>Tầng 2 — Generative AI</h2>
<div class="kv">
  <div><b>Amazon Bedrock</b><span>Truy cập các <strong>foundation model</strong> qua API — của Anthropic, Meta, Mistral, Amazon và các hãng khác. Tuỳ biến bằng dữ liệu của bạn mà không cần huấn luyện từ đầu, và dữ liệu không rời khỏi môi trường của bạn</span></div>
  <div><b>Amazon Q</b><span>Trợ lý AI cho doanh nghiệp. <em>Q Developer</em> hỗ trợ viết và rà soát code; <em>Q Business</em> trả lời câu hỏi dựa trên tài liệu nội bộ của công ty</span></div>
</div>

<h2>Tầng 3 — AI dùng sẵn, gọi API là xong</h2>
<div class="tw"><table class="t">
<thead><tr><th>Dịch vụ</th><th>Việc nó làm</th></tr></thead>
<tbody>
<tr><td><strong>Amazon Rekognition</strong></td><td>Phân tích <strong>ảnh và video</strong>: nhận diện vật thể, khuôn mặt, văn bản trong ảnh, nội dung không phù hợp</td></tr>
<tr><td><strong>Amazon Textract</strong></td><td><strong>Trích xuất văn bản và bảng</strong> từ tài liệu scan, hoá đơn, biểu mẫu</td></tr>
<tr><td><strong>Amazon Comprehend</strong></td><td><strong>Xử lý ngôn ngữ tự nhiên</strong>: phân tích cảm xúc, trích thực thể, phân loại chủ đề</td></tr>
<tr><td><strong>Amazon Transcribe</strong></td><td><strong>Giọng nói sang văn bản</strong></td></tr>
<tr><td><strong>Amazon Polly</strong></td><td><strong>Văn bản sang giọng nói</strong></td></tr>
<tr><td><strong>Amazon Translate</strong></td><td><strong>Dịch</strong> giữa các ngôn ngữ</td></tr>
<tr><td><strong>Amazon Lex</strong></td><td>Xây <strong>chatbot</strong> hội thoại — cùng công nghệ với Alexa</td></tr>
<tr><td><strong>Amazon Kendra</strong></td><td><strong>Tìm kiếm thông minh</strong> trong tài liệu nội bộ, trả lời bằng câu trả lời chứ không chỉ danh sách link</td></tr>
<tr><td><strong>Amazon Personalize</strong></td><td><strong>Gợi ý</strong> sản phẩm và nội dung cho từng người dùng</td></tr>
<tr><td><strong>Amazon Fraud Detector</strong></td><td><strong>Phát hiện gian lận</strong> trong giao dịch và tài khoản</td></tr>
<tr><td><strong>Amazon Forecast</strong></td><td><strong>Dự báo</strong> chuỗi thời gian: nhu cầu, tồn kho, doanh thu</td></tr>
</tbody></table></div>

<div class="note tip"><span class="nt">Cách nhớ bằng tên</span>
<p>Phần lớn tên dịch vụ đã nói lên chức năng nếu dịch sang tiếng Việt: <em>Recognition</em> → nhận diện ảnh; <em>Transcribe</em> → chép lại lời nói; <em>Translate</em> → dịch; <em>Comprehend</em> → hiểu văn bản; <em>Textract</em> → rút chữ từ tài liệu; <em>Forecast</em> → dự báo; <em>Personalize</em> → cá nhân hoá. Hai cái cần nhớ riêng: <strong>Polly</strong> là đọc thành tiếng, và <strong>Lex</strong> là chatbot.</p></div>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Câu hỏi: "Cần trích xuất dữ liệu từ hàng nghìn hoá đơn scan" → <strong>Textract</strong>, không phải Rekognition. Rekognition đọc được chữ trong ảnh nhưng không hiểu cấu trúc biểu mẫu và bảng. Textract được làm riêng cho tài liệu.</p></div>
`
},
{
id:'m9-7', title:'Công cụ cho nhà phát triển', sub:'Nhóm Code, X-Ray, Amplify, Cloud9', mins:6,
body:`
<p class="lead">Nhóm này hỗ trợ vòng đời phát triển và triển khai. Đề thi hỏi ở mức nhận biết tên và chức năng.</p>

<div class="tw"><table class="t">
<thead><tr><th>Dịch vụ</th><th>Việc nó làm</th></tr></thead>
<tbody>
<tr><td><strong>AWS CodeCommit</strong></td><td>Lưu trữ mã nguồn Git riêng tư</td></tr>
<tr><td><strong>AWS CodeBuild</strong></td><td>Biên dịch, chạy test, tạo artifact</td></tr>
<tr><td><strong>AWS CodeDeploy</strong></td><td>Triển khai ứng dụng lên EC2, Lambda, ECS; hỗ trợ blue/green và canary</td></tr>
<tr><td><strong>AWS CodePipeline</strong></td><td>Nối các bước trên thành một <strong>đường ống CI/CD</strong> tự động</td></tr>
<tr><td><strong>AWS CodeArtifact</strong></td><td>Lưu trữ và chia sẻ thư viện, package nội bộ</td></tr>
<tr><td><strong>AWS X-Ray</strong></td><td><strong>Truy vết phân tán</strong> — theo một request đi qua nhiều dịch vụ để tìm bước nào chậm hoặc lỗi</td></tr>
<tr><td><strong>AWS Amplify</strong></td><td>Nền tảng xây dựng và lưu trữ ứng dụng web và mobile full-stack, kèm xác thực và API</td></tr>
<tr><td><strong>AWS Cloud9</strong></td><td>Môi trường phát triển (IDE) chạy trong trình duyệt</td></tr>
<tr><td><strong>AWS AppSync</strong></td><td>API GraphQL được quản lý, có đồng bộ dữ liệu thời gian thực</td></tr>
<tr><td><strong>AWS CDK</strong></td><td>Định nghĩa hạ tầng bằng <strong>ngôn ngữ lập trình</strong> (TypeScript, Python, Java) rồi sinh ra template CloudFormation</td></tr>
<tr><td><strong>AWS SAM</strong></td><td>Khung làm việc để xây và test ứng dụng serverless ở máy cục bộ</td></tr>
</tbody></table></div>

<div class="note tip"><span class="nt">Ba điểm dễ hỏi</span>
<ul>
<li>Cần <strong>tìm nguyên nhân chậm</strong> trong hệ thống microservice → <strong>X-Ray</strong>, không phải CloudWatch. CloudWatch cho bạn biết <em>có</em> chậm; X-Ray cho biết chậm <em>ở bước nào</em>.</li>
<li>Cần <strong>triển khai không gián đoạn</strong>, có thể rollback nhanh → <strong>CodeDeploy</strong> với blue/green.</li>
<li>Cần <strong>viết hạ tầng bằng code của lập trình viên</strong> thay vì YAML → <strong>CDK</strong>.</li>
</ul></div>
`
}
]);

/* ===== Module 10 — Chi phí, giá & hỗ trợ ===== */
AWSX.addLessons('m10', [
{
id:'m10-1', title:'Kinh tế học của cloud', sub:'CapEx, OpEx, TCO và bài toán dự báo', mins:8,
body:`
<p class="lead">Module 01 đã giới thiệu CapEx và OpEx. Ở đây ta xem chúng ảnh hưởng tới quyết định như thế nào, vì đây là nền của cả miền 4.</p>

<h2>Hai loại chi phí, nhắc lại</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>Data center của bạn</th><th>Hạ tầng cloud</th></tr></thead>
<tbody>
<tr><td><strong>Chi phí ban đầu</strong></td><td>Từ lớn đến rất lớn</td><td><strong>Không phải đầu tư</strong> cho khoản chi phí ban đầu</td></tr>
<tr><td><strong>Rủi ro công suất</strong></td><td>Tiềm ẩn vấn đề công suất chưa tận dụng <em>và</em> nhu cầu chưa được đáp ứng</td><td>Trả phí theo tài nguyên bạn sử dụng (OpEx)</td></tr>
<tr><td><strong>Thời gian chuẩn bị</strong></td><td>Gia tăng thời gian cần chuẩn bị và thêm các khoản đầu tư khác</td><td>Có khả năng co giãn tài nguyên theo nhu cầu gần như ngay lập tức</td></tr>
<tr><td><strong>Chi phí hằng tháng</strong></td><td>Tương ứng với <strong>mức dự trù</strong> hạ tầng cần thiết</td><td>Tương ứng với <strong>nhu cầu thực</strong> của người dùng</td></tr>
</tbody></table></div>

<h2>Tổng chi phí sở hữu — TCO</h2>
<p>So sánh cloud với on-premise chỉ bằng giá máy chủ là so sánh sai. TCO của một data đòi hỏi tính cả những khoản mà nhiều người quên:</p>
<ul>
<li>Phần cứng và chi phí thay thế theo chu kỳ 3–5 năm.</li>
<li>Không gian, điện, làm mát, UPS, máy phát.</li>
<li>Đường truyền và thiết bị mạng.</li>
<li>Giấy phép phần mềm và hợp đồng bảo hành.</li>
<li><strong>Nhân sự vận hành</strong> — thường là khoản lớn nhất và hay bị bỏ qua.</li>
<li>Chi phí của thời gian ngừng hoạt động và chi phí cơ hội của việc đi chậm.</li>
</ul>

<div class="note why"><span class="nt">Cloud không luôn rẻ hơn</span>
<p>Một tải chạy đều 24/7 ở mức cao, trên hạ tầng đã khấu hao xong, có thể rẻ hơn nếu giữ ở on-premise. Lợi thế của cloud mạnh nhất ở ba tình huống: tải <strong>biến động</strong>, hệ thống <strong>mới chưa biết quy mô</strong>, và tổ chức muốn <strong>đi nhanh</strong>. Đề thi không hỏi bạn khẳng định cloud luôn rẻ hơn — nó hỏi bạn hiểu <em>khi nào</em> rẻ hơn và <em>vì sao</em>.</p></div>
`
},
{
id:'m10-2', title:'Nguyên tắc tính giá và Free Tier', sub:'Ba yếu tố quyết định hoá đơn, và những gì miễn phí', mins:8,
body:`
<p class="lead">Hoá đơn AWS trông phức tạp nhưng chỉ dựa trên ba yếu tố. Biết ba yếu tố đó là đọc được mọi dòng hoá đơn và trả lời được phần lớn câu hỏi về chi phí.</p>

<h2>Ba yếu tố tính giá</h2>
<div class="kv">
  <div><b>Compute</b><span>Thời gian tài nguyên tính toán chạy — theo giây hoặc theo giờ, tuỳ dịch vụ</span></div>
  <div><b>Storage</b><span>Dung lượng dữ liệu lưu trữ — theo GB mỗi tháng</span></div>
  <div><b>Data transfer</b><span>Lượng dữ liệu truyền. Quy tắc nền: <strong>dữ liệu vào thường miễn phí, dữ liệu ra khỏi AWS thì có phí</strong></span></div>
</div>

<h2>Quy tắc truyền dữ liệu — hay bị hỏi</h2>
<div class="tw"><table class="t">
<thead><tr><th>Hướng truyền</th><th>Phí</th></tr></thead>
<tbody>
<tr><td>Internet <strong>vào</strong> AWS (inbound)</td><td><strong>Miễn phí</strong></td></tr>
<tr><td>AWS <strong>ra</strong> Internet (outbound)</td><td><strong>Có phí</strong>, theo GB</td></tr>
<tr><td>Giữa hai AZ trong cùng Region</td><td>Có phí, mức thấp</td></tr>
<tr><td>Giữa hai Region</td><td>Có phí</td></tr>
<tr><td>Trong cùng một AZ, qua private IP</td><td>Thường miễn phí</td></tr>
</tbody></table></div>
<div class="note tip"><span class="nt">Hệ quả thiết kế</span>
<p>Đây là lý do CloudFront tiết kiệm tiền: nội dung được cache ở edge nên không phải lấy lại từ origin mỗi lần, và giá truyền dữ liệu ra từ CloudFront thấp hơn từ S3 hoặc EC2 trực tiếp. Cũng là lý do nên dùng <strong>VPC Gateway Endpoint cho S3</strong> thay vì cho traffic đi qua NAT Gateway.</p></div>

<h2>Những dịch vụ không mất phí</h2>
<ul>
<li><strong>IAM</strong>, <strong>VPC</strong> (bản thân VPC, subnet, route table, Security Group, NACL), <strong>Auto Scaling</strong>, <strong>CloudFormation</strong>, <strong>Elastic Beanstalk</strong>, <strong>AWS Organizations</strong>, <strong>Cost Explorer</strong>, <strong>AWS Artifact</strong>, <strong>Health Dashboard</strong>.</li>
<li>Bạn vẫn trả tiền cho <em>tài nguyên</em> mà các dịch vụ đó tạo ra hoặc dùng. CloudFormation miễn phí nhưng EC2 mà nó dựng thì có phí.</li>
</ul>

<h2>AWS Free Tier — ba loại</h2>
<div class="tw"><table class="t">
<thead><tr><th>Loại</th><th>Nghĩa</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td><strong>Always Free</strong></td><td>Miễn phí mãi mãi, không giới hạn thời gian</td><td>1 triệu lượt gọi Lambda mỗi tháng; 25 GB DynamoDB; 10 custom metric của CloudWatch</td></tr>
<tr><td><strong>12 Months Free</strong></td><td>Miễn phí trong 12 tháng đầu kể từ khi tạo account</td><td>750 giờ EC2 <span class="mono">t2.micro</span> hoặc <span class="mono">t3.micro</span> mỗi tháng; 5 GB S3 Standard; 750 giờ RDS</td></tr>
<tr><td><strong>Trials</strong></td><td>Dùng thử ngắn hạn cho một dịch vụ cụ thể</td><td>Một số dịch vụ AI, Inspector, GuardDuty trong 30 ngày</td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Cảnh báo thực tế</span>
<p>Free Tier <strong>không chặn chi tiêu</strong>. Vượt quá hạn mức là bị tính phí bình thường, và hoá đơn lớn nhất của người mới học thường đến từ ba thứ: NAT Gateway để quên, Elastic IP không gắn vào gì, và RDS instance lớn hơn mức free. Hãy lập <strong>Budget</strong> ngay sau khi tạo account.</p></div>
`
},
{
id:'m10-3', title:'Cost Explorer, Budgets và tag', sub:'Nhìn thấy chi phí, rồi kiểm soát nó', mins:9,
body:`
<p class="lead">Ba công cụ này tạo thành một quy trình: <strong>tag</strong> để biết tiền đi về đâu, <strong>Cost Explorer</strong> để nhìn, <strong>Budgets</strong> để cảnh báo và hành động.</p>

<h2>AWS Cost Explorer</h2>
<p>Giao diện người dùng cuối để tìm kiếm và khám phá thông tin về AWS cost. Bốn nhóm khả năng:</p>
<div class="kv">
  <div><b>Filter &amp; Group by</b><span>Chia nhỏ chi phí theo từng dịch vụ, theo tag, theo account, theo Region, theo loại hình sử dụng</span></div>
  <div><b>Set time range</b><span>Xem thông tin theo nhiều chiều thời gian khác nhau: theo tháng, theo ngày, theo giờ. Có dữ liệu lịch sử tới 12 tháng</span></div>
  <div><b>Predict</b><span>Cung cấp dự đoán chi phí trong thời gian tới dựa theo tình hình tiêu dùng hiện tại</span></div>
  <div><b>Suggest</b><span>Đưa ra các gợi ý để tối ưu chi phí, ví dụ khuyến nghị mua Reserved Instance hoặc Savings Plans</span></div>
</div>
<p>Cost Explorer miễn phí qua Console, và kết nối được qua API.</p>

<h2>AWS Resource Tags</h2>
<p>Tag là <strong>metadata</strong> được gắn cho AWS resource, gồm một cặp <strong>name và value</strong> do bạn tự định nghĩa.</p>
<ul>
<li>Dùng để chia tách theo: <strong>Department</strong>, <strong>Environment</strong>, <strong>Project</strong>, chủ sở hữu, trung tâm chi phí.</li>
<li>Quy trình: bật <strong>Active tags</strong> (cost allocation tags) → tag trở thành <strong>Cost Group</strong> → xuất hiện trong <strong>Cost report</strong>.</li>
<li>Tích hợp trực tiếp với Cost Explorer để nhóm và lọc.</li>
</ul>
<div class="note tip"><span class="nt">Vì sao tag quan trọng hơn người ta tưởng</span>
<p>Không có tag, hoá đơn chỉ cho bạn biết "EC2 tốn 12.000 USD". Có tag, bạn biết "7.000 USD của dự án A, 4.000 của dự án B, 1.000 không ai nhận" — và chính 1.000 USD cuối cùng đó thường là tài nguyên bị bỏ quên. Hãy đặt chính sách bắt buộc tag từ đầu, vì gắn tag ngược lại cho hàng nghìn tài nguyên là việc rất tốn công. Dùng <strong>SCP</strong> hoặc <strong>AWS Config</strong> để bắt buộc.</p></div>

<h2>AWS Budgets</h2>
<p>Budgets tận dụng dữ liệu từ Cost Explorer để lập kế hoạch và theo dõi:</p>
<ul>
<li><strong>Chi phí (cost)</strong> cho mỗi dịch vụ.</li>
<li><strong>Mức sử dụng (usage)</strong> dịch vụ — ví dụ số giờ EC2.</li>
<li>Kể cả <strong>độ phủ và mức sử dụng</strong> của Reserved Instance và Savings Plans.</li>
</ul>
<p>Quy trình ba bước: <strong>Create Budget → Setup Alert → Response by Action</strong>.</p>
<div class="note warn"><span class="nt">Điểm mạnh nhất: Budget Action</span>
<p>Budgets không chỉ gửi email. Nó <strong>thực thi hành động</strong> khi vượt ngưỡng: gắn một IAM policy chặn quyền tạo tài nguyên mới, dừng EC2 instance, hoặc dừng RDS instance. Đây là cách duy nhất để thực sự <em>chặn</em> chi tiêu vượt mức, thay vì chỉ biết về nó.</p>
<p>Cảnh báo theo mức dự kiến (forecasted) hữu ích hơn cảnh báo theo mức thực tế, vì nó cho bạn thời gian xử lý trước khi tiền đã mất.</p></div>

<h2>Cost and Usage Report (CUR)</h2>
<p>Báo cáo chi tiết nhất mà AWS cung cấp — từng dòng cho từng tài nguyên, từng giờ. Xuất vào S3 và thường phân tích bằng Athena hoặc QuickSight. Dùng khi Cost Explorer không đủ chi tiết, ví dụ khi cần chia lại chi phí cho hàng trăm đội.</p>
`
},
{
id:'m10-4', title:'Công cụ lập kế hoạch chi phí', sub:'Pricing Calculator, Compute Optimizer, Marketplace', mins:7,
body:`
<p class="lead">Cost Explorer cho bạn biết đã tiêu gì. Nhóm công cụ này giúp bạn biết <em>sẽ</em> tiêu gì, và tiêu ít hơn bằng cách nào.</p>

<h2>AWS Pricing Calculator</h2>
<p>Cho phép phân tích sâu về chi phí sử dụng của nhiều dịch vụ AWS khác nhau khi thực thi công việc trên cloud. Bạn khai cấu hình mong muốn và nhận ra ước tính chi phí hằng tháng, có thể lưu và chia sẻ bằng đường dẫn.</p>
<p>Dùng cho: lập ngân sách trước khi triển khai, so sánh hai phương án kiến trúc, làm business case cho lãnh đạo.</p>

<h2>Những công cụ đã bị thay thế</h2>
<p>Slide của khoá học nhắc tới hai công cụ hiện không còn dùng — biết để không bị lẫn nếu gặp trong tài liệu cũ:</p>
<div class="tw"><table class="t">
<thead><tr><th>Công cụ</th><th>Từng làm gì</th><th>Hiện nay</th></tr></thead>
<tbody>
<tr><td><strong>TCO Calculator</strong></td><td>Cho một tổ chức xác định thứ gì có thể được giảm thiểu bằng cách tận dụng Cloud</td><td>Đã bị gộp vào Pricing Calculator và Migration Evaluator</td></tr>
<tr><td><strong>Simple Monthly Calculator</strong></td><td>Cho một tổ chức tính toán chi phí của quá trình chạy độc lập trên hạ tầng AWS</td><td>Đã bị thay bằng Pricing Calculator</td></tr>
<tr><td><strong>Migration Hub</strong></td><td>Cung cấp gợi ý, đề xuất và business case cho việc chuyển công việc lên cloud</td><td>Vẫn còn, nay tập trung vào theo dõi tiến độ di chuyển. Phần đánh giá chi phí thuộc <strong>Migration Evaluator</strong></td></tr>
</tbody></table></div>

<h2>AWS Compute Optimizer</h2>
<p>Phân tích dữ liệu sử dụng thực tế từ CloudWatch rồi khuyến nghị <strong>right-sizing</strong>: instance nào nên hạ cấp, nên đổi họ, nên chuyển sang Graviton. Khuyến nghị đi kèm mức tiết kiệm dự kiến và mức rủi ro hiệu năng.</p>
<div class="note tip"><span class="nt">Ba công cụ tối ưu — phân biệt</span>
<ul>
<li><strong>Trusted Advisor</strong> — quét theo <em>năm hạng mục best practice</em>, trong đó có cost optimization. Phạm vi rộng.</li>
<li><strong>Compute Optimizer</strong> — chỉ tập trung vào <em>kích cỡ tài nguyên compute</em>, dựa trên dữ liệu sử dụng thật. Sâu nhưng hẹp.</li>
<li><strong>Cost Explorer Recommendations</strong> — khuyến nghị mua <em>Reserved Instance và Savings Plans</em>.</li>
</ul></div>

<h2>AWS Marketplace</h2>
<p>Chợ phần mềm của bên thứ ba đã đóng gói sẵn để chạy trên AWS: AMI, container image, SaaS, mô hình học máy. Hai lợi ích về chi phí:</p>
<ul>
<li>Chi phí phần mềm xuất hiện <strong>trên cùng hoá đơn AWS</strong>, không phải quy trình mua sắm riêng.</li>
<li>Thường có tuỳ chọn <strong>trả theo giờ</strong>, nên thử nghiệm không cần mua giấy phép dài hạn.</li>
</ul>
`
},
{
id:'m10-5', title:'AWS Organizations và thanh toán hợp nhất', sub:'Quản lý nhiều account và tiết kiệm theo khối lượng', mins:8,
body:`
<p class="lead">Khi một tổ chức có nhiều AWS account, Organizations là nơi quản lý tất cả — và nó mang lại lợi ích về chi phí mà một account đơn lẻ không có.</p>

<h2>Ba việc Organizations làm</h2>
<ul>
<li>Cho phép organization <strong>quản lý nhiều account khác nhau</strong> nằm dưới quyền một account đơn lẻ, gọi là <em>management account</em>.</li>
<li>Cho organization khả năng tận dụng việc <strong>hợp nhất thanh toán</strong> cho tất cả AWS account.</li>
<li>Cho phép organization <strong>tập trung hoá logging</strong> và <strong>tiêu chuẩn hoá việc phân quyền</strong> các account.</li>
</ul>

<h2>Consolidated Billing — hai lợi ích tài chính</h2>
<div class="tw"><table class="t">
<thead><tr><th>Lợi ích</th><th>Cách hoạt động</th></tr></thead>
<tbody>
<tr><td><strong>Một hoá đơn duy nhất</strong></td><td>Tất cả account trong tổ chức xuất chung một hoá đơn, nhưng vẫn xem được chi tiết theo từng account. Việc quản trị tài chính đơn giản hơn nhiều</td></tr>
<tr><td><strong>Giảm giá theo khối lượng</strong><br><span class="mono">volume discount</span></td><td>Lượng sử dụng của <strong>tất cả</strong> account được <strong>cộng dồn</strong> khi tính bậc giá. Ví dụ S3 có giá bậc thang — ba account mỗi account dùng 100 TB sẽ được tính như một khách hàng dùng 300 TB, nên đạt bậc giá thấp hơn</td></tr>
</tbody></table></div>
<div class="note tip"><span class="nt">Lợi ích thứ ba hay bị bỏ qua</span>
<p>Reserved Instance và Savings Plans mua ở một account có thể được <strong>chia sẻ sang các account khác</strong> trong cùng tổ chức. Nghĩa là một account tắt instance thì phần cam kết chưa dùng vẫn được account khác hấp thụ — tỉ lệ sử dụng cam kết cao hơn, không bị lãng phí.</p></div>

<h2>Cấu trúc của một Organization</h2>
<div class="kv">
  <div><b>Management account</b><span>Account gốc, thanh toán cho cả tổ chức, tạo và mời account khác. <strong>Không bị SCP áp dụng</strong>, nên nên giữ account này sạch, không chạy workload</span></div>
  <div><b>Member accounts</b><span>Các account thành viên. Bị SCP ràng buộc</span></div>
  <div><b>Organizational Unit (OU)</b><span>Nhóm account theo cây phân cấp, ví dụ OU Production và OU Development. SCP gắn vào OU sẽ áp dụng cho mọi account bên trong</span></div>
  <div><b>SCP</b><span><strong>Service Control Policy</strong> — đặt trần quyền tối đa. Nó <em>không cấp quyền</em>, chỉ giới hạn. Áp dụng được cả cho root user của account thành viên</span></div>
</div>

<h2>AWS Control Tower</h2>
<p>Đứng trên Organizations: tự động dựng một môi trường nhiều account theo thực hành tốt — gọi là <strong>landing zone</strong> — với log tập trung, các <em>guardrail</em> bảo mật bật sẵn, và một <em>account factory</em> để tạo account mới theo khuôn mẫu. Dùng khi tổ chức bắt đầu có nhiều account và muốn chuẩn hoá từ đầu.</p>

<div class="note trap"><span class="nt">Mẹo đọc đề</span>
<p>Từ khoá <strong>"một hoá đơn cho nhiều account", "giảm giá theo khối lượng"</strong> → Consolidated Billing của Organizations. Từ khoá <strong>"ngăn account thành viên dùng một Region hoặc một dịch vụ cụ thể"</strong> → <strong>SCP</strong>. Từ khoá <strong>"dựng nhanh môi trường nhiều account theo best practice"</strong> → <strong>Control Tower</strong>.</p></div>
`
},
{
id:'m10-6', title:'Bốn gói AWS Support', sub:'So sánh và thời gian phản hồi — nhóm câu hỏi dễ ăn điểm', mins:9,
body:`
<p class="lead">Đây là nhóm câu hỏi thẳng nhất của cả bài thi: chỉ cần nhớ đúng gói nào có gì. Mỗi gói Support khác nhau ở bốn chiều: phương thức giao tiếp, thời gian phản hồi, chi phí, và loại hướng dẫn được cung cấp.</p>

<h2>Bốn gói</h2>
<div class="tw"><table class="t">
<thead><tr><th>Gói</th><th>Giá từ</th><th>Có gì</th></tr></thead>
<tbody>
<tr><td><strong>Basic</strong></td><td class="mono">0 USD</td><td>Cung cấp cho <strong>tất cả</strong> AWS account. Tài liệu, forum, whitepaper 24/7. Health Dashboard. Một phần Trusted Advisor. Không tính phí hằng tháng. Phù hợp cá nhân và công ty nhỏ</td></tr>
<tr><td><strong>Developer</strong></td><td>29 USD/tháng</td><td>Toàn bộ tính năng của Basic. Gửi <strong>email</strong> tới kỹ sư AWS (business hours). <strong>Giới hạn 1 contact</strong> được mở ticket</td></tr>
<tr><td><strong>Business</strong></td><td>100 USD/tháng</td><td>Toàn bộ của Developer. <strong>Toàn bộ</strong> các kiểm tra của Trusted Advisor. Hỗ trợ <strong>24/7 qua email, điện thoại và chat</strong>. <strong>Không giới hạn</strong> số lượng contact. Hỗ trợ cấu hình phần mềm của bên thứ ba. Truy cập API Support</td></tr>
<tr><td><strong>Enterprise</strong></td><td>15.000 USD/tháng</td><td>Toàn bộ của Business. Được chỉ định <strong>Technical Account Manager (TAM)</strong> riêng. Đội ngũ hướng dẫn và concierge cho vấn đề thanh toán. Đánh giá Well-Architected và hỗ trợ sự kiện quan trọng</td></tr>
</tbody></table></div>
<p>Giữa Business và Enterprise còn có <strong>Enterprise On-Ramp</strong> (từ khoảng 5.500 USD/tháng), với một nhóm TAM dùng chung và thời gian phản hồi 30 phút cho sự cố nghiêm trọng.</p>

<h2>Bảng thời gian phản hồi — nên nhớ nguyên bảng</h2>
<div class="tw"><table class="t">
<thead><tr><th>Mức độ</th><th class="mono">Developer</th><th class="mono">Business</th><th class="mono">Enterprise</th></tr></thead>
<tbody>
<tr><td>General Guidance</td><td>24 giờ làm việc</td><td>24 giờ</td><td>24 giờ</td></tr>
<tr><td>System Impaired</td><td>12 giờ làm việc</td><td>12 giờ</td><td>12 giờ</td></tr>
<tr><td>Production System Impaired</td><td class="mono">—</td><td>4 giờ</td><td>4 giờ</td></tr>
<tr><td>Production System Down</td><td class="mono">—</td><td>1 giờ</td><td>1 giờ</td></tr>
<tr><td>Business-Critical System Down</td><td class="mono">—</td><td class="mono">—</td><td>15 phút</td></tr>
</tbody></table></div>
<div class="note why"><span class="nt">Hai chi tiết quyết định đáp án</span>
<ul>
<li><strong>"Giờ làm việc" so với "giờ"</strong>. Developer tính theo <em>business hours</em> — nghĩa là 12 giờ làm việc có thể là hai ngày nếu gặp cuối tuần. Business và Enterprise tính theo giờ thật, 24/7.</li>
<li><strong>Chỉ Enterprise có mức 15 phút</strong>, và chỉ Enterprise có TAM. Nếu đề nói "cần phản hồi trong 15 phút" hoặc "cần một người AWS hiểu hệ thống của chúng tôi" → <strong>Enterprise</strong>.</li>
</ul></div>

<div class="note trap"><span class="nt">Ba câu hỏi hay gặp nhất</span>
<ul>
<li>"Cần hỗ trợ kỹ thuật qua điện thoại 24/7 với chi phí thấp nhất" → <strong>Business</strong>. Developer chỉ có email và chỉ trong giờ làm việc.</li>
<li>"Cần toàn bộ các kiểm tra của Trusted Advisor" → <strong>Business</strong> (gói thấp nhất có đủ).</li>
<li>"Cần một Technical Account Manager" → <strong>Enterprise</strong> (hoặc Enterprise On-Ramp với TAM dùng chung).</li>
</ul></div>

<h2>AWS Professional Services và Partner Network</h2>
<ul>
<li><strong>AWS Professional Services</strong> — đội tư vấn của chính AWS, làm cùng bạn trong dự án di chuyển hoặc chuyển đổi.</li>
<li><strong>AWS Partner Network (APN)</strong> — mạng đối tác. <em>Consulting Partner</em> là công ty tư vấn và triển khai; <em>Technology Partner</em> là hãng có sản phẩm chạy trên AWS. Nếu đề nói "cần đơn vị bên ngoài giúp triển khai" → APN Consulting Partner.</li>
<li><strong>AWS IQ</strong> — nền tảng kết nối nhanh với chuyên gia được AWS chứng nhận cho các việc nhỏ.</li>
</ul>
`
}
]);
