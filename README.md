# 💻 Website Quản Lý Môn Tin Học & Công Nghệ Cấp Tiểu Học

Ứng dụng Web quản lý và học tập dành cho giáo viên và học sinh cấp Tiểu học (Khối 3, Khối 4, Khối 5) cho 2 môn **Tin học** và **Công nghệ** theo chương trình GDPT 2018.

🔗 **Link GitHub Repository**: [https://github.com/lethioanhkieu/demoweb1](https://github.com/lethioanhkieu/demoweb1)

---

## 🌟 Tính Năng Nổi Bật

1. **🎨 Giao diện Tiểu học Sinh động**:
   - Banner 3D rực rỡ sắc màu với linh vật máy tính và khối công nghệ.
   - Hỗ trợ chuyển đổi giao diện giữa vai trò **Giáo viên bộ môn** 👩‍🏫 và **Học sinh** 🐱.

2. **👥 Quản Lý Học Sinh (Khối 3, 4, 5)**:
   - Phân loại học sinh theo khối (3, 4, 5) và các lớp (3A1, 3A2, 4A1, 4A2, 5A1, 5A2).
   - Quản lý thông tin, linh vật avatar đại diện, điểm số môn Tin học & Công nghệ, tự động đánh giá xếp loại.

3. **📚 Học Tập (Môn Tin Học & Môn Công Nghệ)**:
   - Danh mục bài học sinh động theo chuẩn GDPT 2018.
   - Góc thực hành tương tác: Luyện gõ phím cơ sở (F & J) trực tiếp trên bàn phím và mô phỏng lắp ghép mô hình kĩ thuật.

4. **🏆 Kiểm Tra, Ôn Tập & Gamification**:
   - Thi trắc nghiệm tương tác có đồng hồ tính giờ.
   - Tự động chấm điểm và trao huy hiệu thưởng (*🏅 Ong Vàng Tin Học*, *⭐ Bàn Tay Vàng Kỹ Thuật*, *🚀 Dũng Sĩ Công Nghệ*).

5. **📁 Kế Hoạch Bài Dạy (File PowerPoint & Word)**:
   - Quản lý kho giáo án file `.pptx` và `.docx`.
   - Cho phép tải về tập tin thực tế trực tiếp trên trình duyệt.

6. **🗄️ Lưu Trữ & Quản Trị CSDL**:
   - DDL Relational Database Schema chuẩn PostgreSQL / SQLite.
   - Xuất file `.sql` sao lưu dữ liệu và nhật ký hệ thống (Audit Logs).

---

## 🚀 Hướng Dẫn Chạy Ứng Dụng

### Cách 1: Chạy qua PowerShell HTTP Server (Khuyên dùng)
```powershell
powershell -ExecutionPolicy Bypass -File server.ps1
```
Sau đó truy cập: **`http://localhost:8000`**

### Cách 2: Mở trực tiếp
Mở file `index.html` trực tiếp trên các trình duyệt web hiện đại (Google Chrome, Microsoft Edge, Firefox, Safari).

---

## 📂 Cấu Trúc Thư Mục Dự Án

```
d:/Thietkeweb2/
├── assets/             # Hình ảnh banner và tài nguyên đồ họa
├── css/                # CSS stylesheet giao diện tiểu học (style.css)
├── database/           # DDL Relational DB Schema (schema.sql)
├── js/
│   ├── backend/        # Controllers (auth, student, curriculum, assessment, lessonPlan)
│   ├── database/       # Database Engine JS & Seed Data (dbEngine.js)
│   └── app.js          # Logic điều phối giao diện Frontend
├── .gitignore          # Cấu hình bỏ qua thư mục rác / tạm
├── index.html          # Trang Web chính
├── server.ps1          # Server HTTP Native bằng PowerShell
└── README.md           # Tài liệu hướng dẫn dự án
```

---

## 🛠️ Công Nghệ Sử Dụng
- **Frontend**: HTML5, Vanilla CSS3 (Glassmorphism & Micro-animations), ES6 JavaScript, FontAwesome 6, Google Fonts (Be Vietnam Pro).
- **Backend Architecture**: Decoupled Controllers Pattern (`StudentController`, `CurriculumController`, `AssessmentController`, `LessonPlanController`, `AuthGuard`).
- **Database Layer**: Relational Database Engine (LocalStorage / IndexedDB Persistence + SQL Schema DDL).
