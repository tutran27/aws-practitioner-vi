/* ===== Module 03 — Khung tư duy & cách làm việc với AWS ===== */
AWSX.addLessons('m3', [
{
id:'m3-1', title:'Ba cách tương tác với AWS', sub:'Console, CLI, SDK — và khi nào dùng cái nào', mins:8,
body:`
<p class="lead">Mọi thứ bạn làm trên AWS cuối cùng đều là một lời gọi API. Console, CLI và SDK chỉ là ba lớp vỏ khác nhau bọc quanh cùng một tập API đó. Hiểu điều này giúp bạn trả lời được nhiều câu hỏi mà không cần học thuộc.</p>

<h2>Ba công cụ</h2>
<div class="tw"><table class="t">
<thead><tr><th>Công cụ</th><th>Bản chất</th><th>Mạnh ở</th><th>Yếu ở</th></tr></thead>
<tbody>
<tr><td><strong>AWS Management Console</strong></td><td>Giao diện đồ hoạ (GUI) chạy trên trình duyệt web</td><td>Khám phá dịch vụ mới, thử nghiệm, xem biểu đồ và trạng thái trực quan. Truy cập từ mọi trình duyệt</td><td>Chậm khi phải làm việc lặp lại, không thể phiên bản hoá, dễ sai do thao tác tay</td></tr>
<tr><td><strong>AWS CLI</strong></td><td>Chương trình dòng lệnh gọi trực tiếp vào API công khai của các dịch vụ</td><td>Tốc độ nhanh hơn Console; tự động hoá bằng script nên tiết kiệm thời gian; chạy trên bất kỳ thiết bị nào có dòng lệnh</td><td>Phải nhớ cú pháp, không trực quan khi mới học</td></tr>
<tr><td><strong>AWS SDK</strong></td><td>Bộ thư viện cho từng ngôn ngữ lập trình, nhúng vào ứng dụng</td><td>Tích hợp AWS vào logic ứng dụng; tự động hoá các task <em>bên trong</em> ứng dụng tuỳ biến; xử lý sẵn việc ký request và retry</td><td>Cần biết lập trình</td></tr>
</tbody></table></div>

<p>SDK có cho các ngôn ngữ phổ biến: Java, .NET, Node.js, Python, PHP, Ruby, Go, C++, JavaScript cho trình duyệt.</p>

<div class="note tip"><span class="nt">Nguyên tắc rút ra</span>
<ul>
<li>Việc làm <strong>một lần</strong> và cần nhìn thấy kết quả → Console.</li>
<li>Việc <strong>lặp lại</strong> theo lịch hoặc theo lô → CLI với script.</li>
<li>Việc nằm <strong>trong ứng dụng</strong> của bạn → SDK.</li>
<li>Việc dựng <strong>toàn bộ hạ tầng</strong> và cần tái tạo được → CloudFormation (bài kế tiếp).</li>
</ul>
<p>Toàn bộ tính năng và dịch vụ đều có thể thực thi qua cả ba phương pháp này.</p></div>

<h2>Cách xác thực khi dùng CLI và SDK</h2>
<p>Console đăng nhập bằng username và password. CLI và SDK thì không — chúng dùng <strong>access key</strong> gồm hai phần:</p>
<div class="kv">
  <div><b>Access Key ID</b><span>Chuỗi công khai, dạng <code>AKIA…</code>, có thể coi như tên đăng nhập</span></div>
  <div><b>Secret Access Key</b><span>Chuỗi bí mật, chỉ hiện <strong>đúng một lần</strong> lúc tạo. Mất là phải tạo cặp mới, không xem lại được</span></div>
</div>
<p>Cấu hình bằng <code>aws configure</code>, lưu vào <code>~/.aws/credentials</code>. Mỗi IAM user có tối đa hai cặp access key cùng lúc — chủ ý để bạn xoay key mà không gián đoạn dịch vụ: tạo key mới, chuyển ứng dụng sang, rồi mới xoá key cũ.</p>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Đừng bao giờ gắn access key cứng vào code của ứng dụng chạy trên EC2 hay Lambda. Cách đúng là <strong>gán IAM Role</strong> cho tài nguyên đó; AWS sẽ tự cấp credential tạm thời và tự xoay. Đây là một trong những câu hỏi bảo mật hay gặp nhất của CLF-C02.</p></div>

<h2>AWS CloudShell</h2>
<p>CloudShell là một shell Linux chạy ngay trong Console, đã cài sẵn AWS CLI và đã được xác thực bằng chính danh tính bạn đang đăng nhập. Không cần cài gì, không cần access key. Rất hữu ích để chạy một vài lệnh nhanh, và nó miễn phí (chỉ giới hạn dung lượng lưu trữ cá nhân).</p>
`
},
{
id:'m3-2', title:'Hạ tầng dưới dạng mã và CloudFormation', sub:'Từ vấn đề cấu hình bằng tay tới template, stack và change set', mins:10,
body:`
<p class="lead">Infrastructure as Code (IaC) là một <strong>cách tư duy</strong>, không phải một phần mềm. Nó nói rằng mọi cấu hình hạ tầng nên được viết thành mã, lưu trong hệ quản lý phiên bản, và áp dụng bằng công cụ tự động thay vì bằng tay.</p>

<h2>Vấn đề mà IaC giải</h2>
<p>Slide của khoá học minh hoạ bằng một tình huống rất thật: một bạn kỹ sư cấu hình dịch vụ bằng Console cách đây một tháng. Hôm nay cấu hình bị ai đó sửa, quyền của user mất hết, và không ai biết trạng thái đúng ban đầu là gì. Bạn đó phải "cố nhớ lại".</p>
<p>Cấu hình bằng tay sinh ra bốn loại chi phí:</p>
<ul>
<li><strong>Không tái tạo được.</strong> Không ai dựng lại được môi trường giống hệt.</li>
<li><strong>Không có lịch sử.</strong> Không biết ai đổi gì, khi nào, vì sao.</li>
<li><strong>Trôi cấu hình (drift).</strong> Môi trường dev, staging, production dần khác nhau, và lỗi chỉ xuất hiện ở production.</li>
<li><strong>Rủi ro con người.</strong> Nhiều bước lặp lại, mỗi bước là một cơ hội bấm sai.</li>
</ul>

<h2>Hai pha của IaC</h2>
<div class="tw"><table class="t">
<thead><tr><th>Initial Setup Phase</th><th>Maintaining Phase</th></tr></thead>
<tbody>
<tr><td>Chuẩn bị và cung cấp hạ tầng</td><td>Điều chỉnh hạ tầng</td></tr>
<tr><td>Cấu hình hạ tầng</td><td>Thêm và xoá server</td></tr>
<tr><td>Cài đặt phần mềm ban đầu</td><td>Cập nhật phần mềm</td></tr>
<tr><td>Cấu hình phần mềm ban đầu</td><td>Cấu hình lại phần mềm</td></tr>
</tbody></table></div>
<div class="note why"><span class="nt">Lưu ý quan trọng</span>
<p>Không có công cụ nào làm tất cả mọi thứ từ đầu đến cuối. CloudFormation rất mạnh ở pha dựng hạ tầng, nhưng việc cài và cấu hình phần mềm bên trong máy thường do công cụ khác làm (user data script, Systems Manager, Ansible…). Trong thực tế người ta kết hợp nhiều công cụ.</p></div>

<h2>AWS CloudFormation</h2>
<div class="kv">
  <div><b>Template</b><span>Một file <strong>YAML hoặc JSON</strong> mô tả các <em>logical resource</em> bạn muốn có. Logical resource gồm một NAME và một TYPE kèm các Properties</span></div>
  <div><b>Stack</b><span>Kết quả của việc áp dụng template. Stack tạo ra các <em>physical resource</em> thật từ các logical resource</span></div>
  <div><b>Quan hệ</b><span>Template thay đổi → cập nhật stack → physical resource thay đổi theo. Một template có thể định nghĩa nhiều resource</span></div>
  <div><b>Trạng thái</b><span>Stack chuyển sang <code>CREATE_COMPLETE</code> khi tất cả physical resource đã sẵn sàng</span></div>
  <div><b>Ba hành động</b><span>Create Stack · Update Stack · Delete Stack. Xoá stack sẽ xoá luôn các tài nguyên nó đã tạo</span></div>
</div>

<h2>Change Set — xem trước khi đổi</h2>
<p>Khi cần sửa hạ tầng đang chạy, quy trình an toàn là:</p>
<ol>
<li>Chỉnh sửa template.</li>
<li>Dùng CloudFormation tạo ra một <strong>change set</strong> — bản mô tả những gì <em>sẽ</em> thay đổi.</li>
<li>Kiểm tra lại change set: resource nào bị sửa, resource nào bị <strong>thay thế</strong> (replacement — tức xoá cái cũ tạo cái mới, có thể mất dữ liệu).</li>
<li>Nếu đồng ý, thực thi change set.</li>
</ol>
<div class="note tip"><span class="nt">Vì sao bước 3 quan trọng</span>
<p>Một số thuộc tính khi sửa sẽ buộc CloudFormation <em>thay thế</em> tài nguyên. Ví dụ đổi Availability Zone của một RDS instance. Change set cho bạn thấy điều đó trước khi mất dữ liệu, thay vì sau.</p></div>

<h2>Lợi ích tổng kết</h2>
<ul>
<li><strong>Đơn giản hoá quản trị hạ tầng</strong> — template là tài liệu luôn đúng, vì nó chính là thứ tạo ra hệ thống.</li>
<li><strong>Thực thi nhanh và đồng bộ</strong> — dựng ba môi trường giống nhau bằng cùng một template với tham số khác nhau.</li>
<li><strong>Dễ tra soát thay đổi</strong> — template nằm trong Git, mọi thay đổi có commit, có người review.</li>
</ul>
<div class="note trap"><span class="nt">Phân biệt với công cụ khác</span>
<p><strong>CloudFormation</strong> dùng template khai báo YAML/JSON, chỉ cho AWS, miễn phí. <strong>AWS CDK</strong> cho bạn viết hạ tầng bằng TypeScript, Python, Java… rồi sinh ra template CloudFormation. <strong>Elastic Beanstalk</strong> không phải IaC — nó là PaaS, bạn đưa code vào và nó tự dựng hạ tầng theo khuôn mẫu sẵn.</p></div>
`
},
{
id:'m3-3', title:'AWS Well-Architected Framework', sub:'Sáu trụ cột — nội dung bắt buộc của CLF-C02', mins:10,
body:`
<p class="lead">Well-Architected Framework là bộ câu hỏi và nguyên tắc AWS đúc ra từ việc rà soát hàng chục nghìn kiến trúc khách hàng. Nó không phải sản phẩm, mà là <strong>khung đánh giá</strong>. Đề thi hỏi tên trụ cột và hỏi trụ cột nào ứng với tình huống nào.</p>

<h2>Sáu trụ cột</h2>
<div class="tw"><table class="t">
<thead><tr><th>Trụ cột</th><th>Câu hỏi trung tâm</th><th>Việc làm tiêu biểu</th></tr></thead>
<tbody>
<tr><td><strong>1. Operational Excellence</strong><br><span class="gloss">Xuất sắc trong vận hành</span></td><td>Chúng ta chạy và theo dõi hệ thống thế nào để liên tục cải thiện quy trình?</td><td>Hạ tầng dưới dạng mã, thay đổi nhỏ và thường xuyên, có thể rollback; rút kinh nghiệm sau mỗi sự cố</td></tr>
<tr><td><strong>2. Security</strong><br><span class="gloss">Bảo mật</span></td><td>Chúng ta bảo vệ dữ liệu, hệ thống và tài sản thế nào?</td><td>Quyền tối thiểu, bật truy vết, mã hoá khi lưu và khi truyền, tự động hoá phản ứng sự cố</td></tr>
<tr><td><strong>3. Reliability</strong><br><span class="gloss">Độ tin cậy</span></td><td>Hệ thống có phục hồi được sau sự cố và đáp ứng được nhu cầu tăng không?</td><td>Nhiều AZ, tự phục hồi, kiểm tra sức khoẻ, quản lý quota, có kế hoạch khôi phục</td></tr>
<tr><td><strong>4. Performance Efficiency</strong><br><span class="gloss">Hiệu năng</span></td><td>Chúng ta dùng đúng loại và đúng lượng tài nguyên chưa?</td><td>Chọn đúng instance type, dùng serverless, cache, đặt tài nguyên gần người dùng</td></tr>
<tr><td><strong>5. Cost Optimization</strong><br><span class="gloss">Tối ưu chi phí</span></td><td>Chúng ta có đang tiêu tiền vào thứ không tạo giá trị không?</td><td>Tắt tài nguyên không dùng, right-sizing, dùng Savings Plans và Spot, phân tích chi phí theo tag</td></tr>
<tr><td><strong>6. Sustainability</strong><br><span class="gloss">Phát triển bền vững</span></td><td>Chúng ta giảm tác động môi trường của khối lượng công việc thế nào?</td><td>Tăng tỷ lệ sử dụng tài nguyên, chọn Region có năng lượng sạch hơn, chọn kiến trúc hiệu quả hơn, giảm lưu trữ không cần thiết</td></tr>
</tbody></table></div>

<div class="note warn"><span class="nt">Nhớ gì nếu chỉ nhớ được một ít</span>
<p>Trụ cột <strong>Sustainability</strong> là trụ cột thứ sáu, được thêm vào năm 2021. Nhiều tài liệu cũ chỉ nói năm trụ cột. Nếu đề hỏi "có bao nhiêu trụ cột" thì đáp án là <strong>sáu</strong>.</p></div>

<h2>Cách phân biệt Reliability và Performance Efficiency</h2>
<p>Hai trụ cột này dễ lẫn vì cùng nói về hệ thống chịu tải. Khác nhau ở mục tiêu:</p>
<ul>
<li><strong>Reliability</strong> trả lời: hệ thống có <em>tiếp tục hoạt động</em> không? Trọng tâm là chịu lỗi và phục hồi.</li>
<li><strong>Performance Efficiency</strong> trả lời: hệ thống có đang <em>dùng tài nguyên hợp lý</em> không? Trọng tâm là chọn đúng công cụ với đúng kích cỡ.</li>
</ul>
<p>Một hệ thống chạy 20 instance <code>m5.24xlarge</code> cho tải chỉ cần 2 instance thì <em>rất tin cậy</em> nhưng <em>kém hiệu năng về chi phí tài nguyên</em>.</p>

<h2>AWS Well-Architected Tool</h2>
<p>Đây là dịch vụ miễn phí trong Console, cho bạn trả lời bộ câu hỏi theo từng trụ cột cho một workload cụ thể, rồi xuất ra danh sách rủi ro cao và rủi ro trung bình kèm khuyến nghị. Đừng lẫn nó với <strong>Trusted Advisor</strong>: Trusted Advisor tự động quét tài nguyên thật của bạn, còn Well-Architected Tool dựa trên câu trả lời bạn tự khai.</p>
`
},
{
id:'m3-4', title:'AWS Cloud Adoption Framework', sub:'Sáu góc nhìn khi một tổ chức chuyển lên cloud', mins:8,
body:`
<p class="lead">Well-Architected Framework nói về <em>kiến trúc hệ thống</em>. Cloud Adoption Framework (CAF) nói về <em>tổ chức</em>: những năng lực mà một doanh nghiệp cần xây để chuyển lên cloud thành công. Đây là nội dung mới của CLF-C02.</p>

<h2>Sáu góc nhìn</h2>
<p>Hai góc nhìn đầu thuộc nhóm kinh doanh, bốn góc nhìn sau thuộc nhóm kỹ thuật.</p>
<div class="tw"><table class="t">
<thead><tr><th>Góc nhìn</th><th>Ai quan tâm</th><th>Nội dung</th></tr></thead>
<tbody>
<tr><td><strong>Business</strong><br><span class="mono">Kinh doanh</span></td><td>Lãnh đạo, tài chính, chiến lược</td><td>Bảo đảm đầu tư cloud gắn với kết quả kinh doanh. Lập business case, quản lý danh mục sản phẩm, đo giá trị tạo ra</td></tr>
<tr><td><strong>People</strong><br><span class="gloss">Con người</span></td><td>Nhân sự, quản lý đào tạo</td><td>Xây lộ trình kỹ năng, thiết kế lại vai trò, quản lý thay đổi về văn hoá, tạo tư duy tiếp tục học</td></tr>
<tr><td><strong>Governance</strong><br><span class="gloss">Quản trị</span></td><td>PMO, quản lý rủi ro, kiểm toán</td><td>Quản lý chương trình, quản lý rủi ro, quản lý chi phí và hiệu năng, quản trị dữ liệu</td></tr>
<tr><td><strong>Platform</strong><br><span class="gloss">Nền tảng</span></td><td>Kiến trúc sư, hạ tầng</td><td>Xây nền tảng cloud có khả năng mở rộng: kiến trúc tham chiếu, hiện đại hoá ứng dụng, CI/CD</td></tr>
<tr><td><strong>Security</strong><br><span class="gloss">Bảo mật</span></td><td>CISO, đội bảo mật, tuân thủ</td><td>Quản lý định danh và quyền, bảo vệ dữ liệu và ứng dụng, phát hiện và phản ứng sự cố</td></tr>
<tr><td><strong>Operations</strong><br><span class="gloss">Vận hành</span></td><td>Đội vận hành, SRE</td><td>Giám sát, quản lý sự cố và sự kiện, quản lý thay đổi, quản lý tính liên tục kinh doanh</td></tr>
</tbody></table></div>

<div class="note tip"><span class="nt">Cách nhớ</span>
<p>Ghép thành câu: <strong>B</strong>usiness – <strong>P</strong>eople – <strong>G</strong>overnance là ba góc nhìn "mềm"; <strong>P</strong>latform – <strong>S</strong>ecurity – <strong>O</strong>perations là ba góc nhìn "cứng". Nếu câu hỏi nói về <em>kỹ năng nhân sự và đào tạo</em> thì chọn People. Nếu nói về <em>chính sách, rủi ro, kiểm soát chi phí ở mức tổ chức</em> thì chọn Governance.</p></div>

<h2>Phân biệt CAF với Well-Architected</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>Cloud Adoption Framework</th><th>Well-Architected Framework</th></tr></thead>
<tbody>
<tr><td><strong>Đối tượng</strong></td><td>Tổ chức, con người, quy trình</td><td>Một workload cụ thể</td></tr>
<tr><td><strong>Câu hỏi</strong></td><td>Chúng tôi đã đủ năng lực để chuyển lên cloud chưa?</td><td>Hệ thống này đã thiết kế tốt chưa?</td></tr>
<tr><td><strong>Đơn vị</strong></td><td>Sáu <em>perspective</em></td><td>Sáu <em>pillar</em></td></tr>
<tr><td><strong>Thời điểm</strong></td><td>Trước và trong quá trình chuyển đổi</td><td>Liên tục trong suốt vòng đời hệ thống</td></tr>
</tbody></table></div>
`
},
{
id:'m3-5', title:'Chiến lược di chuyển — 7 chữ R', sub:'Và các dịch vụ hỗ trợ di chuyển: DMS, Snow Family, Migration Hub', mins:9,
body:`
<p class="lead">Khi dời một ứng dụng lên cloud, có bảy lựa chọn. Chọn sai sẽ hoặc tốn công vô ích, hoặc mang theo toàn bộ nhược điểm của hệ thống cũ. Đây là nội dung mới của CLF-C02 và thường có 1–2 câu trong đề.</p>

<h2>Bảy chữ R</h2>
<div class="tw"><table class="t">
<thead><tr><th>Chiến lược</th><th>Làm gì</th><th>Chọn khi</th></tr></thead>
<tbody>
<tr><td><strong>Rehost</strong><br><span class="mono">lift and shift</span></td><td>Bê nguyên ứng dụng lên EC2, không sửa code</td><td>Cần đi nhanh, muốn rời data center trước hạn hợp đồng. Nhanh nhất nhưng không tận dụng được lợi thế cloud</td></tr>
<tr><td><strong>Replatform</strong><br><span class="mono">lift, tinker and shift</span></td><td>Thay một vài thành phần bằng dịch vụ managed, giữ nguyên phần lớn code</td><td>Ví dụ chuyển database tự cài sang RDS để không phải vá nữa</td></tr>
<tr><td><strong>Refactor</strong> / Re-architect</td><td>Viết lại kiến trúc theo hướng cloud-native: tách microservice, dùng serverless</td><td>Ứng dụng cốt lõi cần mở rộng mạnh hoặc cần ra tính năng nhanh. Tốn nhiều công nhất, giá trị dài hạn cao nhất</td></tr>
<tr><td><strong>Repurchase</strong><br><span class="mono">drop and shop</span></td><td>Bỏ ứng dụng cũ, mua một SaaS thay thế</td><td>Hệ thống không tạo khác biệt cạnh tranh, ví dụ CRM hay email</td></tr>
<tr><td><strong>Retire</strong></td><td>Tắt hẳn, không dời đi đâu</td><td>Phát hiện ứng dụng đó không còn ai dùng. Đây là chiến lược tiết kiệm nhất</td></tr>
<tr><td><strong>Retain</strong><br><span class="mono">revisit</span></td><td>Giữ nguyên ở on-premise, xem lại sau</td><td>Ràng buộc pháp lý, vừa mới đầu tư lớn, hoặc hệ thống sắp bị thay thế</td></tr>
<tr><td><strong>Relocate</strong></td><td>Dời cả cụm hạ tầng ảo hoá sang cloud mà không đổi gì, ví dụ VMware Cloud on AWS</td><td>Có hàng trăm máy ảo VMware và muốn dời theo lô</td></tr>
</tbody></table></div>

<div class="note tip"><span class="nt">Mẹo đọc đề</span>
<p>Từ khoá <strong>"không sửa code", "nhanh nhất"</strong> → Rehost. <strong>"chuyển sang dịch vụ managed nhưng giữ ứng dụng"</strong> → Replatform. <strong>"viết lại thành microservice"</strong> → Refactor. <strong>"thay bằng giải pháp SaaS"</strong> → Repurchase. <strong>"không ai dùng nữa"</strong> → Retire.</p></div>

<h2>Các dịch vụ hỗ trợ di chuyển</h2>
<div class="kv">
  <div><b>Migration Hub</b><span>Nơi theo dõi tiến độ di chuyển của tất cả ứng dụng ở một chỗ. Cung cấp gợi ý, đề xuất và business case cho việc chuyển lên cloud</span></div>
  <div><b>Application Discovery Service</b><span>Quét môi trường on-premise để biết có những server nào, cấu hình gì, phụ thuộc nhau thế nào. Bước đầu bắt buộc trước khi lập kế hoạch</span></div>
  <div><b>AWS DMS</b><span>Database Migration Service — dời database sang AWS. Hỗ trợ cùng engine (Oracle sang Oracle) và khác engine (Oracle sang Aurora, khi đó kết hợp với <strong>Schema Conversion Tool</strong>). Database gốc vẫn chạy bình thường trong lúc chuyển</span></div>
  <div><b>Application Migration Service</b><span>Dịch vụ chính cho chiến lược rehost — tự nhân bản máy chủ nguồn lên AWS rồi cắt sang khi sẵn sàng</span></div>
</div>

<h2>AWS Snow Family — chuyển dữ liệu khối lượng lớn</h2>
<p>Khi dữ liệu quá lớn so với đường truyền, gửi thiết bị vật lý nhanh hơn gửi qua mạng.</p>
<div class="tw"><table class="t">
<thead><tr><th>Thiết bị</th><th>Dung lượng tiêu biểu</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><strong>Snowcone</strong></td><td>8–14 TB, nhỏ và nhẹ</td><td>Môi trường chật, ngoài hiện trường, có thể gắn drone</td></tr>
<tr><td><strong>Snowball Edge</strong></td><td>Hàng chục tới ~80 TB, có bản tối ưu compute</td><td>Lựa chọn phổ biến nhất. Có thể chạy EC2 và Lambda tại chỗ để xử lý dữ liệu trước khi gửi</td></tr>
<tr><td><strong>Snowmobile</strong></td><td>Tới 100 PB, là một container 45 foot kéo bằng xe tải</td><td>Dời cả data center, quy mô exabyte</td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Nếu đề nói "cần chuyển 500 TB nhưng đường truyền chỉ 100 Mbps" → <strong>Snowball</strong>, không phải Direct Connect. Direct Connect mất nhiều tuần để thiết lập và vẫn mất rất lâu để truyền 500 TB. Ngược lại nếu đề nói "cần đồng bộ dữ liệu liên tục, lâu dài giữa on-premise và AWS" → <strong>DataSync</strong> hoặc <strong>Direct Connect</strong>, không phải Snowball.</p></div>
`
},
{
id:'m3-6', title:'HA, Fault Tolerance và Disaster Recovery', sub:'Ba khái niệm hay bị dùng lẫn, cùng RTO và RPO', mins:10,
body:`
<p class="lead">Ba thuật ngữ này đều nói về "hệ thống không chết", nhưng chúng đo ba thứ khác nhau và dẫn tới ba thiết kế khác nhau. Đây là nhóm câu hỏi mà hiểu sai rất dễ mất điểm.</p>

<h2>Các loại sự cố cần chống</h2>
<ul>
<li><strong>Lỗi kỹ thuật</strong> — mất điện, mất kết nối mạng, ổ cứng hỏng.</li>
<li><strong>Thảm hoạ tự nhiên</strong> — động đất, lũ lụt.</li>
<li><strong>Yếu tố con người</strong> — cấu hình sai do vô tình, hoặc truy cập và thay đổi bởi bên không được phép.</li>
</ul>

<h2>Ba khái niệm</h2>
<div class="tw"><table class="t">
<thead><tr><th>Khái niệm</th><th>Định nghĩa</th><th>Người dùng cảm nhận gì</th></tr></thead>
<tbody>
<tr><td><strong>High Availability (HA)</strong><br>Tính sẵn sàng cao</td><td>Đảm bảo hệ thống vẫn hoạt động khi có một hoặc nhiều sự cố, bằng cách có sẵn phương án thay thế</td><td>Có thể bị gián đoạn ngắn — ví dụ phải đăng nhập lại, hoặc chờ vài giây khi hệ thống chuyển sang máy dự phòng</td></tr>
<tr><td><strong>Fault Tolerance (FT)</strong><br>Khả năng chịu lỗi</td><td>Hệ thống tiếp tục vận hành <em>bình thường</em> ngay khi đang gặp một hoặc nhiều lỗi cùng lúc</td><td>Không cảm nhận được gì cả. Yêu cầu khó hơn và đắt hơn HA</td></tr>
<tr><td><strong>Disaster Recovery (DR)</strong><br>Khắc phục thảm hoạ</td><td>Tập hợp công cụ, chính sách và quy trình để phục hồi sau sự cố mang tính thảm hoạ</td><td>Dịch vụ ngừng một khoảng thời gian rồi quay lại, có thể mất một phần dữ liệu gần nhất</td></tr>
</tbody></table></div>

<div class="note why"><span class="nt">Khác biệt cốt lõi</span>
<p>HA và FT là <strong>chống đỡ</strong> — ngăn sự cố biến thành gián đoạn. DR là <strong>phục hồi</strong> — kế hoạch cho tình huống việc chống đỡ đã thất bại. Một hệ thống tốt cần cả hai, vì chúng không thay thế nhau.</p></div>

<h2>Các phương án đạt HA và FT</h2>
<ul>
<li><strong>Backup and Recovery</strong> — sao lưu định kỳ và có quy trình phục hồi đã thử nghiệm.</li>
<li><strong>Clustering</strong> — nhiều máy làm việc như một, một máy chết thì các máy còn lại gánh.</li>
<li><strong>Load Balancing</strong> — phân phối tải và tự loại bỏ máy không khoẻ khỏi vòng phục vụ.</li>
<li><strong>Monitoring</strong> — phát hiện sớm để xử lý trước khi người dùng bị ảnh hưởng.</li>
</ul>

<h2>Đo mức sẵn sàng bằng số chín</h2>
<p>Tỷ lệ sẵn sàng được quy đổi thành thời gian ngừng tối đa cho phép trong một năm:</p>
<div class="tw"><table class="t">
<thead><tr><th>Mức</th><th>Tỷ lệ</th><th>Downtime / năm</th><th>Downtime / tháng</th></tr></thead>
<tbody>
<tr><td>Hai số chín</td><td class="mono">99%</td><td>3,65 ngày</td><td>7,2 giờ</td></tr>
<tr><td>Ba số chín</td><td class="mono">99,9%</td><td>8,77 giờ</td><td>43,8 phút</td></tr>
<tr><td>Bốn số chín</td><td class="mono">99,99%</td><td>52,6 phút</td><td>4,38 phút</td></tr>
<tr><td>Năm số chín</td><td class="mono">99,999%</td><td>5,26 phút</td><td>26,3 giây</td></tr>
</tbody></table></div>
<p>Trang này có công cụ tính downtime theo tỷ lệ bạn nhập, trong mục Công cụ.</p>

<h2>RTO và RPO</h2>
<div class="kv">
  <div><b>RTO</b><span><strong>Recovery Time Objective</strong> — thời gian tối đa chấp nhận được để hệ thống hoạt động trở lại. Trả lời: "chúng ta chịu được chết bao lâu?"</span></div>
  <div><b>RPO</b><span><strong>Recovery Point Objective</strong> — lượng dữ liệu tối đa chấp nhận mất, đo bằng thời gian. Trả lời: "chúng ta chịu được mất bao nhiêu dữ liệu?" RPO 1 giờ nghĩa là phải sao lưu ít nhất mỗi giờ</span></div>
</div>

<h2>Bốn chiến lược DR trên AWS</h2>
<div class="tw"><table class="t">
<thead><tr><th>Chiến lược</th><th>Cách làm</th><th class="mono">RTO / RPO</th><th>Chi phí</th></tr></thead>
<tbody>
<tr><td><strong>Backup &amp; Restore</strong></td><td>Chỉ sao lưu sang Region khác, khi có sự cố mới dựng lại hạ tầng</td><td>Giờ tới ngày</td><td>Thấp nhất</td></tr>
<tr><td><strong>Pilot Light</strong></td><td>Giữ sẵn phần lõi ở mức tối thiểu, ví dụ database luôn đồng bộ nhưng server tắt</td><td>Chục phút</td><td>Thấp</td></tr>
<tr><td><strong>Warm Standby</strong></td><td>Bản sao đầy đủ nhưng chạy ở quy mô nhỏ, khi cần thì scale lên</td><td>Phút</td><td>Trung bình</td></tr>
<tr><td><strong>Multi-Site Active/Active</strong></td><td>Hai Region cùng phục vụ người dùng thật cùng lúc</td><td>Gần bằng không</td><td>Cao nhất</td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Đề thi thường cho một ràng buộc chi phí kèm một ràng buộc RTO. Nếu đề nói "chi phí thấp nhất" và "RTO vài giờ là được" thì đáp án là <strong>Backup &amp; Restore</strong>, không phải Multi-Site. Đừng chọn phương án tốt nhất về kỹ thuật khi đề đã nói rõ về chi phí.</p></div>
`
}
]);

