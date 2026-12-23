// Thông tin liên hệ và SEO. Điền số Zalo và ảnh chân dung ở đây.

export const site = {
  name: "Nguyễn Văn Lâm",
  englishName: "Logan Nguyen",
  nickname: "Logan",
  url: "https://portfolio-logan.web.app",
  email: "nguyenvanlam190101@gmail.com",
  linkedin: "https://www.linkedin.com/in/nguy%E1%BB%85n-v%C4%83n-l%C3%A2m-60882a261/",
  // Số Zalo, ví dụ "0901234567". Để trống thì nút Zalo được ẩn.
  zaloPhone: "",
  // Ảnh chân dung tách nền (PNG trong suốt) đặt trong thư mục public, ví dụ "/portrait.png".
  // Để trống thì hiện khung giữ chỗ.
  portrait: "/avatar.png",
};

export const seo = {
  vi: {
    title: "Logan Nguyen (Nguyễn Văn Lâm) – Backend Developer",
    description:
      "Backend developer hơn 4 năm kinh nghiệm: Java Spring Boot, NestJS, Bun/Hono, Next.js, AWS, Google Cloud.",
  },
  en: {
    title: "Logan Nguyen (Nguyen Van Lam) – Backend Developer",
    description:
      "Backend developer with 4+ years of experience in Java Spring Boot, NestJS, Bun/Hono, Next.js, AWS and Google Cloud.",
  },
} as const;
