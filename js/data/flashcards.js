/* Flashcard — i: id, m: module, q: mặt trước, a: mặt sau */
AWSX.cards = [];
AWSX.addC = function(m, arr){
  var base = AWSX.cards.filter(function(c){ return c.m === m; }).length;
  arr.forEach(function(p,ix){ AWSX.cards.push({i:m+'-c'+(base+ix+1), m:m, q:p[0], a:p[1]}); });
};

AWSX.addC('m0',[
['CLF-C02 có bao nhiêu câu và bao nhiêu câu tính điểm?','65 câu trong 90 phút. Chỉ <b>50 câu tính điểm</b>, 15 câu còn lại là câu thử nghiệm và không được đánh dấu.'],
['Thang điểm và điểm đạt của CLF-C02?','Thang <b>100–1000</b>, đạt từ <b>700</b>. Kết quả là đạt hoặc không đạt, không có điểm từng phần theo miền.'],
['Tỉ trọng bốn miền của CLF-C02?','Cloud Concepts <b>24%</b> · Security and Compliance <b>30%</b> · Cloud Technology and Services <b>34%</b> · Billing Pricing and Support <b>12%</b>.'],
['Hai nhóm nội dung mới của CLF-C02 so với C01?','<b>AWS Cloud Adoption Framework (CAF)</b> và <b>chiến lược di chuyển 7 chữ R</b>.'],
['Chứng chỉ Cloud Practitioner có hiệu lực bao lâu, lệ phí bao nhiêu?','<b>3 năm</b>, lệ phí <b>100 USD</b>.']
]);

AWSX.addC('m1',[
['Năm đặc tính của cloud computing?','On-Demand Self-Service · Broad Network Access · Resource Pooling · Rapid Elasticity · Measured Service.'],
['Sáu lợi thế của cloud theo AWS?','Trade capital expense for variable expense · Benefit from massive economies of scale · Stop guessing capacity · Increase speed and agility · Stop spending money running data centers · Go global in minutes.'],
['CapEx khác OpEx thế nào?','<b>CapEx</b> là khoản trả trước để sở hữu tài sản cố định. <b>OpEx</b> là chi phí vận hành hằng ngày. Cloud biến CapEx thành OpEx.'],
['Scale up khác scale out thế nào?','<b>Scale up (vertical)</b> làm một máy to hơn, phải dừng máy, có giới hạn trên. <b>Scale out (horizontal)</b> thêm số lượng máy, không gián đoạn, gần như không giới hạn.'],
['Scalability khác Elasticity thế nào?','<b>Scalability</b> là khả năng phục vụ nhiều hơn khi cấp thêm tài nguyên (thuộc tính thiết kế). <b>Elasticity</b> là tự động cấp thêm và thu lại theo tải (thuộc tính vận hành).'],
['IaaS, PaaS, SaaS khác nhau ở đâu?','Khác ở <b>ranh giới trách nhiệm</b>. IaaS: bạn quản hệ điều hành trở lên (EC2). PaaS: bạn quản ứng dụng và dữ liệu (RDS, Lambda). SaaS: bạn chỉ quản dữ liệu và phân quyền.'],
['Amazon RDS thuộc mô hình nào?','<b>PaaS</b> — AWS vá hệ điều hành và engine. Nếu tự cài MySQL lên EC2 thì đó là IaaS.'],
['Bốn mô hình triển khai cloud?','<b>Public</b> · <b>Private/On-Premise</b> · <b>Hybrid</b> · <b>Multi-Cloud</b>.'],
['Khi nào hybrid cloud phù hợp nhất?','Doanh nghiệp lâu năm có hệ thống lớn và phức tạp sẵn có: vừa khai thác dịch vụ cloud, vừa tận dụng tài nguyên vốn có, vừa giữ dữ liệu nhạy cảm tại chỗ.'],
['Bốn trụ cột của chuyển đổi số?','<b>Con người · Quy trình · Công nghệ · Văn hoá</b>. Công nghệ không đứng đầu.']
]);

AWSX.addC('m2',[
['AWS Region là gì?','Khu vực địa lý riêng biệt chứa nhiều AZ. Các Region <b>hoạt động độc lập</b> và <b>không tự đồng bộ</b> dữ liệu cho nhau.'],
['Availability Zone gồm những gì?','Một hoặc nhiều data center có nguồn điện, làm mát và mạng <b>riêng biệt</b>, cách nhau đủ xa để chịu lỗi nhưng đủ gần để độ trễ thấp.'],
['Quan hệ VPC – subnet – AZ?','Một VPC thuộc <b>một Region</b> và trải trên nhiều AZ. Một subnet thuộc <b>đúng một AZ</b>.'],
['Ba mức chịu lỗi của dịch vụ AWS?','<b>Globally resilient</b> (IAM, Route 53, CloudFront) · <b>Region resilient</b> (S3, DynamoDB, Lambda) · <b>AZ resilient</b> (EC2, EBS, subnet).'],
['Edge Location dùng cho những dịch vụ nào?','CloudFront, Route 53, Global Accelerator, AWS WAF, Lambda@Edge.'],
['Regional Edge Cache làm gì?','Lớp cache nằm giữa Edge Location và Region, giữ nội dung "hơi nguội" để giảm tải origin và giảm phí truyền dữ liệu.'],
['Local Zones khác Wavelength Zones thế nào?','<b>Local Zones</b> do AWS triển khai gần một AZ, ở thành phố lớn. <b>Wavelength</b> đặt máy chủ tại nhà mạng viễn thông, phục vụ thiết bị 5G.'],
['AWS Outposts là gì?','Tủ rack phần cứng AWS đặt <b>trong data center của khách hàng</b>, do AWS quản lý. Thuộc mô hình hybrid cloud.'],
['Bốn tiêu chí chọn Region, theo thứ tự?','1. Tuân thủ và chủ quyền dữ liệu · 2. Độ trễ tới người dùng · 3. Dịch vụ có sẵn · 4. Giá.'],
['Vì sao us-east-1 đặc biệt?','Region lâu nhất và lớn nhất. Chứng chỉ ACM cho CloudFront <b>phải tạo ở đây</b>; dịch vụ mới hầu như luôn ra ở đây trước.']
]);