/* ===== Module 04 — Bảo mật, định danh & tuân thủ ===== */
AWSX.addLessons('m4', [
{
id:'m4-1', title:'Shared Responsibility Model', sub:'Ranh giới trách nhiệm — khái niệm quan trọng nhất của miền bảo mật', mins:10,
body:`
<p class="lead">AWS chịu trách nhiệm cho <strong>security OF the cloud</strong>. Khách hàng chịu trách nhiệm cho <strong>security IN the cloud</strong>. Một câu, nhưng toàn bộ miền 2 của đề thi xoay quanh việc áp dụng đúng câu này vào từng tình huống.</p>

<h2>Đường phân chia</h2>
<figure class="fig">
<svg viewBox="0 0 660 262" role="img" aria-label="Sơ đồ Shared Responsibility Model">
 <g font-family="IBM Plex Sans, sans-serif" font-size="11">
  <rect x="8" y="6" width="644" height="112" rx="8" fill="var(--accent-soft)" stroke="var(--accent-line)"/>
  <text x="20" y="26" fill="var(--accent)" font-size="11.5" font-weight="600">KHÁCH HÀNG — security IN the cloud</text>
  <rect x="20" y="34" width="620" height="22" rx="4" fill="var(--surface)" stroke="var(--line)"/>
  <text x="330" y="49" text-anchor="middle" fill="var(--ink)">Dữ liệu của khách hàng</text>
  <rect x="20" y="60" width="620" height="22" rx="4" fill="var(--surface)" stroke="var(--line)"/>
  <text x="330" y="75" text-anchor="middle" fill="var(--ink)">Nền tảng, ứng dụng, quản lý định danh và truy cập (IAM)</text>
  <rect x="20" y="86" width="620" height="22" rx="4" fill="var(--surface)" stroke="var(--line)"/>
  <text x="330" y="101" text-anchor="middle" fill="var(--ink)">Hệ điều hành, cấu hình network và firewall · mã hoã phía client và phía server</text>

  <rect x="8" y="128" width="644" height="126" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/>
  <text x="20" y="148" fill="var(--blue)" font-size="11.5" font-weight="600">AWS — security OF the cloud</text>
  <rect x="20" y="156" width="620" height="22" rx="4" fill="var(--surface)" stroke="var(--line)"/>
  <text x="330" y="171" text-anchor="middle" fill="var(--ink)">Phần mềm nền của dịch vụ</text>
  <rect x="20" y="182" width="149" height="22" rx="4" fill="var(--surface)" stroke="var(--line)"/>
  <text x="94" y="197" text-anchor="middle" fill="var(--ink)">Compute</text>
  <rect x="177" y="182" width="149" height="22" rx="4" fill="var(--surface)" stroke="var(--line)"/>
  <text x="251" y="197" text-anchor="middle" fill="var(--ink)">Storage</text>
  <rect x="334" y="182" width="149" height="22" rx="4" fill="var(--surface)" stroke="var(--line)"/>
  <text x="408" y="197" text-anchor="middle" fill="var(--ink)">Database</text>
  <rect x="491" y="182" width="149" height="22" rx="4" fill="var(--surface)" stroke="var(--line)"/>
  <text x="565" y="197" text-anchor="middle" fill="var(--ink)">Network</text>
  <rect x="20" y="208" width="620" height="38" rx="4" fill="var(--surface)" stroke="var(--line)"/>
  <text x="330" y="224" text-anchor="middle" fill="var(--ink)">Hạ tầng toàn cầu của AWS</text>
  <text x="330" y="239" text-anchor="middle" fill="var(--ink-3)" font-size="10">Regions · Availability Zones · Edge Locations · an ninh vật lý data center</text>
 </g>
</svg>
<figcaption>Đường ngang giữa hai khối là ranh giới trách nhiệm. Vị trí của nó dịch chuyển theo loại dịch vụ bạn dùng.</figcaption>
</figure>

<h2>AWS làm gì</h2>
<ul>
<li>An ninh vật lý của data center: kiểm soát vào ra, giám sát, tiêu huỷ ổ đĩa khi hết tuổi thọ.</li>
<li>Hạ tầng Region, AZ, Edge Location; nguồn điện, làm mát, mạng nền.</li>
<li>Phần cứng chủ, hypervisor, và phần mềm của chính dịch vụ.</li>
<li>Vá hệ điều hành của những dịch vụ managed — ví dụ của RDS, Lambda, DynamoDB.</li>
</ul>

<h2>Khách hàng làm gì</h2>
<ul>
<li>Phân loại và bảo vệ dữ liệu của mình; quyết định mã hoá hay không và quản lý khoá nếu tự quản.</li>
<li>Cấu hình IAM: tạo user, group, role, viết policy theo nguyên tắc quyền tối thiểu.</li>
<li>Với EC2: vá hệ điều hành, cài và cấu hình phần mềm, quản lý firewall ở mức máy.</li>
<li>Cấu hình network: Security Group, NACL, routing, có mở ra Internet hay không.</li>
<li>Mã hoá dữ liệu khi truyền và khi lưu, quản lý xác thực người dùng cuối của ứng dụng.</li>
</ul>

<h2>Ranh giới dịch chuyển theo dịch vụ</h2>
<div class="tw"><table class="t">
<thead><tr><th>Dịch vụ</th><th>Vá hệ điều hành</th><th>Vá ứng dụng / engine</th><th>Cấu hình quyền truy cập</th></tr></thead>
<tbody>
<tr><td><strong>EC2</strong> (IaaS)</td><td>Khách hàng</td><td>Khách hàng</td><td>Khách hàng</td></tr>
<tr><td><strong>RDS</strong> (PaaS)</td><td>AWS</td><td>AWS (bạn chỉ chọn thời điểm cửa sổ bảo trì)</td><td>Khách hàng</td></tr>
<tr><td><strong>Lambda</strong></td><td>AWS</td><td>AWS cho runtime; khách hàng cho code của mình</td><td>Khách hàng</td></tr>
<tr><td><strong>S3</strong></td><td>AWS</td><td>AWS</td><td>Khách hàng — và đây là nguồn của phần lớn vụ lộ dữ liệu trên báo</td></tr>
</tbody></table></div>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Ba câu khẳng định hay xuất hiện và <strong>luôn luôn thuộc khách hàng</strong>, bất kể dùng dịch vụ gì:</p>
<ul>
<li>Phân loại dữ liệu và quyết định ai được xem.</li>
<li>Cấu hình IAM và quản lý credential.</li>
<li>Thiết lập quy tắc firewall ở mức ứng dụng và mức tài nguyên.</li>
</ul>
<p>Và một câu <strong>luôn thuộc AWS</strong>: an ninh vật lý của data center. AWS không bao giờ chia sẻ trách nhiệm này, và khách hàng cũng không bao giờ được vào data center.</p></div>
`
},
{
id:'m4-2', title:'AWS Account và Root User', sub:'Cấu trúc một account, vì sao phải khoá root user lại', mins:9,
body:`
<p class="lead">Để tạo một AWS account bạn cần một email và một thẻ tín dụng hoặc thẻ ghi nợ. Email đó trở thành <strong>Account Root User</strong> — danh tính có toàn bộ quyền lớn nhất trên account, không thể bị giới hạn bởi bất kỳ policy nào.</p>

<h2>Một account chứa gì</h2>
<div class="kv">
  <div><b>Root user</b><span>Một và chỉ một, gắn với email đăng ký. Toàn quyền tuyệt đối, kể cả quyền đóng account và đổi phương thức thanh toán</span></div>
  <div><b>IAM</b><span>Nơi tạo user, group, role để cấp quyền FULL hoặc LIMITED cho người hoặc nhóm người. Ngoại trừ root user, mọi danh tính khác đều cần được định danh và gán quyền rõ ràng</span></div>
  <div><b>Tài nguyên</b><span>Các dịch vụ bạn dùng: S3, EC2, Redshift… Chi phí từ những dịch vụ này được tổng hợp thành hoá đơn</span></div>
  <div><b>Phương thức thanh toán</b><span>Thẻ gắn với account. Mọi chi phí phát sinh đều về đây</span></div>
</div>

<h2>Vì sao không dùng root user hằng ngày</h2>
<p>Root user không thể bị hạn chế. Nếu credential của nó bị lộ, kẻ tấn công có thể xoá mọi tài nguyên, tạo tài nguyên mới để đào tiền mã hoá, và thậm chí đóng account. Không có IAM policy nào chặn được, vì root nằm ngoài tầm với của IAM.</p>

<div class="note tip"><span class="nt">Những việc nên làm ngay sau khi tạo account</span>
<ol>
<li><strong>Bật MFA cho root user.</strong> Đây là việc quan trọng số một.</li>
<li><strong>Xoá access key của root</strong> nếu có. Root không bao giờ cần access key.</li>
<li><strong>Tạo một IAM user quản trị</strong> (thường đặt tên <code>IAMADMIN</code>) và dùng nó cho mọi việc hằng ngày.</li>
<li><strong>Thiết lập Budget</strong> để được cảnh báo khi chi phí vượt ngưỡng.</li>
<li><strong>Bảo mật tốt chính email đăng ký</strong> — vì ai chiếm được email có thể đặt lại mật khẩu root.</li>
<li>Khoá credential root lại, chỉ dùng cho vài tác vụ bắt buộc.</li>
</ol></div>

<h2>Những việc chỉ root user làm được</h2>
<ul>
<li>Đổi tên account, đổi email gốc, đổi phương thức thanh toán.</li>
<li>Đóng AWS account.</li>
<li>Khôi phục quyền cho một IAM user đã tự khoá mình ra khỏi mọi thứ.</li>
<li>Đăng ký hoặc rời khỏi AWS Organizations ở vai trò management account.</li>
<li>Thay đổi một số thiết lập về hỗ trợ và thuế.</li>
</ul>

<h2>Vì sao nên có nhiều account</h2>
<p>Slide đưa ra lý do rất đúng: một account duy nhất có thể gặp vấn đề do lỗi của người quản trị hoặc do kẻ xấu, và khi đó toàn bộ hệ thống nằm trong vùng ảnh hưởng. Vì vậy nên chia tách thành nhiều account — theo dự án, theo môi trường Production và non-Production, theo phòng ban.</p>
<p>Mô hình tối thiểu mà slide gợi ý là hai account: một <strong>GENERAL</strong> để quản lý chung và một <strong>PRODUCT</strong> cho dự án hoặc môi trường, mỗi account đều có root user được bảo vệ bằng MFA, có Budget và có IAM user quản trị riêng.</p>
<div class="note why"><span class="nt">Lợi ích của nhiều account</span>
<ul>
<li><strong>Giới hạn vùng ảnh hưởng.</strong> Sai ở account dev không chạm được vào production.</li>
<li><strong>Tách chi phí tự nhiên.</strong> Hoá đơn theo account rõ ràng hơn mọi cách gắn tag.</li>
<li><strong>Tách quota.</strong> Giới hạn dịch vụ tính theo account, nên dev không ăn hết quota của production.</li>
<li>Quản lý tập trung bằng <strong>AWS Organizations</strong>, thanh toán hợp nhất, và áp chính sách chung bằng <strong>SCP</strong>.</li>
</ul></div>
`
},
{
id:'m4-3', title:'Multi-Factor Authentication', sub:'Năm loại yếu tố xác thực và cách MFA hoạt động', mins:8,
body:`
<p class="lead">Username và password có thể bị lộ, và lúc đó ai cũng có thể là bạn. MFA giải quyết bằng cách yêu cầu nhiều hơn một loại bằng chứng, thuộc các loại khác nhau.</p>

<h2>Năm loại yếu tố</h2>
<div class="tw"><table class="t">
<thead><tr><th>Loại</th><th>Tiếng Anh</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td><strong>Thông tin bạn biết</strong></td><td class="mono">something you know</td><td>Username, password, mã PIN</td></tr>
<tr><td><strong>Thứ bạn có</strong></td><td class="mono">something you have</td><td>Thẻ ngân hàng, khoá bảo mật phần cứng, điện thoại chạy ứng dụng authenticator</td></tr>
<tr><td><strong>Đặc điểm nhận dạng</strong></td><td class="mono">something you are</td><td>Dấu vân tay, gương mặt, giọng nói</td></tr>
<tr><td><strong>Địa điểm</strong></td><td class="mono">somewhere you are</td><td>Một vị trí địa lý, hoặc một mạng cụ thể như wifi công ty</td></tr>
<tr><td><strong>Hành vi</strong></td><td class="mono">something you do</td><td>Cách gõ bàn phím, mẫu thao tác</td></tr>
</tbody></table></div>
<p>Điểm cốt lõi: nhiều yếu tố phải thuộc <em>loại khác nhau</em>. Password cộng với câu hỏi bảo mật vẫn chỉ là một loại — đều là thứ bạn biết, và đều có thể bị đánh cắp cùng lúc.</p>

<h2>MFA hoạt động thế nào</h2>
<ol>
<li>Bạn bật MFA cho một danh tính. AWS dùng một <strong>secret key</strong> cùng thông tin định danh để sinh ra một mã QR.</li>
<li>Bạn quét mã QR bằng ứng dụng authenticator trên điện thoại. Lúc này secret key được chia sẻ giữa AWS và điện thoại của bạn — và chỉ hai bên đó biết.</li>
<li>Từ đó, ứng dụng và AWS cùng dùng secret key kết hợp với thời gian hiện tại để sinh ra cùng một mã sáu chữ số, <strong>đổi mỗi 30 giây</strong>.</li>
<li>Khi đăng nhập, bạn nhập username, password, và mã hiện tại. AWS tự tính mã của nó và so sánh.</li>
</ol>

<div class="note why"><span class="nt">Vì sao điều này an toàn</span>
<p>Mã không bao giờ được truyền từ AWS tới điện thoại — hai bên tính độc lập từ cùng một secret key. Nên kẻ tấn công nghe trộm đường truyền cũng không lấy được gì dùng được. Và vì mã đổi mỗi 30 giây, một mã bị lộ gần như vô giá trị: như slide mô tả, kẻ gian có user/pass nhưng "không có mã hoặc mã cũ" thì vẫn không vào được.</p></div>

<h2>Các loại thiết bị MFA mà AWS hỗ trợ</h2>
<ul>
<li><strong>Virtual MFA</strong> — ứng dụng trên điện thoại như Google Authenticator, Authy, hoặc ứng dụng của AWS. Phổ biến và miễn phí nhất.</li>
<li><strong>Hardware TOTP token</strong> — thiết bị nhỏ hiển thị mã, do bên thứ ba cung cấp.</li>
<li><strong>FIDO security key</strong> — khoá cắm USB như YubiKey, chống phishing tốt nhất vì nó xác thực cả tên miền.</li>
<li><strong>Passkey</strong> — xác thực bằng sinh trắc học của thiết bị.</li>
</ul>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Nếu bạn <em>không</em> bật MFA, và email đăng ký không thể thay đổi, thì biện pháp phòng vệ duy nhất còn lại là đổi mật khẩu thường xuyên — điều đó rõ ràng yếu hơn nhiều. Đề thi hay hỏi "cách hiệu quả nhất để bảo vệ root user" và đáp án đúng là <strong>bật MFA</strong>, không phải "dùng mật khẩu phức tạp" hay "đổi mật khẩu định kỳ".</p></div>
`
},
{
id:'m4-4', title:'IAM — nguyên lý phân quyền', sub:'Principal, Action, Resource, Policy và vị trí của IAM trong account', mins:9,
body:`
<p class="lead">Phân quyền là việc tạo ra một tập hợp các chính sách quyết định một chủ thể có được thực thi một hay nhiều hành động trên tài nguyên nhất định hay không. Bốn thành phần trong câu này chính là bốn khái niệm nền của IAM.</p>

<h2>Bốn thành phần</h2>
<div class="tw"><table class="t">
<thead><tr><th>Thành phần</th><th>Là gì</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td><strong>Principal</strong><br>Chủ thể</td><td>Thực thể gửi yêu cầu: IAM user, role, federated user, hoặc một ứng dụng</td><td>IAM user <code>tsbi01</code>, role <code>LambdaExecutionRole</code></td></tr>
<tr><td><strong>Action</strong><br>Hành động</td><td>Những hành động được định nghĩa sẵn trong từng dịch vụ, viết dạng <code>service:Operation</code></td><td><code>s3:GetObject</code>, <code>ec2:TerminateInstances</code></td></tr>
<tr><td><strong>Resource</strong><br>Tài nguyên</td><td>Đối tượng cụ thể trong một dịch vụ, chỉ định bằng ARN</td><td><code>arn:aws:s3:::bao-cao-2026/*</code></td></tr>
<tr><td><strong>Policy</strong><br>Chính sách</td><td>Đơn vị cơ bản và quan trọng nhất của phân quyền. Một tài liệu JSON có cú pháp và cấu trúc do AWS quy định</td><td>Tài liệu cho phép đọc một bucket nhất định</td></tr>
</tbody></table></div>

<h2>Vị trí của IAM trong một account</h2>
<p>IAM có <strong>toàn bộ các quyền hạn trên account mà root user có</strong> — nghĩa là về mặt lý thuyết bạn có thể tạo một IAM user mạnh tương đương root cho mọi việc trừ vài tác vụ dành riêng cho root. Quan hệ giữa root user và IAM là quan hệ <strong>tin cậy (trust)</strong>: account tin IAM để IAM quyết định ai làm được gì.</p>

<h2>Đặc điểm của IAM cần nhớ</h2>
<div class="kv">
  <div><b>Miễn phí</b><span>Dùng IAM không mất phí. Bạn chỉ trả tiền cho các dịch vụ mà những danh tính đó sử dụng</span></div>
  <div><b>Global</b><span>IAM là dịch vụ global và globally resilient. Không chọn Region khi tạo user, và một user dùng được ở mọi Region</span></div>
  <div><b>Chỉ trong account của nó</b><span>IAM chỉ ALLOW hoặc DENY các đối tượng trên chính account của nó. Không thể tác động lên account khác — muốn cấp quyền chéo account phải dùng role</span></div>
  <div><b>Kết hợp được</b><span>Có thể dùng chung với identity federation và MFA</span></div>
</div>

<h2>Nguyên tắc quyền tối thiểu</h2>
<p><strong>Principle of Least Privilege</strong> là nguyên tắc chi phối mọi thiết kế IAM: cấp đúng những quyền cần thiết để hoàn thành công việc, không hơn. Thực hành cụ thể:</p>
<ul>
<li>Bắt đầu từ không có quyền gì, rồi thêm dần theo nhu cầu thực. Không làm ngược lại.</li>
<li>Giới hạn <code>Resource</code> tới ARN cụ thể thay vì <code>*</code>.</li>
<li>Dùng <code>Condition</code> để thu hẹp: chỉ từ dải IP công ty, chỉ khi đã xác thực MFA, chỉ trong một Region.</li>
<li>Dùng <strong>IAM Access Analyzer</strong> để tìm quyền đã cấp nhưng chưa bao giờ được dùng, rồi cắt bớt.</li>
</ul>

<h2>Ba loại danh tính trong IAM</h2>
<div class="tw"><table class="t">
<thead><tr><th>Thành phần</th><th>Đại diện cho</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><strong>Users</strong></td><td>Những định danh đại diện cho một ai đó hoặc một ứng dụng cần truy cập account của bạn</td><td>Truy cập dài hạn, số lượng nhỏ, danh tính xác định</td></tr>
<tr><td><strong>Groups</strong></td><td>Một nhóm người dùng có chung đặc điểm: DEV team, HR, Finance, Risk</td><td>Gán cùng một bộ quyền cho nhiều user, quản lý theo nhóm</td></tr>
<tr><td><strong>Roles</strong></td><td>Những định danh được dùng bởi AWS Service, hoặc để gán cho các truy cập từ bên ngoài vào account của bạn</td><td>Truy cập tạm thời, số lượng lớn, hoặc do dịch vụ AWS thực hiện</td></tr>
</tbody></table></div>
<p>Policy được gắn vào ba loại trên để ALLOW hoặc DENY quyền truy cập vào dịch vụ AWS hoặc tính năng của dịch vụ đó.</p>
`
},
{
id:'m4-5', title:'IAM Policy — cấu trúc và thứ tự đánh giá', sub:'Tài liệu JSON, năm thành phần của statement, và quy tắc deny thắng tuyệt đối', mins:10,
body:`
<p class="lead">Policy là nơi mọi quyết định phân quyền thực sự được viết ra. Hiểu cấu trúc của nó và hiểu thứ tự đánh giá là hai thứ giúp bạn giải được phần lớn câu hỏi IAM trong đề.</p>

<h2>Cấu trúc một policy document</h2>
<p>Một policy gồm một hoặc nhiều <strong>statement</strong>. Mỗi statement có năm thành phần:</p>
<div class="tw"><table class="t">
<thead><tr><th>Thành phần</th><th>Bắt buộc</th><th>Ý nghĩa</th></tr></thead>
<tbody>
<tr><td><strong>Sid</strong></td><td>Không</td><td>Statement ID — mã hoặc cụm từ mô tả statement này dùng để làm gì. Chỉ để con người đọc</td></tr>
<tr><td><strong>Effect</strong></td><td>Có</td><td><code>Allow</code> hoặc <code>Deny</code></td></tr>
<tr><td><strong>Action</strong> / <strong>NotAction</strong></td><td>Có</td><td>Hành động cụ thể được thực hiện hoặc không được thực hiện</td></tr>
<tr><td><strong>Resource</strong></td><td>Có (với identity policy)</td><td>Tác động lên những đối tượng nào, chỉ định bằng ARN</td></tr>
<tr><td><strong>Condition</strong></td><td>Không</td><td>Tuỳ chọn giúp kiểm soát khi nào chính sách có hiệu lực: IP nguồn, đã bật MFA, Region, thời gian…</td></tr>
</tbody></table></div>

<h2>Thứ tự đánh giá — ba bước</h2>
<p>Khi một request tới, AWS gom <strong>tất cả</strong> policy áp dụng được rồi đánh giá theo đúng thứ tự này:</p>
<ol>
<li><strong>Explicit DENY</strong> — nếu có bất kỳ statement nào Deny hành động đó, request bị từ chối ngay. Không gì ghi đè được, kể cả một Allow với <code>Resource: "*"</code>.</li>
<li><strong>Explicit ALLOW</strong> — nếu không có Deny và có ít nhất một Allow, request được phép.</li>
<li><strong>Default DENY</strong> — nếu không có Deny cũng không có Allow, request bị từ chối. IAM mặc định không cho phép gì cả.</li>
</ol>

<div class="note why"><span class="nt">Ví dụ minh hoạ</span>
<p>User A có hai policy:</p>
<ul>
<li>Policy 1: <code>Allow</code> · <code>Action: s3:*</code> · <code>Resource: *</code> — được phép mọi thao tác S3 trên mọi bucket.</li>
<li>Policy 2: <code>Deny</code> · <code>Action: s3:*</code> · <code>Resource: arn:aws:s3:::catgifs/*</code></li>
</ul>
<p>Kết quả: user làm được mọi thứ với S3, <strong>trừ</strong> bucket <code>catgifs</code>. Deny luôn thắng, dù Allow rộng hơn rất nhiều.</p></div>

<h2>Policy được gộp từ nhiều nguồn</h2>
<p>Một user có thể nhận quyền từ nhiều chỗ cùng lúc, và tất cả được gộp lại trước khi đánh giá:</p>
<ul>
<li>Policy gắn trực tiếp vào user.</li>
<li>Policy gắn vào group mà user là thành viên — một user có thể ở nhiều group.</li>
<li><strong>Resource policy</strong> gắn trên tài nguyên, ví dụ bucket policy của S3.</li>
<li>Giới hạn từ <strong>SCP</strong> của AWS Organizations, nếu account thuộc một tổ chức.</li>
</ul>
<p>Quy tắc vẫn không đổi: gộp hết, rồi áp dụng DENY → ALLOW → default DENY.</p>

<h2>Ba loại policy theo cách quản lý</h2>
<div class="tw"><table class="t">
<thead><tr><th>Loại</th><th>Ai tạo</th><th>Dùng lại được</th><th>Phù hợp</th></tr></thead>
<tbody>
<tr><td><strong>AWS Managed</strong></td><td>AWS tạo sẵn, không thể xoá hay sửa</td><td>Có</td><td>Bắt đầu nhanh, ví dụ <code>ReadOnlyAccess</code>, <code>AmazonS3FullAccess</code>. Thường rộng hơn mức cần</td></tr>
<tr><td><strong>Customer Managed</strong></td><td>Bạn tạo, thêm sửa xoá tuỳ ý</td><td>Có — gắn vào nhiều danh tính</td><td>Lựa chọn nên dùng trong thực tế: vừa khớp nhu cầu, vừa giảm sự phức tạp khi quản lý</td></tr>
<tr><td><strong>Inline Policy</strong></td><td>Bạn tạo, nhúng trực tiếp vào một user, group hoặc role</td><td>Không — chết cùng danh tính đó</td><td>Trường hợp ngoại lệ hoặc đặc biệt, khi quyền chỉ đúng cho một danh tính duy nhất</td></tr>
</tbody></table></div>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Câu hỏi: "Một user được gán policy cho phép toàn quyền EC2, nhưng user vẫn không tạo được instance. Nguyên nhân khả dĩ nhất?" Đáp án đúng thường là <strong>có một explicit Deny ở đâu đó</strong> — trong policy khác của user, trong group, hoặc trong SCP của Organizations.</p></div>
`
},
{
id:'m4-6', title:'IAM Users, ARN và giới hạn', sub:'Khi nào dùng user, và vì sao user không mở rộng được', mins:8,
body:`
<p class="lead">IAM User là định danh được sử dụng cho bất cứ yêu cầu <strong>long-term</strong> nào truy cập vào AWS: một con người, một ứng dụng, một tài khoản dịch vụ. Chữ "long-term" là điểm phân biệt quan trọng nhất với role.</p>

<h2>Hai cách một user xác thực</h2>
<div class="kv">
  <div><b>Username + password</b><span>Dùng để đăng nhập AWS Management Console. Có thể bắt buộc kèm MFA</span></div>
  <div><b>Access keys</b><span>Cặp Access Key ID và Secret Access Key, dùng cho CLI, SDK và gọi API trực tiếp. Mỗi user tối đa hai cặp</span></div>
</div>
<p>Sau khi xác thực thành công, principal trở thành <strong>authenticated identity</strong> và IAM bắt đầu đánh giá policy cho từng request.</p>

<h2>Amazon Resource Name (ARN)</h2>
<p>ARN định danh duy nhất một tài nguyên trong toàn bộ môi trường AWS. Nó được dùng trong policy để chỉ rõ phạm vi quyền.</p>
<div class="fig"><p class="mono" style="font-size:13px;overflow-x:auto">arn : partition : service : region : account-id : resource-id</p></div>
<div class="tw"><table class="t">
<thead><tr><th>Phần</th><th>Giá trị thường gặp</th></tr></thead>
<tbody>
<tr><td><span class="mono">partition</span></td><td><code>aws</code> cho hầu hết Region, <code>aws-cn</code> cho Trung Quốc, <code>aws-us-gov</code> cho GovCloud</td></tr>
<tr><td><span class="mono">service</span></td><td><code>s3</code>, <code>ec2</code>, <code>iam</code>, <code>lambda</code></td></tr>
<tr><td><span class="mono">region</span></td><td><code>ap-southeast-1</code>. Để trống với dịch vụ global như S3 và IAM</td></tr>
<tr><td><span class="mono">account-id</span></td><td>12 chữ số. Để trống với S3 vì tên bucket đã là duy nhất toàn cầu</td></tr>
<tr><td><span class="mono">resource-id</span></td><td>Tên bucket, instance id, tên user…</td></tr>
</tbody></table></div>
<div class="note warn"><span class="nt">Phân biệt hai ARN của S3</span>
<ul>
<li><code>arn:aws:s3:::my-bucket</code> — chỉ <strong>chính cái bucket</strong>. Dùng cho hành động mức bucket như <code>s3:ListBucket</code>.</li>
<li><code>arn:aws:s3:::my-bucket/*</code> — chỉ <strong>các object bên trong</strong>. Dùng cho <code>s3:GetObject</code>, <code>s3:PutObject</code>.</li>
</ul>
<p>Viết thiếu <code>/*</code> là lỗi phổ biến nhất khi viết bucket policy, và đề thi có hỏi.</p></div>

<h2>Giới hạn và vì sao nó quan trọng</h2>
<ul>
<li><strong>5000 IAM user</strong> cho mỗi AWS account.</li>
<li>Một IAM user có thể nằm trong tối đa <strong>10 group</strong> khác nhau.</li>
</ul>
<p>Hai con số này nghe lớn, nhưng chúng là một <strong>xung đột trong thiết kế</strong> khi hệ thống lớn lên. Hai tình huống cụ thể:</p>
<ul>
<li><strong>Tăng trưởng theo ứng dụng.</strong> Nếu mỗi ứng dụng có user riêng, một doanh nghiệp vài nghìn ứng dụng sẽ chạm trần.</li>
<li><strong>Ứng dụng có hàng triệu người dùng cuối.</strong> Không thể tạo một IAM user cho mỗi khách hàng của bạn.</li>
</ul>
<div class="note tip"><span class="nt">Lời giải</span>
<p><strong>IAM Role</strong> và <strong>Identity Federation</strong> giải quyết cả hai: ứng dụng dùng role để nhận credential tạm thời, còn người dùng cuối đăng nhập bằng danh tính đã có (Active Directory, Google, Facebook) rồi được đổi sang credential AWS tạm thời. Đây chính là nội dung hai bài tiếp theo.</p></div>
`
},
{
id:'m4-7', title:'IAM Groups', sub:'Cách gộp quyền cho nhiều người, và những gì group không làm được', mins:6,
body:`
<p class="lead">IAM Group chứa các IAM user. Nó tồn tại để bạn quản lý quyền theo nhóm thay vì gán lại cho từng người — khi một người chuyển bộ phận, bạn chỉ cần đổi group.</p>

<h2>Đặc điểm cần nhớ chính xác</h2>
<div class="kv">
  <div><b>Chứa user</b><span>Group chỉ chứa IAM user. Group <strong>không thể chứa group khác</strong> — IAM không có nhóm lồng nhau</span></div>
  <div><b>Quan hệ N–N</b><span>Một user thuộc nhiều group, một group có nhiều user. Quyền từ tất cả group được gộp lại</span></div>
  <div><b>Không phải principal</b><span>Group <strong>không</strong> là principal. Bạn không thể viết "cho phép group X truy cập bucket này" trong resource policy — phải chỉ định user hoặc role</span></div>
  <div><b>Không có group mặc định</b><span>Account mới không có group nào chứa sẵn mọi user. Bạn phải tự tạo và tự thêm user</span></div>
  <div><b>Giới hạn</b><span>300 group cho mỗi account. Một user tối đa 10 group</span></div>
  <div><b>Policy</b><span>Gắn được cả AWS Managed, Customer Managed và Inline policy vào group</span></div>
</div>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Hai khẳng định sai mà đề thi hay đưa ra:</p>
<ul>
<li>"Có thể đăng nhập bằng IAM group" — <strong>sai</strong>. Group không có credential, không đăng nhập được. Chỉ user mới có.</li>
<li>"Group có thể lồng trong group" — <strong>sai</strong> với IAM. Nếu cần cấu trúc phân cấp thì dùng nhiều account cùng AWS Organizations, hoặc dùng IAM Identity Center với group từ hệ thống định danh bên ngoài.</li>
</ul></div>

<h2>Thực hành tốt</h2>
<ul>
<li>Đặt tên group theo <strong>chức năng công việc</strong>, không theo tên người: <code>Developers</code>, <code>DBAdmins</code>, <code>BillingReadOnly</code>.</li>
<li>Gắn policy vào group, không gắn trực tiếp vào user. Khi cần cấp quyền, thêm user vào group.</li>
<li>Giữ số lượng group nhỏ và ý nghĩa rõ ràng. Quá nhiều group khiến việc tra soát quyền thực tế của một người trở nên rất khó.</li>
</ul>
`
},
{
id:'m4-8', title:'IAM Roles và STS', sub:'Trust policy, permissions policy, credential tạm thời', mins:10,
body:`
<p class="lead">IAM Role không phải là một "ai đó". Nó là một <strong>vai</strong> mà một thực thể khác có thể tạm thời đóng. Khi đóng vai, thực thể đó nhận một bộ credential tạm thời với quyền của role, và credential đó hết hạn sau một khoảng thời gian.</p>

<h2>Một role có hai policy</h2>
<div class="tw"><table class="t">
<thead><tr><th>Policy</th><th>Trả lời câu hỏi</th><th>Nội dung</th></tr></thead>
<tbody>
<tr><td><strong>Trust Policy</strong></td><td><em>AI</em> được phép đóng vai này?</td><td>Chỉ định các principal có quyền dùng role hoặc không: một IAM user, một account khác, một dịch vụ AWS như Lambda hay EC2, hoặc một nhà cung cấp định danh bên ngoài</td></tr>
<tr><td><strong>Permissions Policy</strong></td><td>Khi đã đóng vai thì <em>làm được gì</em>?</td><td>Giống hệt một identity policy thường: Effect, Action, Resource, Condition</td></tr>
</tbody></table></div>

<h2>Cơ chế sts:AssumeRole</h2>
<ol>
<li>Một principal gọi <code>sts:AssumeRole</code> tới dịch vụ <strong>AWS STS</strong> (Security Token Service).</li>
<li>STS kiểm tra trust policy của role: principal này có được phép không?</li>
<li>Nếu được, STS trả về một bộ <strong>Temporary Security Credential</strong> gồm access key id, secret access key và một session token, kèm thời hạn.</li>
<li>Principal dùng bộ credential đó để gọi API. Hết hạn thì phải assume lại.</li>
</ol>
<div class="note why"><span class="nt">Vì sao role an toàn hơn access key</span>
<p>Role <strong>không có long-term credential</strong>. Không có gì để lộ ra ngoài, không có gì cần xoay vòng thủ công, và nếu credential tạm thời bị lấy thì nó cũng tự hết hạn. Đây là lý do AWS khuyến nghị dùng role cho mọi truy cập của máy móc và cho truy cập chéo account.</p></div>

<h2>Ba tình huống dùng role phổ biến</h2>
<div class="kv">
  <div><b>Service role</b><span>Một dịch vụ AWS cần gọi dịch vụ khác. Ví dụ <strong>Lambda execution role</strong>: Lambda assume role để ghi log, đọc S3, publish SNS. Trust policy chỉ định principal là <code>lambda.amazonaws.com</code></span></div>
  <div><b>Instance profile</b><span>EC2 cần truy cập S3. Gắn role cho instance, ứng dụng bên trong tự lấy credential tạm từ metadata — không có access key nào nằm trong code hay trên đĩa</span></div>
  <div><b>Cross-account access</b><span>Account A cho phép user của account B assume một role trong A. Cách duy nhất và đúng để cấp quyền chéo account, thay vì tạo IAM user cho người ở account kia</span></div>
</div>

<h2>Resource-based policy và truy cập chéo account</h2>
<p>Một <strong>resource-based policy</strong> là inline policy gắn trực tiếp vào một tài nguyên, ví dụ bucket policy hoặc SQS queue policy. Nó cho phép principal <em>ngoài</em> account vẫn dùng được tài nguyên trong account — vì nó có mục <code>Principal</code>, điều mà identity policy không có.</p>

<h2>Identity Federation ở quy mô lớn</h2>
<p>Slide đưa ví dụ rất hay: một ứng dụng gọi xe có hàng triệu người dùng. Không thể tạo IAM user cho mỗi người. Giải pháp:</p>
<ul>
<li>Người dùng đăng nhập bằng <strong>danh tính đã có</strong> — Google, Facebook, Apple, hoặc Active Directory của công ty.</li>
<li>Ứng dụng đổi token đó sang credential AWS tạm thời qua một role.</li>
<li><strong>Không có credential nào nằm trong ứng dụng</strong>, và mô hình mở rộng tới hàng trăm triệu tài khoản.</li>
</ul>
<p>Hai trường hợp bắt buộc phải nghĩ tới federation: cần <strong>Single Sign-On</strong>, hoặc có <strong>hơn 5000 đối tượng</strong> cần định danh — vượt trần IAM user.</p>
<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Đề hay cho tình huống "nhân viên công ty đã có tài khoản Active Directory, muốn truy cập AWS mà không phải tạo mật khẩu mới". Đáp án là <strong>IAM Identity Center</strong> (trước đây gọi là AWS SSO), hoặc federation qua SAML — <strong>không</strong> phải tạo IAM user cho từng người.</p></div>
`
},
{
id:'m4-9', title:'IAM Identity Center, Cognito và Directory Service', sub:'Ba dịch vụ định danh và ranh giới giữa chúng', mins:8,
body:`
<p class="lead">Ba dịch vụ này đều liên quan tới định danh nhưng dành cho ba loại người dùng khác nhau. Phân biệt được là trả lời đúng gần hết các câu hỏi dạng "nên dùng dịch vụ nào".</p>

<div class="tw"><table class="t">
<thead><tr><th>Dịch vụ</th><th>Dành cho</th><th>Bài toán</th></tr></thead>
<tbody>
<tr><td><strong>IAM Identity Center</strong><br><span class="gloss">trước đây: AWS SSO</span></td><td><strong>Nhân sự của bạn</strong> — nhân viên, nhà thầu</td><td>Một lần đăng nhập để truy cập nhiều AWS account và nhiều ứng dụng SaaS. Thay thế cách tạo IAM user ở từng account</td></tr>
<tr><td><strong>Amazon Cognito</strong></td><td><strong>Người dùng cuối của ứng dụng</strong> — khách hàng dùng app web hoặc mobile</td><td>Đăng ký, đăng nhập, quên mật khẩu, đăng nhập bằng Google hay Facebook, và cấp credential AWS tạm thời cho app</td></tr>
<tr><td><strong>AWS Directory Service</strong></td><td><strong>Hệ thống cần Active Directory</strong></td><td>Chạy Microsoft Active Directory được quản lý trên AWS, hoặc nối AD on-premise với AWS</td></tr>
</tbody></table></div>

<h2>Cognito có hai thành phần</h2>
<ul>
<li><strong>User Pool</strong> — thư mục người dùng. Lo việc đăng ký, đăng nhập, xác thực và trả về token. Đây là phần <em>authentication</em>.</li>
<li><strong>Identity Pool</strong> — đổi token (từ User Pool hoặc từ Google, Facebook) thành credential AWS tạm thời để app gọi trực tiếp S3, DynamoDB. Đây là phần <em>authorization</em> tới tài nguyên AWS.</li>
</ul>

<div class="note tip"><span class="nt">Câu hỏi phân biệt nhanh</span>
<p>Người cần đăng nhập là <strong>đồng nghiệp của bạn</strong> → IAM Identity Center. Là <strong>khách hàng của bạn</strong> → Cognito. Cần một <strong>domain controller Windows</strong> thực sự → Directory Service.</p></div>

<h2>AWS Organizations và SCP</h2>
<p>Khi có nhiều account, <strong>AWS Organizations</strong> cho phép quản lý tất cả dưới một account đơn lẻ gọi là <em>management account</em>. Ba lợi ích chính:</p>
<ul>
<li>Quản lý nhiều account khác nhau nằm dưới quyền một account duy nhất.</li>
<li><strong>Thanh toán hợp nhất</strong> cho tất cả AWS account trong tổ chức.</li>
<li>Tập trung hoá logging và tiêu chuẩn hoá việc phân quyền giữa các account.</li>
</ul>
<p><strong>Service Control Policy (SCP)</strong> là công cụ đặt <em>trần quyền</em> cho các account thành viên. Điểm quan trọng: SCP <strong>không cấp quyền</strong>, nó chỉ giới hạn những quyền tối đa mà IAM trong account đó có thể cấp.</p>
<div class="note warn"><span class="nt">SCP và root user</span>
<p>SCP áp dụng được <strong>cả cho root user</strong> của account thành viên. Đây là cách duy nhất giới hạn được root user — và là một lý do rất mạnh để dùng Organizations. SCP không áp dụng cho chính management account.</p></div>
<p><strong>AWS Control Tower</strong> đứng trên Organizations: nó dựng sẵn một môi trường nhiều account theo thực hành tốt — gọi là <em>landing zone</em> — cùng các guardrail, log tập trung và một account factory để tạo account mới theo khuôn mẫu.</p>
`
},
{
id:'m4-10', title:'Mã hoá, KMS, Secrets Manager, ACM', sub:'Bảo vệ dữ liệu khi lưu và khi truyền', mins:9,
body:`
<p class="lead">Mã hoá có hai tình huống và đề thi phân biệt rất rõ: dữ liệu <strong>khi lưu</strong> (at rest) và dữ liệu <strong>khi truyền</strong> (in transit). Hai tình huống dùng công cụ khác nhau.</p>

<h2>Hai trạng thái của dữ liệu</h2>
<div class="tw"><table class="t">
<thead><tr><th>Trạng thái</th><th>Nghĩa</th><th>Công cụ</th></tr></thead>
<tbody>
<tr><td><strong>At rest</strong><br>khi lưu</td><td>Dữ liệu nằm trên đĩa: S3 object, EBS volume, RDS snapshot, DynamoDB table</td><td><strong>AWS KMS</strong> quản lý khoá; dịch vụ tự mã hoá bằng khoá đó</td></tr>
<tr><td><strong>In transit</strong><br>khi truyền</td><td>Dữ liệu đang đi trên đường: giữa trình duyệt và server, giữa hai dịch vụ</td><td><strong>TLS/HTTPS</strong>, với chứng chỉ do <strong>AWS Certificate Manager</strong> cấp và tự gia hạn</td></tr>
</tbody></table></div>

<h2>AWS KMS — Key Management Service</h2>
<div class="kv">
  <div><b>Làm gì</b><span>Tạo, lưu và quản lý vòng đời khoá mã hoá. Tích hợp sẵn với hầu hết dịch vụ AWS nên bật mã hoá thường chỉ là một ô tích</span></div>
  <div><b>Phạm vi</b><span>Theo Region. Khoá tạo ở Region nào chỉ dùng được ở Region đó — đây là lý do bạn không thể dùng trực tiếp một snapshot đã mã hoá ở Region khác mà phải copy kèm re-encrypt</span></div>
  <div><b>Ba loại khoá</b><span><strong>AWS owned</strong> — AWS quản lý hoàn toàn, bạn không thấy. <strong>AWS managed</strong> — tạo tự động cho từng dịch vụ, miễn phí, bạn xem được nhưng không kiểm soát chính sách. <strong>Customer managed</strong> — bạn tạo, bạn viết key policy, bạn bật xoay vòng; có phí theo khoá và theo request</span></div>
  <div><b>Kiểm toán</b><span>Mọi lần dùng khoá đều được ghi vào CloudTrail — ai giải mã cái gì, lúc nào</span></div>
</div>
<p><strong>AWS CloudHSM</strong> là lựa chọn mạnh hơn: module bảo mật phần cứng dành riêng cho bạn, đạt FIPS 140-2 Level 3, và <em>AWS không có quyền truy cập khoá</em>. Dùng khi quy định buộc bạn phải là bên duy nhất giữ khoá.</p>

<h2>Quản lý bí mật</h2>
<div class="tw"><table class="t">
<thead><tr><th>Dịch vụ</th><th>Dùng cho</th><th>Điểm khác biệt</th></tr></thead>
<tbody>
<tr><td><strong>AWS Secrets Manager</strong></td><td>Mật khẩu database, API key của bên thứ ba, chuỗi kết nối</td><td><strong>Tự động xoay vòng</strong> bí mật, tích hợp sẵn với RDS. Có phí theo bí mật mỗi tháng</td></tr>
<tr><td><strong>Systems Manager Parameter Store</strong></td><td>Tham số cấu hình, và cả bí mật ở mức đơn giản</td><td>Miễn phí ở bậc standard, nhưng <strong>không tự xoay vòng</strong></td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Nếu đề nhấn vào <strong>"tự động xoay vòng mật khẩu database"</strong> thì đáp án là Secrets Manager, không phải Parameter Store. Nếu đề nhấn vào <strong>"lưu cấu hình với chi phí thấp nhất"</strong> thì ngược lại.</p></div>

<h2>AWS Certificate Manager (ACM)</h2>
<ul>
<li>Cấp và tự gia hạn chứng chỉ TLS/SSL <strong>miễn phí</strong> cho dịch vụ AWS.</li>
<li>Tích hợp với ELB, CloudFront, API Gateway — gắn chứng chỉ bằng vài cú bấm.</li>
<li>Chứng chỉ dùng cho <strong>CloudFront phải được tạo ở Region <code>us-east-1</code></strong>, dù phân phối là global. Đây là chi tiết hay bị hỏi.</li>
<li>ACM không gắn chứng chỉ trực tiếp vào EC2 — muốn vậy phải đặt ELB hoặc CloudFront phía trước.</li>
</ul>
`
},
{
id:'m4-11', title:'Bảo vệ chu vi: Shield, WAF, Firewall Manager', sub:'Chống DDoS và tấn công tầng ứng dụng', mins:8,
body:`
<p class="lead">Nhóm dịch vụ này đứng ở rìa ngoài hệ thống, lọc traffic xấu trước khi nó tới ứng dụng của bạn. Đề thi hỏi chủ yếu ở mức "dịch vụ nào chống loại tấn công nào".</p>

<h2>AWS Shield — chống DDoS</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>Shield Standard</th><th>Shield Advanced</th></tr></thead>
<tbody>
<tr><td><strong>Chi phí</strong></td><td>Miễn phí, bật tự động cho mọi khách hàng</td><td>3.000 USD/tháng, cam kết 1 năm</td></tr>
<tr><td><strong>Chống</strong></td><td>Tấn công DDoS phổ biến ở tầng mạng và tầng vận chuyển (L3, L4): SYN flood, UDP reflection</td><td>Thêm bảo vệ tầng ứng dụng (L7) và các cuộc tấn công lớn, tinh vi hơn</td></tr>
<tr><td><strong>Thêm gì</strong></td><td>—</td><td>Truy cập đội <strong>DDoS Response Team</strong> 24/7, báo cáo chi tiết sự cố, và <strong>bảo vệ chi phí</strong> — AWS hoàn lại phần chi phí tăng do bị tấn công</td></tr>
</tbody></table></div>

<h2>AWS WAF — Web Application Firewall</h2>
<p>WAF lọc request HTTP/HTTPS ở <strong>tầng 7</strong> dựa trên nội dung request, không chỉ dựa trên IP và port. Nó chặn được những thứ mà firewall mạng không thấy:</p>
<ul>
<li>SQL injection và cross-site scripting (XSS).</li>
<li>Chặn theo địa lý (geo blocking), theo IP, theo chuỗi trong header hoặc body.</li>
<li>Giới hạn tần suất (rate limiting) để chống brute force và quét tự động.</li>
<li>Dùng được các <strong>managed rule group</strong> do AWS và các hãng bảo mật soạn sẵn.</li>
</ul>
<p>WAF gắn vào CloudFront, Application Load Balancer, API Gateway, AppSync hoặc Cognito user pool.</p>

<h2>Các dịch vụ liên quan</h2>
<div class="kv">
  <div><b>AWS Firewall Manager</b><span>Quản lý tập trung các quy tắc WAF, Shield Advanced, Security Group và Network Firewall trên <strong>nhiều account</strong> trong một Organization. Dùng khi cần áp một chính sách bảo mật thống nhất cho cả tổ chức</span></div>
  <div><b>AWS Network Firewall</b><span>Firewall có trạng thái ở mức VPC, kiểm soát traffic ra vào VPC với luật chi tiết hơn Security Group và NACL</span></div>
  <div><b>Amazon Route 53 Resolver DNS Firewall</b><span>Chặn truy vấn DNS tới các tên miền độc hại, dùng để ngăn malware gọi về máy chủ điều khiển</span></div>
</div>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Ba lớp bảo vệ dễ lẫn:</p>
<ul>
<li><strong>Security Group</strong> và <strong>NACL</strong> — lọc theo IP, port, protocol. Ở tầng 3/4, trong VPC.</li>
<li><strong>WAF</strong> — lọc theo nội dung HTTP. Ở tầng 7, trước ứng dụng.</li>
<li><strong>Shield</strong> — hấp thụ tấn công thể tích lớn. Ở rìa mạng AWS.</li>
</ul>
<p>Nếu đề nói "chặn SQL injection" → WAF. "Chặn tấn công làm nghẽn băng thông" → Shield. "Chỉ cho phép port 443 từ một dải IP" → Security Group.</p></div>
`
},
{
id:'m4-12', title:'Phát hiện, ghi nhận và kiểm toán', sub:'GuardDuty, Inspector, Macie, Security Hub, Detective, CloudTrail, Config', mins:10,
body:`
<p class="lead">Nhóm này trả lời ba câu hỏi khác nhau: <em>có gì bất thường không</em>, <em>có lỗ hổng nào không</em>, và <em>ai đã làm gì</em>. Lẫn ba câu hỏi này là nguyên nhân mất điểm phổ biến nhất của miền bảo mật.</p>

<h2>Bốn dịch vụ phát hiện</h2>
<div class="tw"><table class="t">
<thead><tr><th>Dịch vụ</th><th>Phát hiện gì</th><th>Dựa trên</th></tr></thead>
<tbody>
<tr><td><strong>Amazon GuardDuty</strong></td><td><strong>Hoạt động đáng ngờ</strong> và hành vi độc hại: đăng nhập từ nơi lạ, EC2 gọi về server điều khiển botnet, dò quét cổng</td><td>Phân tích log (CloudTrail, VPC Flow Logs, DNS log) bằng học máy và nguồn tin tình báo về mối đe doạ</td></tr>
<tr><td><strong>Amazon Inspector</strong></td><td><strong>Lỗ hổng</strong> trong EC2, container image trong ECR, và Lambda function: CVE đã biết, cấu hình mạng phơi ra ngoài</td><td>Quét tự động và liên tục khi có thay đổi</td></tr>
<tr><td><strong>Amazon Macie</strong></td><td><strong>Dữ liệu nhạy cảm</strong> trong S3: số thẻ, số căn cước, thông tin y tế, credential</td><td>Học máy nhận dạng mẫu dữ liệu, chỉ làm việc với S3</td></tr>
<tr><td><strong>Amazon Detective</strong></td><td>Không phát hiện — nó <strong>điều tra</strong>. Dựng đồ thị quan hệ giữa các sự kiện để tìm nguyên nhân gốc của một phát hiện</td><td>Dữ liệu từ GuardDuty, CloudTrail, VPC Flow Logs</td></tr>
</tbody></table></div>
<div class="note tip"><span class="nt">Cách nhớ bằng ba chữ</span>
<p><strong>G</strong>uardDuty — <em>hành vi</em> lạ. <strong>I</strong>nspector — <em>lỗ hổng</em>. <strong>M</strong>acie — <em>dữ liệu</em> nhạy cảm. <strong>D</strong>etective — <em>điều tra</em> sau khi đã có phát hiện.</p></div>

<h2>AWS Security Hub</h2>
<p>Security Hub gom phát hiện từ GuardDuty, Inspector, Macie, Firewall Manager và các công cụ bên thứ ba vào <strong>một bảng điều khiển duy nhất</strong>, chuẩn hoá định dạng, và chấm điểm mức độ tuân thủ theo các chuẩn như CIS AWS Foundations Benchmark hoặc PCI DSS. Nó không tự phát hiện gì — nó tổng hợp.</p>

<h2>Hai dịch vụ ghi nhận — cặp hay lẫn nhất của đề thi</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>AWS CloudTrail</th><th>AWS Config</th></tr></thead>
<tbody>
<tr><td><strong>Câu hỏi nó trả lời</strong></td><td><em>AI</em> đã làm <em>GÌ</em>, <em>KHI NÀO</em>, <em>TỪ ĐÂU</em>?</td><td>Cấu hình tài nguyên <em>HIỆN TẠI</em> là gì, và nó <em>ĐÃ THAY ĐỔI</em> thế nào theo thời gian?</td></tr>
<tr><td><strong>Ghi lại</strong></td><td>Mọi lời gọi API trong account — từ Console, CLI, SDK, và từ dịch vụ AWS</td><td>Ảnh chụp cấu hình của từng tài nguyên qua từng thời điểm</td></tr>
<tr><td><strong>Dùng để</strong></td><td>Kiểm toán, điều tra sự cố, truy vết hành vi</td><td>Kiểm tra tuân thủ với quy tắc bạn đặt ra, phát hiện cấu hình lệch chuẩn</td></tr>
<tr><td><strong>Ví dụ câu trả lời</strong></td><td>"User <code>bob</code> đã gọi <code>ec2:TerminateInstances</code> lúc 14:03 từ IP 1.2.3.4"</td><td>"Security Group này đã mở port 22 ra 0.0.0.0/0 từ ngày 10/12, vi phạm quy tắc"</td></tr>
</tbody></table></div>
<p>CloudTrail mặc định lưu <strong>90 ngày lịch sử sự kiện</strong> trong Console. Muốn giữ lâu hơn, phải tạo một <em>trail</em> ghi vào S3.</p>

<div class="note warn"><span class="nt">Và đừng lẫn với CloudWatch</span>
<p><strong>CloudWatch</strong> là giám sát <em>hiệu năng và vận hành</em>: metric, log ứng dụng, alarm theo ngưỡng. Nó trả lời "hệ thống đang khoẻ không". Ba dịch vụ CloudTrail, Config, CloudWatch rất hay xuất hiện cùng nhau trong một câu hỏi bốn lựa chọn.</p></div>

<h2>AWS Artifact và Audit Manager</h2>
<div class="kv">
  <div><b>AWS Artifact</b><span>Cổng tải <strong>báo cáo tuân thủ</strong> của AWS: ISO 27001, SOC 1/2/3, PCI DSS, và các thoả thuận như BAA cho HIPAA. Miễn phí. Đây là nơi bạn lấy bằng chứng để đưa cho auditor của mình</span></div>
  <div><b>AWS Audit Manager</b><span>Tự động thu thập bằng chứng từ chính môi trường của bạn và dựng báo cáo theo khuôn khổ kiểm toán. Khác Artifact: Artifact cho bằng chứng về <em>AWS</em>, Audit Manager cho bằng chứng về <em>bạn</em></span></div>
</div>
<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>"Cần bản sao chứng nhận SOC 2 của AWS để nộp cho khách hàng" → <strong>Artifact</strong>. "Cần tự động thu thập bằng chứng cho kỳ kiểm toán của chính công ty" → <strong>Audit Manager</strong>. Rất nhiều người chọn ngược hai cái này.</p></div>
`
},
{
id:'m4-13', title:'Tài nguyên hỗ trợ và tối ưu', sub:'AWS Support, Personal Health Dashboard, Trusted Advisor', mins:8,
body:`
<p class="lead">Ba tài nguyên này giải ba nhu cầu khác nhau khi hệ thống đang chạy: <strong>kỹ thuật</strong> (có vấn đề cần người giúp), <strong>theo dõi</strong> (hệ thống đang thế nào), và <strong>tối ưu</strong> (nên cải thiện gì).</p>

<h2>Ba nhu cầu</h2>
<div class="tw"><table class="t">
<thead><tr><th>Nhu cầu</th><th>Biểu hiện</th><th>Tài nguyên</th></tr></thead>
<tbody>
<tr><td><strong>Kỹ thuật</strong></td><td>Sự cố xảy ra, không hiểu cách làm, gặp lỗi khi phát triển, thiếu kinh nghiệm</td><td>AWS Support</td></tr>
<tr><td><strong>Theo dõi</strong></td><td>Cần biết tình trạng, hiệu suất, cảnh báo, và thông tin chi tiết đã cá nhân hoá</td><td>AWS Health Dashboard</td></tr>
<tr><td><strong>Tối ưu</strong></td><td>Cần cải thiện hiệu năng, bảo mật, khả năng phục hồi, chi phí theo best practice</td><td>AWS Trusted Advisor</td></tr>
</tbody></table></div>

<h2>AWS Health Dashboard</h2>
<p>Trước đây gọi là Personal Health Dashboard. <strong>Miễn phí</strong>, giúp theo dõi tình trạng và hiệu suất của các dịch vụ AWS mà bạn đang dùng, với bốn đặc điểm:</p>
<ul>
<li><strong>Real-time alerts</strong> — thông báo về sự kiện có thể ảnh hưởng tới tài nguyên AWS của bạn: gián đoạn, đổi lịch bảo trì, cập nhật.</li>
<li><strong>Details about events</strong> — mỗi cảnh báo gồm sự kiện, mức độ nghiêm trọng, thời gian dự kiến khắc phục và hướng dẫn khắc phục.</li>
<li><strong>Personalized</strong> — chỉ hiển thị thông tin liên quan trực tiếp tới account và tài nguyên của bạn. Đây là điểm khác với trang trạng thái công khai của AWS.</li>
<li><strong>Tracks scheduled changes</strong> — xem các thay đổi theo lịch trình với hạ tầng đang hỗ trợ tài nguyên của bạn.</li>
</ul>

<h2>AWS Trusted Advisor — năm hạng mục kiểm tra</h2>
<p>Trusted Advisor hoạt động bằng cách <strong>liên tục đánh giá</strong> hệ thống AWS của bạn và đưa ra khuyến nghị theo năm hạng mục:</p>
<div class="tw"><table class="t">
<thead><tr><th>Hạng mục</th><th>Kiểm tra gì</th></tr></thead>
<tbody>
<tr><td><strong>Cost Optimization</strong></td><td>Tài nguyên chưa sử dụng hoặc được cấp hạn mức quá cao, để tối ưu chi phí</td></tr>
<tr><td><strong>Performance</strong></td><td>Đề xuất cải thiện hiệu năng: dùng instance type phù hợp, bật cache</td></tr>
<tr><td><strong>Security</strong></td><td>Cấu hình có thể gây rủi ro và biện pháp khắc phục: bucket S3 mở công khai, Security Group mở rộng, access key của root</td></tr>
<tr><td><strong>Fault Tolerance</strong></td><td>Đề xuất cải thiện khả năng phục hồi: bật sao lưu, triển khai multi-AZ</td></tr>
<tr><td><strong>Service Limits</strong></td><td>Theo dõi tài nguyên đang gần đến mức giới hạn mà AWS đặt ra</td></tr>
</tbody></table></div>
<div class="note warn"><span class="nt">Mức truy cập theo gói Support</span>
<p>Mọi account đều xem được <strong>một phần</strong> Trusted Advisor — chủ yếu là các kiểm tra bảo mật cơ bản và service limits. Muốn <strong>toàn bộ</strong> các kiểm tra của cả năm hạng mục, bạn cần gói <strong>Business</strong> hoặc <strong>Enterprise</strong>. Chi tiết về các gói nằm ở module 10.</p></div>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Phân biệt ba thứ: <strong>Trusted Advisor</strong> quét tài nguyên thật và khuyến nghị theo best practice. <strong>Well-Architected Tool</strong> dựa trên câu trả lời bạn tự khai cho bộ câu hỏi. <strong>Compute Optimizer</strong> chỉ tập trung vào việc chọn đúng kích cỡ tài nguyên compute dựa trên dữ liệu sử dụng thật.</p></div>
`
}
]);
