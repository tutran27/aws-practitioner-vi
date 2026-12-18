/* ===== Bài bổ sung: các dịch vụ in-scope CLF-C02 chưa được phủ ===== */

AWSX.addLessons('m3', [
{
id:'m3-7', title:'Bộ công cụ di chuyển đầy đủ', sub:'Bốn chặng của một dự án migration, và dịch vụ đứng ở mỗi chặng', mins:10,
body:`
<p class="lead">Bài m3-5 đã nói về <strong>7 chữ R</strong> — chiến lược. Bài này nói về <strong>công cụ</strong>. Đề rất hay hỏi dạng "công ty đang ở bước X của dự án di chuyển, nên dùng dịch vụ nào", và cách phân biệt là nhìn xem họ đang ở chặng nào.</p>

<h2>Bốn chặng, theo đúng thứ tự thực tế</h2>
<div class="tw"><table class="t">
<thead><tr><th>Chặng</th><th>Câu hỏi của doanh nghiệp</th><th>Dịch vụ</th></tr></thead>
<tbody>
<tr><td><strong>1. Khảo sát</strong></td><td>Chúng tôi đang có những máy chủ nào, chạy gì, phụ thuộc vào nhau ra sao?</td><td><strong>Application Discovery Service</strong></td></tr>
<tr><td><strong>2. Ước tính</strong></td><td>Lên AWS thì tốn bao nhiêu, có rẻ hơn hiện tại không?</td><td><strong>Migration Evaluator</strong></td></tr>
<tr><td><strong>3. Thực thi</strong></td><td>Chuyển máy chủ và dữ liệu sang bằng cách nào?</td><td><strong>MGN</strong> (máy chủ) · <strong>DMS</strong> (database) · <strong>Snow Family</strong> (dữ liệu lớn)</td></tr>
<tr><td><strong>4. Theo dõi</strong></td><td>Đang đi tới đâu rồi, còn bao nhiêu máy chưa chuyển?</td><td><strong>Migration Hub</strong></td></tr>
</tbody></table></div>

<h2>AWS Application Discovery Service</h2>
<p>Thu thập thông tin về hạ tầng on-premise: cấu hình máy chủ, mức sử dụng CPU và RAM, và quan trọng nhất là <strong>quan hệ phụ thuộc giữa các máy</strong> — biết máy nào gọi máy nào để không chuyển nửa vời rồi đứt dịch vụ. Có hai chế độ:</p>
<div class="kv">
  <div><b>Agentless</b><span>Gắn một appliance vào VMware vCenter. Không cài gì lên từng máy, nhưng chỉ thấy được mức máy ảo</span></div>
  <div><b>Agent-based</b><span>Cài agent lên từng máy chủ. Thấy được cả tiến trình đang chạy và kết nối mạng, nên dựng được sơ đồ phụ thuộc chi tiết</span></div>
</div>
<p>Dữ liệu thu được đổ thẳng vào Migration Hub.</p>

<h2>Migration Evaluator</h2>
<p>Trước đây tên là TSO Logic. Nhận dữ liệu khảo sát rồi trả về một <strong>business case</strong>: chi phí hiện tại so với chi phí dự kiến trên AWS, kèm gợi ý chọn instance cho đúng kích cỡ. Đây là công cụ dành cho người <strong>đi thuyết phục ban lãnh đạo duyệt ngân sách</strong>, không phải cho kỹ sư.</p>
<div class="note"><span class="nt">Phân biệt với Pricing Calculator</span>
<p><strong>Pricing Calculator</strong> để bạn tự nhập cấu hình mong muốn rồi ra giá — dùng khi thiết kế hệ thống mới. <strong>Migration Evaluator</strong> tự đo hạ tầng đang có rồi ra giá — dùng khi định chuyển hạ tầng cũ lên.</p></div>

<h2>AWS Application Migration Service (MGN)</h2>
<p>Dịch vụ <strong>rehost</strong> (lift-and-shift) chính thức hiện nay, thay cho Server Migration Service đã ngừng. Cài agent lên máy nguồn, nó sao chép liên tục ở mức block sang AWS, tới khi cắt chuyển thì khởi động bản sao thành EC2 instance. Vì sao chép chạy nền nên <strong>thời gian dừng khi cắt chuyển rất ngắn</strong>.</p>

<h2>AWS Migration Hub</h2>
<p>Một màn hình duy nhất theo dõi tiến độ toàn dự án, gom dữ liệu từ Discovery Service, MGN và DMS. Không tự di chuyển gì cả — nó chỉ <strong>quan sát và báo cáo</strong>.</p>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Đề mô tả "cần hiểu các máy chủ phụ thuộc nhau thế nào <em>trước khi</em> lập kế hoạch" → <strong>Application Discovery Service</strong>, không phải Migration Hub. Migration Hub chỉ hiển thị tiến độ sau khi dự án đã bắt đầu. Còn "cần con số chi phí để trình lên lãnh đạo" → <strong>Migration Evaluator</strong>.</p></div>
`
}
]);