AWSX.addC('m3',[
['Ba cách tương tác với AWS?','<b>Console</b> (GUI, khám phá và thử nghiệm) · <b>CLI</b> (dòng lệnh, tự động hoá bằng script) · <b>SDK</b> (thư viện nhúng vào ứng dụng).'],
['Access key gồm mấy phần?','Hai: <b>Access Key ID</b> (công khai) và <b>Secret Access Key</b> (chỉ hiện đúng một lần lúc tạo). Mỗi IAM user tối đa 2 cặp.'],
['Sáu trụ cột của Well-Architected Framework?','Operational Excellence · Security · Reliability · Performance Efficiency · Cost Optimization · <b>Sustainability</b>.'],
['Sáu góc nhìn của Cloud Adoption Framework?','Business · People · Governance · Platform · Security · Operations.'],
['Bảy chiến lược di chuyển (7 R)?','<b>Rehost</b> (lift and shift) · <b>Replatform</b> · <b>Refactor</b> · <b>Repurchase</b> · <b>Retire</b> · <b>Retain</b> · <b>Relocate</b>.'],
['RTO và RPO là gì?','<b>RTO</b> — thời gian tối đa để hệ thống hoạt động lại. <b>RPO</b> — lượng dữ liệu tối đa chấp nhận mất, đo bằng thời gian.'],
['Bốn chiến lược DR, từ rẻ tới đắt?','Backup and Restore (giờ–ngày) · Pilot Light (chục phút) · Warm Standby (phút) · Multi-Site Active/Active (gần bằng 0).'],
['99,9% và 99,999% tương ứng bao nhiêu downtime mỗi năm?','99,9% ≈ <b>8,77 giờ</b> · 99,999% ≈ <b>5,26 phút</b>.'],
['HA khác FT thế nào?','<b>HA</b> cho phép gián đoạn ngắn khi chuyển sang dự phòng. <b>FT</b> yêu cầu người dùng không cảm nhận được gì — khó hơn và đắt hơn.'],
['CloudFormation template viết bằng gì?','<b>YAML hoặc JSON</b>. Template chứa logical resource; stack tạo ra physical resource từ chúng.'],
['Change set của CloudFormation dùng để làm gì?','Xem trước những gì <b>sẽ</b> thay đổi, đặc biệt là tài nguyên nào bị <em>thay thế</em> — tránh mất dữ liệu ngoài ý muốn.'],
['Snow Family có mấy thiết bị?','<b>Snowcone</b> (8–14 TB) · <b>Snowball Edge</b> (vài chục–80 TB, chạy được EC2) · <b>Snowmobile</b> (tới 100 PB).']
]);

AWSX.addC('m4',[
['Shared Responsibility Model nói gì?','AWS lo <b>security OF the cloud</b> (hạ tầng, phần cứng, an ninh vật lý). Khách hàng lo <b>security IN the cloud</b> (dữ liệu, IAM, hệ điều hành, firewall).'],
['Ba việc LUÔN thuộc khách hàng?','Phân loại dữ liệu và quyết định ai xem · Cấu hình IAM và quản lý credential · Thiết lập firewall ở mức ứng dụng và tài nguyên.'],
['Việc nào chỉ root user làm được?','Đóng account · Đổi email gốc và phương thức thanh toán · Khôi phục IAM user đã tự khoá mình · Rời khỏi Organizations.'],
['Năm việc nên làm ngay sau khi tạo AWS account?','Bật MFA cho root · Xoá access key của root · Tạo IAM user quản trị · Lập Budget · Bảo mật email đăng ký.'],
['Năm loại yếu tố xác thực?','Something you know · you have · you are · somewhere you are · something you do.'],
['Mã MFA đổi mỗi bao lâu?','<b>30 giây</b>. AWS và ứng dụng cùng tính từ secret key chia sẻ, mã không bao giờ truyền trên mạng.'],
['Bốn thành phần của phân quyền?','<b>Principal</b> (chủ thể) · <b>Action</b> (hành động) · <b>Resource</b> (tài nguyên) · <b>Policy</b> (chính sách, JSON).'],
['Thứ tự đánh giá policy của IAM?','1. <b>Explicit DENY</b> (thắng tuyệt đối) → 2. <b>Explicit ALLOW</b> → 3. <b>Default DENY</b>.'],
['Năm thành phần của một policy statement?','<b>Sid</b> (tuỳ chọn) · <b>Effect</b> · <b>Action/NotAction</b> · <b>Resource</b> · <b>Condition</b> (tuỳ chọn).'],
['Ba loại policy theo cách quản lý?','<b>AWS Managed</b> (không sửa được) · <b>Customer Managed</b> (nên dùng, tái sử dụng được) · <b>Inline</b> (nhúng vào một danh tính, không tái sử dụng).'],
['IAM user là gì?','Định danh cho yêu cầu truy cập <b>long-term</b>: con người, ứng dụng, tài khoản dịch vụ. Xác thực bằng username/password hoặc access key.'],
['Giới hạn IAM user và group?','<b>5.000 user</b> mỗi account · một user tối đa <b>10 group</b> · <b>300 group</b> mỗi account.'],
['Cấu trúc của một ARN?','<span class="mono">arn : partition : service : region : account-id : resource-id</span>'],
['Khác biệt arn:aws:s3:::bucket và arn:aws:s3:::bucket/*?','Không có <code>/*</code> chỉ <b>chính bucket</b> (cho s3:ListBucket). Có <code>/*</code> chỉ <b>các object bên trong</b> (cho s3:GetObject, s3:PutObject).'],
['IAM Group có đặc điểm gì cần nhớ?','Không chứa group khác · <b>Không phải principal</b> · Không có credential nên không đăng nhập được · Không có group mặc định.'],
['Một IAM Role có mấy policy?','Hai: <b>Trust policy</b> (ai được assume) và <b>Permissions policy</b> (assume rồi làm được gì).'],
['Vì sao role an toàn hơn access key?','Role <b>không có long-term credential</b>: không có gì để lộ, credential tạm thời tự hết hạn và tự xoay vòng.'],
['Dịch vụ nào cấp credential tạm thời?','<b>AWS STS</b> — Security Token Service, qua lời gọi <code>sts:AssumeRole</code>.'],
['IAM Identity Center dành cho ai?','<b>Nhân sự nội bộ</b> — nhân viên và nhà thầu. Đăng nhập một lần vào nhiều AWS account và nhiều ứng dụng SaaS.'],
['Amazon Cognito dành cho ai?','<b>Người dùng cuối của ứng dụng</b>. User Pool lo đăng nhập; Identity Pool đổi token thành credential AWS tạm thời.'],
['Service Control Policy làm gì?','<b>Đặt trần quyền</b> cho account thành viên — không cấp quyền. Áp dụng được <b>cả cho root user</b> của account đó, nhưng không áp dụng cho management account.'],
['Mã hoá at rest và in transit dùng gì?','<b>At rest</b> → AWS KMS. <b>In transit</b> → TLS/HTTPS với chứng chỉ từ AWS Certificate Manager.'],
['Secrets Manager khác Parameter Store thế nào?','<b>Secrets Manager</b> tự động xoay vòng bí mật, có phí. <b>Parameter Store</b> bậc standard miễn phí nhưng không tự xoay vòng.'],
['Shield Standard và Shield Advanced?','<b>Standard</b> miễn phí, chống DDoS tầng 3–4. <b>Advanced</b> 3.000 USD/tháng, thêm bảo vệ tầng 7, DDoS Response Team 24/7 và bảo vệ chi phí.'],
['AWS WAF chặn được gì?','SQL injection, XSS, chặn theo địa lý và IP, giới hạn tần suất. Gắn vào CloudFront, ALB, API Gateway, AppSync, Cognito.'],
['GuardDuty, Inspector, Macie, Detective?','<b>GuardDuty</b> hành vi lạ · <b>Inspector</b> lỗ hổng · <b>Macie</b> dữ liệu nhạy cảm trong S3 · <b>Detective</b> điều tra nguyên nhân gốc.'],
['CloudTrail khác AWS Config thế nào?','<b>CloudTrail</b>: ai đã làm gì, khi nào, từ đâu. <b>Config</b>: cấu hình hiện tại là gì và đã thay đổi thế nào.'],
['AWS Artifact khác Audit Manager thế nào?','<b>Artifact</b> cho báo cáo tuân thủ <em>của AWS</em> (SOC, ISO, PCI). <b>Audit Manager</b> thu thập bằng chứng <em>về môi trường của bạn</em>.'],
['Security Group khác Network ACL — bốn điểm?','SG: stateful, chỉ ALLOW, gắn vào ENI, tham chiếu được SG khác. NACL: stateless, có DENY, gắn vào subnet, đánh giá theo số thứ tự.'],
['Vì sao NACL mở inbound 443 vẫn không đủ?','NACL <b>stateless</b>: phản hồi đi ra về dải cổng tạm thời <span class="mono">1024–65535</span> cần một luật outbound riêng.'],
['Năm hạng mục của Trusted Advisor?','Cost Optimization · Performance · Security · Fault Tolerance · Service Limits.'],
['Cách truy cập EC2 ở private subnet an toàn nhất?','<b>Systems Manager Session Manager</b> — không mở port, không public IP, không key pair, mọi phiên được ghi log.']
]);

