/**
 * Lesson Plan & Storage Controller
 * Quản lý & tải về Kế hoạch bài dạy (File Word .docx, PowerPoint .pptx)
 */

class LessonPlanController {
    constructor(db) {
        this.db = db;
    }

    // Lấy danh sách Kế hoạch bài dạy
    getLessonPlans({ subject = 'ALL', grade = 'ALL', fileType = 'ALL', search = '' } = {}) {
        let plans = this.db.data.lessonPlans;

        if (subject !== 'ALL') {
            plans = plans.filter(p => p.subject === subject);
        }

        if (grade !== 'ALL') {
            plans = plans.filter(p => p.grade == grade);
        }

        if (fileType !== 'ALL') {
            plans = plans.filter(p => p.fileType === fileType);
        }

        if (search.trim() !== '') {
            const q = search.toLowerCase().trim();
            plans = plans.filter(p => 
                p.title.toLowerCase().includes(q) || 
                p.fileName.toLowerCase().includes(q) ||
                p.author.toLowerCase().includes(q)
            );
        }

        return plans;
    }

    // Thêm giáo án mới
    addLessonPlan(data) {
        const newPlan = {
            id: 'LP-' + (data.subject === 'TINHOC' ? 'TH' : 'CN') + data.grade + '-' + Date.now().toString().slice(-4),
            lessonId: data.lessonId || 'LESSON_DEFAULT',
            title: data.title,
            subject: data.subject,
            grade: parseInt(data.grade),
            fileType: data.fileType, // 'DOCX' hoặc 'PPTX'
            fileName: data.fileName || (`GiaoAn_${data.subject}_Khoi${data.grade}_${Date.now().toString().slice(-4)}.${data.fileType.toLowerCase()}`),
            fileSize: (Math.random() * 4 + 1).toFixed(1) + ' MB',
            author: data.author || (window.authGuard ? window.authGuard.getCurrentUser().fullName : 'Giáo viên'),
            createdAt: new Date().toISOString().split('T')[0],
            content: data.content || 'Kế hoạch bài dạy theo mẫu chuẩn Công văn 2345/BGDĐT cấp Tiểu học.'
        };

        this.db.data.lessonPlans.unshift(newPlan);
        this.db.save();

        if (window.authGuard) {
            window.authGuard.logAction('UPLOAD_LESSON_PLAN', `Tải lên Kế hoạch bài dạy: ${newPlan.title} (${newPlan.fileType})`);
        }

        return { success: true, plan: newPlan, message: 'Đã tải lên Kế hoạch bài dạy thành công!' };
    }

    // Xóa giáo án
    deleteLessonPlan(id) {
        const idx = this.db.data.lessonPlans.findIndex(p => p.id === id);
        if (idx === -1) return { success: false, message: 'Không tìm thấy Kế hoạch bài dạy' };

        const removed = this.db.data.lessonPlans.splice(idx, 1)[0];
        this.db.save();

        if (window.authGuard) {
            window.authGuard.logAction('DELETE_LESSON_PLAN', `Xóa giáo án ${removed.title}`);
        }

        return { success: true, message: `Đã xóa giáo án ${removed.title}` };
    }

    // Tạo và phát hiệu ứng Tải file thực tế (Trigger file download)
    downloadFile(id) {
        const plan = this.db.data.lessonPlans.find(p => p.id === id);
        if (!plan) return { success: false, message: 'File không tồn tại' };

        // Tạo nội dung tập tin mẫu dưới dạng văn bản có cấu trúc giáo án chuẩn GDPT 2018
        const contentHeader = `========================================================================\n` +
            `TRƯỜNG TIỂU HỌC NGÔI SAO - BỘ MÔN TIN HỌC & CÔNG NGHỆ\n` +
            `KẾ HOẠCH BÀI DẠY (GIÁO ÁN ĐIỆN TỬ TIỂU HỌC)\n` +
            `========================================================================\n\n` +
            `Tên bài dạy: ${plan.title.toUpperCase()}\n` +
            `Môn học: ${plan.subject === 'TINHOC' ? 'TIN HỌC' : 'CÔNG NGHỆ'} - KHỐI ${plan.grade}\n` +
            `Định dạng file: .${plan.fileType.toLowerCase()}\n` +
            `Tác giả: ${plan.author}\n` +
            `Ngày tạo: ${plan.createdAt}\n` +
            `Dung lượng: ${plan.fileSize}\n\n` +
            `------------------------------------------------------------------------\n` +
            `I. YÊU CẦU CẦN ĐẠT:\n` +
            `1. Năng lực tin học / công nghệ: Học sinh hiểu và thực hành thành thạo các thao tác cơ bản.\n` +
            `2. Phẩm chất: Chăm chỉ, trách nhiệm, giữ gìn thiết bị trường học.\n\n` +
            `II. ĐỒ DÙNG DẠY HỌC:\n` +
            `- Giáo viên: Bài giảng PowerPoint, Máy chiếu, Máy tính phòng tin.\n` +
            `- Học sinh: Sách giáo khoa Tin học & Công nghệ Khối ${plan.grade}, vở ghi.\n\n` +
            `III. TIẾN TRÌNH DẠY HỌC (35 PHÚT):\n` +
            `1. Hoạt động 1: Mở đầu / Khởi động (5 phút) - Trò chơi khởi động sinh động.\n` +
            `2. Hoạt động 2: Hình thành kiến thức mới (12 phút) - Hướng dẫn thao tác.\n` +
            `3. Hoạt động 3: Luyện tập / Thực hành (13 phút) - Học sinh làm bài tập trên máy.\n` +
            `4. Hoạt động 4: Vận dụng / Dặn dò (5 phút) - Đánh giá và nhận xét.\n\n` +
            `------------------------------------------------------------------------\n` +
            `Nội dung tóm tắt bài giảng:\n${plan.content}\n` +
            `========================================================================\n`;

        const blob = new Blob([contentHeader], { type: 'text/plain;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = plan.fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        if (window.authGuard) {
            window.authGuard.logAction('DOWNLOAD_FILE', `Tải về file giáo án ${plan.fileName}`);
        }

        return { success: true, message: `Đang tải về file ${plan.fileName}` };
    }
}

window.lessonPlanController = new LessonPlanController(window.dbInstance);
