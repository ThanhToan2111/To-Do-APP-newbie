# 📝 To-Do App

Ứng dụng To-Do đơn giản được xây dựng bằng **React (Vite)**, **Tailwind CSS** và kết nối với **API backend**.

## 🚀 Tính năng

- Hiển thị danh sách công việc từ API
- Thêm công việc mới
- Đánh dấu hoàn thành / chưa hoàn thành
- Xóa công việc
- Hiển thị trạng thái tải (`loading`) và thông báo lỗi (`error`)

## 🛠️ Công nghệ sử dụng

- [React](https://react.dev/) + [Vite](https://vitejs.dev/) (frontend framework & dev server)
- [Tailwind CSS](https://tailwindcss.com/) (CSS utility framework)
- API backend (REST API, ví dụ: Express + MongoDB)

## 📂 Cấu trúc thư mục

todo-frontend/
│── src/
│ ├── components/
│ │ ├── TodoInput.jsx
│ │ ├── TodoList.jsx
│ │ └── TodoItem.jsx
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css
│── package.json
│── tailwind.config.js
│── postcss.config.js
│── README.md

bash
Copy code

## ⚙️ Cài đặt & chạy dự án

### 1. Clone project
```bash
git clone https://github.com/your-username/todo-frontend.git
cd todo-frontend
2. Cài dependencies
bash
Copy code
npm install
3. Cấu hình biến môi trường
Tạo file .env trong thư mục gốc:

bash
Copy code
VITE_API_URL=http://localhost:5000
4. Chạy dev server
bash
Copy code
npm run dev
Mở trình duyệt tại: http://localhost:5173

🔌 API backend
Ứng dụng frontend này gọi đến API:

bash
Copy code
GET    /api/todos        # Lấy danh sách công việc
POST   /api/todos        # Thêm công việc mới
PATCH  /api/todos/:id    # Toggle hoàn thành
DELETE /api/todos/:id    # Xóa công việc
Ví dụ endpoint được hiển thị trong UI:

bash
Copy code
API: http://localhost:5000/api/todos
🖼️ Demo giao diện
Trang chính: danh sách công việc

Input thêm công việc mới

Trạng thái tải và thông báo lỗi

📜 License
MIT License © 2025