AWSX.addC('m5',[
['Bảy lớp OSI từ dưới lên?','Physical · Data Link · Network · Transport · Session · Presentation · Application.'],
['Đơn vị dữ liệu của Layer 2, 3, 4?','Layer 2 — <b>Frame</b> · Layer 3 — <b>Packet</b> · Layer 4 — <b>Segment</b>.'],
['Hub khác Switch thế nào?','<b>Hub</b> (L1) gửi cho tất cả cổng, chỉ nhận hoặc truyền tại một thời điểm. <b>Switch</b> (L2) tra bảng MAC và gửi đúng cổng, cho phép song song.'],
['Vì sao cần IP khi đã có MAC?','MAC là địa chỉ <b>phẳng</b>, không mang thông tin vị trí. IP có <b>cấu trúc</b> (network + host) nên router chỉ cần biết đường tới một network.'],
['Packet và frame thay đổi thế nào khi đi qua router?','<b>Packet giữ nguyên</b> từ đầu tới cuối. <b>Frame bị xoá và tạo lại</b> ở mỗi chặng vì MAC chỉ có nghĩa trong một mạng.'],
['ARP làm gì?','Tìm địa chỉ <b>MAC</b> của thiết bị từ một địa chỉ <b>IP</b> — cầu nối giữa Layer 3 và Layer 2.'],
['IPv4 và IPv6 có bao nhiêu bit?','IPv4 <b>32 bit</b> (≈4,3 tỷ địa chỉ) · IPv6 <b>128 bit</b> (≈3,4 × 10³⁸ địa chỉ).'],
['Ba dải IP private?','<span class="mono">10.0.0.0/8</span> · <span class="mono">172.16.0.0/12</span> · <span class="mono">192.168.0.0/16</span>.'],
['Công thức tính số IP từ CIDR?','Số địa chỉ = <b>2^(32 − tiền tố)</b>. /24 = 256, và giảm tiền tố đi 1 thì số địa chỉ nhân đôi.'],
['AWS giữ lại bao nhiêu IP trong mỗi subnet?','<b>5 địa chỉ</b>: network, VPC router, DNS resolver, dự trữ, broadcast. Nên /24 chỉ có 251 địa chỉ dùng được.'],
['Quy tắc longest prefix match là gì?','Khi một đích khớp nhiều route, router chọn route có <b>tiền tố dài nhất</b> — tức cụ thể nhất.'],
['Ba vấn đề của Layer 3?','Mất packet · Sai thứ tự · Độ trễ không đều. Layer 4 bổ sung sequence number, acknowledgement, truyền lại, port và kiểm soát luồng.'],
['TCP khác UDP thế nào?','<b>TCP</b>: có kết nối, đúng thứ tự, truyền lại được, chậm nhưng chắc chắn. <b>UDP</b>: kém kết nối, không thứ tự, không truyền lại, nhanh nhưng chưa chắc.'],
['Bắt tay ba bước của TCP?','<b>SYN → SYN-ACK → ACK</b>. Cần ba bước vì sau bước 2 server chưa biết client đã nhận phản hồi.'],
['Stateful khác stateless thế nào?','<b>Stateful</b> xem một thứ: cho đi thì tự cho phản hồi về (Security Group). <b>Stateless</b> xem hai thứ: mỗi chiều một luật (NACL).'],
['Ba loại NAT?','<b>Static NAT</b> 1:1 cố định (IGW) · <b>Dynamic NAT</b> 1:1 tạm thời · <b>PAT</b> nhiều:1 qua port (NAT Gateway).'],
['NAT dùng được cho IPv6 không?','<b>Không</b> — NAT chỉ cho IPv4. Với IPv6, AWS dùng Egress-Only Internet Gateway.']
]);

AWSX.addC('m6',[
['Ba vùng mạng của AWS?','<b>Public Internet Zone</b> · <b>AWS Public Zone</b> (S3, DynamoDB — có endpoint công khai nhưng không trong VPC) · <b>AWS Private Zone</b> (VPC của bạn).'],
['Default VPC có CIDR gì?','Luôn là <span class="mono">172.31.0.0/16</span>, với subnet <span class="mono">/20</span> cho mỗi AZ. Vì cố định nên Default VPC của hai Region không peering được với nhau.'],
['Điều gì làm một subnet thành public?','<b>Route table có route <span class="mono">0.0.0.0/0</span> trỏ tới Internet Gateway</b>. Không có ô tích nào gọi là "public subnet".'],
['Ba điều kiện để EC2 ra được Internet?','VPC có Internet Gateway · Route table có <span class="mono">0.0.0.0/0 → IGW</span> · Instance có public IP hoặc Elastic IP.'],
['NAT Gateway đặt ở subnet nào?','<b>Public subnet</b> — vì bản thân nó cần ra được Internet. Nó cũng cần một Elastic IP và nằm trong một AZ.'],
['Elastic IP khác public IP thường thế nào?','Public IP tự động <b>đổi mỗi lần stop rồi start</b>. Elastic IP là IP tĩnh thuộc account, không đổi — nhưng bị tính phí khi không gắn vào tài nguyên đang chạy.'],
['Hai loại VPC Endpoint?','<b>Gateway Endpoint</b> — chỉ S3 và DynamoDB, <b>miễn phí</b>. <b>Interface Endpoint</b> — hầu hết dịch vụ khác, tính phí theo giờ và dữ liệu.'],
['Điều kiện để hai VPC peering?','<b>CIDR không được trùng nhau</b>. Peering được khác Region và khác account, nhưng <b>không bắc cầu</b>.'],
['Khi nào dùng Transit Gateway thay vì peering?','Khi có <b>nhiều VPC</b> và kết nối on-premise. Với N VPC, peering cần N(N−1)/2 kết nối; Transit Gateway chỉ cần N attachment.'],
['VPN khác Direct Connect thế nào?','<b>VPN</b>: qua Internet, mã hoá IPsec, thiết lập vài giờ, rẻ, độ trễ biến động. <b>Direct Connect</b>: đường riêng, vài tuần tới tháng, đắt, độ trễ ổn định, không mã hoá mặc định.'],
['Bảy chính sách định tuyến của Route 53?','Simple · Weighted · Latency-based · Failover · Geolocation · Geoproximity · Multivalue answer.'],
['Latency-based khác Geolocation thế nào?','<b>Latency</b> chọn theo thời gian phản hồi thực tế. <b>Geolocation</b> chọn theo vị trí địa lý — dùng cho nội dung theo quốc gia hoặc bản quyền theo lãnh thổ.'],
['Alias record của Route 53 có gì đặc biệt?','<b>Miễn phí</b> khi trỏ tới tài nguyên AWS, và <b>dùng được ở gốc tên miền</b> — điều mà CNAME không làm được.'],
['CloudFront khác Global Accelerator thế nào?','<b>CloudFront</b> cache nội dung (HTTP, tĩnh). <b>Global Accelerator</b> không cache, chỉ tối ưu đường đi, cho <b>hai IP tĩnh anycast</b>, hỗ trợ TCP và UDP.'],
['Bốn loại Load Balancer?','<b>ALB</b> (L7, HTTP, định tuyến theo URL) · <b>NLB</b> (L4, TCP/UDP, IP tĩnh, hiệu năng cực cao) · <b>GWLB</b> (L3, chèn thiết bị bảo mật) · <b>CLB</b> (thế hệ cũ).']
]);

