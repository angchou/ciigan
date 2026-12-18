# Implementation Plan - Portfolio Website Updates

Kế hoạch cập nhật nội dung và tính năng cho portfolio website dựa trên thông tin mới và file CV [`ChauGiaAn_BusinessAnalysisIntern_CV.pdf`](src/assets/ChauGiaAn_BusinessAnalysisIntern_CV.pdf).

---

## 1. Cập nhật Projects (`LogicFood` & `Coffee POS`)

### Mục tiêu
- Thêm dự án web **LogicFood** (bán đồ ăn nhanh, tối ưu backend & frontend, deploy qua Supabase, Render và Vercel).
- Bỏ link website ở **Coffee POS**.
- Gắn link website mới cho **LogicFood**: `https://logicfood-two.vercel.app`.

### Chi tiết thay đổi
- **[`src/components/projects.tsx`](src/components/projects.tsx)**:
  - Ở item `coffee_pos`: đặt `website: ""` để ẩn nút Website.
  - Thêm item `logicfood`:
    - `id`: `"logicfood"`
    - `website`: `"https://logicfood-two.vercel.app"`
    - `frontend_github_href`: `"https://github.com/angchou/IS207.R12-Project"`
    - `backend_github_href`: `"https://github.com/angchou/IS207.R12-Backend"`
- **[`src/utils/en/projects.json`](src/utils/en/projects.json)** & **[`src/utils/vi/projects.json`](src/utils/vi/projects.json)**:
  - Thêm key `logicfood`:
    - `name`: `"LogicFood"` (EN) / `"LogicFood - Website bán đồ ăn nhanh"` (VI)
    - `type`: `"School project"` (EN) / `"Đồ án môn học"` (VI)
    - `role`: `"Fullstack developer"` (EN) / `"Lập trình Fullstack"` (VI)
    - `desc`: Mô tả dự án web bán đồ ăn nhanh, tối ưu hiệu năng backend & frontend, triển khai đơn giản qua Supabase (database), Render (backend) và Vercel (frontend).

---

## 2. Bổ sung Tech Stack mới theo CV

### Mục tiêu
Cập nhật danh sách kỹ năng trong section Stacks dựa trên mục **Technical Skills & Soft Skills** trong CV (bên cạnh các stack hiện có).

### Các công nghệ/công cụ cần thêm từ CV
- **Database** (`management`):
  - Giữ `MySQL`
  - Thêm `PostgreSQL`, `Oracle Database`
- **Technical / Back-end / DevOps** (`technology` / `tools`):
  - Thêm `R`, `Git/GitHub`, `Docker` (bên cạnh `Java`, `Node.js`, `Python`, `C++`, `Spring Boot`)
  - Có thể bổ sung `TypeScript`, `JavaScript`, `HTML`, `CSS` (hiện đã có sẵn icon trong `src/assets/` nhưng chưa import vào `stacks.tsx`)
- **Business Analysis & Tools** (nhóm mới, ví dụ `business analysis` / `design & tools`):
  - `Figma`, `Draw.io`, `Power BI`, `Excel`, `Trello`, `Notion`, `UML / BPMN`

### Chi tiết thay đổi
- **`src/assets/`**: Chuẩn bị các file icon PNG/SVG cho các công nghệ mới chưa có icon (`postgresql`, `oracle`, `r`, `git`, `docker`, `figma`, `drawio`, `powerbi`, `excel`, `trello`, `notion`, ...).
- **[`src/components/stacks.tsx`](src/components/stacks.tsx)**:
  - Import các icon mới và cập nhật mảng `tech_stacks` (bổ sung item vào nhóm `database`, `back-end`/`devops` và thêm nhóm `business analysis` / `tools`).
- **[`src/utils/en/stacks.json`](src/utils/en/stacks.json)** & **[`src/utils/vi/stacks.json`](src/utils/vi/stacks.json)**:
  - Bổ sung key `"tools": "Tools"` trong `en/stacks.json` (hiện đang thiếu dù `stacks.tsx` có dùng `type: "tools"`).
  - Thêm label cho các nhóm mới nếu cần (ví dụ `"analysis": "Business Analysis"` / `"Phân tích nghiệp vụ"`).

---

## 3. Thêm Certificates (TOEIC & Google Career Certificates trên Coursera)

### Mục tiêu
Bổ sung các chứng chỉ từ mục **Certifications & Honors** trong CV vào danh sách Certificates hiện tại.

### Danh sách chứng chỉ cần thêm
1. **TOEIC Certificate (B2 Level)**
   - Đơn vị cấp / Nền tảng: `ETS` / `IIG Vietnam` (Issued Jun 2024)
   - Tóm tắt: 780 Listening & Reading, 170 Speaking, 165 Writing.
2. **Agile Project Management**
   - Đơn vị cấp / Nền tảng: `Google` / `Coursera`
   - Tóm tắt: Google Career Certificates — Grade Achieved: 100%.