AWSX.addLessons('m7', [
{
id:'m7-11', title:'Desktop ảo và ứng dụng streaming', sub:'WorkSpaces, AppStream 2.0 và WorkSpaces Secure Browser — nhóm End User Computing', mins:9,
body:`
<p class="lead">Nhóm <strong>End User Computing</strong> trả lời một nhu cầu rất cụ thể: nhân viên, nhà thầu hoặc sinh viên cần một môi trường làm việc, nhưng doanh nghiệp không muốn phát máy tính cấu hình cao hoặc không muốn dữ liệu nằm trên máy cá nhân của họ. Cả ba dịch vụ đều <strong>chạy trên AWS và chỉ truyền hình ảnh màn hình xuống thiết bị</strong> — dữ liệu không rời khỏi cloud.</p>

<h2>Ba dịch vụ, ba mức độ</h2>
<div class="tw"><table class="t">
<thead><tr><th></th><th>Cung cấp cái gì</th><th>Dữ liệu người dùng</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><strong>WorkSpaces</strong></td><td>Trọn một <strong>desktop ảo</strong> Windows hoặc Linux</td><td><strong>Giữ lại</strong> — đăng nhập lần sau vẫn thấy file và cài đặt cũ</td><td>Nhân viên toàn thời gian cần máy làm việc hằng ngày; thay thế laptop công ty</td></tr>
<tr><td><strong>AppStream 2.0</strong></td><td>Chỉ <strong>một hoặc vài ứng dụng</strong>, stream qua trình duyệt</td><td><strong>Không giữ</strong> — mỗi phiên là một môi trường mới</td><td>Phát một phần mềm nặng (CAD, phân tích, phần mềm chuyên ngành) cho nhiều người dùng không thường xuyên</td></tr>
<tr><td><strong>WorkSpaces Secure Browser</strong></td><td>Chỉ <strong>một trình duyệt</strong> được quản lý</td><td><strong>Không giữ</strong> — chạy trong container dùng một lần</td><td>Nhà thầu hoặc máy cá nhân chỉ cần vào vài web nội bộ hoặc ứng dụng SaaS</td></tr>
</tbody></table></div>

<h2>Amazon WorkSpaces</h2>
<p>Desktop-as-a-Service được quản lý hoàn toàn. AWS lo phần cứng, hệ điều hành nền và hạ tầng; doanh nghiệp chỉ chọn cấu hình và gán cho người dùng. Hai điểm hay ra đề:</p>
<ul>
<li><strong>Persistent</strong> — máy ảo tồn tại lâu dài, thuộc về một người dùng cụ thể, giữ nguyên file và phần mềm đã cài giữa các lần đăng nhập.</li>
<li>Hai kiểu tính tiền: <strong>theo tháng</strong> cho người dùng toàn thời gian, và <strong>theo giờ</strong> cho người dùng không thường xuyên.</li>
</ul>
<p>Vì dữ liệu nằm trong AWS chứ không nằm trên laptop, mất máy không đồng nghĩa với mất dữ liệu — đây là lý do ngành tài chính và y tế hay dùng.</p>

<h2>Amazon AppStream 2.0</h2>
<p>Thay vì phát cả desktop, AppStream phát <strong>ứng dụng</strong>: người dùng mở trình duyệt, ứng dụng hiện ra như chạy trên máy họ, nhưng thực chất đang chạy trên EC2 phía AWS. Nhờ vậy một máy tính văn phòng yếu vẫn dùng được phần mềm đòi GPU. Môi trường <strong>không lưu trạng thái</strong>: mỗi phiên bắt đầu từ ảnh gốc, nên phù hợp với phòng lab, lớp học, bản dùng thử phần mềm.</p>

<h2>Amazon WorkSpaces Secure Browser</h2>
<p>Tên cũ là Amazon WorkSpaces Web. Đây là <strong>một trình duyệt được host trên cloud</strong>: trang web thực sự được tải và chạy trong một container dùng một lần ở phía AWS, chỉ hình ảnh truyền về trình duyệt sẵn có của người dùng. Hệ quả:</p>
<ul>
<li>Không cần cài phần mềm client, không cần VPN, không cần quản lý thiết bị của người dùng.</li>
<li>Nội dung web <strong>không bao giờ chạm vào máy cá nhân</strong> — chặn được đường lây nhiễm và đường rò rỉ dữ liệu.</li>
<li>Rẻ hơn desktop ảo đầy đủ, vì chỉ phát một trình duyệt.</li>
</ul>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Ba từ khoá phân biệt nhanh: đề nói <strong>"desktop"</strong> hoặc <strong>"thay thế máy tính nhân viên"</strong> → WorkSpaces. Nói <strong>"một ứng dụng cụ thể"</strong> hoặc <strong>"stream phần mềm"</strong> → AppStream 2.0. Nói <strong>"chỉ cần truy cập web nội bộ"</strong>, <strong>"nhà thầu"</strong>, <strong>"thiết bị cá nhân / BYOD"</strong> → WorkSpaces Secure Browser.</p></div>
`
}
]);