AWSX.addC('m7',[
['Sáu đặc tính của EC2?','IaaS · Mặc định private trong VPC · <b>AZ resilient</b> · Cấu hình riêng từng máy · Lưu dữ liệu ở instance store hoặc EBS · Tính tiền theo giây.'],
['Instance stopped còn tốn tiền gì?','<b>Không</b> tốn phí compute, nhưng <b>vẫn tốn phí EBS volume</b> và Elastic IP nếu có.'],
['Stop rồi start lại EC2 thì gì thay đổi?','<b>Public IP đổi</b> (private IP giữ nguyên) · <b>Dữ liệu instance store mất</b> · Instance có thể chạy trên máy chủ vật lý khác.'],
['Key pair hoạt động thế nào?','<b>Public key</b> đặt vào instance; <b>private key</b> tải về đúng một lần và AWS không giữ bản sao. Mất là không lấy lại được.'],
['User data là gì?','Script chạy <b>một lần duy nhất</b> khi instance boot lần đầu — dùng để cài phần mềm và cấu hình ban đầu.'],
['Năm họ instance EC2?','General Purpose (T, M) · Compute Optimized (C) · Memory Optimized (R, X) · Storage Optimized (I, D) · Accelerated Computing (P, G, Inf).'],
['Đọc tên m6g.2xlarge thế nào?','<b>m</b> = general purpose · <b>6</b> = thế hệ 6 · <b>g</b> = chip Graviton (ARM) · <b>2xlarge</b> = kích cỡ.'],
['Năm mô hình giá EC2?','On-Demand · Reserved Instances (~72%) · Savings Plans (~72%) · <b>Spot (~90%)</b> · Dedicated Host/Instance.'],
['Khi nào dùng Spot Instances?','Công việc <b>chịu được bị ngắt</b>: xử lý theo lô, dựng hình, phân tích, test tự động. AWS thu hồi với thông báo trước 2 phút.'],
['Reserved Instances khác Savings Plans?','<b>RI</b> cam kết theo cấu hình instance cụ thể, bán lại được. <b>Savings Plans</b> cam kết theo mức chi tiêu USD/giờ, linh hoạt hơn, bao cả <b>Lambda và Fargate</b>.'],
['Bốn chính sách Auto Scaling?','Target Tracking (mặc định) · Step Scaling · Scheduled Scaling · Predictive Scaling.'],
['ASG khác ELB thế nào?','<b>ASG</b> thay đổi <em>số lượng</em> instance và tự thay thế instance chết. <b>ELB</b> phân phối tải và loại instance không khoẻ khỏi vòng phục vụ.'],
['Giới hạn của AWS Lambda?','Chạy tối đa <b>15 phút</b> mỗi lần gọi, stateless, tính tiền theo số lần gọi và thời gian × bộ nhớ. Không gọi thì không mất tiền.'],
['ECS, EKS, Fargate khác nhau thế nào?','<b>ECS</b> bộ điều phối riêng của AWS · <b>EKS</b> Kubernetes được quản lý · <b>Fargate</b> không phải bộ điều phối, mà là chế độ chạy serverless cho ECS và EKS.'],
['Elastic Beanstalk làm gì?','Bạn đưa code lên, nó tự dựng EC2, ELB, Auto Scaling theo best practice. <b>Miễn phí</b>, chỉ trả tiền tài nguyên bên dưới.'],
]);

AWSX.addC('m8',[
['Ba kiểu lưu trữ và dịch vụ tương ứng?','<b>Block</b> → EBS · <b>File</b> → EFS · <b>Object</b> → S3.'],
['Vì sao không đặt database trên S3?','Object storage <b>không sửa được một phần</b> của object — muốn đổi một byte phải tải lên lại cả file. Database cần ghi vài trăm byte hàng nghìn lần mỗi giây.'],
['EBS volume có phạm vi gì?','<b>Một Availability Zone</b>. Chỉ gắn vào instance cùng AZ. Mất AZ là mất volume.'],
['EBS snapshot có phạm vi gì?','<b>Region</b> — vì được lưu trên S3. Đây là cách duy nhất để dời volume sang AZ khác hoặc Region khác.'],
['Bốn loại EBS volume?','<b>gp3/gp2</b> (SSD, mặc định) · <b>io2/io1</b> (SSD, IOPS cao nhất) · <b>st1</b> (HDD, throughput) · <b>sc1</b> (HDD, rẻ nhất).'],
['SSD và HDD của EBS dùng cho gì?','<b>SSD cho IOPS</b> — nhiều thao tác nhỏ ngẫu nhiên, như database. <b>HDD cho throughput</b> — đọc ghi tuần tự khối lượng lớn, như quét log.'],
['EBS khác instance store thế nào?','<b>EBS</b> gắn qua mạng, bền, tồn tại qua stop/start. <b>Instance store</b> gắn trực tiếp vào máy chủ, nhanh hơn nhưng <b>mất khi stop hoặc terminate</b>.'],
['EFS có đặc điểm gì?','NFS cho Linux · <b>Hàng nghìn instance mount cùng lúc</b> · Region resilient · Tự co giãn · Tính tiền theo dung lượng <b>thực dùng</b>.'],
['FSx có mấy loại?','Windows File Server (SMB, AD) · Lustre (HPC, ML) · NetApp ONTAP · OpenZFS.'],
['Object S3 lớn tối đa bao nhiêu?','<b>5 TB</b>. Không giới hạn số object trong bucket. Mỗi account 100 bucket mặc định, nâng lên được 1000.'],
['Quy tắc đặt tên S3 bucket?','Duy nhất <b>toàn cầu</b> · 3–63 ký tự · chữ thường, số, gạch ngang, dấu chấm · <b>không dấu gạch dưới</b> · không giống địa chỉ IP.'],
['Folder trong S3 là gì?','Một <b>ảo giác</b> — S3 có cấu trúc phẳng. "Folder" chỉ là <em>prefix</em> trong key của object.'],
['Bảy storage class của S3?','Standard · Intelligent-Tiering · Standard-IA · One Zone-IA · Glacier Instant Retrieval · Glacier Flexible Retrieval · Glacier Deep Archive.'],
['Độ bền của các storage class S3?','<b>Mọi lớp đều 99,999999999%</b> (11 số chín). Khác biệt ở tính khả dụng và thời gian lấy lại — trừ One Zone-IA chỉ lưu ở một AZ.'],
['S3 Lifecycle policy làm gì?','Tự động chuyển object sang lớp rẻ hơn hoặc xoá theo <b>tuổi</b> của object. Câu trả lời cho hầu hết câu hỏi tối ưu chi phí lưu trữ.'],
['Cách phục vụ nội dung S3 công khai an toàn nhất?','<b>CloudFront với Origin Access Control</b> — bucket vẫn private, chỉ CloudFront đọc được. An toàn hơn, nhanh hơn, rẻ hơn.'],
['S3 Versioning có đặc điểm gì?','Giữ mọi phiên bản; xoá chỉ tạo <em>delete marker</em>. Một khi bật thì <b>không tắt hoàn toàn được</b>, chỉ tạm dừng. Trả tiền cho tất cả phiên bản.'],
['S3 Object Lock làm gì?','Áp dụng mô hình <b>WORM</b> — object không thể xoá hay sửa trong thời gian đã đặt, kể cả bởi root user. Chống ransomware và đáp ứng quy định.'],
['Ba loại Storage Gateway?','<b>File Gateway</b> (NFS/SMB) · <b>Volume Gateway</b> (iSCSI) · <b>Tape Gateway</b> (VTL — thay băng từ vật lý, giữ nguyên phần mềm backup).'],
['RDS Multi-AZ khác Read Replica thế nào?','<b>Multi-AZ</b> cho tính sẵn sàng cao, đồng bộ, standby <b>không đọc được</b>, tự failover. <b>Read Replica</b> cho hiệu năng đọc, không đồng bộ, <b>đọc được</b>, không tự failover.'],
['Aurora lưu dữ liệu thế nào?','<b>6 bản trên 3 AZ</b>, tự co giãn tới 128 TB. Chịu được mất 2 bản vẫn ghi được, mất 3 bản vẫn đọc được.'],
['DynamoDB có đặc điểm gì?','NoSQL key-value và document, <b>serverless</b>, độ trễ một chữ số milisecond, region resilient. Có Global Tables cho đa Region và DAX làm cache.'],
['OLTP và OLAP dùng dịch vụ nào?','<b>OLTP</b> (giao dịch, ghi nhỏ) → RDS, DynamoDB. <b>OLAP</b> (phân tích, quét nhiều dòng) → <b>Redshift</b>.'],
['Neptune, Timestream, DocumentDB, Keyspaces dành cho gì?','<b>Neptune</b> graph · <b>Timestream</b> chuỗi thời gian · <b>DocumentDB</b> MongoDB · <b>Keyspaces</b> Cassandra.']
]);

