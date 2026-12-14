# Info Shield

Dự án web cộng đồng **Info Shield** – Kiểm chứng sự thật, cảnh báo tin giả và bảo vệ an toàn thông tin số.
Cấu trúc thư mục được tách thành `fe/` (Frontend) và `be/` (Backend) tương tự dự án `everbloom-landing-frontend`.

## Cấu trúc thư mục

- `fe/`: Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS + Framer Motion
  - `fe/public/`: Tài nguyên tĩnh (`img/`, `fonts/`, `css/`, `js/`)
  - `fe/src/app/`: App Router (`layout.tsx`, `page.tsx`, `globals.css`)
  - `fe/src/components/`: `layout/` (`Navbar`, `Footer`) và `sections/homepage/`
  - `fe/src/types/`, `fe/src/lib/`, `fe/src/data/`: Types, API helpers và dữ liệu
- `be/`: Node.js Backend API (`server.js`, `src/routes/`, `src/models/`, `src/controllers/`, `src/middlewares/`, `uploads/`)

## Cách chạy

### Frontend (`fe`)
```bash
cd fe
npm install
npm run dev
```
Truy cập `http://localhost:3000`.

### Backend (`be`)
```bash
cd be
npm start
```
Kiểm tra healthcheck tại `http://localhost:5000/api/health`.
