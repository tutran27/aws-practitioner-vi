/* Khung chương trình: module, miền kiến thức, và sổ đăng ký bài học */
window.AWSX = {
  exam: {
    code: 'CLF-C02', questions: 65, scored: 50, minutes: 90,
    scaleMin: 100, scaleMax: 1000, pass: 700, fee: 100, validYears: 3
  },
  domains: {
    D1: { id:'D1', name:'Khái niệm Cloud',            weight:24, cls:'d1' },
    D2: { id:'D2', name:'Bảo mật & tuân thủ',          weight:30, cls:'d2' },
    D3: { id:'D3', name:'Công nghệ & dịch vụ',         weight:34, cls:'d3' },
    D4: { id:'D4', name:'Chi phí, giá & hỗ trợ',       weight:12, cls:'d4' }
  },
  modules: [
    { id:'m0',  n:'00', title:'Bắt đầu & chiến lược thi', domain:'D1', src:'Buổi 2',
      blurb:'Cấu trúc đề CLF-C02, bốn miền kiến thức, cách phân bổ thời gian ôn và cách đọc câu hỏi tình huống.' },
    { id:'m1',  n:'01', title:'Chuyển đổi số & Cloud Computing', domain:'D1', src:'Buổi 2',
      blurb:'Vì sao doanh nghiệp lên cloud, cách một website hoạt động, giới hạn của data center truyền thống, 5 đặc tính và 6 lợi thế của cloud, các mô hình triển khai.' },
    { id:'m2',  n:'02', title:'Hạ tầng toàn cầu AWS', domain:'D1', src:'Buổi 4',
      blurb:'Region, Availability Zone, Edge Location, Local Zones, Wavelength, Outposts; phạm vi chịu lỗi của dịch vụ và cách chọn Region.' },
    { id:'m3',  n:'03', title:'Khung tư duy & cách làm việc với AWS', domain:'D1', src:'Buổi 3 · 8',
      blurb:'Console, CLI, SDK, IaC; Well-Architected Framework 6 trụ cột; Cloud Adoption Framework; 7 chiến lược di chuyển và bộ công cụ migration; HA, FT và DR.' },
    { id:'m4',  n:'04', title:'Bảo mật, định danh & tuân thủ', domain:'D2', src:'Buổi 9 · 3 · 4',
      blurb:'Shared Responsibility Model, IAM đầy đủ (user, group, role, policy, ARN), MFA, mã hoá, nhóm dịch vụ phát hiện và bảo vệ, tuân thủ và kiểm toán.' },
    { id:'m5',  n:'05', title:'Mạng máy tính nền tảng', domain:'D3', src:'Buổi 5 · 6',
      blurb:'OSI 7 lớp, MAC và frame, IP và routing, subnet mask, CIDR, TCP/UDP, bắt tay ba bước, stateful và stateless, NAT.' },
    { id:'m6',  n:'06', title:'Mạng trên AWS', domain:'D3', src:'Buổi 7 · 12 · 13',
      blurb:'VPC, subnet, Internet Gateway, NAT Gateway, route table, Security Group so với NACL, VPC Endpoint, peering, VPN, Direct Connect, Route 53, CloudFront, ELB.' },
    { id:'m7',  n:'07', title:'Tính toán — EC2 & serverless', domain:'D3', src:'Buổi 7 · 14 · 15',
      blurb:'EC2 từ vòng đời tới họ instance và AMI, năm mô hình giá, Auto Scaling, Lambda, container ECS/EKS/Fargate, Beanstalk, Lightsail, Batch, desktop ảo WorkSpaces và AppStream.' },
    { id:'m8',  n:'08', title:'Lưu trữ & cơ sở dữ liệu', domain:'D3', src:'Buổi 8 · 10 · 11 · 16 · 17',
      blurb:'Ba kiểu lưu trữ block/file/object, EBS, EFS, FSx, S3 cùng các storage class, Storage Gateway, Snow Family, Backup và Elastic Disaster Recovery; RDS, Aurora, DynamoDB, ElastiCache, Redshift.' },
    { id:'m9',  n:'09', title:'Giám sát, tự động hoá & dịch vụ ứng dụng', domain:'D3', src:'Buổi 8 · 3 · 18 · 21 · 22',
      blurb:'CloudWatch, CloudTrail, Config, Systems Manager, CloudFormation, Organizations, SQS, SNS, EventBridge, OpenSearch, Amplify, AppSync, IoT Core, Service Quotas, nhóm phân tích dữ liệu và nhóm AI/ML.' },
    { id:'m10', n:'10', title:'Chi phí, giá & hỗ trợ', domain:'D4', src:'Buổi 3',
      blurb:'CapEx so với OpEx, nguyên tắc tính giá, Free Tier, Cost Explorer, Budgets, tag, Pricing Calculator, thanh toán hợp nhất, bốn gói Support.' }
  ],
  lessons: {}, order: [],
  addLessons: function(mod, arr){
    arr.forEach(function(l){ l.mod = mod; AWSX.lessons[l.id] = l; AWSX.order.push(l.id); });
  },
  modLessons: function(mod){ return AWSX.order.map(function(i){return AWSX.lessons[i];}).filter(function(l){return l.mod===mod;}); },
  module: function(id){ return AWSX.modules.filter(function(m){return m.id===id;})[0]; }
};