AWSX.addC('m9',[
['Bốn việc của hệ thống giám sát?','<b>Collect</b> (thu thập) · <b>Monitor</b> (theo dõi) · <b>Act</b> (hành động) · <b>Analyze</b> (phân tích).'],
['Bốn thành phần của CloudWatch?','<b>Metrics</b> · <b>Logs</b> · <b>Alarms</b> (OK / ALARM / INSUFFICIENT_DATA) · <b>Dashboards</b>.'],
['Vì sao cần CloudWatch Agent?','CloudWatch nhìn EC2 từ bên ngoài nên <b>không thấy bộ nhớ và dung lượng đĩa còn trống</b> bên trong hệ điều hành.'],
['CloudWatch, CloudTrail, Config trả lời câu hỏi gì?','<b>CloudWatch</b>: hệ thống có khoẻ không? · <b>CloudTrail</b>: ai đã làm gì? · <b>Config</b>: cấu hình là gì và đã đổi thế nào?'],
['Các tính năng chính của Systems Manager?','Session Manager · Patch Manager · Run Command · Parameter Store · Inventory · State Manager · Automation.'],
['SQS khác SNS thế nào?','<b>SQS</b> hàng đợi — một tin nhắn, một người xử lý, consumer chủ động lấy (pull). <b>SNS</b> pub/sub — một tin nhắn, nhiều người nhận (push).'],
['Mô hình fan-out là gì?','<b>SNS phát tới nhiều SQS</b> — nhiều hệ thống cùng nhận một sự kiện, mỗi hệ thống có hàng đợi riêng để xử lý theo tốc độ của mình.'],
['SQS Standard khác FIFO thế nào?','<b>Standard</b>: thông lượng gần như không giới hạn nhưng có thể sai thứ tự và lặp. <b>FIFO</b>: đúng thứ tự, xử lý đúng một lần, thông lượng giới hạn hơn.'],
['Step Functions dùng khi nào?','Quy trình nhiều bước cần rẽ nhánh, chạy song song, thử lại và theo dõi trạng thái — hoặc luồng dài hơn giới hạn 15 phút của Lambda.'],
['Athena khác Redshift thế nào?','<b>Athena</b> chạy SQL trực tiếp trên file trong S3, serverless, trả tiền theo lượng quét. <b>Redshift</b> là kho dữ liệu bạn nạp dữ liệu vào, có cụm chạy liên tục.'],
['Kinesis khác SQS thế nào?','Tin nhắn SQS <b>bị xoá sau khi xử lý</b>. Dữ liệu Kinesis được <b>giữ lại</b> một khoảng thời gian và nhiều consumer đọc được cùng một dữ liệu.'],
['AWS Glue làm gì?','ETL serverless, có <b>Data Catalog</b> làm từ điển metadata cho data lake và crawler tự phát hiện schema.'],
['Textract khác Rekognition thế nào?','<b>Textract</b> hiểu cấu trúc biểu mẫu và bảng trong tài liệu. <b>Rekognition</b> phân tích ảnh và video, đọc được chữ nhưng không hiểu cấu trúc tài liệu.'],
['Polly, Transcribe, Translate, Lex?','<b>Polly</b> văn bản → giọng nói · <b>Transcribe</b> giọng nói → văn bản · <b>Translate</b> dịch · <b>Lex</b> chatbot.'],
['Amazon Bedrock làm gì?','Truy cập các <b>foundation model</b> qua API để xây ứng dụng generative AI, tuỳ biến bằng dữ liệu của bạn mà không huấn luyện từ đầu.'],
['X-Ray khác CloudWatch thế nào?','CloudWatch cho biết <b>có</b> chậm. X-Ray là truy vết phân tán, cho biết chậm <b>ở bước nào</b> trong chuỗi microservice.']
]);