AWSX.addLessons('m8', [
{
id:'m8-14', title:'AWS Backup và Elastic Disaster Recovery', sub:'Sao lưu tập trung, và khôi phục cả hệ thống khi mất trung tâm dữ liệu', mins:9,
body:`
<p class="lead">Hai dịch vụ này hay bị nhầm vì cùng nói chuyện "khôi phục". Khác biệt nằm ở câu hỏi chúng trả lời: <strong>Backup</strong> trả lời "lấy lại dữ liệu đã mất", còn <strong>Elastic Disaster Recovery</strong> trả lời "chạy lại cả hệ thống ở nơi khác".</p>

<h2>AWS Backup</h2>
<p>Một nơi duy nhất để đặt chính sách sao lưu cho nhiều dịch vụ: EBS, EFS, FSx, RDS, Aurora, DynamoDB, Storage Gateway, EC2. Trước khi có nó, mỗi dịch vụ có cơ chế snapshot riêng và không ai nắm được bức tranh chung.</p>
<div class="kv">
  <div><b>Backup plan</b><span>Lịch chạy, thời gian giữ, và nơi lưu — khai báo một lần rồi áp cho nhiều tài nguyên</span></div>
  <div><b>Gán theo tag</b><span>Tài nguyên mang tag chỉ định sẽ tự được đưa vào kế hoạch, kể cả tài nguyên tạo sau này</span></div>
  <div><b>Backup Vault Lock</b><span>Khoá bản sao lưu ở chế độ <strong>WORM</strong> — không ai xoá được, kể cả tài khoản root. Đây là lá chắn cuối cùng trước ransomware</span></div>
  <div><b>Sao chép liên Region</b><span>Đẩy bản sao sang Region khác để chịu được sự cố cấp Region, và đáp ứng yêu cầu tuân thủ</span></div>
</div>

<h2>AWS Elastic Disaster Recovery (DRS)</h2>
<p>Thế hệ kế tiếp của CloudEndure Disaster Recovery. Cài agent lên máy chủ nguồn — có thể là máy vật lý, máy ảo, hay máy trên cloud khác — rồi nó <strong>sao chép liên tục ở mức block</strong> sang một vùng lưu trữ giá rẻ trong AWS.</p>
<p>Điểm làm nên giá trị: ở trạng thái bình thường <strong>không có EC2 instance nào chạy</strong>, chỉ tốn tiền lưu trữ và một máy chủ sao chép nhỏ. Khi có sự cố, DRS mới dựng instance đầy đủ từ dữ liệu đã sao chép. Nhờ vậy doanh nghiệp có site dự phòng mà không phải nuôi một trung tâm dữ liệu thứ hai.</p>
<div class="tw"><table class="t">
<thead><tr><th>Chỉ số</th><th>Giá trị</th></tr></thead>
<tbody>
<tr><td><strong>RPO</strong> — mất bao nhiêu dữ liệu</td><td>Tính bằng <strong>giây</strong>, có thể xuống dưới một giây</td></tr>
<tr><td><strong>RTO</strong> — bao lâu thì chạy lại được</td><td>Thường <strong>5–20 phút</strong>, phụ thuộc chủ yếu vào thời gian khởi động hệ điều hành</td></tr>
</tbody></table></div>
<p>Dữ liệu sao chép nằm trong VPC của chính khách hàng, và DRS cho phép <strong>diễn tập khôi phục</strong> mà không làm gián đoạn hệ thống thật — điều mà kế hoạch DR trên giấy không bao giờ chứng minh được.</p>

<h2>Chọn cái nào</h2>
<div class="tw"><table class="t">
<thead><tr><th>Tình huống</th><th>Dịch vụ</th></tr></thead>
<tbody>
<tr><td>Lỡ xoá một bảng DynamoDB, cần lấy lại bản tuần trước</td><td><strong>AWS Backup</strong></td></tr>
<tr><td>Cần chứng minh với kiểm toán rằng mọi volume đều được sao lưu theo chính sách</td><td><strong>AWS Backup</strong></td></tr>
<tr><td>Trung tâm dữ liệu on-premise cháy, cần toàn bộ ứng dụng chạy lại trên AWS trong 15 phút</td><td><strong>Elastic Disaster Recovery</strong></td></tr>
<tr><td>Muốn có site dự phòng nhưng không chịu nổi chi phí nuôi hạ tầng thứ hai</td><td><strong>Elastic Disaster Recovery</strong></td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>DRS nghe giống MGN vì cả hai đều sao chép máy chủ sang AWS. Khác nhau ở <strong>mục đích</strong>: <strong>MGN</strong> chuyển hẳn sang AWS rồi tắt máy cũ — đi một chiều. <strong>DRS</strong> giữ máy cũ chạy và chỉ bật bản sao khi có sự cố — phòng hờ lâu dài.</p></div>
`
}
]);

