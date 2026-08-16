# React Hooks Exercises (12, 14, 15)

Ứng dụng React (Vite) thực hành 3 bài tập về React Hooks, dựa trên 3 file đề bài đã upload:

- **Exercise 12 — useState**: Counter, Controlled Input Field, Toggle Visibility, Todo List, Color Switcher, Search Filter, Drag & Drop List.
- **Exercise 14 — useContext**: Theme Switcher (light/dark) và ứng dụng Cart (giỏ hàng) với DishesList + Cart chia sẻ state qua CartContext, cập nhật số lượng/tổng tiền real-time.
- **Exercise 15 — useReducer**: Counter dùng useReducer, và Question Bank (trắc nghiệm nhiều câu hỏi) quản lý state bằng reducer với các action `SELECT_OPTION`, `NEXT_QUESTION`, `RESTART_QUIZ`.

## Cấu trúc thư mục

```
src/
  App.jsx, Home.jsx        # Layout + trang chủ điều hướng
  exercise12/               # 7 component bài useState
  exercise14/               # ThemeContext, CartContext, DishesList, Cart
  exercise15/               # ReducerCounter, QuestionBank
  data/dishes.json          # Dữ liệu món ăn cho bài Cart
```

## Chạy thử ở local

```bash
npm install
npm run dev
```

Mở trình duyệt tại địa chỉ hiện trong terminal (mặc định `http://localhost:5173`).

## Build production

```bash
npm run build
npm run preview
```