3. **Google Data Analysis with Python**
   - Đơn vị cấp / Nền tảng: `Google` / `Coursera`
   - Tóm tắt: Google Career Certificates — Grade Achieved: 100%.
4. **Introduction to Git and GitHub**
   - Đơn vị cấp / Nền tảng: `Google` / `Coursera`
   - Tóm tắt: Google Career Certificates — Grade Achieved: 100%.

### Chi tiết thay đổi
- **[`src/components/certificates.tsx`](src/components/certificates.tsx)**:
  - Thêm các item `5`, `6`, `7`, `8` vào mảng `certificates` (tận dụng sẵn tính năng `Show More / Show Less` hiện có của component).
  - Lưu ý: nếu chưa có URL xác thực chứng chỉ, giữ `href: "#"` hoặc ẩn nút `View certificate` khi `href` rỗng.
- **[`src/utils/en/certificates.json`](src/utils/en/certificates.json)** & **[`src/utils/vi/certificates.json`](src/utils/vi/certificates.json)**:
  - Thêm nội dung song ngữ (EN & VI) cho `items.5` đến `items.8`.

---

## 4. Thêm phần Activities theo CV

### Mục tiêu
Hiển thị mục **Leadership & Activities** từ CV lên trang portfolio theo đúng phong cách giao diện hiện tại (border, `font-bungee`, hỗ trợ dark/light theme và song ngữ EN/VI).

### Nội dung từ CV
- **Google Developer Group - UIT** (`Member` | `Sep 2024 - Apr 2026`):
  - Participated in 10+ hands-on technical workshops, coding sessions, and developer events focused on AI, Cloud.
  - Collaborated in teams of 4–5 students on practical coding exercises and Google developer tools, enhancing problem-solving and English technical communication skills.

### Chi tiết thay đổi
- **Tạo mới `src/components/activities.tsx`**:
  - Component section với `id="activities"`, hiển thị danh sách hoạt động gồm tên tổ chức, vai trò, thời gian, và các gạch đầu dòng mô tả đóng góp.
- **Tạo mới `src/utils/en/activities.json` & `src/utils/vi/activities.json`**:
  - Chứa `title` (`Activities` / `Hoạt động ngoại khóa`) và chi tiết hoạt động song ngữ.
- **[`src/utils/config.tsx`](src/utils/config.tsx)**:
  - Import và đăng ký namespace `activities` cho cả `en` và `vi` trong `i18n.init`.
- **[`src/app/page.tsx`](src/app/page.tsx)**:
  - Import và render `<Activities />` (đặt sau `<Education />` hoặc `<MyExperiences />`).
- **[`src/components/taskbar.tsx`](src/components/taskbar.tsx)**, **[`src/utils/en/taskbar.json`](src/utils/en/taskbar.json)**, **[`src/utils/vi/taskbar.json`](src/utils/vi/taskbar.json)**:
  - Thêm icon điều hướng cho `#activities` trên thanh taskbar nổi.

---

## 5. Gắn file CV vào nút Resume & mở PDF sang trang mới

### Mục tiêu
Khi người dùng nhấn nút **Resume** ở phần About Me, trình duyệt mở trực tiếp file PDF CV ở tab mới.

### Chi tiết thay đổi
- **Đặt file PDF vào thư mục `public/` ở root dự án**:
  - Hiện tại `next.config.ts` cấu hình `output: "export"`, nên static file cần nằm ở `public/` (thay vì `src/public/`).
  - Copy `src/assets/ChauGiaAn_BusinessAnalysisIntern_CV.pdf` sang `public/ChauGiaAn_BusinessAnalysisIntern_CV.pdf`.
- **[`src/components/aboutMe.tsx`](src/components/aboutMe.tsx)**:
  - Cập nhật `href` của `Resume` trong mảng `pages` thành `"/ChauGiaAn_BusinessAnalysisIntern_CV.pdf"`.
  - Dùng thẻ `<a href={page.href} target="_blank" rel="noopener noreferrer">` (hoặc `<Link ... target="_blank" rel="noopener noreferrer">`) để đảm bảo file PDF được mở sang tab mới ổn định trên static export.

---

## 6. Kiểm tra sau khi triển khai

- Chạy `npm run lint` để kiểm tra lỗi TypeScript/ESLint.
- Chạy `npm run build` để xác nhận Next.js static export (`output: "export"`) build thành công không lỗi.
- Kiểm tra giao diện trên trình duyệt:
  - Chuyển đổi ngôn ngữ EN / VI cho các mục mới (`LogicFood`, `Stacks`, `Certificates`, `Activities`).
  - Nút Website của `Coffee POS` đã ẩn, nút Website của `LogicFood` mở đúng `https://logicfood-two.vercel.app`.
  - Nút `Resume` mở file `ChauGiaAn_BusinessAnalysisIntern_CV.pdf` ở tab mới.
