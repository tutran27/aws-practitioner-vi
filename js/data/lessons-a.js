/* ===== Module 00 — Bắt đầu & chiến lược thi ===== */
AWSX.addLessons('m0', [
{
id:'m0-1', title:'Đề CLF-C02 trông như thế nào', sub:'Cấu trúc, cách tính điểm, bốn miền kiến thức', mins:7,
body:`
<p class="lead">Trước khi học bất cứ dịch vụ nào, bạn cần biết đề thi đo cái gì. CLF-C02 không kiểm tra bạn có bấm được nút nào trên Console, mà kiểm tra bạn có <strong>chọn đúng dịch vụ cho đúng bài toán</strong> và có hiểu <strong>ai chịu trách nhiệm cho phần nào</strong>.</p>

<h2>Thông số đề thi</h2>
<div class="kv">
  <div><b>Mã đề</b><span>CLF-C02 (thay thế CLF-C01 từ tháng 9/2023)</span></div>
  <div><b>Số câu</b><span>65 câu — trong đó 50 câu tính điểm, 15 câu thử nghiệm không tính điểm và không được đánh dấu</span></div>
  <div><b>Thời gian</b><span>90 phút, tính ra khoảng 83 giây cho mỗi câu</span></div>
  <div><b>Dạng câu</b><span>Multiple choice (1 đúng / 3 sai) và multiple response (chọn đúng số lượng được yêu cầu, thường 2 trong 5)</span></div>
  <div><b>Thang điểm</b><span>100 – 1000, đạt từ 700. Kết quả là đạt / không đạt, không có điểm từng phần</span></div>
  <div><b>Lệ phí</b><span>100 USD. Thi lại không giới hạn số lần nhưng mỗi lần vẫn tính phí</span></div>
  <div><b>Hiệu lực</b><span>3 năm</span></div>
</div>

<div class="note why"><span class="nt">Vì sao quan trọng</span>
<p>Vì 15/65 câu không tính điểm và bạn không biết câu nào, <strong>đừng bỏ trống câu nào cả</strong>. Không có điểm âm. Một câu bạn đoán vẫn có 25% cơ hội đúng, còn bỏ trống thì chắc chắn 0.</p></div>

<h2>Bốn miền kiến thức và tỉ trọng</h2>
<div class="tw"><table class="t">
<thead><tr><th>Miền</th><th>Tỉ trọng</th><th>Nội dung cốt lõi</th><th>≈ câu</th></tr></thead>
<tbody>
<tr><td><strong>1. Cloud Concepts</strong></td><td class="mono">24%</td><td>Lợi ích của cloud, kinh tế học cloud, Well-Architected Framework, chiến lược di chuyển, hạ tầng toàn cầu</td><td class="mono">~12</td></tr>
<tr><td><strong>2. Security &amp; Compliance</strong></td><td class="mono">30%</td><td>Shared Responsibility Model, IAM, mã hoá, dịch vụ bảo mật, tuân thủ và kiểm toán</td><td class="mono">~15</td></tr>
<tr><td><strong>3. Cloud Technology &amp; Services</strong></td><td class="mono">34%</td><td>Compute, storage, database, networking, giám sát, tự động hoá, phân tích, AI/ML</td><td class="mono">~17</td></tr>
<tr><td><strong>4. Billing, Pricing &amp; Support</strong></td><td class="mono">12%</td><td>Mô hình giá, Cost Explorer, Budgets, tag, gói Support, Organizations</td><td class="mono">~6</td></tr>
</tbody></table></div>

<p>Miền 2 và 3 cộng lại chiếm <strong>64%</strong> đề. Nếu thời gian ôn có hạn, đây là hai miền phải chắc. Nhưng đừng bỏ miền 4: nó chỉ 12% nhưng là phần <em>dễ ăn điểm nhất</em> vì câu hỏi rất thẳng, chỉ cần nhớ đúng tên dịch vụ nào làm gì.</p>

<h2>Điểm khác giữa CLF-C01 và CLF-C02</h2>
<p>Bản C02 tăng khoảng 5% tỉ trọng cho bảo mật, và bổ sung hai nhóm nội dung hoàn toàn mới mà nhiều tài liệu cũ chưa có:</p>
<ul>
<li><strong>AWS Cloud Adoption Framework (CAF)</strong> — sáu góc nhìn khi một tổ chức chuyển lên cloud.</li>
<li><strong>Chiến lược di chuyển (7 R)</strong> — rehost, replatform, refactor, repurchase, retire, retain, relocate.</li>
</ul>
<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Rất nhiều đề luyện trên mạng vẫn là nội dung C01. Nếu bạn gặp bộ đề không hề nhắc tới CAF, 7 R hay AWS Bedrock thì đó là đề cũ. Hai module 03 và 09 của trang này đã bổ sung đầy đủ phần đó.</p></div>
`
},
{
id:'m0-2', title:'Cách đọc câu hỏi và loại trừ đáp án', sub:'Bốn kỹ thuật dùng được ngay trong phòng thi', mins:8,
body:`
<p class="lead">Phần lớn câu sai ở CLF-C02 không phải vì thiếu kiến thức, mà vì đọc nhanh và bỏ qua một từ khoá quyết định. Đây là bốn kỹ thuật giúp bạn tăng điểm mà không cần học thêm dịch vụ nào.</p>

<h2>1. Tìm từ khoá ràng buộc trước khi đọc đáp án</h2>
<p>Hầu hết câu hỏi dài đều chứa một hoặc hai từ quyết định toàn bộ đáp án. Hãy đọc câu hỏi, gạch chân từ đó, rồi mới xem lựa chọn.</p>
<div class="tw"><table class="t">
<thead><tr><th>Từ khoá trong đề</th><th>Thường dẫn tới</th></tr></thead>
<tbody>
<tr><td><span class="mono">least operational overhead</span> / ít phải quản lý nhất</td><td>Dịch vụ managed hoặc serverless: Lambda, Fargate, Aurora Serverless, DynamoDB, S3</td></tr>
<tr><td><span class="mono">most cost-effective</span> cho tải chạy liên tục 1–3 năm</td><td>Reserved Instances hoặc Savings Plans, không phải On-Demand</td></tr>
<tr><td><span class="mono">fault-tolerant</span> / chịu được mất một AZ</td><td>Triển khai nhiều AZ, không phải nhiều Region</td></tr>
<tr><td><span class="mono">who is responsible</span></td><td>Shared Responsibility Model — xác định đúng phần security <em>of</em> cloud hay <em>in</em> cloud</td></tr>
<tr><td><span class="mono">audit</span> / ai đã làm gì, khi nào</td><td>CloudTrail (không phải CloudWatch)</td></tr>
<tr><td><span class="mono">monitor</span> / số liệu, hiệu năng, cảnh báo ngưỡng</td><td>CloudWatch (không phải CloudTrail)</td></tr>
<tr><td><span class="mono">interruptible</span>, có thể bị dừng giữa chừng</td><td>Spot Instances</td></tr>
<tr><td><span class="mono">compliance report</span>, ISO, SOC, PCI</td><td>AWS Artifact</td></tr>
<tr><td><span class="mono">single sign-on</span>, nhiều account, nhân sự công ty</td><td>IAM Identity Center, không phải tạo IAM user cho từng người</td></tr>
</tbody></table></div>

<h2>2. Loại trừ bằng phạm vi dịch vụ</h2>
<p>Nhiều đáp án sai vì dịch vụ đó <em>không tồn tại ở phạm vi</em> mà câu hỏi yêu cầu. Nhớ ba mức phạm vi là bạn loại được rất nhanh:</p>
<ul>
<li><strong>Global</strong> — IAM, Route 53, CloudFront, WAF (khi gắn CloudFront), Organizations. Không có khái niệm chọn Region.</li>
<li><strong>Theo Region</strong> — VPC, S3 bucket, DynamoDB table, RDS, Lambda. Tạo ở Region nào thì nằm ở Region đó.</li>
<li><strong>Theo AZ</strong> — EC2 instance, EBS volume, subnet. Mất AZ là mất tài nguyên đó.</li>
</ul>
<div class="note tip"><span class="nt">Mẹo</span>
<p>Nếu câu hỏi nói "tăng tính sẵn sàng" mà đáp án là "tạo thêm EBS volume trong cùng AZ" thì chắc chắn sai: EBS gắn với một AZ, AZ sập là mất cả hai volume.</p></div>

<h2>3. Nhận diện đáp án bịa</h2>
<p>AWS thường đặt một đáp án nghe rất hợp lý nhưng tên dịch vụ không tồn tại, hoặc tồn tại nhưng làm việc khác. Ví dụ hay gặp: "AWS Database Migration Hub" (thật ra là <em>AWS Migration Hub</em> và <em>AWS DMS</em> là hai thứ khác nhau), "Amazon CloudWatch Trail", "AWS Config Advisor".</p>

<h2>4. Quản lý thời gian</h2>
<p>Với 90 phút cho 65 câu, chiến lược hiệu quả là chia hai lượt:</p>
<ul>
<li><strong>Lượt 1 (≈55 phút)</strong> — trả lời ngay những câu bạn chắc. Câu nào đọc hai lần vẫn chưa ra thì chọn đáp án tốt nhất, đánh dấu flag, đi tiếp. Không bao giờ để trống.</li>
<li><strong>Lượt 2 (≈25 phút)</strong> — quay lại các câu đã flag. Lúc này bạn đã đọc qua cả đề, và rất thường xuyên một câu sau trong đề sẽ gợi lại kiến thức cho câu trước.</li>
<li><strong>10 phút cuối</strong> — kiểm tra lại các câu multiple response xem có chọn đủ số lượng yêu cầu chưa. Chọn thiếu hoặc thừa đều bị tính sai hoàn toàn, không có điểm từng phần.</li>
</ul>
<div class="note why"><span class="nt">Vì sao chia hai lượt</span>
<p>Nếu bạn dồn thời gian cho một câu khó ở đầu đề, bạn đang đổi vài phút để lấy tối đa 1 điểm, trong khi vài phút đó đủ để làm 3–4 câu dễ ở cuối đề. Chi phí cơ hội luôn nghiêng về việc đi tiếp.</p></div>
`
},
{
id:'m0-3', title:'Lộ trình ôn và cách dùng trang này', sub:'Kế hoạch ba tuần, kèm tiêu chí tự đánh giá đã sẵn sàng', mins:6,
body:`
<p class="lead">Trang này gồm bốn thành phần dùng xen kẽ nhau: bài học để hiểu, flashcard để nhớ tên dịch vụ, luyện đề theo chủ đề để kiểm tra, và thi thử để tập chịu áp lực thời gian.</p>

<h2>Dùng từng thành phần vào lúc nào</h2>
<div class="tw"><table class="t">
<thead><tr><th>Thành phần</th><th>Dùng khi</th><th>Dấu hiệu nên chuyển sang bước sau</th></tr></thead>
<tbody>
<tr><td><strong>Bài học</strong></td><td>Lần đầu tiếp cận một chủ đề, hoặc sau khi làm sai một nhóm câu</td><td>Bạn giải thích lại được cho người khác mà không nhìn màn hình</td></tr>
<tr><td><strong>Flashcard</strong></td><td>Lúc rảnh ngắn, 10–15 phút mỗi lần. Hệ thống Leitner tự đẩy thẻ bạn hay quên lên trước</td><td>Trên 80% thẻ của module nằm ở hộp cuối</td></tr>
<tr><td><strong>Luyện đề theo chủ đề</strong></td><td>Ngay sau khi học xong một module — có giải thích hiện lập tức sau mỗi câu</td><td>Đúng ≥ 80% mà không phải đoán</td></tr>
<tr><td><strong>Thi thử</strong></td><td>Khi đã học hết 11 module. Mô phỏng đúng 65 câu / 90 phút, chỉ xem đáp án ở cuối</td><td>Hai lần liên tiếp trên 750 điểm quy đổi</td></tr>
<tr><td><strong>Sổ câu sai</strong></td><td>Tự động thu các câu bạn trả lời sai, dùng để ôn lại tập trung</td><td>Sổ còn dưới 10 câu</td></tr>
</tbody></table></div>

<h2>Kế hoạch ba tuần</h2>
<div class="tw"><table class="t">
<thead><tr><th>Tuần</th><th>Module</th><th>Trọng tâm</th></tr></thead>
<tbody>
<tr><td class="mono">1</td><td>00 → 03</td><td>Khái niệm cloud, hạ tầng toàn cầu, khung tư duy. Đây là nền để hiểu mọi thứ sau đó, đừng học thuộc tên dịch vụ ở giai đoạn này</td></tr>
<tr><td class="mono">2</td><td>04 → 07</td><td>Bảo mật và IAM (miền nặng nhất), mạng, compute. Nên làm luyện đề theo chủ đề ngay sau mỗi module</td></tr>
<tr><td class="mono">3</td><td>08 → 10 + thi thử</td><td>Lưu trữ, database, giám sát, chi phí. Dành 3–4 ngày cuối chỉ để thi thử và đọc lại sổ câu sai</td></tr>
</tbody></table></div>

<div class="note tip"><span class="nt">Tiêu chí đã sẵn sàng</span>
<ul>
<li>Nhìn tên bất kỳ dịch vụ trong từ điển, nói được một câu nó làm gì và thuộc nhóm nào.</li>
<li>Với một tình huống bất kỳ, phân được đúng ranh giới trách nhiệm AWS / khách hàng.</li>
<li>Phân biệt tức thì các cặp hay lẫn: CloudWatch – CloudTrail, Security Group – NACL, EBS – EFS – S3, Reserved – Savings Plans – Spot, Inspector – GuardDuty – Macie.</li>
<li>Thi thử đạt trên 750 hai lần liên tiếp.</li>
</ul></div>

<p>Tiến độ của bạn được lưu ngay trong trình duyệt này, không gửi đi đâu. Nếu mở trên máy khác thì tiến độ sẽ bắt đầu lại từ đầu.</p>
`
}
]);

