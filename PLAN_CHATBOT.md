# Implementation Plan - AI CV Reviewer Chatbot for Recruiters

Kế hoạch tích hợp **AI Chatbot** vào portfolio website để hỗ trợ nhà tuyển dụng tra cứu, đánh giá và review nhanh hồ sơ/CV của **Châu Gia An**.

---

## 1. Kiến trúc & Triển khai (Quan trọng vì `output: "export"`)

Hiện tại [`next.config.ts`](next.config.ts) đang cấu hình `output: "export"` (Static Site), nên **không thể chạy Next.js API Route trên server** và **không được phép** để lộ API key LLM ở phía client (`NEXT_PUBLIC_*`). Có 2 phương án triển khai:

- **Phương án A — Chuyển sang Vercel / Node Server (Khuyên dùng nếu host trên Vercel)**:
  - Bỏ `output: "export"` trong [`next.config.ts`](next.config.ts) (hoặc chỉ bật khi export GitHub Pages).
  - Tạo API route `src/app/api/chat/route.ts` gọi **Google Gemini API** (model `gemini-2.5-flash` — nhanh, miễn phí/chi phí thấp) với biến môi trường `GEMINI_API_KEY` bảo mật trên server.
- **Phương án B — Giữ `output: "export"` (Nếu vẫn host tĩnh trên GitHub Pages)**:
  - Tạo một endpoint proxy nhẹ miễn phí (Cloudflare Worker / Vercel Serverless Function / Render) đứng riêng để giữ `GEMINI_API_KEY` và xử lý request.
  - Frontend tĩnh gọi `fetch` tới URL proxy đó qua biến `NEXT_PUBLIC_CHAT_API_URL`.

> **Cần chốt trước khi code:** Bạn đang deploy site này lên **GitHub Pages** hay **Vercel** để chọn Phương án A hoặc B cho phù hợp.

---

## 2. Nguồn dữ liệu CV & System Prompt (`src/data/cv-context.ts`)

Tổng hợp toàn bộ dữ liệu chính xác từ [`ChauGiaAn_BusinessAnalysisIntern_CV.pdf`](src/assets/ChauGiaAn_BusinessAnalysisIntern_CV.pdf) và các file JSON hiện có trong `src/utils/` làm ngữ cảnh (system context) cho AI:

- **Thông tin chung & Mục tiêu**: Sinh viên năm 3 ngành Hệ thống Thông tin (UIT - VNUHCM, GPA 3.5), hướng tới vị trí **Business Analyst Intern** & **Full-stack Developer**.
- **Dự án**:
  - **LogicFood**: Full-stack web bán đồ ăn nhanh (tối ưu BE/FE, deploy Supabase + Render + Vercel).
  - **Coffee POS**: Full-stack POS cho quán cà phê (xử lý order real-time, offline-first, giảm 35–50% thời gian thao tác).
  - **Edupath**: Business Analyst / Full-stack (BPMN, UML, RBAC, 10+ bảng SQL, 15+ RESTful API, giảm 40% độ trễ truy vấn).
- **Kỹ năng**:
  - *Business Analysis*: SQL (MySQL, PostgreSQL, Oracle), Requirement & Workflow Analysis, UML, BPMN, User Stories, Draw.io, Figma, Power BI, Excel, Trello, Notion.
  - *Technical*: React, Vue.js, Tailwind CSS, TypeScript/JS, Java (Spring Boot), Node.js, Python, R, Git/GitHub, Docker.
- **Chứng chỉ & Hoạt động**:
  - **TOEIC (Jun 2024 - B2)**: 780 Listening & Reading, 170 Speaking, 165 Writing.
  - **Google Career Certificates (Coursera)**: Agile Project Management (100%), Google Data Analysis with Python (100%), Introduction to Git and GitHub (100%), Google IT Automation, Data Analytics, AI Essentials.
  - **Hoạt động**: Member tại Google Developer Group - UIT (Sep 2024 - Apr 2026).

### Quy tắc System Prompt
- Đóng vai **Trợ lý AI đánh giá hồ sơ** cho nhà tuyển dụng: trả lời súc tích, có cấu trúc (bullet points), dẫn chứng cụ thể từ CV.
- **Không bịa thông tin**: nếu nhà tuyển dụng hỏi thông tin không có trong CV (vd: mức lương mong muốn, kinh nghiệm ngoài CV), trả lời thẳng thắn là chưa có trong hồ sơ và gợi ý liên hệ qua Email/LinkedIn.
- Tự động trả lời theo ngôn ngữ câu hỏi (**Tiếng Việt** hoặc **Tiếng Anh**).

---

## 3. Giao diện Chatbot Widget (`src/components/cvChatbot.tsx`)

- **Vị trí hiển thị**:
  - Nút mở chat nổi ở góc dưới phải (`bottom-18 right-4 sm:bottom-5 sm:right-6`, `z-60`) để **không đè lên** [`Taskbar`](src/components/taskbar.tsx) (`bottom-3 left-1/2`) và [`SettingBar`](src/components/settingBar.tsx) (`top-2 right-2`).
- **Phong cách UI**:
  - Đồng bộ biến CSS của website (`--background`, `--background-hover`, `--border-color`, `--text-color`, `--text-hover`), hỗ trợ Dark/Light mode.
- **Tính năng cho nhà tuyển dụng**:
  - **Quick Prompts (Gợi ý bấm nhanh 1 click)**:
    1. *"Tóm tắt điểm mạnh nổi bật trong 30 giây"*
    2. *"Đánh giá độ phù hợp cho vị trí Business Analyst Intern"*
    3. *"Chi tiết các dự án & kỹ năng Full-stack"*
    4. *"Trình độ tiếng Anh & các chứng chỉ hiện có"*
  - Hỗ trợ nhập câu hỏi tự do (vd: *"Dán JD vào đây để đối chiếu độ phù hợp với CV"*).
  - Hiển thị trạng thái đang trả lời (typing/streaming), nút **Clear chat**, nút **Tải/Mở CV PDF** nhanh ngay trong header khung chat.
- **Song ngữ i18n**:
  - Thêm `src/utils/en/chatbot.json` và `src/utils/vi/chatbot.json`, đăng ký vào [`src/utils/config.tsx`](src/utils/config.tsx).

---

## 4. Bảo mật & Kiểm soát chi phí

- Giới hạn độ dài tin nhắn đầu vào (tối đa ~500–1000 ký tự/lượt) và giới hạn lịch sử hội thoại gửi lên API (vd: 6–10 tin nhắn gần nhất).
- Rate limit đơn giản theo IP trên API route / proxy để tránh spam API key.
- Kiểm tra an toàn đầu vào & giữ `GEMINI_API_KEY` hoàn toàn ở phía server/proxy.

---

## 5. Các bước thực hiện khi triển khai

1. Chốt phương án backend (Next.js API Route trên Vercel hay Proxy rời cho GitHub Pages).
2. Tạo `src/data/cv-context.ts` và system prompt chuẩn hóa.
3. Tạo API endpoint `/api/chat` (hoặc proxy) kết nối Gemini API.
4. Tạo component `src/components/cvChatbot.tsx` + file i18n `chatbot.json` (EN/VI) và gắn vào [`src/app/page.tsx`](src/app/page.tsx).
5. Kiểm tra responsive (mobile/desktop), dark/light mode, `npx tsc --noEmit` và `npm run build`.
