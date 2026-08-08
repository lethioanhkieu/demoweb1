/**
 * Database Engine - Hybrid LocalStorage & Supabase Cloud PostgreSQL Integration
 */

class PrimarySchoolDB {
    constructor() {
        this.STORAGE_KEY = 'PRIMARY_SCHOOL_EDU_DB_V1';
        this.data = null;
        this.init();
    }

    init() {
        const stored = localStorage.getItem(this.STORAGE_KEY);
        if (stored) {
            try {
                this.data = JSON.parse(stored);
            } catch (e) {
                this.data = this.getSeedData();
                this.save();
            }
        } else {
            this.data = this.getSeedData();
            this.save();
        }
    }

    save() {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.data));
    }

    resetToDefault() {
        this.data = this.getSeedData();
        this.save();
        return this.data;
    }

    // Đẩy toàn bộ dữ liệu mẫu hiện tại lên Supabase Cloud
    async syncToSupabase() {
        if (!window.supabaseManager || !window.supabaseManager.client) {
            return { success: false, message: 'Chưa kết nối tài khoản Supabase' };
        }
        const client = window.supabaseManager.client;

        try {
            // Sync Students
            const studentPayload = this.data.students.map(s => ({
                student_id: s.id,
                student_code: s.code,
                full_name: s.name,
                gender: s.gender,
                grade_level: s.grade,
                class_id: s.classId,
                dob: s.dob,
                score_tin: s.scoreTin,
                score_cn: s.scoreCN,
                status: s.status,
                avatar: s.avatar
            }));
            await client.from('students').upsert(studentPayload);

            // Sync Lesson Plans
            const planPayload = this.data.lessonPlans.map(p => ({
                plan_id: p.id,
                title: p.title,
                subject_id: p.subject === 'TINHOC' ? 'SUB_TINHOC' : 'SUB_CONGNGHE',
                grade_level: p.grade,
                file_type: p.fileType,
                file_name: p.fileName,
                file_size: p.fileSize,
                author: p.author,
                content: p.content
            }));
            await client.from('lesson_plans').upsert(planPayload);

            return { success: true, message: 'Đã đồng bộ thành công dữ liệu lên Supabase Cloud!' };
        } catch (e) {
            return { success: false, message: 'Lỗi đồng bộ Supabase: ' + e.message };
        }
    }

    // Tải dữ liệu từ Supabase về hệ thống
    async fetchFromSupabase() {
        if (!window.supabaseManager || !window.supabaseManager.client) return false;
        const client = window.supabaseManager.client;

        try {
            const { data: dbStudents } = await client.from('students').select('*');
            if (dbStudents && dbStudents.length > 0) {
                this.data.students = dbStudents.map(s => ({
                    id: s.student_id,
                    code: s.student_code,
                    name: s.full_name,
                    gender: s.gender,
                    grade: s.grade_level,
                    classId: s.class_id,
                    dob: s.dob || '2017-01-01',
                    scoreTin: parseFloat(s.score_tin || 8.0),
                    scoreCN: parseFloat(s.score_cn || 8.0),
                    status: s.status || 'Tốt',
                    avatar: s.avatar || '🐱'
                }));
            }

            const { data: dbPlans } = await client.from('lesson_plans').select('*');
            if (dbPlans && dbPlans.length > 0) {
                this.data.lessonPlans = dbPlans.map(p => ({
                    id: p.plan_id,
                    lessonId: p.lesson_id || 'TH3-01',
                    title: p.title,
                    subject: p.subject_id === 'SUB_TINHOC' ? 'TINHOC' : 'CONGNGHE',
                    grade: p.grade_level,
                    fileType: p.file_type,
                    fileName: p.file_name,
                    fileSize: p.file_size || '2.0 MB',
                    author: p.author || 'Giáo viên',
                    createdAt: p.created_at ? p.created_at.split('T')[0] : '2026-02-10',
                    content: p.content
                }));
            }

            this.save();
            return true;
        } catch (e) {
            console.error("Lỗi fetch Supabase:", e);
            return false;
        }
    }

    getSeedData() {
        return {
            classes: [
                { id: '3A1', name: 'Lớp 3A1', grade: 3, teacher: 'Cô Nguyễn Thị Hoa', totalStudents: 32 },
                { id: '3A2', name: 'Lớp 3A2', grade: 3, teacher: 'Thầy Trần Văn Minh', totalStudents: 30 },
                { id: '4A1', name: 'Lớp 4A1', grade: 4, teacher: 'Cô Phạm Mai Anh', totalStudents: 34 },
                { id: '4A2', name: 'Lớp 4A2', grade: 4, teacher: 'Thầy Lê Hoàng Nam', totalStudents: 31 },
                { id: '5A1', name: 'Lớp 5A1', grade: 5, teacher: 'Cô Vũ Bích Ngọc', totalStudents: 35 },
                { id: '5A2', name: 'Lớp 5A2', grade: 5, teacher: 'Thầy Đỗ Minh Khoa', totalStudents: 33 }
            ],
            students: [
                { id: 'HS301', code: 'HS2026-301', name: 'Nguyễn An Binh', gender: 'Nam', grade: 3, classId: '3A1', dob: '2017-03-15', scoreTin: 9.5, scoreCN: 9.0, status: 'Xuất sắc', avatar: '🐱' },
                { id: 'HS302', code: 'HS2026-302', name: 'Trần Bảo Ngọc', gender: 'Nữ', grade: 3, classId: '3A1', dob: '2017-06-20', scoreTin: 8.5, scoreCN: 9.5, status: 'Tốt', avatar: '🐰' },
                { id: 'HS303', code: 'HS2026-303', name: 'Lê Minh Cường', gender: 'Nam', grade: 3, classId: '3A2', dob: '2017-11-05', scoreTin: 9.0, scoreCN: 8.0, status: 'Tốt', avatar: '🦁' },
                { id: 'HS304', code: 'HS2026-304', name: 'Phạm Thu Thảo', gender: 'Nữ', grade: 3, classId: '3A2', dob: '2017-01-12', scoreTin: 10.0, scoreCN: 10.0, status: 'Xuất sắc', avatar: '🦄' },
                { id: 'HS401', code: 'HS2026-401', name: 'Vũ Đức Anh', gender: 'Nam', grade: 4, classId: '4A1', dob: '2016-04-18', scoreTin: 9.0, scoreCN: 8.5, status: 'Tốt', avatar: '🐯' },
                { id: 'HS402', code: 'HS2026-402', name: 'Hoàng Phương Anh', gender: 'Nữ', grade: 4, classId: '4A1', dob: '2016-09-22', scoreTin: 9.8, scoreCN: 9.5, status: 'Xuất sắc', avatar: '🦊' },
                { id: 'HS501', code: 'HS2026-501', name: 'Nông Văn Thắng', gender: 'Nam', grade: 5, classId: '5A1', dob: '2015-05-10', scoreTin: 10.0, scoreCN: 9.5, status: 'Xuất sắc', avatar: '🐉' },
                { id: 'HS502', code: 'HS2026-502', name: 'Lý Thanh Hà', gender: 'Nữ', grade: 5, classId: '5A1', dob: '2015-07-25', scoreTin: 9.2, scoreCN: 8.8, status: 'Tốt', avatar: '🦉' }
            ],
            lessons: [
                { id: 'TH3-01', subject: 'TINHOC', grade: 3, unit: 'Chủ đề A: Máy tính và em', title: 'Bài 1: Thông tin và quyết định', duration: 35, summary: 'Học sinh nhận biết thông tin qua hình ảnh, âm thanh và đưa ra quyết định phù hợp.', icon: '💻' },
                { id: 'TH3-02', subject: 'TINHOC', grade: 3, unit: 'Chủ đề A: Máy tính và em', title: 'Bài 2: Thành phần của máy tính', duration: 35, summary: 'Nhận biết 4 bộ phận chính: Màn hình, Thân máy, Bàn phím và Chuột.', icon: '🖥️' },
                { id: 'TH3-03', subject: 'TINHOC', grade: 3, unit: 'Chủ đề C: Tổ chức lưu trữ', title: 'Bài 3: Tập gõ bàn phím hàng phím cơ sở', duration: 35, summary: 'Đặt 8 ngón tay trên hàng phím cơ sở (A, S, D, F và J, K, L, ;).', icon: '⌨️' },
                { id: 'CN3-01', subject: 'CONGNGHE', grade: 3, unit: 'Chủ đề 1: Công nghệ và đời sống', title: 'Bài 1: Tự nhiên và công nghệ', duration: 35, summary: 'Phân biệt sản phẩm tự nhiên và sản phẩm công nghệ.', icon: '🌳' },
                { id: 'CN3-02', subject: 'CONGNGHE', grade: 3, unit: 'Chủ đề 1: Công nghệ và đời sống', title: 'Bài 2: Sử dụng dụng cụ học tập an toàn', duration: 35, summary: 'Cách cầm kéo, thước kẻ, bút chì an toàn.', icon: '✂️' },
                { id: 'TH4-01', subject: 'TINHOC', grade: 4, unit: 'Chủ đề D: Đạo đức & Pháp luật', title: 'Bài 1: Bản quyền phần mềm và an toàn Internet', duration: 35, summary: 'Tôn trọng bản quyền tác giả và an toàn thông tin.', icon: '🛡️' },
                { id: 'TH4-02', subject: 'TINHOC', grade: 4, unit: 'Chủ đề E: Soạn thảo văn bản', title: 'Bài 2: Định dạng đoạn văn bản trong MS Word', duration: 35, summary: 'Căn lề, phông chữ và kiểu chữ Đậm, Nghiêng, Gạch chân.', icon: '📄' },
                { id: 'CN4-01', subject: 'CONGNGHE', grade: 4, unit: 'Chủ đề 1: Lắp ghép mô hình', title: 'Bài 1: Lắp ghép mô hình bập bênh', duration: 35, summary: 'Sử dụng bộ lắp ghép kĩ thuật để lắp khung và trục quay.', icon: '🧩' },
                { id: 'TH5-01', subject: 'TINHOC', grade: 5, unit: 'Chủ đề F: Giải quyết vấn đề', title: 'Bài 1: Làm quen lập trình khối Scratch Jr', duration: 35, summary: 'Kéo thả các khối lệnh di chuyển và phát âm thanh.', icon: '🐱' },
                { id: 'CN5-01', subject: 'CONGNGHE', grade: 5, unit: 'Chủ đề 1: Kỹ thuật điện', title: 'Bài 1: An toàn khi sử dụng điện gia đình', duration: 35, summary: 'Nhận biết biển cảnh báo nguy hiểm điện và quy tắc an toàn.', icon: '⚡' }
            ],
            lessonPlans: [
                { id: 'LP-TH3-01', lessonId: 'TH3-02', title: 'Giáo án PowerPoint: Thành phần của máy tính (Khối 3)', subject: 'TINHOC', grade: 3, fileType: 'PPTX', fileName: 'GiaoAn_Tin3_ThanhPhanMayTinh.pptx', fileSize: '4.2 MB', author: 'Cô Nguyễn Thị Hoa', createdAt: '2026-02-10', content: 'Bài trình chiếu PowerPoint gồm 15 slide sinh động giới thiệu Màn hình, Thân máy, Bàn phím và Chuột.' },
                { id: 'LP-TH3-02', lessonId: 'TH3-03', title: 'Giáo án Word: Tập gõ bàn phím hàng phím cơ sở (Khối 3)', subject: 'TINHOC', grade: 3, fileType: 'DOCX', fileName: 'GiaoAn_Tin3_TapGoBanPhim.docx', fileSize: '1.8 MB', author: 'Cô Nguyễn Thị Hoa', createdAt: '2026-02-12', content: 'Kế hoạch bài dạy chi tiết Word theo mẫu 2345: Yêu cầu cần đạt, Tiến trình bài dạy với 4 hoạt động.' },
                { id: 'LP-CN3-01', lessonId: 'CN3-03', title: 'Giáo án PowerPoint: Gấp hình con vật bằng giấy (Khối 3)', subject: 'CONGNGHE', grade: 3, fileType: 'PPTX', fileName: 'GiaoAn_CN3_GapGiayConVat.pptx', fileSize: '5.6 MB', author: 'Thầy Trần Văn Minh', createdAt: '2026-02-15', content: 'Slide hướng dẫn từng bước gấp nếp chuẩn xác.' },
                { id: 'LP-TH4-01', lessonId: 'TH4-02', title: 'Giáo án Word: Định dạng đoạn văn bản MS Word (Khối 4)', subject: 'TINHOC', grade: 4, fileType: 'DOCX', fileName: 'GiaoAn_Tin4_SoanThaoVanBan.docx', fileSize: '2.1 MB', author: 'Cô Phạm Mai Anh', createdAt: '2026-03-01', content: 'Kế hoạch bài dạy 35 phút có bài thực hành định dạng bài thơ.' }
            ],
            questions: [
                { id: 'Q-TH3-01', subject: 'TINHOC', grade: 3, question: 'Bộ phận nào của máy tính giúp em đưa thông tin vào qua việc bấm chữ và số?', options: { A: 'Màn hình', B: 'Bàn phím', C: 'Thân máy', D: 'Loa máy tính' }, answer: 'B', explanation: 'Bàn phím chứa các phím chữ và số giúp em nhập thông tin vào máy tính.' },
                { id: 'Q-TH3-02', subject: 'TINHOC', grade: 3, question: 'Hai phím có gờ trên hàng phím cơ sở là hai phím nào?', options: { A: 'Phím A và Phím L', B: 'Phím F và Phím J', C: 'Phím G và Phím H', D: 'Phím Space và Phím Enter' }, answer: 'B', explanation: 'Phím F và Phím J có gờ nhỏ giúp hai ngón trỏ đặt đúng vị trí xuất phát.' },
                { id: 'Q-CN3-01', subject: 'CONGNGHE', grade: 3, question: 'Đâu là sản phẩm công nghệ trong các đối tượng sau?', options: { A: 'Cây bàng trong sân trường', B: 'Chiếc quạt máy điện', C: 'Dòng sông quê hương', D: 'Hòn đá ngoài tự nhiên' }, answer: 'B', explanation: 'Chiếc quạt máy do con người chế tạo ra nên là sản phẩm công nghệ.' },
                { id: 'Q-TH4-01', subject: 'TINHOC', grade: 4, question: 'Để in đậm đoạn văn bản đã chọn trong MS Word, em sử dụng tổ hợp phím nào?', options: { A: 'Ctrl + B', B: 'Ctrl + I', C: 'Ctrl + U', D: 'Ctrl + S' }, answer: 'A', explanation: 'Ctrl + B (Bold) dùng để bật/tắt chế độ chữ in đậm.' },
                { id: 'Q-TH5-01', subject: 'TINHOC', grade: 5, question: 'Trong Scratch, nhân vật mặc định xuất hiện trên sân khấu là nhân vật nào?', options: { A: 'Chú Chó', B: 'Chú Mèo', C: 'Chú Chim', D: 'Robot' }, answer: 'B', explanation: 'Nhân vật chú mèo Scratch là biểu tượng mặc định của phần mềm.' }
            ],
            examResults: [
                { id: 'RES01', studentId: 'HS301', studentName: 'Nguyễn An Binh', grade: 3, subject: 'TINHOC', score: 10, total: 3, timeSecs: 45, date: '2026-03-01', badge: '🏅 Ong Vàng Tin Học' },
                { id: 'RES02', studentId: 'HS304', studentName: 'Phạm Thu Thảo', grade: 3, subject: 'CONGNGHE', score: 10, total: 3, timeSecs: 38, date: '2026-03-02', badge: '⭐ Bàn Tay Vàng Kỹ Thuật' }
            ],
            auditLogs: [
                { id: 'LOG101', action: 'SYSTEM_BOOT', controller: 'APIGateway', details: 'Khởi động hệ thống Quản lý Tin học & Công nghệ Tiểu học', timestamp: '2026-08-08 08:00:00', user: 'Hệ thống' }
            ]
        };
    }
}

window.dbInstance = new PrimarySchoolDB();