AWSX.addC('m10',[
['Ba yếu tố tính giá của AWS?','<b>Compute</b> (thời gian chạy) · <b>Storage</b> (GB-tháng) · <b>Data transfer</b> (vào miễn phí, ra có phí).'],
['Dịch vụ nào không mất phí sử dụng?','IAM · VPC và các thành phần mạng cơ bản · Auto Scaling · CloudFormation · Elastic Beanstalk · Organizations · Cost Explorer · Artifact.'],
['Ba loại AWS Free Tier?','<b>Always Free</b> (mãi mãi) · <b>12 Months Free</b> (12 tháng đầu) · <b>Trials</b> (dùng thử ngắn hạn).'],
['Cost Explorer làm được gì?','Lọc và nhóm theo dịch vụ, tag, account · Xem theo nhiều chiều thời gian · <b>Dự đoán</b> chi phí tương lai · <b>Gợi ý</b> tối ưu.'],
['Tag dùng để làm gì trong quản lý chi phí?','Metadata cặp name–value gắn cho tài nguyên. Bật <b>Active tags</b> → Cost Group → Cost report, rồi nhóm và lọc trong Cost Explorer.'],
['AWS Budgets có gì mạnh hơn cảnh báo?','<b>Budget Action</b> — tự động gắn IAM policy chặn quyền, dừng EC2 hoặc RDS khi vượt ngưỡng. Cách duy nhất thực sự <em>chặn</em> chi tiêu.'],
['Pricing Calculator khác Cost Explorer?','<b>Pricing Calculator</b> ước tính chi phí <em>trước</em> khi triển khai. <b>Cost Explorer</b> xem chi phí <em>đã</em> phát sinh.'],
['Cost and Usage Report là gì?','Báo cáo chi tiết nhất — từng dòng cho từng tài nguyên theo từng giờ. Xuất vào S3, phân tích bằng Athena hoặc QuickSight.'],
['Hai lợi ích tài chính của Consolidated Billing?','<b>Một hoá đơn duy nhất</b> cho cả tổ chức · <b>Giảm giá theo khối lượng</b> vì lượng dùng của mọi account được cộng dồn khi tính bậc giá.'],
['Bốn gói AWS Support và giá khởi điểm?','Basic (0 USD) · Developer (29 USD) · Business (100 USD) · Enterprise (15.000 USD mỗi tháng).'],
['Gói nào thấp nhất có hỗ trợ 24/7 qua điện thoại?','<b>Business</b> — cũng là gói thấp nhất có <b>toàn bộ</b> các kiểm tra Trusted Advisor và không giới hạn contact.'],
['Gói nào có Technical Account Manager?','<b>Enterprise</b> (TAM riêng) hoặc <b>Enterprise On-Ramp</b> (nhóm TAM dùng chung).'],
['Thời gian phản hồi cho Business-Critical System Down?','<b>15 phút</b> — chỉ có ở gói Enterprise. Ở Business, mức cao nhất là Production System Down với 1 giờ.'],
['AWS Compute Optimizer làm gì?','Phân tích dữ liệu sử dụng thật từ CloudWatch để khuyến nghị <b>right-sizing</b>, kèm mức tiết kiệm dự kiến và mức rủi ro hiệu năng.'],
['AWS Control Tower làm gì?','Dựng sẵn một <b>landing zone</b> nhiều account theo best practice: log tập trung, guardrail, và account factory để tạo account mới theo khuôn mẫu.']
]);

/* Bổ sung cho các bài chuyên sâu ngoài slide */
AWSX.addC('m4',[
['Lớp nào là lớp DUY NHẤT chặn được một IP cụ thể?','<b>Network ACL</b> — vì nó có luật DENY. Security Group chỉ có luật ALLOW nên không viết được luật chặn.'],
['KMS hay CloudHSM?','<b>CloudHSM</b> khi quy định buộc tổ chức là bên duy nhất giữ khoá, cần single-tenant HSM hoặc FIPS 140-2 Level 3. Mọi trường hợp khác dùng <b>KMS</b>.'],
['Malware trong VPC gọi ra tên miền lạ — chặn bằng gì?','<b>Route 53 Resolver DNS Firewall</b>. Security Group outbound cũng chặn được nhưng phải biết trước IP, mà tên miền độc hại đổi IP liên tục.']
]);
AWSX.addC('m7',[
['Elastic Beanstalk khác CloudFormation thế nào?','<b>Beanstalk</b> là PaaS: đưa code lên, nó tự quyết kiến trúc. <b>CloudFormation</b> là IaC: bạn mô tả chính xác muốn gì. Hạ tầng Beanstalk dựng ra vẫn là tài nguyên thật bạn sửa được.'],
['Amazon Lightsail hợp với ai?','Người cần <b>máy chủ ảo giá cố định hằng tháng</b>, có blueprint WordPress và LAMP sẵn. Từ khoá: người mới, website đơn giản, chi phí dễ dự đoán.'],
['AWS Batch khác Lambda ở đâu?','<b>Batch</b> không giới hạn thời gian chạy, có hàng đợi và độ ưu tiên sẵn, chạy được trên Spot. <b>Lambda</b> tối đa 15 phút.'],
['AWS Launch Wizard làm gì?','Trình hướng dẫn cấp phát tài nguyên cho ứng dụng bên thứ ba như <b>SAP</b> và <b>Microsoft SQL Server</b> — hỏi vài câu rồi dựng bằng CloudFormation.']
]);
AWSX.addC('m9',[
['Amazon MQ dùng khi nào?','Khi chuyển ứng dụng cũ đã viết cho <b>ActiveMQ hoặc RabbitMQ</b> (JMS, AMQP) lên cloud <b>mà không sửa code</b>. Hệ thống mới thì dùng SQS và SNS.'],
['Visibility timeout của SQS là gì?','Khi consumer lấy tin nhắn, tin nhắn bị <b>ẩn đi</b> thay vì xoá. Xử lý xong thì xoá; consumer chết giữa chừng thì tin nhắn hiện lại cho consumer khác.'],
['Kinesis Data Streams khác Data Firehose?','<b>Firehose</b> nạp thẳng vào S3, Redshift, OpenSearch — không cần viết code. <b>Data Streams</b> cho xử lý tuỳ biến và nhiều consumer cùng đọc một luồng.'],
['Năm chặng của đường ống dữ liệu trên AWS?','Thu nhận (Kinesis, MSK, DataSync, DMS) → Lưu trữ (S3, Lake Formation) → Dọn dẹp (Glue) → Truy vấn (Athena, Redshift, EMR, OpenSearch) → Trình bày (QuickSight).'],
['AWS Lake Formation giải bài toán gì mà S3 không giải được?','Phân quyền tới <b>mức bảng, cột và dòng</b>. Bucket policy chỉ nói được ai đọc được thư mục nào.'],
['Glue có mấy phần?','<b>Glue ETL</b> chạy job biến đổi dữ liệu, và <b>Glue Data Catalog</b> là từ điển metadata mà Athena, Redshift Spectrum và EMR cùng đọc. Crawler tự quét S3 điền vào catalog.'],
['Khi nào KHÔNG chọn SageMaker?','Gần như luôn luôn, trừ khi đề nói rõ cần <b>tự huấn luyện mô hình riêng</b>. Luôn xét tầng AI dùng sẵn trước, rồi Bedrock, cuối cùng mới tới SageMaker.'],
['Bedrock khác Amazon Q thế nào?','<b>Bedrock</b> là nguyên liệu cho lập trình viên — API tới foundation model. <b>Amazon Q</b> là món đã nấu — ứng dụng dùng ngay, không cần lập trình.'],
['Ba kiểu triển khai của CodeDeploy?','<b>In-place</b> rẻ nhất nhưng rollback chậm · <b>Blue/green</b> rollback tức thì, tốn gấp đôi lúc chuyển · <b>Canary</b> thử trên phần nhỏ traffic trước.'],
['CodePipeline tự build và deploy không?','<b>Không</b> — nó là nhạc trưởng: phát hiện commit mới, gọi CodeBuild, chờ kết quả, rồi gọi CodeDeploy.'],
['CodeArtifact, ECR và S3 lưu gì?','<b>CodeArtifact</b> lưu thư viện và package (npm, pip, Maven) · <b>ECR</b> lưu container image · <b>S3</b> lưu artifact build và mọi thứ khác.']
]);

