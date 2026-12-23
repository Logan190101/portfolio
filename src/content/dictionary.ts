// Nội dung song ngữ, lấy từ bản thiết kế đã duyệt trên canvas.
// Sửa chữ ở đây: "vi" là tiếng Việt, "en" là tiếng Anh.

export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

const text = {
      vi: {
        navWork: "Dự án", navExp: "Kinh nghiệm", navContact: "Liên hệ",
        years: "Năm kinh nghiệm",
        whatIDo: ["Thiết kế kiến trúc backend", "API & logic nghiệp vụ", "Web app fullstack", "Tích hợp AI vào sản phẩm"],
        summary: "Backend developer ở TP.HCM với hơn 4 năm làm sản phẩm thật: từ Java Spring Boot, NestJS tới Bun/Hono. Mình mạnh ở khâu thiết kế kiến trúc, biến yêu cầu nghiệp vụ thành API rõ ràng, và xử lý sự cố khi hệ thống chạy thật. Làm được cả frontend Next.js để giao trọn một sản phẩm.",
        workTitle: "DỰ ÁN CÁ NHÂN",
        workLead: "Các sản phẩm mình tự thiết kế và xây từ đầu, cả backend lẫn frontend. Giao diện bên dưới được vẽ lại theo đúng tính năng của từng dự án.",
        p1title: "Tự động hoá affiliate bằng ảnh & video AI",
        p1body: "Người làm affiliate chỉ cần dán link sản phẩm. Hệ thống tự chỉnh ảnh, tạo video quảng cáo bằng AI và sinh smartlink để theo dõi lượt click.",
        p1points: ["Pipeline AI: chỉnh ảnh sản phẩm rồi chuyển thành video (image-to-video)", "Worker và poller xử lý hàng đợi fal.ai, không chặn API", "Smartlink theo dõi click, quản lý template prompt và cảnh quay", "Dashboard Next.js: video, smartlink, trạng thái render"],
        p2title: "AI agent bán hàng trên Zalo & Messenger",
        p2body: "Gom tin nhắn từ Zalo OA, Zalo cá nhân và Messenger về một hộp thư. AI agent tra sản phẩm, trả lời khách và tạo đơn ngay trong cuộc chat.",
        p2points: ["Kiến trúc nhiều lớp: router → controller → service → repository", "Agent có tool gọi nghiệp vụ thật (kho, đơn hàng), không truy cập thẳng database", "Đồng bộ kênh chat qua NATS JetStream, mã hoá thông tin kết nối kênh", "Phân quyền thành viên trong tổ chức, JWT, có ADR và incident log"],
        p3title: "Luyện nói tiếng Trung theo tình huống",
        p3body: "Người học nghe câu thoại, trả lời bằng giọng nói và nhận một góp ý bằng tiếng Việt, được thử lại ngay trong cuộc hội thoại.",
        p3points: ["Tự host dịch vụ giọng nói (FastAPI + sherpa-onnx): nhận dạng SenseVoice, đọc mẫu Matcha", "Lịch ôn tập ngắt quãng, kiểm tra nói khi ôn", "Đăng ký bằng OTP email, gói dùng theo ngày", "Thanh toán VietQR qua payOS, giới hạn theo gói"],
        p4title: "Chat hỗ trợ realtime cho cộng đồng",
        p4body: "Hệ thống chat nhiều phòng cho câu lạc bộ: thành viên hỏi, bot và admin trả lời theo thời gian thực.",
        p4points: ["WebSocket (Socket.IO) cho tin nhắn, trạng thái online, đang nhập", "Redis cache, MongoDB lưu lịch sử chat", "Đăng nhập JWT/Firebase, gửi email tự động", "Frontend Angular, đóng gói Docker"],
        skillsTitle: "KỸ NĂNG\nBACKEND & HƠN THẾ",
        skillsLead: "Backend là thế mạnh chính. Thêm vào đó là dữ liệu, cloud, AI và frontend đủ tốt để giao một sản phẩm hoàn chỉnh, đẹp và nhanh.",
        skillGroups: [
          { name: "BACK-END", items: ["Java", "Spring Boot", "NestJS", "Bun · Hono · Elysia", "Express", "REST · WebSocket", "OpenAPI / Swagger", "Drools"] },
          { name: "FRONT-END", items: ["Next.js (App Router)", "React", "TypeScript", "Angular", "Tailwind CSS", "Radix UI / shadcn", "React Hook Form + Zod", "Zustand", "Framer Motion", "Three.js · Remotion", "Playwright"] },
          { name: "DATA & QUEUE", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Drizzle · TypeORM", "RabbitMQ", "GCP Pub/Sub", "NATS JetStream"] },
          { name: "CLOUD & AI", items: ["AWS (S3…)", "Google Cloud", "Docker", "Firebase", "Gemini · Claude · OpenAI", "fal.ai", "MCP server"] }
        ],
        expTitle: "KINH NGHIỆM LÀM VIỆC",
        jobs: [
          { company: "SOUNDLINK", role: "Back End Developer", time: "11/2024 – nay", points: ["Thiết kế kiến trúc và logic cho tính năng mới, từ phân tích yêu cầu tới thiết kế API và database", "Implement API cho sản phẩm, tích hợp AI (LLM) vào luồng nghiệp vụ", "Xử lý và khắc phục sự cố production: truy vết log, tìm nguyên nhân gốc, sửa và theo dõi", "Review code, viết tài liệu kỹ thuật, phối hợp với frontend và product"], stack: ["TypeScript", "Node.js", "Google Cloud", "Pub/Sub", "PostgreSQL", "AI SDK"] },
          { company: "ITC GROUP", role: "Software Developer", time: "06/2022 – 03/2025", points: ["Phát triển backend Java (Spring Boot, Java core) cho các dự án khách hàng", "Xây hệ thống microservices với NestJS, RabbitMQ, CQRS", "Xây luật nghiệp vụ với Drools Workbench", "Lưu trữ, xử lý file trên AWS S3; làm thêm frontend Next.js, React, Angular"], stack: ["Java", "Spring Boot", "NestJS", "RabbitMQ", "AWS", "Drools"] }
        ],
        edu: "Học vấn",
        contactLead: "Muốn trao đổi về công việc, dự án hay công nghệ? Cứ nhắn mình qua các kênh bên dưới.",
        footer: "Backend Developer"
      },
      en: {
        navWork: "Work", navExp: "Experience", navContact: "Contact",
        years: "Years of experience",
        whatIDo: ["Backend architecture", "APIs & business logic", "Fullstack web apps", "AI integration"],
        summary: "Backend developer in Ho Chi Minh City with 4+ years shipping real products, from Java Spring Boot and NestJS to Bun/Hono. I am strongest at architecture design, turning business requirements into clean APIs, and fixing issues when systems run in production. I also build Next.js frontends, so I can deliver a whole product.",
        workTitle: "SIDE PROJECTS",
        workLead: "Products I designed and built from scratch, backend and frontend. The screens below are redrawn from each project's real features.",
        p1title: "Affiliate automation with AI images & video",
        p1body: "Affiliates paste a product link. The system edits the product image, generates a promo video with AI and creates a smartlink to track clicks.",
        p1points: ["AI pipeline: product image editing, then image-to-video", "Workers and pollers handle the fal.ai queue without blocking the API", "Click-tracking smartlinks, prompt and scene templates", "Next.js dashboard for videos, smartlinks and render status"],
        p2title: "AI sales agent on Zalo & Messenger",
        p2body: "One inbox for Zalo OA, personal Zalo and Messenger. An AI agent looks up products, answers customers and creates orders inside the chat.",
        p2points: ["Layered architecture: router → controller → service → repository", "Agent tools call real use cases (stock, orders), never the database directly", "Channel sync over NATS JetStream with encrypted channel credentials", "Organisation member authorisation, JWT, ADRs and incident logs"],
        p3title: "Scenario-based Mandarin speaking practice",
        p3body: "Learners hear a line, answer by voice and get one piece of feedback in Vietnamese, then retry within the same conversation.",
        p3points: ["Self-hosted speech service (FastAPI + sherpa-onnx): SenseVoice recognition, Matcha synthesis", "Spaced review schedule with spoken checks", "Email OTP sign-up and day-pass plans", "VietQR payments via payOS with plan limits"],
        p4title: "Realtime support chat for a community",
        p4body: "A multi-room chat for a club: members ask, a bot and admins answer in real time.",
        p4points: ["WebSocket (Socket.IO) for messages, presence and typing", "Redis cache, MongoDB chat history", "JWT/Firebase sign-in and automated emails", "Angular frontend, Docker packaging"],
        skillsTitle: "BACKEND\nSKILLS & MORE",
        skillsLead: "Backend is my core. On top of that: data, cloud, AI, and frontend strong enough to ship a complete, fast and polished product.",
        skillGroups: [
          { name: "BACK-END", items: ["Java", "Spring Boot", "NestJS", "Bun · Hono · Elysia", "Express", "REST · WebSocket", "OpenAPI / Swagger", "Drools"] },
          { name: "FRONT-END", items: ["Next.js (App Router)", "React", "TypeScript", "Angular", "Tailwind CSS", "Radix UI / shadcn", "React Hook Form + Zod", "Zustand", "Framer Motion", "Three.js · Remotion", "Playwright"] },
          { name: "DATA & QUEUE", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Drizzle · TypeORM", "RabbitMQ", "GCP Pub/Sub", "NATS JetStream"] },
          { name: "CLOUD & AI", items: ["AWS (S3…)", "Google Cloud", "Docker", "Firebase", "Gemini · Claude · OpenAI", "fal.ai", "MCP server"] }
        ],
        expTitle: "WORK EXPERIENCE",
        jobs: [
          { company: "SOUNDLINK", role: "Back End Developer", time: "Nov 2024 – Present", points: ["Design architecture and logic for new features, from requirement analysis to API and database design", "Implement product APIs and bring AI (LLMs) into business flows", "Troubleshoot production incidents: trace logs, find root causes, fix and monitor", "Review code, write technical docs, work with frontend and product"], stack: ["TypeScript", "Node.js", "Google Cloud", "Pub/Sub", "PostgreSQL", "AI SDK"] },
          { company: "ITC GROUP", role: "Software Developer", time: "Jun 2022 – Mar 2025", points: ["Built Java backends (Spring Boot, core Java) for client projects", "Built microservices with NestJS, RabbitMQ and CQRS", "Implemented business rules with Drools Workbench", "File storage and processing on AWS S3; frontend work in Next.js, React and Angular"], stack: ["Java", "Spring Boot", "NestJS", "RabbitMQ", "AWS", "Drools"] }
        ],
        edu: "Education",
        contactLead: "Want to talk about work, projects or tech? Reach me through any of the channels below.",
        footer: "Backend Developer"
      }
    };

const mockups = {
  vi: {
    "navProducts": "Sản phẩm",
    "createVideo": "Tạo video từ sản phẩm",
    "newVideo": "+ Video mới",
    "clicks": "Clicks smartlink",
    "clicksNum": "12.480",
    "videosMade": "Video đã tạo",
    "rendering": "Đang render",
    "done": "✓ Xong",
    "queued": "Trong hàng đợi",
    "inbox": "Hộp thư chung",
    "c1": "Zalo OA · Còn size M không em?",
    "c2": "Messenger · Ship về Đà Nẵng bao lâu",
    "c3": "Zalo cá nhân · Chốt 2 cái nhé",
    "q1": "Váy hoa còn size M không em?",
    "a1": "Dạ còn 3 chiếc size M ạ. Giá 350.000đ, chị muốn em lên đơn luôn không ạ?",
    "agentNote": "AI Agent · tra kho tự động",
    "q2": "Ok em, giao về Q.7 nhé",
    "order": "Đơn #1042 · Váy hoa (M)",
    "orderNote": "Agent đã tạo đơn · chờ xác nhận",
    "confirm": "Xác nhận",
    "scenario": "Tình huống: Quán trà sữa",
    "feedback": "Phát âm tốt! Chú ý thanh 3 ở “奶” nhé.",
    "speech": "Speech service (tự host)",
    "speechNote": "Nhận dạng: SenseVoice · Đọc mẫu: Matcha TTS",
    "review": "Ôn tập ngắt quãng",
    "pass": "Gói luyện 1 ngày",
    "pay": "Thanh toán VietQR · payOS",
    "rooms": "Phòng hỗ trợ",
    "r1": "# đăng-ký",
    "r2": "# bài-tập",
    "r3": "# sự-kiện",
    "online": "28 người online",
    "m1": "Mình quên mật khẩu, lấy lại sao ạ?",
    "bot": "Bot hỗ trợ",
    "m2": "Mình đã gửi link đặt lại mật khẩu qua email của bạn.",
    "typing": "Admin đang nhập…",
    "input": "Nhập tin nhắn…",
    "zalo": "Zalo [SĐT]"
},
  en: {
    "navProducts": "Products",
    "createVideo": "Create video from product",
    "newVideo": "+ New video",
    "clicks": "Smartlink clicks",
    "clicksNum": "12,480",
    "videosMade": "Videos created",
    "rendering": "Rendering",
    "done": "✓ Done",
    "queued": "Queued",
    "inbox": "Unified inbox",
    "c1": "Zalo OA · Is size M in stock?",
    "c2": "Messenger · How long to ship to Da Nang?",
    "c3": "Personal Zalo · I will take 2",
    "q1": "Is the floral dress available in M?",
    "a1": "Yes, 3 left in size M at 350,000đ. Shall I place the order for you?",
    "agentNote": "AI Agent · auto stock check",
    "q2": "OK, please deliver to District 7",
    "order": "Order #1042 · Floral dress (M)",
    "orderNote": "Created by agent · awaiting confirmation",
    "confirm": "Confirm",
    "scenario": "Scenario: Milk tea shop",
    "feedback": "Good pronunciation! Watch the 3rd tone on “奶”.",
    "speech": "Speech service (self-hosted)",
    "speechNote": "Recognition: SenseVoice · Synthesis: Matcha TTS",
    "review": "Spaced review",
    "pass": "1-day practice pass",
    "pay": "Pay by VietQR · payOS",
    "rooms": "Support rooms",
    "r1": "# sign-up",
    "r2": "# homework",
    "r3": "# events",
    "online": "28 online",
    "m1": "I forgot my password. How do I reset it?",
    "bot": "Support bot",
    "m2": "I have sent a reset link to your email.",
    "typing": "Admin is typing…",
    "input": "Type a message…",
    "zalo": "Zalo [PHONE]"
},
};

export const projectStacks = {
  "p1stack": [
    "Bun",
    "ElysiaJS",
    "PostgreSQL",
    "Drizzle",
    "GCP Pub/Sub",
    "Cloud Storage",
    "fal.ai",
    "Next.js",
    "Zustand"
  ],
  "p2stack": [
    "Bun",
    "Hono",
    "PostgreSQL",
    "Drizzle",
    "NATS JetStream",
    "Gemini",
    "Zalo",
    "Meta",
    "Next.js"
  ],
  "p3stack": [
    "Bun",
    "Hono",
    "FastAPI",
    "sherpa-onnx",
    "PostgreSQL",
    "Gemini",
    "payOS",
    "Next.js"
  ],
  "p4stack": [
    "NestJS",
    "Socket.IO",
    "MongoDB",
    "Redis",
    "Firebase",
    "Angular",
    "Docker"
  ]
};

export function getDictionary(locale: Locale) {
  return { ...text[locale], m: mockups[locale] };
}

export type Dictionary = ReturnType<typeof getDictionary>;
export type MockupText = Dictionary["m"];
