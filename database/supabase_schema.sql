-- ============================================================
-- SUPABASE POSTGRESQL DATABASE SCHEMA & SEED DATA
-- Dự án: Website Quản lý Môn Tin học & Công nghệ Cấp Tiểu học
-- Hướng dẫn: Copy toàn bộ nội dung file này và dán vào Supabase SQL Editor -> Run
-- ============================================================

-- 1. BẢNG MÔN HỌC (SUBJECTS)
CREATE TABLE IF NOT EXISTS subjects (
    subject_id VARCHAR(20) PRIMARY KEY,
    subject_code VARCHAR(20) NOT NULL UNIQUE,
    subject_name VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(50)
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
    score_tin DECIMAL(4, 2) DEFAULT 8.0,
    score_cn DECIMAL(4, 2) DEFAULT 8.0,
    status VARCHAR(20) DEFAULT 'Tốt',
    avatar VARCHAR(50) DEFAULT '🐱',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. BẢNG BÀI HỌC VÀ CHƯƠNG TRÌNH (CURRICULUM_LESSONS)
CREATE TABLE IF NOT EXISTS curriculum_lessons (
    lesson_id VARCHAR(50) PRIMARY KEY,
    subject_id VARCHAR(20) REFERENCES subjects(subject_id),
    grade_level INT NOT NULL CHECK (grade_level IN (3, 4, 5)),
    unit_title VARCHAR(150) NOT NULL,
    lesson_name VARCHAR(200) NOT NULL,
    duration_mins INT DEFAULT 35,
    content_summary TEXT,
    icon VARCHAR(50) DEFAULT '💻'
);

-- 5. BẢNG KẾ HOẠCH BÀI DẠY (LESSON_PLANS - File Word / PowerPoint)
CREATE TABLE IF NOT EXISTS lesson_plans (
    plan_id VARCHAR(50) PRIMARY KEY,
    lesson_id VARCHAR(50) REFERENCES curriculum_lessons(lesson_id),
    title VARCHAR(200) NOT NULL,
    subject_id VARCHAR(20) REFERENCES subjects(subject_id),
    grade_level INT NOT NULL CHECK (grade_level IN (3, 4, 5)),
    file_type VARCHAR(10) NOT NULL CHECK (file_type IN ('DOCX', 'PPTX')),
    file_name VARCHAR(255) NOT NULL,
    file_size VARCHAR(20),
    author VARCHAR(100),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    content TEXT
);

-- 6. BẢNG NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM (QUESTION_BANK)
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

-- 7. BẢNG KẾT QUẢ KIỂM TRA (EXAM_RESULTS)
CREATE TABLE IF NOT EXISTS exam_results (
    result_id VARCHAR(50) PRIMARY KEY,
    student_id VARCHAR(50) REFERENCES students(student_id),
    student_name VARCHAR(100) NOT NULL,
    subject_id VARCHAR(20) REFERENCES subjects(subject_id),
    grade_level INT NOT NULL,
    score DECIMAL(4, 2) NOT NULL,
    total_questions INT NOT NULL,
    time_spent_secs INT NOT NULL,
    completed_at TIMESTAMPTZ DEFAULT NOW(),
    badge_earned VARCHAR(100)
);

-- 8. BẢNG NHẬT KÝ HỆ THỐNG (AUDIT_LOGS)
CREATE TABLE IF NOT EXISTS audit_logs (
    log_id VARCHAR(50) PRIMARY KEY,
    action VARCHAR(100) NOT NULL,
    controller VARCHAR(50) NOT NULL,
    details TEXT,
    user_name VARCHAR(100),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- BẬT CẤU HÌNH BẢO MẬT ROW LEVEL SECURITY (RLS) CHO SUPABASE
-- ============================================================
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE curriculum_lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE lesson_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE question_bank ENABLE ROW LEVEL SECURITY;
ALTER TABLE exam_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Tạo Policy cho phép Đọc & Ghi tự do cho Public Anon API
CREATE POLICY "Public Read Subjects" ON subjects FOR SELECT USING (true);
CREATE POLICY "Public Read Classes" ON classes FOR SELECT USING (true);

CREATE POLICY "Public ALL Students" ON students FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public ALL Lessons" ON curriculum_lessons FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public ALL LessonPlans" ON lesson_plans FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public ALL Questions" ON question_bank FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public ALL ExamResults" ON exam_results FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public ALL AuditLogs" ON audit_logs FOR ALL USING (true) WITH CHECK (true);

-- ============================================================
-- DỮ LIỆU MẪU BAN ĐẦU (SEED DATA INITIALIZATION)
-- ============================================================

-- Môn học
INSERT INTO subjects (subject_id, subject_code, subject_name, description, icon) VALUES 
('SUB_TINHOC', 'TINHOC', 'Môn Tin học', 'Học làm quen máy tính, soạn thảo, vẽ và tư duy lập trình', 'fa-desktop'),
('SUB_CONGNGHE', 'CONGNGHE', 'Môn Công nghệ', 'Học mô hình kỹ thuật, an toàn điện và đời sống công nghệ', 'fa-cogs')
ON CONFLICT (subject_id) DO NOTHING;

-- Lớp học
INSERT INTO classes (class_id, class_name, grade_level, school_year, teacher_in_charge) VALUES
('3A1', 'Lớp 3A1', 3, '2025-2026', 'Cô Nguyễn Thị Hoa'),
('3A2', 'Lớp 3A2', 3, '2025-2026', 'Thầy Trần Văn Minh'),
('4A1', 'Lớp 4A1', 4, '2025-2026', 'Cô Phạm Mai Anh'),
('4A2', 'Lớp 4A2', 4, '2025-2026', 'Thầy Lê Hoàng Nam'),
('5A1', 'Lớp 5A1', 5, '2025-2026', 'Cô Vũ Bích Ngọc'),
('5A2', 'Lớp 5A2', 5, '2025-2026', 'Thầy Đỗ Minh Khoa')
ON CONFLICT (class_id) DO NOTHING;

-- Học sinh Khối 3, 4, 5
INSERT INTO students (student_id, student_code, full_name, gender, grade_level, class_id, birth_date, score_tin, score_cn, status, avatar) VALUES
('HS301', 'HS2026-301', 'Nguyễn An Binh', 'Nam', 3, '3A1', '2017-03-15', 9.5, 9.0, 'Xuất sắc', '🐱'),
('HS302', 'HS2026-302', 'Trần Bảo Ngọc', 'Nữ', 3, '3A1', '2017-06-20', 8.5, 9.5, 'Tốt', '🐰'),
('HS303', 'HS2026-303', 'Lê Minh Cường', 'Nam', 3, '3A2', '2017-11-05', 9.0, 8.0, 'Tốt', '🦁'),
('HS304', 'HS2026-304', 'Phạm Thu Thảo', 'Nữ', 3, '3A2', '2017-01-12', 10.0, 10.0, 'Xuất sắc', '🦄'),
('HS401', 'HS2026-401', 'Vũ Đức Anh', 'Nam', 4, '4A1', '2016-04-18', 9.0, 8.5, 'Tốt', '🐯'),
('HS402', 'HS2026-402', 'Hoàng Phương Anh', 'Nữ', 4, '4A1', '2016-09-22', 9.8, 9.5, 'Xuất sắc', '🦊'),
('HS501', 'HS2026-501', 'Nông Văn Thắng', 'Nam', 5, '5A1', '2015-05-10', 10.0, 9.5, 'Xuất sắc', '🐉'),
('HS502', 'HS2026-502', 'Lý Thanh Hà', 'Nữ', 5, '5A1', '2015-07-25', 9.2, 8.8, 'Tốt', '🦉')
ON CONFLICT (student_id) DO NOTHING;

-- Bài học chương trình
INSERT INTO curriculum_lessons (lesson_id, subject_id, grade_level, unit_title, lesson_name, duration_mins, content_summary, icon) VALUES
('TH3-01', 'SUB_TINHOC', 3, 'Chủ đề A: Máy tính và em', 'Bài 1: Thông tin và quyết định', 35, 'Học sinh nhận biết thông tin qua hình ảnh, âm thanh và đưa ra quyết định phù hợp.', '💻'),
('TH3-02', 'SUB_TINHOC', 3, 'Chủ đề A: Máy tính và em', 'Bài 2: Thành phần của máy tính', 35, 'Nhận biết 4 bộ phận chính: Màn hình, Thân máy, Bàn phím và Chuột.', '🖥️'),
('TH3-03', 'SUB_TINHOC', 3, 'Chủ đề C: Tổ chức lưu trữ', 'Bài 3: Tập gõ bàn phím hàng phím cơ sở', 35, 'Đặt 8 ngón tay trên hàng phím cơ sở (A, S, D, F và J, K, L, ;).', '⌨️'),
('CN3-01', 'SUB_CONGNGHE', 3, 'Chủ đề 1: Công nghệ và đời sống', 'Bài 1: Tự nhiên và công nghệ', 35, 'Phân biệt sản phẩm tự nhiên và sản phẩm công nghệ.', '🌳'),
('CN3-02', 'SUB_CONGNGHE', 3, 'Chủ đề 1: Công nghệ và đời sống', 'Bài 2: Sử dụng dụng cụ học tập an toàn', 35, 'Cách cầm kéo, thước kẻ, bút chì an toàn.', '✂️'),
('TH4-01', 'SUB_TINHOC', 4, 'Chủ đề D: Đạo đức & Pháp luật', 'Bài 1: Bản quyền phần mềm và an toàn Internet', 35, 'Tôn trọng bản quyền tác giả và an toàn thông tin.', '🛡️'),
('TH4-02', 'SUB_TINHOC', 4, 'Chủ đề E: Soạn thảo văn bản', 'Bài 2: Định dạng đoạn văn bản trong MS Word', 35, 'Căn lề, phông chữ và kiểu chữ Đậm, Nghiêng, Gạch chân.', '📄'),
('CN4-01', 'SUB_CONGNGHE', 4, 'Chủ đề 1: Lắp ghép mô hình', 'Bài 1: Lắp ghép mô hình bập bênh', 35, 'Sử dụng bộ lắp ghép kĩ thuật để lắp khung và trục quay.', '🧩'),
('TH5-01', 'SUB_TINHOC', 5, 'Chủ đề F: Giải quyết vấn đề', 'Bài 1: Làm quen lập trình khối Scratch Jr', 35, 'Kéo thả các khối lệnh di chuyển và phát âm thanh.', '🐱'),
('CN5-01', 'SUB_CONGNGHE', 5, 'Chủ đề 1: Kỹ thuật điện', 'Bài 1: An toàn khi sử dụng điện gia đình', 35, 'Nhận biết biển cảnh báo nguy hiểm điện và quy tắc an toàn.', '⚡')
ON CONFLICT (lesson_id) DO NOTHING;

-- Ngân hàng câu hỏi
INSERT INTO question_bank (question_id, subject_id, grade_level, question_text, option_a, option_b, option_c, option_d, correct_option, explanation) VALUES
('Q-TH3-01', 'SUB_TINHOC', 3, 'Bộ phận nào của máy tính giúp em đưa thông tin vào qua việc bấm chữ và số?', 'Màn hình', 'Bàn phím', 'Thân máy', 'Loa máy tính', 'B', 'Bàn phím chứa các phím chữ và số giúp em nhập thông tin vào máy tính.'),
('Q-TH3-02', 'SUB_TINHOC', 3, 'Hai phím có gờ trên hàng phím cơ sở là hai phím nào?', 'Phím A và Phím L', 'Phím F và Phím J', 'Phím G và Phím H', 'Phím Space và Phím Enter', 'B', 'Phím F và Phím J có gờ nhỏ giúp hai ngón trỏ đặt đúng vị trí xuất phát.'),
('Q-CN3-01', 'SUB_CONGNGHE', 3, 'Đâu là sản phẩm công nghệ trong các đối tượng sau?', 'Cây bàng trong sân trường', 'Chiếc quạt máy điện', 'Dòng sông quê hương', 'Hòn đá ngoài tự nhiên', 'B', 'Chiếc quạt máy do con người chế tạo ra nên là sản phẩm công nghệ.'),
('Q-TH4-01', 'SUB_TINHOC', 4, 'Để in đậm đoạn văn bản đã chọn trong MS Word, em sử dụng tổ hợp phím nào?', 'Ctrl + B', 'Ctrl + I', 'Ctrl + U', 'Ctrl + S', 'A', 'Ctrl + B (Bold) dùng để bật/tắt chế độ chữ in đậm.'),
('Q-TH5-01', 'SUB_TINHOC', 5, 'Trong Scratch, nhân vật mặc định xuất hiện trên sân khấu là nhân vật nào?', 'Chú Chó', 'Chú Mèo', 'Chú Chim', 'Robot', 'B', 'Nhân vật chú mèo Scratch là biểu tượng mặc định của phần mềm.')
ON CONFLICT (question_id) DO NOTHING;

-- Kế hoạch bài dạy (File Word / PowerPoint)
INSERT INTO lesson_plans (plan_id, lesson_id, title, subject_id, grade_level, file_type, file_name, file_size, author, content) VALUES
('LP-TH3-01', 'TH3-02', 'Giáo án PowerPoint: Thành phần của máy tính (Khối 3)', 'SUB_TINHOC', 3, 'PPTX', 'GiaoAn_Tin3_ThanhPhanMayTinh.pptx', '4.2 MB', 'Cô Nguyễn Thị Hoa', 'Bài trình chiếu PowerPoint gồm 15 slide sinh động giới thiệu Màn hình, Thân máy, Bàn phím và Chuột.'),
('LP-TH3-02', 'TH3-03', 'Giáo án Word: Tập gõ bàn phím hàng phím cơ sở (Khối 3)', 'SUB_TINHOC', 3, 'DOCX', 'GiaoAn_Tin3_TapGoBanPhim.docx', '1.8 MB', 'Cô Nguyễn Thị Hoa', 'Kế hoạch bài dạy chi tiết Word theo mẫu 2345: Yêu cầu cần đạt, Tiến trình bài dạy với 4 hoạt động.'),
('LP-CN3-01', 'CN3-03', 'Giáo án PowerPoint: Gấp hình con vật bằng giấy (Khối 3)', 'SUB_CONGNGHE', 3, 'PPTX', 'GiaoAn_CN3_GapGiayConVat.pptx', '5.6 MB', 'Thầy Trần Văn Minh', 'Slide hướng dẫn từng bước gấp nếp chuẩn xác.'),
('LP-TH4-01', 'TH4-02', 'Giáo án Word: Định dạng đoạn văn bản MS Word (Khối 4)', 'SUB_TINHOC', 4, 'DOCX', 'GiaoAn_Tin4_SoanThaoVanBan.docx', '2.1 MB', 'Cô Phạm Mai Anh', 'Kế hoạch bài dạy 35 phút có bài thực hành định dạng bài thơ.')
ON CONFLICT (plan_id) DO NOTHING;
