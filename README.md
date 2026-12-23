# Portfolio – Nguyễn Văn Lâm (Logan)

Portfolio song ngữ (Tiếng Việt / English) dựng bằng Next.js (App Router), Tailwind CSS v4 và Motion.

- `/vi` – bản tiếng Việt (mặc định, `/` tự chuyển về đây)
- `/en` – bản tiếng Anh

## Chạy trên máy

```bash
npm install
npm run dev
```

Mở http://localhost:3000.

## Sửa nội dung

| Muốn sửa | File |
| --- | --- |
| Chữ trên trang (cả hai ngôn ngữ), chữ trong hình giao diện dự án | `src/content/dictionary.ts` |
| Email, LinkedIn, số Zalo, ảnh chân dung, tiêu đề SEO | `src/content/site.ts` |
| Công nghệ của từng dự án | `projectStacks` trong `src/content/dictionary.ts` |

### Ảnh chân dung

1. Tách nền ảnh, lưu PNG trong suốt vào `public/portrait.png` (nên cao khoảng 1200px).
2. Trong `src/content/site.ts`, đặt `portrait: "/portrait.png"`.

### Số Zalo

Trong `src/content/site.ts`, đặt `zaloPhone: "09xxxxxxxx"`. Nút Zalo chỉ hiện khi có số.

## Cấu trúc

```
src/
├── app/[locale]/       layout (font, SEO theo ngôn ngữ) và trang chủ
├── components/         các phần của trang: hero, strengths, work, skills, experience, contact
│   └── mockups/        4 hình giao diện dự án vẽ bằng code (SnapSales, Salevo, Aloud, ChatSupporter)
└── content/            nội dung song ngữ và thông tin liên hệ
```

## Hiệu ứng

- Chữ PORTFOLIO trượt vào khi mở trang, phóng to và mờ dần khi cuộn.
- Ảnh chân dung và thẻ kính chuyển động lệch nhịp (parallax).
- Phần dự án mở ra bằng vòng tròn lớn dần khi cuộn tới.
- Các khối hiện dần khi vào màn hình.
- Người dùng bật "giảm chuyển động" trong hệ điều hành thì các hiệu ứng tự tắt.

## Deploy lên Vercel

```bash
npx vercel
```

Hoặc đẩy lên GitHub rồi import repo trong Vercel. Không cần cấu hình thêm.