/* ===== Module 01 — Chuyển đổi số & Cloud Computing ===== */
AWSX.addLessons('m1', [
{
id:'m1-1', title:'Chuyển đổi số: bốn trụ cột', sub:'Con người, quy trình, công nghệ, văn hoá — và vì sao công nghệ không đứng đầu', mins:8,
body:`
<p class="lead">Chuyển đổi số là quá trình tích hợp công nghệ số vào mọi lĩnh vực của doanh nghiệp, làm thay đổi căn bản cách vận hành và cách tạo ra giá trị cho khách hàng. Định nghĩa này có một chữ quan trọng: <strong>thay đổi căn bản</strong>. Mua thêm máy chủ không phải chuyển đổi số.</p>

<h2>Bốn đối tượng phải cùng thay đổi</h2>
<div class="tw"><table class="t">
<thead><tr><th>Trụ cột</th><th>Nội dung thay đổi</th><th>Nếu bỏ qua</th></tr></thead>
<tbody>
<tr><td><strong>Con người</strong></td><td>Kỹ năng mới, vai trò mới, cách ra quyết định dựa trên dữ liệu</td><td>Có hệ thống mới nhưng không ai dùng đúng</td></tr>
<tr><td><strong>Quy trình</strong></td><td>Bỏ bước thủ công, tự động hoá, rút ngắn chu kỳ phát hành</td><td>Tự động hoá một quy trình xấu chỉ làm nó xấu nhanh hơn</td></tr>
<tr><td><strong>Công nghệ</strong></td><td>Hạ tầng co giãn, dữ liệu tập trung, API hoá</td><td>Không đủ năng lực để hỗ trợ mô hình kinh doanh mới</td></tr>
<tr><td><strong>Văn hoá</strong></td><td>Chấp nhận thử nghiệm và thất bại nhanh, chia sẻ thông tin thay vì giữ</td><td>Mọi sáng kiến bị chặn ở tầng quản lý trung gian</td></tr>
</tbody></table></div>

<h2>Những vấn đề thực tế đẩy doanh nghiệp đi</h2>
<p>Slide của khoá học mô tả rất đúng mâu thuẫn kinh điển giữa khối <strong>Business</strong> và khối <strong>IT</strong>:</p>
<ul>
<li><strong>Business muốn nhanh.</strong> Khách hàng thay đổi kỳ vọng mỗi quý, đối thủ ra tính năng mới liên tục.</li>
<li><strong>IT bị ràng buộc bởi vật lý.</strong> Mua máy chủ mất nhiều tuần, dựng mạng mất nhiều ngày, tuyển người biết công nghệ mới mất nhiều tháng.</li>
</ul>
<p>Khoảng cách giữa hai bên sinh ra bốn loại chi phí mà slide gọi tên: kiến thức, thời gian, trải nghiệm, kinh nghiệm — cộng với chi phí bảo trì cho một tài sản có tuổi thọ 5–10 năm nhưng công nghệ thì đổi mỗi 18 tháng.</p>

<div class="note why"><span class="nt">Vì sao cloud giải quyết được</span>
<p>Cloud không làm doanh nghiệp giỏi hơn. Nó <strong>xoá bỏ thời gian chờ</strong>. Khi việc dựng một môi trường thử nghiệm giảm từ sáu tuần xuống sáu phút, chi phí của một lần thử sai gần như bằng không — và đó là điều kiện để có văn hoá dám thử.</p></div>

<h2>Khung tiếp cận: ba bước</h2>
<p>Slide tóm lại quá trình theo ba câu hỏi, và đây cũng là thứ tự đúng:</p>
<ol>
<li><strong>Areas of Focus</strong> — lĩnh vực nào cần chuyển đổi trước? Chọn nơi tạo ra giá trị nhanh nhất, không chọn nơi dễ nhất.</li>
<li><strong>Areas of Change</strong> — thay đổi ở đối tượng nào, đặc biệt là công nghệ nào.</li>
<li><strong>Business Outcome</strong> — kết quả kinh doanh đo được: khách hàng mới, mức độ hài lòng, chất lượng sản phẩm, chi phí, tốc độ.</li>
</ol>
<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Đề thi hay hỏi lợi ích của cloud theo ngôn ngữ kinh doanh chứ không theo ngôn ngữ kỹ thuật. "Tăng tính linh hoạt của tổ chức", "tập trung vào việc tạo giá trị khác biệt thay vì vận hành data center" là đáp án đúng, còn "giúp máy chủ chạy nhanh hơn" thì không.</p></div>
`
},
{
id:'m1-2', title:'Một website hoạt động ra sao', sub:'Từ thiết bị người dùng qua network tới server và database', mins:6,
body:`
<p class="lead">Mọi dịch vụ AWS mà bạn sẽ học đều nằm ở một điểm nào đó trên đường đi này. Hiểu đường đi trước, rồi gắn tên dịch vụ vào sau sẽ dễ hơn rất nhiều so với học ngược lại.</p>

<h2>Ba chặng của một yêu cầu</h2>
<figure class="fig">
<svg viewBox="0 0 680 150" role="img" aria-label="Sơ đồ người dùng qua network tới server và database">
  <g font-family="IBM Plex Mono, monospace" font-size="11">
    <rect x="6" y="46" width="112" height="54" rx="8" fill="var(--surface)" stroke="var(--line-strong)"/>
    <text x="62" y="68" text-anchor="middle" fill="var(--ink)" font-size="12">Client</text>
    <text x="62" y="85" text-anchor="middle" fill="var(--ink-3)">trình duyệt</text>

    <rect x="178" y="30" width="132" height="86" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/>
    <text x="244" y="54" text-anchor="middle" fill="var(--blue)" font-size="12">Network</text>
    <text x="244" y="72" text-anchor="middle" fill="var(--ink-3)">Router</text>
    <text x="244" y="88" text-anchor="middle" fill="var(--ink-3)">Switch</text>
    <text x="244" y="104" text-anchor="middle" fill="var(--ink-3)">định tuyến theo IP</text>

    <rect x="370" y="46" width="112" height="54" rx="8" fill="var(--surface)" stroke="var(--line-strong)"/>
    <text x="426" y="68" text-anchor="middle" fill="var(--ink)" font-size="12">Server</text>
    <text x="426" y="85" text-anchor="middle" fill="var(--ink-3)">xử lý</text>

    <rect x="542" y="46" width="130" height="54" rx="8" fill="var(--accent-soft)" stroke="var(--accent-line)"/>
    <text x="607" y="68" text-anchor="middle" fill="var(--accent)" font-size="12">Database</text>
    <text x="607" y="85" text-anchor="middle" fill="var(--ink-3)">lưu trữ</text>

    <path d="M118 66 L174 66" stroke="var(--ink-3)" stroke-width="1.4" marker-end="url(#ar)"/>
    <path d="M310 66 L366 66" stroke="var(--ink-3)" stroke-width="1.4" marker-end="url(#ar)"/>
    <path d="M482 66 L538 66" stroke="var(--ink-3)" stroke-width="1.4" marker-end="url(#ar)"/>
    <path d="M538 84 L482 84" stroke="var(--ink-3)" stroke-width="1.4" stroke-dasharray="3 3" marker-end="url(#ar)"/>
    <path d="M366 84 L310 84" stroke="var(--ink-3)" stroke-width="1.4" stroke-dasharray="3 3" marker-end="url(#ar)"/>
    <path d="M174 84 L118 84" stroke="var(--ink-3)" stroke-width="1.4" stroke-dasharray="3 3" marker-end="url(#ar)"/>
    <text x="340" y="22" text-anchor="middle" fill="var(--ink-3)" font-size="10">liền — request · nét đứt — response</text>
  </g>
  <defs><marker id="ar" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
    <path d="M0 0 L7 3.5 L0 7 z" fill="var(--ink-3)"/></marker></defs>
</svg>
<figcaption>Đường đi của một request HTTP. Mỗi chặng về sau sẽ được AWS thay bằng một dịch vụ quản lý: network thành VPC, server thành EC2 hoặc Lambda, database thành RDS hoặc DynamoDB.</figcaption>
</figure>

<ol>
<li><strong>Client gửi gói tin.</strong> Trình duyệt trên thiết bị người dùng đóng yêu cầu thành các gói tin và đẩy ra Internet.</li>
<li><strong>Network định tuyến.</strong> Các Router và Switch xác minh địa chỉ nguồn và phân phối gói tin tới đúng nơi nhận dựa trên địa chỉ IP của máy chủ. Đây chính là phần bạn sẽ học rất kỹ ở module 05.</li>
<li><strong>Server xử lý và trả về.</strong> Máy chủ nhận gói tin, xử lý logic, đọc hoặc ghi database nếu cần, rồi gửi phản hồi ngược lại theo đúng con đường đó.</li>
</ol>

<h2>Vì sao mô tả này đủ dùng cho CLF-C02</h2>
<p>Bài thi mức Practitioner không hỏi chi tiết giao thức. Nhưng nó hỏi những câu dạng "ứng dụng chậm với người dùng ở châu Âu, nên dùng gì?" — và để trả lời bạn phải nhận ra vấn đề nằm ở <em>chặng network</em>, nên đáp án là CloudFront hoặc Global Accelerator, chứ không phải nâng cấp instance type ở chặng server.</p>

<div class="note tip"><span class="nt">Mẹo định vị dịch vụ</span>
<ul>
<li>Vấn đề ở <strong>client</strong> → không phải việc của AWS trong đề thi.</li>
<li>Vấn đề ở <strong>network</strong>, độ trễ theo khoảng cách → CloudFront, Global Accelerator, Local Zones, Edge Location.</li>
<li>Vấn đề ở <strong>server</strong>, hết CPU, quá tải → Auto Scaling, Load Balancer, đổi instance type.</li>
<li>Vấn đề ở <strong>database</strong>, truy vấn chậm lặp lại → ElastiCache, read replica.</li>
</ul></div>
`
},
{
id:'m1-3', title:'Data center truyền thống và giới hạn của nó', sub:'Nhà, office, data center — và ba vấn đề không giải được bằng tiền', mins:7,
body:`
<p class="lead">Một doanh nghiệp nhỏ thường bắt đầu bằng việc đặt máy chủ ngay trong nhà hoặc garage. Khi nhân sự và khách hàng tăng, họ chuyển sang thuê office rồi thuê chỗ trong data center chuyên nghiệp. Mỗi bước đều giải quyết được vấn đề trước đó, nhưng không bước nào giải được ba vấn đề cốt lõi.</p>

<h2>Ba vấn đề cố hữu</h2>
<div class="kv">
  <div><b>Thời gian chờ</b><span>Từ lúc quyết định cần thêm máy chủ tới lúc máy chạy được: đặt hàng, chờ giao, lắp, cài hệ điều hành, cấu hình mạng. Thường tính bằng tuần tới tháng.</span></div>
  <div><b>Tài nguyên</b><span>Phải mua theo đỉnh tải. Ngày thường dùng 20% công suất, 80% còn lại vẫn tốn điện, tốn chỗ và vẫn khấu hao.</span></div>
  <div><b>Bảo trì</b><span>Thay ổ hỏng, cập nhật firmware, vá hệ điều hành, gia hạn bảo hành, xử lý mất điện và mất mạng. Việc này không bao giờ kết thúc và không tạo ra giá trị cho khách hàng.</span></div>
</div>

<h2>Hai loại chi phí</h2>
<p>Đây là cặp khái niệm xuất hiện trong đề thi ở cả miền 1 và miền 4:</p>
<ul>
<li><strong>CapEx — Capitalized Expenditure (chi phí tài sản).</strong> Khoản trả trước để sở hữu tài sản cố định: máy chủ, thiết bị mạng, UPS, xây phòng. Đã chi là nằm trong sổ sách nhiều năm, không co lại được nếu nhu cầu giảm.</li>
<li><strong>OpEx — Operating Expenditure (chi phí vận hành).</strong> Khoản chi hằng ngày để hệ thống chạy: điện, làm mát, đường truyền, nhân sự vận hành, giấy phép phần mềm.</li>
</ul>
<div class="note why"><span class="nt">Cloud làm gì với hai khoản này</span>
<p>Cloud <strong>biến CapEx thành OpEx</strong>. Bạn không mua tài sản nữa, bạn trả tiền thuê theo lượng dùng. Lợi ích kế toán rất thực: không cần duyệt ngân sách đầu tư lớn, không khấu hao, và chi phí hằng tháng đi theo nhu cầu thật của người dùng thay vì theo mức dự trù.</p></div>

<h2>Bài toán dự báo nhu cầu</h2>
<p>Đây là lý do kinh tế mạnh nhất để lên cloud. Với data center tự quản, bạn phải đoán trước sáu tháng xem cần bao nhiêu tài nguyên, và chỉ có hai kết cục:</p>
<div class="tw"><table class="t">
<thead><tr><th>Nếu đoán</th><th>Hệ quả kỹ thuật</th><th>Hệ quả kinh doanh</th></tr></thead>
<tbody>
<tr><td><strong>Cao hơn thực tế</strong></td><td>Tài nguyên hạ tầng bị lãng phí, công suất không được tận dụng</td><td>Tiền đã chi nằm chết trong tài sản</td></tr>
<tr><td><strong>Thấp hơn thực tế</strong></td><td>Vượt ngưỡng tài nguyên đã dự trù, hệ thống chậm hoặc sập</td><td>Mất khách hàng đúng lúc nhu cầu cao nhất</td></tr>
</tbody></table></div>
<p>Trên cloud, đường "độ phủ hạ tầng" chạy sát đường "mức tiêu thụ tài nguyên" vì bạn cấp phát theo nhu cầu thực. Diện tích giữa hai đường — tức phần lãng phí hoặc phần thiếu hụt — gần như triệt tiêu.</p>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Đề thi có thể hỏi "lợi ích nào của cloud giúp doanh nghiệp không phải đoán trước dung lượng?" Đáp án đúng là <span class="mono">Stop guessing capacity</span> — một trong sáu lợi thế, chứ không phải "economies of scale".</p></div>
`
},
{
id:'m1-4', title:'Cloud computing là gì — năm đặc tính', sub:'Định nghĩa và năm tính chất bắt buộc phải có', mins:9,
body:`
<p class="lead">Cloud computing là việc cung cấp tài nguyên công nghệ thông tin theo yêu cầu qua Internet, với mô hình trả tiền theo lượng sử dụng. Ba từ quan trọng: <strong>theo yêu cầu</strong>, <strong>qua mạng</strong>, <strong>trả theo lượng dùng</strong>. Thiếu một trong ba thì không phải cloud.</p>

<h2>Ba thứ bạn thuê, và ba thứ bạn không cần làm nữa</h2>
<p>Slide tóm bằng một hình rất gọn: bạn <strong>THUÊ</strong> tài nguyên gần như vô hạn, và <strong>KHÔNG CẦN</strong> bảo dưỡng, vận hành, cập nhật.</p>

<h2>Năm đặc tính của cloud</h2>
<p>Năm đặc tính này đến từ định nghĩa của NIST và xuất hiện gần như nguyên văn trong đề thi.</p>
<div class="tw"><table class="t">
<thead><tr><th>Đặc tính</th><th>Nghĩa</th><th>Biểu hiện trên AWS</th></tr></thead>
<tbody>
<tr><td><strong>On-Demand Self-Service</strong></td><td>Tự cấp phát hoặc tự huỷ dịch vụ bằng UI/CLI/API mà không cần con người bên nhà cung cấp can thiệp</td><td>Bấm Launch Instance là có máy chủ trong vài chục giây, không cần gọi điện cho ai</td></tr>
<tr><td><strong>Broad Network Access</strong></td><td>Truy cập dịch vụ từ bất kỳ mạng và thiết bị nào bằng các giao thức thông dụng</td><td>Console chạy trên mọi trình duyệt; API dùng HTTPS chuẩn; CLI chạy trên Windows, Linux, macOS</td></tr>
<tr><td><strong>Resource Pooling</strong></td><td>Hạ tầng dùng chung giữa nhiều khách hàng nên giá rẻ hơn và phù hợp nhiều quy mô bài toán</td><td>Một máy chủ vật lý chạy nhiều instance của nhiều khách hàng, cách ly bằng hypervisor</td></tr>
<tr><td><strong>Rapid Elasticity</strong></td><td>Tăng và giảm tài nguyên tự động để đáp ứng tải, cả theo chiều dọc và chiều ngang</td><td>Auto Scaling thêm instance khi CPU cao, bỏ instance khi tải giảm</td></tr>
<tr><td><strong>Measured Service</strong></td><td>Lượng dùng được đo và tính tiền chính xác — <em>pay for what you consume</em></td><td>EC2 tính theo giây, S3 theo GB-tháng, Lambda theo số lần gọi và thời gian chạy</td></tr>
</tbody></table></div>

<h2>Scale Up/Down so với Scale Out/In</h2>
<p>Đặc tính Rapid Elasticity có hai cách thực hiện, và đề thi hay phân biệt:</p>
<div class="kv">
  <div><b>Vertical</b><span><strong>Scale Up / Down</strong> — làm một máy to hơn hoặc nhỏ hơn. Ví dụ đổi EC2 từ <code>t3.micro</code> lên <code>t3.large</code>. Phải dừng máy để đổi, và luôn có giới hạn trên.</span></div>
  <div><b>Horizontal</b><span><strong>Scale Out / In</strong> — thêm hoặc bớt số lượng máy. Ví dụ từ 2 instance lên 6 instance sau một Load Balancer. Không cần dừng dịch vụ, gần như không có giới hạn trên.</span></div>
</div>
<div class="note tip"><span class="nt">Mẹo</span>
<p>Khi đề hỏi cách xử lý tải tăng đột biến mà không gián đoạn dịch vụ, đáp án gần như luôn là <strong>scale out</strong> (thêm máy), không phải scale up.</p></div>

<h2>Elasticity và Scalability không phải một thứ</h2>
<ul>
<li><strong>Scalability</strong> — khả năng hệ thống phục vụ được nhiều hơn khi ta cấp thêm tài nguyên. Đây là thuộc tính thiết kế.</li>
<li><strong>Elasticity</strong> — khả năng <em>tự động</em> cấp thêm và <em>tự động</em> thu lại theo tải thực tế. Đây là thuộc tính vận hành, và là thứ data center truyền thống hầu như không có.</li>
<li><strong>Agility</strong> — khả năng thử một ý tưởng mới nhanh và rẻ. Đây là hệ quả của hai thứ trên.</li>
</ul>
`
},
{
id:'m1-5', title:'Sáu lợi thế của cloud', sub:'Phần gần như chắc chắn xuất hiện trong đề', mins:7,
body:`
<p class="lead">AWS đặt tên chính thức cho sáu lợi thế này và đề thi hỏi rất trực tiếp, nhiều khi hỏi đúng từ tiếng Anh. Nên nhớ cả tên gốc.</p>

<div class="tw"><table class="t">
<thead><tr><th>Lợi thế</th><th>Giải thích</th><th>Nhận ra qua từ khoá nào trong đề</th></tr></thead>
<tbody>
<tr><td><strong>Trade capital expense for variable expense</strong><br><span class="gloss">Đổi chi phí đầu tư thành chi phí biến đổi</span></td><td>Không mua máy chủ trước khi biết dùng bao nhiêu; chỉ trả khi dùng</td><td>"không cần đầu tư trước", "CapEx sang OpEx", "pay-as-you-go"</td></tr>
<tr><td><strong>Benefit from massive economies of scale</strong><br><span class="gloss">Hưởng lợi từ quy mô khổng lồ</span></td><td>Hàng trăm nghìn khách hàng dùng chung hạ tầng nên giá đơn vị thấp hơn mức một công ty tự làm được</td><td>"giá thấp hơn so với tự xây", "lợi thế quy mô"</td></tr>
<tr><td><strong>Stop guessing capacity</strong><br><span class="gloss">Thôi phải đoán dung lượng</span></td><td>Cấp phát theo nhu cầu thực, tăng giảm trong vài phút</td><td>"không phải dự báo trước", "tránh thừa hoặc thiếu công suất"</td></tr>
<tr><td><strong>Increase speed and agility</strong><br><span class="gloss">Tăng tốc độ và sự linh hoạt</span></td><td>Tài nguyên có trong vài phút nên chi phí thử nghiệm và chi phí thất bại giảm mạnh</td><td>"thử nghiệm nhanh", "giảm thời gian đưa sản phẩm ra thị trường"</td></tr>
<tr><td><strong>Stop spending money running and maintaining data centers</strong><br><span class="gloss">Ngừng chi tiền vận hành data center</span></td><td>Không còn racking, stacking, nguồn điện, làm mát; nhân sự tập trung vào việc tạo khác biệt cho khách hàng</td><td>"tập trung vào khách hàng thay vì hạ tầng", "bỏ việc racking and stacking"</td></tr>
<tr><td><strong>Go global in minutes</strong><br><span class="gloss">Vươn ra toàn cầu trong vài phút</span></td><td>Triển khai sang Region khác bằng vài thao tác, giảm độ trễ cho người dùng ở xa</td><td>"mở rộng sang khu vực mới", "giảm latency cho người dùng quốc tế"</td></tr>
</tbody></table></div>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Hai lợi thế dễ lẫn nhau: <strong>economies of scale</strong> nói về <em>giá đơn vị thấp</em> nhờ quy mô nhà cung cấp; <strong>trade capital for variable expense</strong> nói về <em>hình thức chi tiền</em>. Nếu câu hỏi nhấn vào "giá rẻ hơn" thì chọn cái thứ nhất; nếu nhấn vào "không phải bỏ tiền trước" thì chọn cái thứ hai.</p></div>

<div class="note why"><span class="nt">Góc nhìn thêm</span>
<p>Sáu lợi thế này đều là lợi thế <em>kinh doanh</em>, không có lợi thế nào nói "cloud bảo mật hơn" hay "cloud nhanh hơn". Nếu một đáp án khẳng định cloud đương nhiên an toàn hơn on-premise thì đó là đáp án sai — bảo mật trên cloud là <strong>trách nhiệm chia sẻ</strong>, bạn vẫn phải làm phần của mình.</p></div>
`
},
{
id:'m1-6', title:'IaaS, PaaS, SaaS', sub:'Càng lên cao càng ít việc phải làm, càng ít tuỳ biến', mins:8,
body:`
<p class="lead">Ba mô hình này khác nhau ở một điểm duy nhất: <strong>ranh giới trách nhiệm nằm ở đâu</strong>. Càng dịch sang phải, nhà cung cấp làm càng nhiều, bạn tuỳ biến càng ít.</p>

<h2>Bốn mức, từ tự làm hết tới dùng ngay</h2>
<div class="tw"><table class="t">
<thead><tr><th>Mức</th><th>Bạn quản lý</th><th>Nhà cung cấp quản lý</th><th>Ví dụ AWS</th></tr></thead>
<tbody>
<tr><td><strong>On-Premise</strong></td><td>Toàn bộ: phòng máy, điện, mạng, máy chủ, ảo hoá, hệ điều hành, runtime, ứng dụng, dữ liệu</td><td>Không có</td><td>Data center của chính bạn</td></tr>
<tr><td><strong>IaaS</strong><br><span class="mono">Infrastructure as a Service</span></td><td>Hệ điều hành, bản vá, runtime, ứng dụng, dữ liệu, cấu hình mạng và firewall</td><td>Hạ tầng vật lý, ảo hoá, mạng nền</td><td>EC2, EBS, VPC</td></tr>
<tr><td><strong>PaaS</strong><br><span class="mono">Platform as a Service</span></td><td>Ứng dụng và dữ liệu</td><td>Thêm: hệ điều hành, bản vá, runtime, scaling nền tảng</td><td>Elastic Beanstalk, RDS, Lambda, Fargate</td></tr>
<tr><td><strong>SaaS</strong><br><span class="mono">Software as a Service</span></td><td>Chỉ dữ liệu của bạn và việc phân quyền người dùng</td><td>Gần như tất cả</td><td>Amazon WorkMail, Amazon Chime, QuickSight</td></tr>
</tbody></table></div>

<figure class="fig">
<svg viewBox="0 0 660 118" role="img" aria-label="Thang trách nhiệm từ on-premise tới SaaS">
  <g font-family="IBM Plex Mono, monospace" font-size="10.5">
    <rect x="8" y="34" width="150" height="40" rx="6" fill="var(--bad-soft)" stroke="var(--bad)"/>
    <text x="83" y="59" text-anchor="middle" fill="var(--bad)" font-size="11.5">On-Premise</text>
    <rect x="166" y="34" width="150" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn)"/>
    <text x="241" y="59" text-anchor="middle" fill="var(--warn)" font-size="11.5">IaaS</text>
    <rect x="324" y="34" width="150" height="40" rx="6" fill="var(--blue-soft)" stroke="var(--blue)"/>
    <text x="399" y="59" text-anchor="middle" fill="var(--blue)" font-size="11.5">PaaS</text>
    <rect x="482" y="34" width="150" height="40" rx="6" fill="var(--good-soft)" stroke="var(--good)"/>
    <text x="557" y="59" text-anchor="middle" fill="var(--good)" font-size="11.5">SaaS</text>
    <text x="8" y="20" fill="var(--ink-3)">Trách nhiệm của bạn: NHIỀU</text>
    <text x="632" y="20" text-anchor="end" fill="var(--ink-3)">ÍT</text>
    <text x="8" y="100" fill="var(--ink-3)">Khả năng tuỳ biến: CAO</text>
    <text x="632" y="100" text-anchor="end" fill="var(--ink-3)">THẤP</text>
  </g>
</svg>
<figcaption>Hai trục luôn đi ngược nhau. Không có mô hình nào "tốt nhất" — chỉ có mô hình phù hợp với mức tuỳ biến mà bài toán cần.</figcaption>
</figure>

<div class="note tip"><span class="nt">Cách nhớ bằng ví dụ bữa ăn</span>
<ul>
<li><strong>On-premise</strong> — trồng rau, nuôi gà, tự nấu.</li>
<li><strong>IaaS</strong> — mua nguyên liệu ở siêu thị, bạn tự nấu theo cách của bạn.</li>
<li><strong>PaaS</strong> — mua bộ nấu sẵn có công thức, chỉ cần cho vào chảo.</li>
<li><strong>SaaS</strong> — vào nhà hàng gọi món.</li>
</ul></div>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p><strong>RDS thuộc PaaS</strong> chứ không phải IaaS: AWS vá hệ điều hành và engine database cho bạn, bạn chỉ quản lý schema, dữ liệu và quyền truy cập. Nhưng nếu bạn tự cài MySQL trên một EC2 thì đó là <strong>IaaS</strong> và bạn phải tự vá tất cả. Đề thi rất thích cặp so sánh này.</p></div>
`
},
{
id:'m1-7', title:'Mô hình triển khai cloud', sub:'Public, private, hybrid, multi-cloud — và chọn theo tiêu chí nào', mins:9,
body:`
<p class="lead">Mô hình triển khai trả lời câu hỏi "hạ tầng nằm ở đâu và ai sở hữu nó", khác với IaaS/PaaS/SaaS là câu hỏi "ai quản lý tầng nào".</p>

<h2>Bốn mô hình</h2>
<div class="tw"><table class="t">
<thead><tr><th>Mô hình</th><th>Mô tả</th><th>Khi nào phù hợp</th></tr></thead>
<tbody>
<tr><td><strong>Public Cloud</strong></td><td>Toàn bộ chạy trên hạ tầng của nhà cung cấp, dùng chung với khách hàng khác. Còn gọi là <em>cloud-native</em> khi ứng dụng được thiết kế riêng cho cloud</td><td>Hệ thống mới, cần đi nhanh, không có ràng buộc đặc thù về nơi lưu dữ liệu</td></tr>
<tr><td><strong>Private Cloud / On-Premise</strong></td><td>Hạ tầng ảo hoá nằm trong data center do bạn kiểm soát. Có thể dùng phần cứng AWS đặt tại chỗ qua <strong>AWS Outposts</strong></td><td>Dữ liệu cực nhạy cảm, ràng buộc pháp lý buộc dữ liệu phải ở trong nước hoặc trong toà nhà</td></tr>
<tr><td><strong>Hybrid Cloud</strong></td><td>Kết hợp hai mô hình trên, nối với nhau bằng VPN hoặc Direct Connect</td><td>Doanh nghiệp lâu năm đã có hệ thống lớn và phức tạp, không thể dời hết một lúc</td></tr>
<tr><td><strong>Multi-Cloud</strong></td><td>Dùng đồng thời nhiều nhà cung cấp, ví dụ AWS cùng với Azure hoặc Google Cloud</td><td>Tránh lệ thuộc một nhà cung cấp, hoặc cần một dịch vụ đặc thù chỉ bên kia có</td></tr>
</tbody></table></div>

<h2>Vì sao hybrid phổ biến hơn ta tưởng</h2>
<p>Slide đưa ra lý do rất thực tế: hybrid là giải pháp tốt cho doanh nghiệp đã phát triển lâu năm với hệ thống lớn, phức tạp và sẵn có. Nó cho phép đồng thời ba việc:</p>
<ul>
<li><strong>Khai thác dịch vụ đặc thù và lợi ích của cloud</strong> — ví dụ dùng SageMaker để huấn luyện mô hình trong khi dữ liệu gốc vẫn ở on-premise.</li>
<li><strong>Tận dụng tài nguyên vốn có</strong> — máy chủ mới mua năm ngoái vẫn còn giá trị, bỏ đi là lãng phí.</li>
<li><strong>Đảm bảo tính sẵn sàng và đa dạng</strong> — một bên gặp sự cố thì bên kia vẫn phục vụ được.</li>
</ul>

<h2>Bảng chọn mô hình theo sáu tiêu chí</h2>
<p>Slide của khoá học có một bảng so sánh rất đáng nhớ, ở đây trình bày lại cho rõ:</p>
<div class="tw"><table class="t">
<thead><tr><th>Tiêu chí</th><th>Nghiêng về Private / On-Prem</th><th>Nghiêng về Hybrid</th><th>Nghiêng về Public</th></tr></thead>
<tbody>
<tr><td><strong>Dữ liệu</strong></td><td>Nhạy cảm</td><td>Nhạy cảm</td><td>Bình thường</td></tr>
<tr><td><strong>Hạ tầng hiện có</strong></td><td>Có sẵn</td><td>Không có sẵn hoặc không đủ</td><td>Không có</td></tr>
<tr><td><strong>Quy mô kinh doanh</strong></td><td>Tính toán được</td><td>Khó tính toán</td><td>Khó tính toán</td></tr>
<tr><td><strong>Ngân sách ban đầu</strong></td><td>Cao</td><td>Trung bình</td><td>Thấp</td></tr>
<tr><td><strong>Nhân sự kỹ thuật</strong></td><td>Có sẵn</td><td>Ít</td><td>Ít</td></tr>
<tr><td><strong>Muốn tập trung vào kinh doanh</strong></td><td>Không</td><td>Có</td><td>Có</td></tr>
</tbody></table></div>

<div class="note why"><span class="nt">Đọc bảng này thế nào</span>
<p>Quy tắc chung: càng ít tiền, ít người, ít hạ tầng sẵn và càng khó dự báo quy mô thì càng nên đi public cloud. Ngược lại, doanh nghiệp đã có data center hoạt động tốt, có đội vận hành và quy mô ổn định thì chuyển lên cloud không chắc tiết kiệm hơn.</p></div>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p><strong>AWS Outposts</strong> là phần cứng AWS đặt trong data center của khách — nó thuộc <em>hybrid</em>. Đừng lẫn với <strong>Local Zones</strong> và <strong>Wavelength Zones</strong>: hai thứ đó là hạ tầng do AWS vận hành ở gần người dùng, không nằm trong nhà khách hàng.</p></div>
`
},
{
id:'m1-8', title:'AWS và hệ thống chứng chỉ', sub:'Vị thế thị trường, bốn cấp chứng chỉ, lộ trình học', mins:6,
body:`
<p class="lead">Amazon khởi đầu năm 1994 như một nhà phân phối sách, và tới nay là tập đoàn nhiều mảng kinh doanh. Trong đó Amazon Web Services là mảng dẫn đầu thị trường cloud computing, cung cấp hơn 240 dịch vụ tính từ khi ra mắt năm 2006.</p>

<h2>Bốn cấp chứng chỉ</h2>
<div class="tw"><table class="t">
<thead><tr><th>Cấp</th><th>Phạm vi kiến thức</th><th>Lệ phí</th></tr></thead>
<tbody>
<tr><td><strong>Foundational</strong><br>Cloud Practitioner</td><td>Kiến thức nền tảng trên phạm vi rộng các dịch vụ AWS. Không yêu cầu thực hành sâu</td><td class="mono">100 USD</td></tr>
<tr><td><strong>Associate</strong><br>Solutions Architect, Developer, SysOps</td><td>Yêu cầu thực hành nhiều hơn và chi tiết hơn Practitioner. Bắt đầu phải thiết kế kiến trúc</td><td class="mono">150 USD</td></tr>
<tr><td><strong>Professional</strong><br>Solutions Architect, DevOps Engineer</td><td>Đi sâu và chi tiết hơn, mở rộng ra nhiều dịch vụ hơn so với Associate. Câu hỏi dài, nhiều ràng buộc cùng lúc</td><td class="mono">300 USD</td></tr>
<tr><td><strong>Specialty</strong><br>Security, Networking, Machine Learning, Data Engineering…</td><td>Khoảng một nửa là kỹ năng chuyên biệt của lĩnh vực, một nửa là kỹ năng mức Professional và Associate</td><td class="mono">300 USD</td></tr>
</tbody></table></div>

<div class="note tip"><span class="nt">Lộ trình thực tế</span>
<p>Cloud Practitioner không phải điều kiện bắt buộc để thi Associate. Nhưng nếu bạn chưa từng làm việc với cloud, học Practitioner trước giúp bạn có bản đồ tổng thể: biết có những dịch vụ nào, chúng thuộc nhóm nào, giải quyết vấn đề gì. Thiếu bản đồ đó, học Associate sẽ là học thuộc rời rạc.</p></div>

<h2>Các hướng đi sau Practitioner</h2>
<ul>
<li><strong>Solutions Architect</strong> — thiết kế hệ thống. Hướng phổ biến nhất và cũng dễ tìm việc nhất.</li>
<li><strong>Developer / DevOps</strong> — xây và triển khai ứng dụng, CI/CD, hạ tầng dưới dạng mã.</li>
<li><strong>Data Analytics / Data Engineering</strong> — đường ống dữ liệu, kho dữ liệu, phân tích.</li>
<li><strong>AI / Machine Learning</strong> — huấn luyện và triển khai mô hình, nay có thêm phần generative AI.</li>
</ul>

<div class="note why"><span class="nt">Lưu ý về con số</span>
<p>Số Region, số dịch vụ và danh sách chứng chỉ thay đổi liên tục. Đề thi CLF-C02 <strong>không hỏi số lượng cụ thể</strong> (ví dụ "AWS có bao nhiêu Region"). Nó hỏi khái niệm. Nên đừng mất thời gian học thuộc những con số này.</p></div>
`
}
]);