AWSX.addLessons('m9', [
{
id:'m9-15', title:'Amazon OpenSearch Service', sub:'Tìm kiếm và phân tích log ở quy mô lớn — và khi nào không nên dùng nó', mins:8,
body:`
<p class="lead">OpenSearch là dịch vụ được quản lý của AWS cho OpenSearch và Elasticsearch — công cụ <strong>tìm kiếm và phân tích</strong> trên khối lượng văn bản và log lớn. Nó hay xuất hiện trong đề như một đáp án gần đúng, nên biết ranh giới của nó quan trọng hơn biết chi tiết bên trong.</p>

<h2>Nó làm được gì</h2>
<div class="kv">
  <div><b>Tìm kiếm toàn văn</b><span>Đánh chỉ mục văn bản rồi trả kết quả theo độ liên quan, chịu được lỗi chính tả và từ đồng nghĩa. Đây là thứ đứng sau ô tìm kiếm của nhiều trang thương mại điện tử</span></div>
  <div><b>Phân tích log</b><span>Gom log từ nhiều nguồn, truy vấn tức thời, và dựng dashboard bằng <strong>OpenSearch Dashboards</strong> để theo dõi lỗi và hành vi hệ thống</span></div>
  <div><b>Giám sát gần thời gian thực</b><span>Dữ liệu vừa ghi vào đã truy vấn được, nên hợp với việc dò bất thường và điều tra sự cố đang diễn ra</span></div>
</div>
<p>Nguồn dữ liệu phổ biến: Kinesis Data Firehose, CloudWatch Logs, và agent trên máy chủ.</p>

<h2>Phân biệt với bốn dịch vụ hay bị nhầm</h2>
<div class="tw"><table class="t">
<thead><tr><th>Nếu đề nói</th><th>Đáp án</th><th>Vì sao không phải OpenSearch</th></tr></thead>
<tbody>
<tr><td>Truy vấn SQL trực tiếp trên file để sẵn trong S3, không muốn dựng hạ tầng</td><td><strong>Athena</strong></td><td>Athena serverless và trả tiền theo lượng dữ liệu quét; OpenSearch phải nuôi cụm chạy liên tục</td></tr>
<tr><td>Kho dữ liệu phân tích cho báo cáo kinh doanh, truy vấn phức tạp trên hàng tỉ dòng</td><td><strong>Redshift</strong></td><td>Redshift là data warehouse quan hệ, tối ưu cho phép tính tổng hợp chứ không cho tìm kiếm văn bản</td></tr>
<tr><td>Nhân viên hỏi bằng câu hỏi tự nhiên và muốn nhận câu trả lời từ tài liệu nội bộ</td><td><strong>Kendra</strong></td><td>Kendra là tìm kiếm thông minh có hiểu ngôn ngữ; OpenSearch khớp từ khoá và độ liên quan</td></tr>
<tr><td>Chỉ cần xem và lọc log của một ứng dụng, không cần hạ tầng riêng</td><td><strong>CloudWatch Logs</strong></td><td>Dùng OpenSearch cho việc này là thừa và đắt</td></tr>
</tbody></table></div>
<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Từ khoá nhận dạng OpenSearch là <strong>"tìm kiếm"</strong> đi kèm <strong>"khối lượng lớn"</strong>, hoặc <strong>"phân tích log tập trung từ nhiều nguồn"</strong>. Nếu đề chỉ nói "lưu và xem log" mà không nói tìm kiếm hay nhiều nguồn, đáp án gần như luôn là CloudWatch Logs.</p></div>
`
},
{
id:'m9-16', title:'Amplify, AppSync và IoT Core', sub:'Ba dịch vụ cho ứng dụng frontend và thiết bị kết nối', mins:9,
body:`
<p class="lead">Ba dịch vụ này nằm ở rìa chương trình CLF-C02 — đề không hỏi sâu, nhưng hỏi <strong>nhận biết</strong>: nghe mô tả thì biết đó là dịch vụ nào.</p>

<h2>AWS Amplify</h2>
<p>Bộ công cụ cho nhà phát triển <strong>web và mobile</strong> dựng trọn ứng dụng mà không phải tự lắp hạ tầng. Amplify gói lại những thứ một ứng dụng frontend luôn cần:</p>
<ul>
<li><strong>Hosting</strong> cho web tĩnh và ứng dụng một trang, kèm CDN và chứng chỉ HTTPS.</li>
<li><strong>CI/CD</strong>: nối với kho Git, mỗi lần push là tự build và triển khai.</li>
<li>Gắn sẵn các dịch vụ nền phía sau — xác thực (Cognito), lưu trữ (S3), API, database.</li>
</ul>
<p>Từ khoá: <strong>"nhà phát triển frontend"</strong>, <strong>"triển khai nhanh web app"</strong>, <strong>"không muốn quản lý backend"</strong>.</p>

<h2>AWS AppSync</h2>
<p>Dịch vụ được quản lý cho <strong>GraphQL API</strong>. Khác với REST — nơi client phải gọi nhiều endpoint rồi tự ghép dữ liệu — GraphQL cho client mô tả đúng những trường nó cần trong <strong>một lần gọi</strong>, và AppSync đi lấy từ nhiều nguồn (DynamoDB, Lambda, RDS, HTTP) rồi trả về một kết quả gộp.</p>
<p>Hai điểm hay được nhắc: AppSync hỗ trợ <strong>real-time</strong> qua subscription — dữ liệu đổi ở server thì client tự nhận được, dùng cho chat và bảng điều khiển trực tiếp; và hỗ trợ <strong>offline</strong> — ứng dụng mobile vẫn dùng được khi mất mạng rồi đồng bộ lại sau.</p>
<div class="note"><span class="nt">Phân biệt với API Gateway</span>
<p><strong>API Gateway</strong> cho REST và WebSocket API — mỗi endpoint trả một hình dạng dữ liệu cố định. <strong>AppSync</strong> cho GraphQL — client tự quyết định lấy gì. Đề nhắc chữ <strong>GraphQL</strong> thì gần như chắc chắn là AppSync.</p></div>

<h2>AWS IoT Core</h2>
<p>Cửa ngõ kết nối <strong>thiết bị vật lý</strong> với AWS: cảm biến, xe, máy móc nhà xưởng, thiết bị gia dụng. Nó giải quyết ba vấn đề mà thiết bị IoT luôn gặp:</p>
<div class="kv">
  <div><b>Kết nối hàng tỉ thiết bị</b><span>Dùng giao thức nhẹ <strong>MQTT</strong> phù hợp với thiết bị yếu và mạng chập chờn, thay vì HTTP nặng</span></div>
  <div><b>Xác thực từng thiết bị</b><span>Mỗi thiết bị có chứng chỉ riêng và policy riêng, nên một thiết bị bị chiếm quyền không kéo theo cả đội</span></div>
  <div><b>Device Shadow</b><span>Bản sao trạng thái thiết bị lưu trên cloud. Ứng dụng đọc và ghi trạng thái qua shadow, nên vẫn làm việc được <strong>khi thiết bị đang offline</strong>; thiết bị online lại sẽ tự đồng bộ</span></div>
</div>
<p><strong>Rules Engine</strong> định tuyến dữ liệu từ thiết bị sang dịch vụ khác — đẩy vào DynamoDB, gọi Lambda, bắn SNS khi vượt ngưỡng — mà không cần viết máy chủ trung gian.</p>
<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Đề mô tả <strong>cảm biến</strong>, <strong>thiết bị</strong>, <strong>nhà máy</strong>, <strong>xe</strong> gửi dữ liệu lên cloud → IoT Core. Đừng chọn Kinesis chỉ vì thấy chữ "dữ liệu theo luồng": Kinesis nhận luồng dữ liệu nhưng không quản lý danh tính thiết bị, không nói MQTT và không có device shadow.</p></div>
`
},
{
id:'m9-17', title:'Service Quotas và License Manager', sub:'Hai công cụ quản trị trả lời "vì sao tôi không tạo thêm được" và "chúng tôi có vi phạm bản quyền không"', mins:7,
body:`
<p class="lead">Hai dịch vụ nhỏ nhưng nằm trong danh sách in-scope, và mỗi cái trả lời đúng một câu hỏi rất cụ thể mà đề hay dựng thành tình huống.</p>

<h2>Service Quotas</h2>
<p>Mọi tài khoản AWS đều có <strong>hạn mức</strong> cho từng dịch vụ: số EC2 instance chạy đồng thời, số VPC mỗi Region, số bucket S3, số hàm Lambda chạy song song. Hạn mức tồn tại để một cấu hình sai hoặc một tài khoản bị chiếm quyền không thể tạo ra hoá đơn khổng lồ.</p>
<div class="kv">
  <div><b>Xem hạn mức hiện tại</b><span>Một nơi duy nhất liệt kê hạn mức của mọi dịch vụ, thay vì phải tra tài liệu từng dịch vụ</span></div>
  <div><b>Yêu cầu tăng</b><span>Gửi đề nghị nâng hạn mức ngay trong console, không cần mở ticket support</span></div>
  <div><b>Cảnh báo trước khi chạm trần</b><span>Đặt alarm CloudWatch trên mức sử dụng so với hạn mức — biết trước thay vì phát hiện lúc triển khai thất bại</span></div>
</div>
<p>Phân biệt hai loại: <strong>soft limit</strong> xin tăng được, <strong>hard limit</strong> là giới hạn kỹ thuật không đổi.</p>
<div class="note"><span class="nt">Tình huống điển hình</span>
<p>"Nhóm vận hành không khởi chạy thêm được EC2 instance dù chưa tới ngân sách, cần xem và nâng giới hạn" → <strong>Service Quotas</strong>. Không phải Trusted Advisor — Trusted Advisor <em>cảnh báo</em> khi sắp chạm hạn mức, nhưng việc xem và xin nâng nằm ở Service Quotas.</p></div>

<h2>AWS License Manager</h2>
<p>Quản lý <strong>giấy phép phần mềm</strong> mà doanh nghiệp đã mua từ bên thứ ba — Windows Server, SQL Server, Oracle, SAP — khi đem lên chạy trên AWS. Đây là mô hình <strong>BYOL</strong>, bring your own license.</p>
<p>Vấn đề nó giải quyết: giấy phép thường tính theo số core hoặc số socket vật lý. Khi máy ảo được tạo và xoá liên tục, không ai biết đang dùng vượt bao nhiêu — và kiểm toán bản quyền là một khoản phạt rất đắt.</p>
<ul>
<li>Khai báo <strong>quy tắc giấy phép</strong> theo đúng hợp đồng đã ký.</li>
<li>Theo dõi mức sử dụng thực tế trên EC2, on-premise và cả cloud khác, trong nhiều tài khoản qua Organizations.</li>
<li><strong>Chặn</strong> việc khởi chạy instance làm vượt số giấy phép, thay vì chỉ cảnh báo sau khi đã vi phạm.</li>
</ul>
<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Đừng lẫn ba chữ "license": <strong>License Manager</strong> quản lý giấy phép phần mềm bên thứ ba. <strong>Marketplace</strong> là nơi mua phần mềm có sẵn giấy phép. <strong>Artifact</strong> là nơi tải báo cáo tuân thủ của chính AWS như SOC và ISO.</p></div>
`
}
]);
