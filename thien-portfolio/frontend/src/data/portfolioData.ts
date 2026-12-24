import type { ProfileData, SkillCategory, ExperienceItem, ProjectItem } from "../types";

const publicAsset = (relativePath: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${relativePath.replace(/^\//, "")}`;

const EQ_SCREENSHOTS = {
  dashboard: publicAsset("Equipment Management & Smart Spec Comparison/h1.png"),
  smartImport: publicAsset("Equipment Management & Smart Spec Comparison/h2.png"),
  advancedSearch: publicAsset("Equipment Management & Smart Spec Comparison/h3.png"),
  compareTable: publicAsset("Equipment Management & Smart Spec Comparison/h4.png"),
  compareSelect: publicAsset("Equipment Management & Smart Spec Comparison/h5.png"),
  ownedDevices: publicAsset("Equipment Management & Smart Spec Comparison/h7.png"),
  expiringDevices: publicAsset("Equipment Management & Smart Spec Comparison/h8.png"),
};

export const PROFILE_DATA: ProfileData = {
  name: "NGÔ MINH THIÊN",
  title: "SOFTWARE ENGINEER",
  tagline: "Software Engineer & AI Systems Integrator",
  phone: "0987176434",
  email: "minhngothien1@gmail.com",
  address: "Phường Phú Thuận, Quận 7, TP. Hồ Chí Minh",
  github: "https://github.com/phuocthien412",
  career_objective:
    "Software Engineer capable of integrating AI and multi-agent architecture to drive automation. I deliver production-ready solutions in enterprise environments, prioritizing maintainable code and high-performance architecture. I aim to contribute and promote technical excellence in large-scale software projects.",
  bio: "Xin chào! Tôi là Ngô Minh Thiên — Kỹ sư phần mềm (Software Engineer) với thế mạnh kết hợp kiến trúc đa tác nhân (Multi-Agent) và AI vào quy trình tự động hóa thực tế. Tôi luôn chú trọng mã nguồn sạch, kiến trúc module hóa bền vững và trải nghiệm người dùng tinh tế từ ý tưởng ban đầu đến môi trường production.",
  status: "Sẵn sàng nhận cơ hội mới",
  avatar_url: "./avatar-thien.jpg",
  socials: {
    github: "https://github.com/phuocthien412",
    linkedin: "https://www.linkedin.com/in/phuocthien412",
    email: "minhngothien1@gmail.com",
    phone: "0987176434",
  },
  stats: {
    years_experience: "2+",
    projects_completed: "8+",
    core_languages: "6+",
    production_uptime: "99.9%",
  },
};

export const SKILLS_DATA: SkillCategory[] = [
  {
    category_id: "languages",
    title: "Ngôn Ngữ Lập Trình",
    description: "Nền tảng cấu trúc dữ liệu, giải thuật và kiểu dữ liệu hiện đại",
    skills: [
      { name: "JavaScript", level: "Sơ cấp", icon: "javascript", category: "Languages", featured: false, description: "ES6+, Async/Await, DOM, Event Loop" },
      { name: "TypeScript", level: "Thành thạo", icon: "typescript", category: "Languages", featured: true, description: "Strict Typing, Generics, Modern Frontend & Backend Systems" },
      { name: "Python", level: "Trung cấp", icon: "python", category: "Languages", featured: true, description: "FastAPI, Automation, Data Processing, Backend Scripting" },
      { name: "Java", level: "Sơ cấp", icon: "java", category: "Languages", featured: false, description: "Core Java, OOP Fundamentals" },
      { name: "C#", level: "Sơ cấp", icon: "csharp", category: "Languages", featured: false, description: "OOP, .NET Fundamentals" },
      { name: "PHP", level: "Sơ cấp", icon: "php", category: "Languages", featured: false, description: "Web Development, CMS Integration, REST APIs" },
    ],
  },
  {
    category_id: "framework",
    title: "Framework / Library",
    description: "Framework & thư viện hiện đại xây dựng ứng dụng web hiệu năng cao",
    skills: [
      { name: "React", level: "Thành thạo", icon: "react", category: "Framework / Library", featured: true, description: "Hooks, Custom Hooks, Performance Optimization" },
      { name: "FastAPI", level: "Trung cấp", icon: "fastapi", category: "Framework / Library", featured: true, description: "Async I/O, Pydantic v2, High-concurrency APIs" },
      { name: "Node.js", level: "Sơ cấp", icon: "nodejs", category: "Framework / Library", featured: false, description: "Express, Server-side JavaScript" },
      { name: ".NET Core", level: "Sơ cấp", icon: "dotnetcore", category: "Framework / Library", featured: false, description: "Enterprise Web APIs, Clean Architecture" },
      { name: "Spring Boot", level: "Sơ cấp", icon: "spring", category: "Framework / Library", featured: false, description: "Dependency Injection, Enterprise Solutions" },
      { name: "Tailwind CSS", level: "Thành thạo", icon: "tailwindcss", category: "Framework / Library", featured: true, description: "Design Systems, Responsive, Custom Theme Tokens" },
      { name: "WordPress", level: "Trung cấp", icon: "wordpress", category: "Framework / Library", featured: false, description: "Custom Themes, Plugins, SEO & CMS" },
    ],
  },
  {
    category_id: "database",
    title: "Cơ Sở Dữ Liệu",
    description: "Mô hình hóa dữ liệu quan hệ và phi quan hệ, tối ưu truy vấn",
    skills: [
      { name: "MongoDB", level: "Thành thạo", icon: "mongodb", category: "Cơ Sở Dữ Liệu", featured: true, description: "Document Store, Aggregation Pipeline, Indexing" },
      { name: "MySQL", level: "Trung cấp", icon: "mysql", category: "Cơ Sở Dữ Liệu", featured: true, description: "Schema Design, Relational Queries, ACID" },
      { name: "Redis", level: "Sơ cấp", icon: "redis", category: "Cơ Sở Dữ Liệu", featured: false, description: "In-memory Caching, Key-Value Store" },
    ],
  },
  {
    category_id: "devops_tools",
    title: "Công Cụ & Khác",
    description: "Quản lý phiên bản, kiểm thử API, containerization và thiết kế",
    skills: [
      { name: "Docker", level: "Sơ cấp", icon: "docker", category: "Công Cụ & Khác", featured: false, description: "Containerization, Multi-stage Builds, Docker Compose" },
      { name: "Git", level: "Thành thạo", icon: "git", category: "Công Cụ & Khác", featured: true, description: "Version Control, Git Flow, Collaborative Workflows" },
      { name: "Postman", level: "Sơ cấp", icon: "postman", category: "Công Cụ & Khác", featured: false, description: "API Testing, Automated Test Suites, Mock Servers" },
      { name: "Figma", level: "Sơ cấp", icon: "figma", category: "Công Cụ & Khác", featured: false, description: "UI/UX Prototyping, Wireframing, Design System Reference" },
    ],
  },
];

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: "aitc-experience",
    company_or_institution: "Công ty CP Công nghệ AITC",
    role_or_degree: "Software Engineer",
    period: "08/2025 – 06/2026",
    location: "TP. Hồ Chí Minh",
    type: "work",
    summary:
      "Xây dựng và vận hành các hệ thống phần mềm doanh nghiệp ổn định, hiệu năng cao. Tiên phong ứng dụng AI để thúc đẩy tốc độ nghiên cứu kỹ thuật và phát triển giải pháp thực tiễn.",
    highlights: [
      "Tối ưu năng suất kỹ thuật vượt trội bằng cách kết hợp AI vào việc nghiên cứu công nghệ mới, duy trì tiến độ cam kết trong mọi sprint.",
      "Trực tiếp thiết kế và triển khai 4 giải pháp trọng điểm: Dashboard Chatbot logs thời gian thực, Website AITC, Nền tảng QR Code E-Card và Hệ thống quản lý thiết bị thông minh.",
      "Tập trung chuẩn hóa code sạch (Clean Code), tối ưu truy vấn cơ sở dữ liệu và nâng cao trải nghiệm UI/UX đa nền tảng.",
    ],
    tech_stack: ["React", "Python", "FastAPI", "Node.js", "MongoDB", "MySQL", "Docker", "Tailwind CSS", "WordPress"],
    link: "https://aitc-jsc.com",
  },
  {
    id: "education-degree",
    company_or_institution: "Đại học Công nghệ Thành phố Hồ Chí Minh",
    role_or_degree: "Cử nhân Kỹ thuật Phần mềm (Software Engineering)",
    period: "2021 – 2025",
    location: "TP. Hồ Chí Minh",
    type: "education",
    summary:
      "Tốt nghiệp chuyên ngành Kỹ thuật Phần mềm với nền tảng vững vàng về thuật toán, kiến trúc phần mềm hướng đối tượng (OOP), mạng máy tính và phát triển hệ thống phân tán.",
    highlights: [
      "Nắm vững các phương pháp luận phát triển phần mềm chuẩn: Agile, Scrum, CI/CD và Clean Architecture.",
      "Hoàn thành các đồ án chuyên sâu về ứng dụng web phân tán, cơ sở dữ liệu quy mô lớn và tối ưu hiệu năng.",
      "Chủ động nghiên cứu và thực hành liên tục với các công nghệ backend và frontend thế hệ mới.",
    ],
    tech_stack: ["OOP", "Data Structures & Algorithms", "Java", "PHP", "MongoDB", "MySQL", "JavaScript", "C#"],
    link: null,
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "tan-hoa-chatbot",
    slug: "tan-hoa-chatbot-logs-dashboard",
    title: "Tân Hòa Chatbot & Log Monitoring Dashboard",
    tagline: "Hệ thống Dashboard trực quan hóa và giám sát Log Chatbot theo thời gian thực",
    description:
      "Dự án phát triển bảng điều khiển hiệu năng cao giúp phân tích, trực quan hóa và giám sát tức thì toàn bộ tương tác và log vận hành của Chatbot Tân Hòa. Ứng dụng AI để phân tích mẫu câu hỏi của người dùng và cảnh báo bất thường.",
    category: "AI & Automation",
    featured: true,
    company: "AITC",
    period: "2025 - 2026",
    metrics: [
      "Thời gian phản hồi dữ liệu log thời gian thực dưới 150ms",
      "Tự động phát hiện bất thường và phân loại sắc thái hội thoại",
      "Xử lý hàng chục ngàn sự kiện log/ngày mượt mà",
    ],
    features: [
      "Real-time WebSocket stream đồng bộ dữ liệu log liên tục",
      "Biểu đồ phân tích tương tác trực quan với bộ lọc đa chiều (thời gian, intent, sentiment)",
      "Hệ thống cảnh báo lỗi tức thì qua dashboard và notification",
      "Tối ưu hóa bộ đệm và truy vấn cơ sở dữ liệu giúp tải trang tức thì",
    ],
    tech_stack: ["React", "Tailwind CSS", "Python", "FastAPI", "WebSockets", "MongoDB", "TanStack Query"],
    image_url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    demo_url: null,
    github_url: "https://github.com/phuocthien412",
    stars: 24,
  },
  {
    id: "equipment-management-system",
    slug: "equipment-management-system",
    title: "Hệ thống Quản lý Thiết bị & So sánh Cấu hình",
    tagline: "Hệ thống nội bộ quản lý thiết bị, chuẩn hóa dữ liệu Excel và lọc thông số phần cứng",
    description:
      "Hệ thống nội bộ quản trị vòng đời thiết bị, theo dõi lịch trình bảo trì tự động và công cụ so sánh cấu hình phần cứng. Tích hợp bộ lọc thông số đa tiêu chí giúp trích xuất, chuẩn hóa và tra cứu dữ liệu chính xác từ các file Excel lớn.",
    category: "Enterprise System",
    featured: true,
    company: "AITC",
    period: "2025 - 2026",
    metrics: [
      "Giảm 80% thời gian xử lý và chuẩn hóa dữ liệu phần cứng từ Excel",
      "Bộ lọc & đối chiếu 1-click so sánh chi tiết giữa hàng trăm cấu hình máy móc",
      "Tự động cảnh báo bảo trì định kỳ không bỏ sót thiết bị",
    ],
    features: [
      "Smart Excel Import: Bộ lọc cột, chuẩn hóa dữ liệu và phát hiện sai lệch định dạng",
      "Bộ lọc & so sánh thông số kỹ thuật (Hardware Spec Comparison Tool) dạng ma trận trực quan",
      "Theo dõi vòng đời khấu hao, lịch bảo trì và nhật ký sửa chữa thiết bị",
      "Phân quyền người dùng nội bộ (RBAC) theo phòng ban",
    ],
    tech_stack: ["React", "FastAPI", "MongoDB", "Docker", "Tailwind CSS", "Excel Parser", "Zustand"],
    image_url: EQ_SCREENSHOTS.dashboard,
    gallery: [
      {
        id: "dashboard",
        title: "Bảng Điều Khiển Tổng Quan (Dashboard)",
        subtitle: "Giám sát thời gian thực người dùng, thiết bị & danh mục",
        description:
          "Theo dõi trực quan số lượng người dùng, thiết bị đồng bộ SRL, thương hiệu và danh mục đang hoạt động kèm biểu đồ tăng trưởng thiết bị theo ngày và bộ lọc khoảng thời gian.",
        tag: "01 • Dashboard",
        images: [EQ_SCREENSHOTS.dashboard],
      },
      {
        id: "smart-import",
        title: "Nhập Liệu Thông Minh (Excel & JSON)",
        subtitle: "Quy trình 3 bước: Nhập dữ liệu → Xem trước & Chỉnh sửa → Hoàn tất",
        description:
          "Hỗ trợ tải file Excel mẫu (.xlsx) hoặc nhập JSON chuẩn hóa, tự động kế thừa Contract_ID và ghép dữ liệu giữa sheet Customer_Requests với sheet Devices trước khi lưu.",
        tag: "02 • Nhập liệu",
        images: [EQ_SCREENSHOTS.smartImport],
      },
      {
        id: "advanced-search",
        title: "Tìm Kiếm & Bộ Lọc Nâng Cao",
        subtitle: "Tra cứu thiết bị theo từ khóa, thông số & phân loại SRL/CMP",
        description:
          "Tìm kiếm nhanh theo tên thiết bị, thông số kỹ thuật, thương hiệu và danh mục với nhiều chế độ hiển thị trực quan và nút xóa bộ lọc tức thì.",
        tag: "03 • Tìm kiếm",
        images: [EQ_SCREENSHOTS.advancedSearch],
      },
      {
        id: "spec-comparison",
        title: "So Sánh Thiết Bị Chuyên Sâu",
        subtitle: "Chọn lọc theo thông số phần cứng & đối chiếu song song",
        description:
          "Bước 1 lọc danh sách thiết bị theo Chuẩn WiFi, MIMO, Anten, Luồng không gian, Nguồn điện; Bước 2 mở bảng so sánh trực quan và tự động tô sáng các thông số khác biệt.",
        tag: "04 • So sánh",
        images: [EQ_SCREENSHOTS.compareSelect, EQ_SCREENSHOTS.compareTable],
      },
      {
        id: "owned-devices",
        title: "Xem Các Thiết Bị Sở Hữu Theo Khách Hàng",
        subtitle: "Thống kê tỷ trọng thương hiệu & danh mục bằng biểu đồ Pie/Bar",
        description:
          "Tổng hợp danh sách khách hàng và các thiết bị đang vận hành, cho phép mở biểu đồ tròn/cột để xem nhanh cơ cấu thương hiệu và danh mục thiết bị của từng đơn vị.",
        tag: "05 • Sở hữu",
        images: [EQ_SCREENSHOTS.ownedDevices],
      },
      {
        id: "expiring-devices",
        title: "Theo Dõi Thiết Bị Sắp Hết Hạn",
        subtitle: "Cảnh báo theo mốc 30 ngày, 90 ngày, 180 ngày & đã hết hạn",
        description:
          "Tự động phân loại và đếm ngược số ngày bảo hành/hợp đồng còn lại của từng thiết bị theo từng khách hàng, giúp đội ngũ kỹ thuật chủ động gia hạn kịp thời.",
        tag: "06 • Hết hạn",
        images: [EQ_SCREENSHOTS.expiringDevices],
      },
    ],
    demo_url: null,
    github_url: "https://github.com/phuocthien412",
    stars: 31,
  },
  {
    id: "qr-code-ecard",
    slug: "qr-code-ecard-event-platform",
    title: "QR CODE - ECARD Event Platform",
    tagline: "Nền tảng quản lý sự kiện, check-in QR Code và tạo thiệp E-card cá nhân hóa",
    description:
      "Giải pháp toàn diện cho quản lý khách mời sự kiện: Tự động phát hành mã QR định danh duy nhất, sinh thiệp điện tử (E-card) cá nhân hóa với hiệu ứng tương tác cao cấp, mang lại trải nghiệm check-in mượt mà, không chạm và chuẩn xác tuyệt đối.",
    category: "Web Platform",
    featured: true,
    company: "AITC",
    period: "2025 - 2026",
    metrics: [
      "Tốc độ quét check-in QR < 1 giây/khách mời",
      "Sinh thiệp E-Card động tức thì theo tên và thông tin khách",
      "Giao diện Popup tương tác nhận diện khách thông minh",
    ],
    features: [
      "Tạo và mã hóa Dynamic QR Code cho từng khách mời",
      "Engine sinh E-Card đồ họa chất lượng cao có thể tải về hoặc chia sẻ",
      "Trải nghiệm interactive popups cao cấp hỗ trợ lễ tân điểm danh tức thì",
      "Báo cáo thống kê tỉ lệ tham gia sự kiện real-time",
    ],
    tech_stack: ["React", "Node.js", "MongoDB", "Canvas API", "Tailwind CSS", "QR Engine"],
    image_url: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    demo_url: null,
    github_url: "https://github.com/phuocthien412",
    stars: 19,
  },
  {
    id: "official-website-aitc",
    slug: "official-website-aitc",
    title: "Official Website AITC (aitc-jsc.com)",
    tagline: "Cổng thông tin doanh nghiệp AITC tối ưu SEO và hiệu ứng thị giác hiện đại",
    description:
      "Triển khai website chính thức của công ty Cổ phần Công nghệ Thông tin Châu Á (aitc-jsc.com). Tận dụng JavaScript hiện đại để tạo ra các hiệu ứng chuyển động mượt mà, đồng thời cam kết tiêu chuẩn SEO nghiêm ngặt và độ thích ứng hoàn hảo trên mọi thiết bị.",
    category: "Web Platform",
    featured: true,
    company: "AITC",
    period: "2025",
    metrics: [
      "Điểm số Google PageSpeed Insights đạt 90+ trên di động và máy tính",
      "100% chuẩn SEO Onpage và Open Graph Schema",
      "Tương thích mượt mà từ màn hình Ultra-wide đến Smartphone",
    ],
    features: [
      "Hiệu ứng vi chuyển động (Micro-interactions) tinh tế nâng cao tính thẩm mỹ",
      "Cấu trúc dữ liệu tối ưu cho các cỗ máy tìm kiếm (SEO First)",
      "Trình quản trị nội dung dễ dàng, bảo mật cao",
      "Tối ưu hóa tài nguyên hình ảnh WebP và tải trang lười (Lazy load)",
    ],
    tech_stack: ["WordPress", "PHP", "JavaScript ES6+", "CSS3 / Sass", "SEO Optimization"],
    image_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    demo_url: "https://aitc-jsc.com",
    github_url: "https://github.com/phuocthien412",
    stars: 15,
  },
];

/**
 * English translations for project text fields (keyed by project id).
 * Non-text fields (tech_stack, image_url, links...) are shared with PROJECTS_DATA.
 */
type ProjectTextFields = Pick<ProjectItem, "title" | "tagline" | "description" | "metrics" | "features" | "gallery">;

const PROJECTS_EN: Record<string, ProjectTextFields> = {
  "tan-hoa-chatbot": {
    title: "Tan Hoa Chatbot & Log Monitoring Dashboard",
    tagline: "Real-time dashboard for visualizing and monitoring chatbot logs",
    description:
      "A high-performance dashboard that analyzes, visualizes and instantly monitors every interaction and operational log of the Tan Hoa Chatbot. Leverages AI to analyze user question patterns and raise anomaly alerts.",
    metrics: [
      "Real-time log data response under 150ms",
      "Automatic anomaly detection and conversation sentiment classification",
      "Smoothly processes tens of thousands of log events per day",
    ],
    features: [
      "Real-time WebSocket stream continuously synchronizing log data",
      "Interactive analytics charts with multi-dimensional filters (time, intent, sentiment)",
      "Instant error alerting via dashboard and notifications",
      "Optimized caching and database queries for instant page loads",
    ],
  },
  "equipment-management-system": {
    title: "Equipment Management & Smart Spec Comparison",
    tagline: "Internal equipment management system with Excel normalization and hardware spec filtering",
    description:
      "An internal system for managing equipment lifecycles, automated maintenance schedules, and hardware spec comparison. Features multi-criteria spec filters to extract, normalize, and look up data accurately from large Excel files.",
    metrics: [
      "80% less time spent processing and normalizing hardware data from Excel",
      "1-click filter & comparison tool across hundreds of machine configurations",
      "Automated periodic maintenance alerts with zero missed devices",
    ],
    features: [
      "Smart Excel Import: column filtering, data normalization and format validation",
      "Visual matrix-based Hardware Spec Filter & Comparison Tool",
      "Tracks depreciation lifecycle, maintenance schedules and repair logs",
      "Department-level role-based access control (RBAC) for internal staff",
    ],
    gallery: [
      {
        id: "dashboard",
        title: "Admin Overview Dashboard",
        subtitle: "Real-time monitoring of users, devices, brands & categories",
        description:
          "Visualizes registered users, SRL-synced devices, active brands, and categories alongside a daily equipment growth chart and custom date-range filtering.",
        tag: "01 • Dashboard",
        images: [EQ_SCREENSHOTS.dashboard],
      },
      {
        id: "smart-import",
        title: "Smart Data Import Wizard (Excel & JSON)",
        subtitle: "3-step guided flow: Upload → Preview & Edit → Complete",
        description:
          "Provides downloadable .xlsx templates and JSON input, automatically inheriting Contract_ID and matching Customer_Requests with Devices sheets before committing.",
        tag: "02 • Smart Import",
        images: [EQ_SCREENSHOTS.smartImport],
      },
      {
        id: "advanced-search",
        title: "Advanced Search & Multi-Filter",
        subtitle: "Instant lookup by specs, brand, category & SRL/CMP type",
        description:
          "Filter hardware by technical specifications, brand, category, and SRL/CMP classification with flexible grid/list view switchers and one-click reset.",
        tag: "03 • Search",
        images: [EQ_SCREENSHOTS.advancedSearch],
      },
      {
        id: "spec-comparison",
        title: "Side-by-Side Spec Comparison",
        subtitle: "Filter hardware attributes & highlight spec differences",
        description:
          "Select devices using technical filters (WiFi Standard, MIMO, Antenna, Spatial Streams, Power Source) and compare them side-by-side with automatic difference highlighting.",
        tag: "04 • Compare",
        images: [EQ_SCREENSHOTS.compareSelect, EQ_SCREENSHOTS.compareTable],
      },
      {
        id: "owned-devices",
        title: "Customer Owned Equipment View",
        subtitle: "Brand & category distribution with interactive Pie/Bar charts",
        description:
          "Displays all devices owned by each customer with drill-down modal charts (Pie/Bar) showing brand and category breakdown.",
        tag: "05 • Ownership",
        images: [EQ_SCREENSHOTS.ownedDevices],
      },
      {
        id: "expiring-devices",
        title: "Expiring Equipment Tracker",
        subtitle: "Automated alerts for 30, 90, 180-day windows & expired units",
        description:
          "Tracks remaining warranty/contract days per device and customer, grouping alerts into 30-day, 90-day, 180-day, and expired badges for proactive renewal.",
        tag: "06 • Expiring",
        images: [EQ_SCREENSHOTS.expiringDevices],
      },
    ],
  },
  "qr-code-ecard": {
    title: "QR CODE - ECARD Event Platform",
    tagline: "Event management platform with QR Code check-in and personalized E-cards",
    description:
      "An end-to-end guest management solution: automatically issues unique identity QR codes and generates personalized E-cards with premium interactive effects, delivering a smooth, contactless and perfectly accurate check-in experience.",
    metrics: [
      "QR check-in scanning under 1 second per guest",
      "Instant dynamic E-Card generation from guest name and details",
      "Smart guest-recognition interactive popup interface",
    ],
    features: [
      "Generates and encrypts a Dynamic QR Code for each guest",
      "High-quality graphic E-Card engine with download & share support",
      "Premium interactive popups helping receptionists check guests in instantly",
      "Real-time event attendance statistics reports",
    ],
  },
  "official-website-aitc": {
    title: "Official Website AITC (aitc-jsc.com)",
    tagline: "AITC corporate portal optimized for SEO with modern visual effects",
    description:
      "Delivered the official website of Asia Information Technology JSC (aitc-jsc.com). Uses modern JavaScript for smooth motion effects while committing to strict SEO standards and flawless responsiveness on every device.",
    metrics: [
      "Google PageSpeed Insights score of 90+ on mobile and desktop",
      "100% On-page SEO and Open Graph Schema compliance",
      "Seamless compatibility from ultra-wide screens to smartphones",
    ],
    features: [
      "Subtle micro-interactions that elevate visual aesthetics",
      "Data structure optimized for search engines (SEO First)",
      "Easy-to-use, highly secure content management",
      "WebP image optimization and lazy loading",
    ],
  },
};

/** Returns the project with text fields translated into the given language. */
export function localizeProject(project: ProjectItem, language: string): ProjectItem {
  if (language !== "en") return project;
  const en = PROJECTS_EN[project.id];
  return en ? { ...project, ...en } : project;
}

/** Returns the project list with text fields translated into the given language. */
export function localizeProjects(projects: ProjectItem[], language: string): ProjectItem[] {
  return projects.map((p) => localizeProject(p, language));
}

const CATEGORY_LABELS: Record<string, { vi: string; en: string }> = {
  "AI & Automation": { vi: "AI & Tự Động Hóa", en: "AI & Automation" },
  "Enterprise System": { vi: "Hệ Thống Doanh Nghiệp", en: "Enterprise System" },
  "Web Platform": { vi: "Web Nền Tảng", en: "Web Platform" },
  "Web Engineering": { vi: "Kỹ Thuật Web", en: "Web Engineering" },
};

/** Translates a canonical project category key into the active UI language. */
export function getCategoryLabel(category: string, language: string): string {
  const entry = CATEGORY_LABELS[category];
  if (!entry) return category;
  return language === "en" ? entry.en : entry.vi;
}