/* ===== Module 02 — Hạ tầng toàn cầu AWS ===== */
AWSX.addLessons('m2', [
{
id:'m2-1', title:'Region — đơn vị địa lý cơ bản', sub:'Region là gì, chứa gì, và vì sao tài nguyên không tự chảy giữa các Region', mins:8,
body:`
<p class="lead">Một AWS Region là một khu vực địa lý riêng biệt, chứa nhiều Availability Zone được nối với nhau bằng đường truyền riêng của AWS. Mỗi Region có <strong>mã</strong> và <strong>tên</strong>: ví dụ <code>ap-southeast-1</code> là Asia Pacific (Singapore).</p>

<h2>Đặc điểm quan trọng</h2>
<div class="kv">
  <div><b>Độc lập</b><span>Region hoạt động hoàn toàn tách biệt nhau. Một Region gặp sự cố không ảnh hưởng Region khác. Đây là lý do thiết kế, không phải tai nạn.</span></div>
  <div><b>Không tự đồng bộ</b><span>Tài nguyên tạo ở Region này không tự xuất hiện ở Region khác. Muốn sao chép, bạn phải cấu hình rõ ràng: S3 Cross-Region Replication, AMI copy, RDS cross-region read replica…</span></div>
  <div><b>Đầy đủ dịch vụ</b><span>Một Region cung cấp đủ nhóm compute, storage, database, AI, analytics… nhưng <em>không phải Region nào cũng có mọi dịch vụ</em>. Dịch vụ mới thường ra ở Region lớn trước.</span></div>
  <div><b>Giá khác nhau</b><span>Cùng một loại instance có giá khác nhau giữa các Region, do chi phí điện, đất, thuế và nhân công khác nhau.</span></div>
</div>

<div class="note why"><span class="nt">Vì sao AWS cố ý không đồng bộ giữa Region</span>
<p>Nếu Region tự động nhân bản dữ liệu cho nhau, thì một lỗi logic hoặc một thao tác xoá sai sẽ lan ra toàn cầu trong vài giây. Việc tách biệt bắt buộc khiến <strong>vùng ảnh hưởng của mọi sự cố bị giới hạn</strong> trong một Region. Đổi lại, trách nhiệm sao lưu đa Region thuộc về bạn.</p></div>

<h2>Khi nào cần nhiều Region</h2>
<ul>
<li><strong>Giảm độ trễ</strong> — đặt hệ thống gần người dùng. Người dùng ở châu Âu truy cập Region Singapore sẽ chậm hơn hẳn so với Frankfurt.</li>
<li><strong>Tuân thủ chủ quyền dữ liệu</strong> — nhiều nước yêu cầu dữ liệu công dân phải lưu trong lãnh thổ.</li>
<li><strong>Khắc phục thảm hoạ</strong> — giữ một bản ở Region khác để chống lại sự cố quy mô cả Region.</li>
</ul>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Đề thi hay hỏi: "tổ chức muốn hệ thống chịu được việc mất một <em>AZ</em>" — đáp án là triển khai nhiều AZ trong một Region, <strong>không</strong> phải nhiều Region. Nhiều Region chỉ cần khi câu hỏi nói tới mất cả Region, thảm hoạ tự nhiên quy mô lớn, hoặc yêu cầu pháp lý theo quốc gia.</p></div>
`
},
{
id:'m2-2', title:'Availability Zone', sub:'Một hoặc nhiều data center, cách ly vật lý, nối bằng đường riêng tốc độ cao', mins:8,
body:`
<p class="lead">Một Availability Zone (AZ) gồm một hoặc nhiều data center có nguồn điện, hệ thống làm mát và kết nối mạng riêng biệt, nằm cách nhau đủ xa để một sự cố vật lý không ảnh hưởng cả hai, nhưng đủ gần để độ trễ giữa chúng vẫn ở mức một vài milisecond.</p>

<h2>Cách đặt tên</h2>
<p>Tên AZ là mã Region cộng một chữ cái: <code>ap-southeast-1a</code>, <code>ap-southeast-1b</code>, <code>ap-southeast-1c</code>.</p>
<div class="note warn"><span class="nt">Điểm ít người biết</span>
<p>Chữ cái cuối được <strong>gán ngẫu nhiên theo từng AWS account</strong>. <code>ap-southeast-1a</code> của account bạn có thể là data center vật lý khác với <code>ap-southeast-1a</code> của account tôi. AWS làm vậy để tránh việc mọi khách hàng đều dồn vào AZ "a". Muốn chỉ đúng một AZ vật lý giữa các account, phải dùng <em>AZ ID</em> dạng <code>apse1-az1</code>.</p></div>

<h2>Quan hệ với VPC và subnet</h2>
<figure class="fig">
<svg viewBox="0 0 660 190" role="img" aria-label="VPC trải trên ba AZ, mỗi AZ một subnet">
  <g font-family="IBM Plex Mono, monospace" font-size="10.5">
    <rect x="10" y="26" width="640" height="150" rx="10" fill="none" stroke="var(--accent)" stroke-dasharray="5 4"/>
    <text x="22" y="20" fill="var(--accent)" font-size="11">Region · ap-southeast-1</text>
    <rect x="26" y="52" width="608" height="108" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/>
    <text x="38" y="70" fill="var(--blue)" font-size="11">VPC — một VPC trải trên nhiều AZ của cùng Region</text>

    <g>
      <rect x="44" y="82" width="180" height="62" rx="6" fill="var(--surface)" stroke="var(--line-strong)"/>
      <text x="134" y="102" text-anchor="middle" fill="var(--ink)" font-size="11">ap-southeast-1a</text>
      <text x="134" y="119" text-anchor="middle" fill="var(--ink-3)">Subnet A</text>
      <text x="134" y="134" text-anchor="middle" fill="var(--ink-3)">data center riêng</text>
    </g>
    <g>
      <rect x="238" y="82" width="180" height="62" rx="6" fill="var(--surface)" stroke="var(--line-strong)"/>
      <text x="328" y="102" text-anchor="middle" fill="var(--ink)" font-size="11">ap-southeast-1b</text>
      <text x="328" y="119" text-anchor="middle" fill="var(--ink-3)">Subnet B</text>
      <text x="328" y="134" text-anchor="middle" fill="var(--ink-3)">nguồn điện riêng</text>
    </g>
    <g>
      <rect x="432" y="82" width="180" height="62" rx="6" fill="var(--surface)" stroke="var(--line-strong)"/>
      <text x="522" y="102" text-anchor="middle" fill="var(--ink)" font-size="11">ap-southeast-1c</text>
      <text x="522" y="119" text-anchor="middle" fill="var(--ink-3)">Subnet C</text>
      <text x="522" y="134" text-anchor="middle" fill="var(--ink-3)">làm mát riêng</text>
    </g>
    <path d="M224 113 L238 113" stroke="var(--good)" stroke-width="2"/>
    <path d="M418 113 L432 113" stroke="var(--good)" stroke-width="2"/>
    <text x="330" y="172" text-anchor="middle" fill="var(--good)" font-size="10">liên kết riêng của AWS — độ trễ thấp, băng thông cao</text>
  </g>
</svg>
<figcaption>Một subnet luôn thuộc đúng một AZ. Đây là cơ chế để bạn chủ động phân bố tài nguyên sang nhiều AZ.</figcaption>
</figure>

<p>Quan hệ cần nhớ chính xác:</p>
<ul>
<li>Một <strong>VPC</strong> thuộc một Region và có thể trải trên nhiều AZ của Region đó.</li>
<li>Một <strong>subnet</strong> thuộc đúng một AZ, không bao giờ trải trên hai AZ.</li>
<li>Muốn ứng dụng chịu được mất một AZ, bạn phải tạo subnet ở ít nhất hai AZ và đặt tài nguyên ở cả hai.</li>
</ul>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>"Tôi đã dùng Elastic Load Balancer nên hệ thống tôi có tính sẵn sàng cao" — <strong>sai</strong>. ELB chỉ phân phối tải tới những target bạn đã đăng ký. Nếu cả hai EC2 của bạn cùng nằm trong một AZ thì AZ đó sập là dịch vụ chết, dù ELB vẫn khoẻ.</p></div>
`
},
{
id:'m2-3', title:'Edge Location, PoP và Regional Edge Cache', sub:'Lớp hạ tầng gần người dùng nhất', mins:7,
body:`
<p class="lead">Region đặt ở nơi có đất rẻ và điện ổn định, thường không nằm cạnh người dùng. Lớp hạ tầng biên lấp khoảng trống đó: nó đưa <em>nội dung</em> và <em>điểm vào mạng AWS</em> tới gần người dùng mà không cần dựng cả một Region.</p>

<h2>Ba khái niệm, ba vai trò</h2>
<div class="tw"><table class="t">
<thead><tr><th>Thành phần</th><th>Vai trò</th><th>Dịch vụ dùng nó</th></tr></thead>
<tbody>
<tr><td><strong>Point of Presence (PoP)</strong></td><td>Cầu nối giữa người dùng và mạng AWS. Người dùng vào mạng AWS tại PoP gần nhất rồi đi tiếp bên trong đường truyền riêng của AWS thay vì đi lòng vòng qua Internet công cộng</td><td>Mọi dịch vụ biên</td></tr>
<tr><td><strong>Edge Location</strong></td><td>Nơi đặt bản sao nội dung (cache) để trả về ngay cho người dùng, không cần quay về Region gốc</td><td>CloudFront, Route 53, Global Accelerator, AWS WAF, Lambda@Edge</td></tr>
<tr><td><strong>Regional Edge Cache (REC)</strong></td><td>Lớp cache lớn hơn, nằm giữa Edge Location và Region gốc. Giữ nội dung ít được truy cập hơn — thứ đã bị đẩy khỏi Edge Location vì hết chỗ nhưng chưa nên bỏ hẳn</td><td>CloudFront</td></tr>
</tbody></table></div>

<h2>Luồng một request có cache</h2>
<ol>
<li>Người dùng yêu cầu một ảnh. Request đi tới <strong>Edge Location</strong> gần nhất.</li>
<li>Nếu Edge Location có ảnh đó (<em>cache hit</em>), trả về ngay. Độ trễ vài chục milisecond.</li>
<li>Nếu không (<em>cache miss</em>), Edge Location hỏi lên <strong>Regional Edge Cache</strong>.</li>
<li>Nếu REC cũng không có, mới đi về <strong>origin</strong> trong Region — có thể là S3 bucket hoặc một Load Balancer. Ảnh lấy về được lưu lại ở REC và Edge Location cho lần sau.</li>
</ol>

<div class="note why"><span class="nt">Vì sao cần thêm lớp REC</span>
<p>Edge Location dung lượng nhỏ nên chỉ giữ được nội dung nóng. Không có REC thì mọi nội dung "hơi nguội" đều phải quay về Region, và origin của bạn phải chịu toàn bộ lượng truy cập đó. REC hấp thụ phần lớn lượng này, giảm tải origin và giảm chi phí truyền dữ liệu ra.</p></div>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Số lượng PoP và REC thay đổi liên tục và đề thi <strong>không hỏi con số</strong>. Nhưng nó rất hay hỏi: nội dung tĩnh phục vụ người dùng toàn cầu thì dùng gì → <strong>CloudFront</strong>. Ứng dụng TCP/UDP không phải HTTP, cần IP tĩnh toàn cầu và định tuyến tối ưu → <strong>Global Accelerator</strong>.</p></div>
`
},
{
id:'m2-4', title:'Local Zones, Wavelength Zones và Outposts', sub:'Ba cách đưa hạ tầng AWS ra khỏi Region', mins:10,
body:`
<p class="lead">Ba dịch vụ này cùng giải một bài toán — Region ở xa quá — nhưng bằng ba cách khác nhau, và đề thi phân biệt chúng khá rõ.</p>

<h2>AWS Local Zones</h2>
<p>Local Zone là phần mở rộng của một Region, do AWS triển khai và vận hành tại một thành phố lớn gần người dùng. Tên có dạng <code>ap-southeast-1-hna-1a</code> — vẫn gắn với Region cha <code>ap-southeast-1</code>.</p>
<div class="kv">
  <div><b>Giải quyết</b><span>Yêu cầu độ trễ rất thấp (ví dụ game, dựng video, giao dịch), xử lý dữ liệu tại chỗ, lưu dữ liệu theo khu vực địa lý — mà không cần tự xây một kiến trúc riêng vừa phức tạp vừa tốn kém</span></div>
  <div><b>Cách dùng</b><span>Bật Local Zone trong Console hoặc API → mở rộng VPC sang Local Zone bằng cách tạo subnet ở đó → triển khai ứng dụng</span></div>
  <div><b>Dịch vụ có</b><span>EC2, EBS, ECS, EKS, ELB, RDS, FSx, ElastiCache, EMR, Direct Connect. Không đủ toàn bộ như một Region</span></div>
  <div><b>Kết nối</b><span>Nối với Region cha qua AWS backbone, nên vẫn dùng được các dịch vụ chỉ có ở Region</span></div>
</div>

<h2>AWS Wavelength Zones</h2>
<p>Wavelength đặt hạ tầng compute và storage của AWS <strong>ngay trong data center của nhà mạng viễn thông</strong>, bên cạnh thiết bị 5G. Mục tiêu là loại bỏ hoàn toàn chặng đi qua Internet công cộng cho thiết bị di động.</p>
<p>Vấn đề mà nó giải: thông thường một thiết bị di động muốn tới AWS phải đi qua Packet Core của nhà mạng → carrier backbone → Internet backbone → AWS backbone. Mỗi chặng thêm độ trễ và băng thông bị chia sẻ. Với Wavelength, thiết bị đi từ Packet Core vào thẳng Wavelength Zone.</p>

<h2>So sánh Local Zones và Wavelength Zones</h2>
<div class="tw"><table class="t">
<thead><tr><th>Tiêu chí</th><th>Local Zones</th><th>Wavelength Zones</th></tr></thead>
<tbody>
<tr><td><strong>Bản chất</strong></td><td>Mở rộng cho Availability Zone</td><td>Mở rộng cho Region, có điểm tương tự Outposts vì là triển khai vật lý tại một địa điểm cụ thể</td></tr>
<tr><td><strong>Nơi đặt</strong></td><td>AWS triển khai hệ thống máy chủ ở khu vực gần một AZ, trong thành phố lớn</td><td>Máy chủ vật lý đặt tại nhà cung cấp mạng viễn thông gần khu vực của bạn</td></tr>
<tr><td><strong>Tính độc lập</strong></td><td>Vẫn phụ thuộc vị trí gần các điểm trao đổi Internet (internet exchange point)</td><td>Hoàn toàn dựa trên hạ tầng nhà mạng viễn thông</td></tr>
<tr><td><strong>Đối tượng người dùng</strong></td><td>Người dùng và hệ thống trong thành phố đó, qua Internet thường</td><td>Thiết bị di động trên mạng 4G/5G của chính nhà mạng đó</td></tr>
</tbody></table></div>

<h2>AWS Outposts</h2>
<p>Outposts là tủ rack phần cứng do AWS sản xuất, được <strong>đặt trong data center của chính khách hàng</strong>, vẫn do AWS quản lý, vá và thay thế. Bạn dùng cùng API, cùng công cụ như trên cloud, nhưng dữ liệu không rời khỏi toà nhà của bạn.</p>

<div class="note tip"><span class="nt">Phân biệt nhanh ba dịch vụ</span>
<ul>
<li>Phần cứng nằm <strong>trong nhà khách hàng</strong> → <strong>Outposts</strong> (đây là hybrid cloud).</li>
<li>Phần cứng nằm <strong>trong data center nhà mạng</strong>, phục vụ thiết bị 5G → <strong>Wavelength</strong>.</li>
<li>Phần cứng do <strong>AWS đặt ở thành phố lớn</strong>, phục vụ người dùng thành phố đó → <strong>Local Zones</strong>.</li>
<li>Chỉ cần <strong>cache nội dung</strong> gần người dùng, không cần chạy compute → <strong>CloudFront / Edge Location</strong>.</li>
</ul></div>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Câu hỏi có từ khoá "ứng dụng phải chạy tại chỗ vì lý do pháp lý nhưng muốn dùng API của AWS" → <strong>Outposts</strong>. Câu hỏi có "ứng dụng thực tế ảo cho người dùng điện thoại 5G, cần độ trễ một chữ số milisecond" → <strong>Wavelength</strong>. Rất nhiều người chọn ngược.</p></div>
`
},
{
id:'m2-5', title:'Phạm vi chịu lỗi của dịch vụ', sub:'Globally resilient, region resilient, AZ resilient — và hệ quả thiết kế', mins:8,
body:`
<p class="lead">Mọi dịch vụ AWS đều rơi vào một trong ba mức chịu lỗi. Biết dịch vụ nào thuộc mức nào là cách nhanh nhất để loại đáp án sai trong các câu về tính sẵn sàng.</p>

<h2>Ba mức</h2>
<div class="tw"><table class="t">
<thead><tr><th>Mức</th><th>Nghĩa</th><th>Ví dụ dịch vụ</th><th>Nếu mất một AZ</th></tr></thead>
<tbody>
<tr><td><strong>Globally Resilient</strong></td><td>Dữ liệu được nhân bản trên nhiều Region. Mất cả một Region vẫn hoạt động</td><td>IAM, Route 53, CloudFront, Organizations, WAF (với CloudFront)</td><td>Không ảnh hưởng</td></tr>
<tr><td><strong>Region Resilient</strong></td><td>Dịch vụ chạy trong một Region nhưng tự nhân bản dữ liệu qua nhiều AZ. Mất một AZ vẫn hoạt động, mất cả Region thì mất</td><td>S3, DynamoDB, SQS, Lambda, RDS Multi-AZ, EFS</td><td>Không ảnh hưởng, AWS tự xử lý</td></tr>
<tr><td><strong>AZ Resilient</strong></td><td>Tài nguyên nằm trong một AZ duy nhất. Mất AZ là mất tài nguyên đó</td><td>EC2 instance, EBS volume, subnet, RDS Single-AZ, instance store</td><td>Mất — bạn phải tự thiết kế dự phòng</td></tr>
</tbody></table></div>

<div class="note why"><span class="nt">Vì sao điều này quan trọng với thiết kế</span>
<p>Mức chịu lỗi quyết định <strong>ai phải làm việc</strong>. Với S3 bạn không cần làm gì để chống mất AZ — AWS đã nhân bản sẵn. Với EC2 bạn phải tự chạy nhiều instance ở nhiều AZ và đặt một Load Balancer phía trước. Hiểu sai điểm này dẫn tới hai lỗi đắt: hoặc trả tiền cho thứ AWS đã làm sẵn, hoặc tưởng đã an toàn trong khi không.</p></div>

<h2>Những cặp cùng tên nhưng khác mức</h2>
<ul>
<li><strong>RDS Single-AZ</strong> là AZ resilient; <strong>RDS Multi-AZ</strong> là region resilient. Cùng một dịch vụ, khác cấu hình.</li>
<li><strong>EBS volume</strong> là AZ resilient, nhưng <strong>EBS snapshot</strong> lưu trên S3 nên là region resilient. Đây là lý do snapshot là cách đúng để chuyển volume giữa các AZ.</li>
<li><strong>EFS</strong> là region resilient, còn <strong>instance store</strong> gắn trực tiếp vào máy chủ vật lý nên mất luôn khi instance dừng.</li>
</ul>

<div class="note trap"><span class="nt">Bẫy thường gặp</span>
<p>Câu hỏi dạng: "Một công ty lưu dữ liệu quan trọng trên EBS volume trong một AZ. Nên làm gì để bảo vệ dữ liệu khi AZ gặp sự cố?" Đáp án sai hấp dẫn là "tạo thêm EBS volume thứ hai" — vẫn cùng AZ. Đáp án đúng là <strong>tạo EBS snapshot</strong>, vì snapshot được lưu ở phạm vi Region.</p></div>
`
},
{
id:'m2-6', title:'Chọn Region như thế nào', sub:'Bốn tiêu chí, theo đúng thứ tự ưu tiên', mins:7,
body:`
<p class="lead">Đây là câu hỏi xuất hiện rất đều trong đề. Có bốn tiêu chí và thứ tự xét không phải tuỳ ý — tiêu chí pháp lý luôn đi trước, vì nếu vi phạm thì ba tiêu chí còn lại vô nghĩa.</p>

<h2>Bốn tiêu chí</h2>
<div class="tw"><table class="t">
<thead><tr><th class="mono">#</th><th>Tiêu chí</th><th>Câu hỏi cần trả lời</th></tr></thead>
<tbody>
<tr><td class="mono">1</td><td><strong>Tuân thủ &amp; chủ quyền dữ liệu</strong><br><span class="mono">Compliance</span></td><td>Luật pháp hoặc hợp đồng có buộc dữ liệu phải nằm trong một quốc gia cụ thể không? Nếu có, tiêu chí này quyết định luôn, không cần xét tiếp</td></tr>
<tr><td class="mono">2</td><td><strong>Độ trễ tới người dùng</strong><br><span class="mono">Proximity / latency</span></td><td>Phần lớn người dùng ở đâu? Khoảng cách vật lý là giới hạn không thể vượt qua — tốc độ ánh sáng trong cáp quang là trần cứng</td></tr>
<tr><td class="mono">3</td><td><strong>Dịch vụ có sẵn</strong><br><span class="mono">Service availability</span></td><td>Region đó có đủ dịch vụ mà kiến trúc cần chưa? Dịch vụ mới thường ra ở us-east-1 và một số Region lớn trước</td></tr>
<tr><td class="mono">4</td><td><strong>Giá</strong><br><span class="mono">Pricing</span></td><td>Cùng cấu hình nhưng giá khác nhau giữa các Region. Chỉ xét sau khi ba tiêu chí trên đã thoả</td></tr>
</tbody></table></div>

<div class="note why"><span class="nt">Vì sao thứ tự này đúng</span>
<p>Ba tiêu chí sau là bài toán tối ưu — chọn sai thì hệ thống chậm hơn hoặc đắt hơn, nhưng vẫn chạy. Tiêu chí đầu là bài toán ràng buộc — chọn sai thì doanh nghiệp bị phạt hoặc phải di chuyển lại toàn bộ. Luôn giải ràng buộc trước khi tối ưu.</p></div>

<h2>Một số Region có tính chất đặc biệt</h2>
<ul>
<li><strong><code>us-east-1</code> (N. Virginia)</strong> — Region lâu nhất và lớn nhất. Nhiều dịch vụ global đặt endpoint điều khiển ở đây: chứng chỉ ACM dùng cho CloudFront phải tạo ở <code>us-east-1</code>, dữ liệu billing cũng hiển thị qua đây. Dịch vụ mới hầu như luôn ra ở đây trước.</li>
<li><strong>Region Trung Quốc (Bắc Kinh, Ninh Hạ)</strong> — vận hành bởi đối tác địa phương, cần account riêng, không nằm trong cùng partition ARN (<code>aws-cn</code> thay vì <code>aws</code>).</li>
<li><strong>AWS GovCloud</strong> — dành cho khu vực công của Mỹ, cũng cần account riêng và dùng partition <code>aws-us-gov</code>.</li>
</ul>

<div class="note tip"><span class="nt">Mẹo đọc đề</span>
<p>Từ khoá <strong>"data residency", "GDPR", "quy định của quốc gia"</strong> → chọn Region theo tuân thủ. Từ khoá <strong>"người dùng phàn nàn chậm"</strong> → gần người dùng, hoặc dùng CloudFront nếu nội dung tĩnh. Từ khoá <strong>"giảm chi phí"</strong> mà không có ràng buộc nào khác → chọn Region giá thấp hơn.</p></div>
`
}
]);