/* Bổ sung từ slide Day 10–22 */
AWSX.addC('m6',[
['Năm địa chỉ AWS giữ trong mỗi subnet là những địa chỉ nào?','<b>Network</b> · <b>Network+1</b> VPC Router · <b>Network+2</b> DNS resolver · <b>Network+3</b> dự trữ · <b>Broadcast</b>. Một /20 còn 4.091 địa chỉ dùng được.'],
['VPC Router nằm ở địa chỉ nào của mỗi subnet?','<b>subnet + 1</b>. Subnet 10.16.32.0/20 thì router ở 10.16.32.1. Nó có mặt trên mọi subnet, luôn sẵn sàng, tự mở rộng, và hành vi do route table điều khiển.'],
['Ba tính chất của DHCP Option Set?','Một VPC gắn <b>tối đa 1</b> Option Set · Option Set <b>không sửa được</b>, phải tạo mới · Instance đang chạy chỉ nhận thông số mới sau khi <b>DHCP renew</b>.'],
['Main route table khác Custom route table thế nào?','Mỗi VPC có sẵn <b>một Main RT</b>. Gắn custom RT vào subnet thì subnet <b>rời khỏi Main RT</b>. Một subnet thuộc đúng một RT; một RT gắn được nhiều subnet.'],
['Dải ephemeral port của Amazon Linux, Windows và ELB?','Amazon Linux <b>32768–61000</b> · Windows Server 2008+ <b>49152–65535</b> · ELB, NAT Gateway, Lambda <b>1024–65535</b>.'],
['Custom NACL mới tạo có hành vi gì?','<b>Chặn tất cả</b> — chỉ có hai luật <span class="mono">*</span> DENY inbound và outbound. Khác NACL mặc định của VPC vốn cho phép mọi traffic.'],
['Self-reference của Security Group là gì?','SG tham chiếu <b>chính nó</b>: mọi tài nguyên mang SG đó giao tiếp được với nhau. Dùng cho cụm database, cụm cache, node trong cluster — IP đổi không ảnh hưởng.'],
['Quan hệ SG–ENI và NACL–Subnet?','SG với ENI là <b>N–N</b>, quyền gộp lại. Một subnet gắn <b>đúng một</b> NACL; một NACL gắn được nhiều subnet. Nhớ: <b>NACL → Subnet, SG → ENI → Instance</b>.']
]);
AWSX.addC('m7',[
['Thứ gì thực sự mang IP, MAC và Security Group của EC2?','<b>ENI</b> — Elastic Network Interface. Đó là lý do ENI phụ tháo sang instance khác cùng AZ sẽ mang theo cả IP, MAC và SG.'],
['Giới hạn mặc định của Elastic IP?','<b>5 EIP mỗi Region</b>, muốn hơn phải xin AWS. Chỉ miễn phí khi đang gắn vào instance <b>đang chạy</b>.'],
['Năm điều khi copy AMI sang Region khác?','Snapshot copy theo · AMI ID <b>khác</b> · <b>Không ràng buộc</b> nguồn–đích · <b>Không mất phí</b> copy · <b>Không copy được</b> AMI từ Marketplace.'],
['AMI là global hay regional?','<b>Regional</b> và mặc định <b>private</b>. Implicit permission = chỉ chủ sở hữu; explicit permission = cấp cho account cụ thể.'],
['Năm khái niệm của ECS xếp từ nhỏ tới lớn?','<b>Container Definition</b> (image, port, env) → <b>Task Definition</b> (CPU, RAM, launch type, Task Role) → <b>Task Role</b> → <b>Service</b> (số bản sao, HA) → <b>Cluster</b>.'],
['Task khác Service trong ECS thế nào?','<b>Task</b> là một lần chạy rồi kết thúc — hợp job theo lô. <b>Service</b> giữ cho một số lượng task luôn sống — hợp ứng dụng web.'],
['Cấu trúc của Amazon ECR?','Mỗi account có <b>1 public + 1 private registry</b>. Registry → nhiều repository → nhiều image → nhiều tag. Quét lỗ hổng basic và enhanced (Inspector).'],
['Đổi instance type có gián đoạn không?','<b>Có</b> — bắt buộc stop → change → start. Đây là lý do scale out được ưa dùng hơn scale up cho hệ thống chạy liên tục.']
]);
AWSX.addC('m8',[
['S3 Website endpoint khác REST API endpoint ở điểm nào quan trọng nhất?','<b>Website endpoint KHÔNG hỗ trợ SSL</b>, chỉ GET và HEAD, chỉ nội dung public, trả HTML. Muốn HTTPS phải đặt CloudFront phía trước.'],
['DELETE một object khi versioning đang bật sẽ làm gì?','Tạo <b>delete marker</b> — dữ liệu cũ vẫn còn và đọc được nếu chỉ định version ID. Xoá delete marker thì object sống lại.'],
['Bốn ràng buộc của S3 Versioning?','Không tắt được, chỉ <b>suspended</b> · Trả tiền cho <b>mọi phiên bản</b> · Muốn chi phí = 0 phải xoá bucket · Mất khoảng <b>15 phút</b> để kích hoạt.'],
['MFA Delete yêu cầu mã MFA cho việc gì?','Hai việc: <b>đổi trạng thái versioning</b> và <b>xoá vĩnh viễn một version</b>. Lớp phòng vệ cuối chống ransomware và xoá nhầm.'],
['Năm mô hình dữ liệu và dịch vụ AWS tương ứng?','Relational → RDS/Aurora · Key-Value → DynamoDB · Wide-Column → Keyspaces · Document → DocumentDB · Graph → Neptune.'],
['Wide-column database là gì?','NoSQL lưu <b>theo cột</b>, số cột mỗi hàng <b>có thể khác nhau</b> và mỗi cột có kiểu dữ liệu riêng. Hợp dữ liệu thưa. Trên AWS là Amazon Keyspaces.'],
['Ba kiểu tác vụ của DMS?','<b>Full Load</b> chép một lần · <b>CDC</b> chỉ bắt thay đổi · <b>Full Load + CDC</b> chép rồi đồng bộ liên tục — <b>downtime gần bằng không</b>.'],
['Ràng buộc bắt buộc của DMS?','<b>Ít nhất một endpoint phải nằm trên AWS</b>. Khác loại database thì cần thêm Schema Conversion Tool.'],
['Thời gian lưu tối thiểu của các storage class S3?','Standard-IA và One Zone-IA <b>30 ngày</b> · Glacier Instant và Flexible <b>90 ngày</b> · Deep Archive <b>180 ngày</b>.']
]);
AWSX.addC('m9',[
['Namespace và Dimension của CloudWatch khác nhau thế nào?','<b>Namespace</b> là ngăn chứa metric, ví dụ <span class="mono">AWS/EC2</span>. <b>Dimension</b> là cặp tên–giá trị phân biệt đối tượng, ví dụ <span class="mono">InstanceId = i-0a1b</span>.'],
['Ba tham số của một CloudWatch alarm?','<b>Period</b> độ dài mỗi mốc · <b>Evaluation Periods</b> số mốc xem xét · <b>Datapoints to Alarm</b> số mốc phải vượt ngưỡng. "2 trên 3" chống cảnh báo giả.'],
['Metric filter của CloudWatch Logs làm gì?','Biến <b>nội dung log</b> thành metric — ví dụ đếm số dòng chứa ERROR — để đặt alarm trên con số đó.'],
['Giới hạn của SQS?','Message tối đa <b>256 KB</b> · mỗi <b>64 KB</b> tính một request · lô tối đa <b>10 message</b> · lưu tối đa <b>14 ngày</b>.'],
['Vì sao SQS khoá message thay vì xoá ngay?','Để consumer chết giữa chừng thì message <b>mở lại</b> cho consumer khác — bảo đảm mỗi việc được làm <b>ít nhất một lần</b>. Đổi lại xử lý nên idempotent.'],
['Bốn phase của buildspec.yml?','<span class="mono">install</span> → <span class="mono">pre_build</span> → <span class="mono">build</span> → <span class="mono">post_build</span>, cộng mục <span class="mono">artifacts</span>. File này thuộc <b>CodeBuild</b>.'],
['Lifecycle hook của CodeDeploy theo thứ tự?','ApplicationStop → DownloadBundle → BeforeInstall → Install → AfterInstall → ApplicationStart → <b>ValidateService</b>. Hook cuối trả lỗi thì tự rollback.'],
['Ba file cấu hình và dịch vụ tương ứng?','<span class="mono">buildspec.yml</span> → CodeBuild · <span class="mono">appspec.yml</span> → CodeDeploy · <span class="mono">template.yml</span> → CloudFormation.'],
['CodePipeline có ba tầng khái niệm nào?','<b>Pipeline</b> → <b>Stage</b> (có thể cần phê duyệt thủ công) → <b>Action</b> (tuần tự hoặc song song). Artifact giữa các stage lưu trong <b>S3</b>.']
]);

