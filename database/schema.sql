-- ============================================================
-- DATABASE SCHEMA: HỆ THỐNG QUẢN LÝ MÔN TIN HỌC & CÔNG NGHỆ TIỂU HỌC
-- Relational Database: PostgreSQL / SQLite Compatible DDL
-- Ngày khởi tạo: 2026-08-08
-- ============================================================

-- 1. BẢNG NGUỜI DÙNG (USERS)
CREATE TABLE IF NOT EXISTS users (
    user_id VARCHAR(50) PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('TEACHER', 'STUDENT', 'ADMIN')),
    avatar VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. BẢNG LỚP HỌC (CLASSES)
CREATE TABLE IF NOT EXISTS classes (
    class_id VARCHAR(20) PRIMARY KEY,
    class_name VARCHAR(50) NOT NULL,
    grade_level INT NOT NULL CHECK (grade_level IN (3, 4, 5)),
    school_year VARCHAR(20) NOT NULL,
    teacher_in_charge VARCHAR(100)
);

-- 3. BẢNG HỌC SINH (STUDENTS)
CREATE TABLE IF NOT EXISTS students (
    student_id VARCHAR(50) PRIMARY KEY,
    student_code VARCHAR(20) NOT NULL UNIQUE,
    full_name VARCHAR(100) NOT NULL,
    gender VARCHAR(10) CHECK (gender IN ('Nam', 'Nữ')),
    birth_date DATE,
    class_id VARCHAR(20) REFERENCES classes(class_id) ON DELETE CASCADE,
    grade_level INT NOT NULL CHECK (grade_level IN (3, 4, 5)),
    status VARCHAR(20) DEFAULT 'Đang học',
    avatar VARCHAR(255)
);

-- 4. BẢNG MÔN HỌC (SUBJECTS)
CREATE TABLE IF NOT EXISTS subjects (
    subject_id VARCHAR(20) PRIMARY KEY,
    subject_code VARCHAR(20) NOT NULL UNIQUE,
    subject_name VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(50)
);

-- 5. BẢNG BÀI HỌC VÀ CHƯƠNG TRÌNH (CURRICULUM_LESSONS)
CREATE TABLE IF NOT EXISTS curriculum_lessons (
    lesson_id VARCHAR(50) PRIMARY KEY,
    subject_id VARCHAR(20) REFERENCES subjects(subject_id),
    grade_level INT NOT NULL CHECK (grade_level IN (3, 4, 5)),
    unit_title VARCHAR(150) NOT NULL,
    lesson_name VARCHAR(200) NOT NULL,
    duration_mins INT DEFAULT 35,
    content_summary TEXT,
    objective TEXT,
    order_index INT DEFAULT 1
);

-- 6. BẢNG KẾ HOẠCH BÀI DẠY (LESSON_PLANS - File Word / PowerPoint)
CREATE TABLE IF NOT EXISTS lesson_plans (
    plan_id VARCHAR(50) PRIMARY KEY,
    lesson_id VARCHAR(50) REFERENCES curriculum_lessons(lesson_id),
    title VARCHAR(200) NOT NULL,
    file_type VARCHAR(10) NOT NULL CHECK (file_type IN ('DOCX', 'PPTX')),
    file_name VARCHAR(255) NOT NULL,
    file_size VARCHAR(20),
    author VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    download_url TEXT
);

-- 7. BẢNG NGÂN HÀNG CÂU HỎI (QUESTION_BANK)
CREATE TABLE IF NOT EXISTS question_bank (
    question_id VARCHAR(50) PRIMARY KEY,
    subject_id VARCHAR(20) REFERENCES subjects(subject_id),
    grade_level INT NOT NULL CHECK (grade_level IN (3, 4, 5)),
    question_text TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    correct_option CHAR(1) NOT NULL CHECK (correct_option IN ('A', 'B', 'C', 'D')),
    explanation TEXT
);

-- 8. BẢNG KẾT QUẢ KIỂM TRA (EXAM_RESULTS)
CREATE TABLE IF NOT EXISTS exam_results (
    result_id VARCHAR(50) PRIMARY KEY,
    student_id VARCHAR(50) REFERENCES students(student_id),
    subject_id VARCHAR(20) REFERENCES subjects(subject_id),
    grade_level INT NOT NULL,
    score DECIMAL(4, 2) NOT NULL,
    total_questions INT NOT NULL,
    time_spent_secs INT NOT NULL,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    badge_earned VARCHAR(50)
);

-- 9. BẢNG NHẬT KÝ HỆ THỐNG (AUDIT_LOGS)
CREATE TABLE IF NOT EXISTS audit_logs (
    log_id VARCHAR(50) PRIMARY KEY,
    action VARCHAR(100) NOT NULL,
    controller VARCHAR(50) NOT NULL,
    details TEXT,
    user_id VARCHAR(50),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- DỮ LIỆU KHỞI TẠO MẪU (SEED DATA INITIALIZATION)
-- ============================================================

INSERT INTO subjects (subject_id, subject_code, subject_name, description, icon) VALUES 
('SUB_TINHOC', 'TINHOC', 'Môn Tin học', 'Học làm quen máy tính, soạn thảo, vẽ và tư duy lập trình', 'fa-desktop'),
('SUB_CONGNGHE', 'CONGNGHE', 'Môn Công nghệ', 'Học mô hình kỹ thuật, an toàn điện và đời sống công nghệ', 'fa-cogs');

INSERT INTO classes (class_id, class_name, grade_level, school_year, teacher_in_charge) VALUES
('CLASS_3A1', 'Lớp 3A1', 3, '2025-2026', 'Cô Nguyễn Thị Hoa'),
('CLASS_3A2', 'Lớp 3A2', 3, '2025-2026', 'Thầy Trần Văn Minh'),
('CLASS_4A1', 'Lớp 4A1', 4, '2025-2026', 'Cô Phạm Mai Anh'),
('CLASS_4A2', 'Lớp 4A2', 4, '2025-2026', 'Thầy Lê Hoàng Nam'),
('CLASS_5A1', 'Lớp 5A1', 5, '2025-2026', 'Cô Vũ Bích Ngọc'),
('CLASS_5A2', 'Lớp 5A2', 5, '2025-2026', 'Thầy Đỗ Minh Khoa');