/* Bổ sung cho các dịch vụ in-scope mới phủ */
AWSX.addC('m3',[
['Bốn chặng của một dự án di chuyển và dịch vụ tương ứng?','<b>Khảo sát</b> Application Discovery Service → <b>Ước tính</b> Migration Evaluator → <b>Thực thi</b> MGN / DMS / Snow Family → <b>Theo dõi</b> Migration Hub.'],
['Application Discovery Service có hai chế độ nào?','<b>Agentless</b> qua VMware vCenter, chỉ thấy mức máy ảo. <b>Agent-based</b> cài lên từng máy, thấy cả tiến trình và kết nối mạng nên dựng được sơ đồ phụ thuộc.'],
['Migration Evaluator khác Pricing Calculator thế nào?','<b>Migration Evaluator</b> tự đo hạ tầng đang có rồi ra business case. <b>Pricing Calculator</b> để bạn tự nhập cấu hình mong muốn — dùng khi thiết kế hệ thống mới.'],
['Migration Hub làm gì và không làm gì?','<b>Theo dõi</b> tiến độ toàn dự án trên một màn hình, gom dữ liệu từ Discovery Service, MGN và DMS. Nó <b>không tự di chuyển</b> gì cả.']
]);
AWSX.addC('m7',[
['Ba dịch vụ End User Computing và điểm phân biệt?','<b>WorkSpaces</b> cả desktop, giữ dữ liệu · <b>AppStream 2.0</b> một ứng dụng, không lưu trạng thái · <b>WorkSpaces Secure Browser</b> chỉ một trình duyệt trong container dùng một lần.'],
['Từ khoá nhận dạng ba dịch vụ EUC?','"Desktop" hoặc "thay laptop nhân viên" → <b>WorkSpaces</b>. "Stream ứng dụng", "phần mềm nặng máy yếu" → <b>AppStream</b>. "Nhà thầu", "BYOD", "chỉ cần vào web nội bộ" → <b>Secure Browser</b>.'],
['WorkSpaces tính tiền thế nào?','Hai kiểu: <b>theo tháng</b> cho người dùng toàn thời gian, <b>theo giờ</b> cho người dùng không thường xuyên. Desktop là persistent nên giữ file giữa các phiên.']
]);
AWSX.addC('m8',[
['AWS Backup khác Elastic Disaster Recovery thế nào?','<b>Backup</b> lấy lại dữ liệu đã mất. <b>DRS</b> chạy lại cả hệ thống ở nơi khác. Backup trả lời "khôi phục file", DRS trả lời "trung tâm dữ liệu cháy".'],
['RPO và RTO của Elastic Disaster Recovery?','<b>RPO</b> tính bằng giây, có thể dưới một giây. <b>RTO</b> thường <b>5–20 phút</b>, phụ thuộc chủ yếu vào thời gian khởi động hệ điều hành.'],
['Vì sao DRS rẻ hơn một site dự phòng thật?','Lúc bình thường <b>không có EC2 instance nào chạy</b> — chỉ tốn lưu trữ giá rẻ và một máy chủ sao chép nhỏ. Instance đầy đủ chỉ được dựng khi có sự cố.'],
['DRS khác MGN ở điểm nào?','Cùng sao chép máy chủ sang AWS, khác ở mục đích: <b>MGN</b> chuyển hẳn rồi tắt máy cũ, đi một chiều. <b>DRS</b> giữ máy cũ chạy, chỉ bật bản sao khi có sự cố.'],
['Backup Vault Lock là gì?','Khoá bản sao lưu ở chế độ <b>WORM</b> — không ai xoá được, kể cả root user. Lá chắn cuối cùng trước ransomware và xoá nhầm.']
]);
AWSX.addC('m9',[
['OpenSearch khác Athena, Redshift và Kendra thế nào?','<b>OpenSearch</b> tìm kiếm toàn văn và phân tích log · <b>Athena</b> SQL trên file S3 · <b>Redshift</b> data warehouse · <b>Kendra</b> hỏi bằng ngôn ngữ tự nhiên trên tài liệu nội bộ.'],
['Từ khoá nhận dạng OpenSearch?','<b>"Tìm kiếm"</b> đi kèm <b>"khối lượng lớn"</b>, hoặc <b>"phân tích log tập trung từ nhiều nguồn"</b>. Chỉ "lưu và xem log" thì là CloudWatch Logs.'],
['AppSync khác API Gateway thế nào?','<b>API Gateway</b> cho REST và WebSocket, mỗi endpoint trả hình dạng cố định. <b>AppSync</b> cho <b>GraphQL</b> — client tự chọn trường cần, một lần gọi gom nhiều nguồn. Thấy chữ GraphQL là AppSync.'],
['Ba thứ AWS Amplify gói sẵn cho frontend?','<b>Hosting</b> kèm CDN và HTTPS · <b>CI/CD</b> nối với Git, push là tự build và deploy · các dịch vụ nền gắn sẵn (Cognito, S3, API, database).'],
['Device Shadow của IoT Core giải quyết gì?','Bản sao trạng thái thiết bị lưu trên cloud, nên ứng dụng <b>đọc và ghi được khi thiết bị đang offline</b>; thiết bị online lại sẽ tự đồng bộ.'],
['Vì sao IoT Core chứ không phải Kinesis?','Kinesis nhận luồng dữ liệu nhưng <b>không quản lý danh tính thiết bị</b>, không nói MQTT và không có device shadow. Thấy cảm biến, thiết bị, nhà máy, xe → IoT Core.'],
['Service Quotas dùng khi nào?','Khi cần <b>xem hạn mức</b> của một dịch vụ và <b>xin nâng</b>. Soft limit xin tăng được, hard limit thì không. Trusted Advisor chỉ cảnh báo khi sắp chạm trần.'],
['License Manager giải quyết vấn đề gì?','Theo dõi giấy phép phần mềm bên thứ ba mang lên AWS (<b>BYOL</b>) và <b>chặn</b> việc khởi chạy instance làm vượt số giấy phép, thay vì chỉ cảnh báo sau khi đã vi phạm.'],
['Phân biệt License Manager, Marketplace và Artifact?','<b>License Manager</b> quản lý giấy phép phần mềm bên thứ ba · <b>Marketplace</b> nơi mua phần mềm có sẵn giấy phép · <b>Artifact</b> nơi tải báo cáo tuân thủ của chính AWS.']
]);
