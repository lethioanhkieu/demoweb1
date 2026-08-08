/**
 * Curriculum & Content Controller
 * Quản lý chương trình học, bài giảng Tin học và Công nghệ theo khối 3, 4, 5
 */

class CurriculumController {
    constructor(db) {
        this.db = db;
    }

    // Lấy bài học theo môn và khối
    getLessons({ subject = 'ALL', grade = 'ALL', search = '' } = {}) {
        let lessons = this.db.data.lessons;

        if (subject !== 'ALL') {
            lessons = lessons.filter(l => l.subject === subject);
        }

        if (grade !== 'ALL') {
            lessons = lessons.filter(l => l.grade == grade);
        }

        if (search.trim() !== '') {
            const q = search.toLowerCase().trim();
            lessons = lessons.filter(l => 
                l.title.toLowerCase().includes(q) || 
                l.unit.toLowerCase().includes(q) ||
                l.summary.toLowerCase().includes(q)
            );
        }

        return lessons;
    }

    // Thêm mới bài học
    addLesson(data) {
        const newLesson = {
            id: (data.subject === 'TINHOC' ? 'TH' : 'CN') + data.grade + '-' + (Date.now().toString().slice(-2)),
            subject: data.subject,
            grade: parseInt(data.grade),
            unit: data.unit || 'Chủ đề nâng cao',
            title: data.title,
            duration: parseInt(data.duration || 35),
            summary: data.summary,
            icon: data.icon || (data.subject === 'TINHOC' ? '💻' : '🛠️')
        };

        this.db.data.lessons.push(newLesson);
        this.db.save();

        if (window.authGuard) {
            window.authGuard.logAction('ADD_LESSON', `Tạo bài học mới: ${newLesson.title} (${newLesson.subject} Khối ${newLesson.grade})`);
        }

        return { success: true, lesson: newLesson, message: 'Đã thêm bài học mới vào chương trình!' };
    }

    // Xóa bài học
    deleteLesson(id) {
        const idx = this.db.data.lessons.findIndex(l => l.id === id);
        if (idx === -1) return { success: false, message: 'Không tìm thấy bài học' };

        const removed = this.db.data.lessons.splice(idx, 1)[0];
        this.db.save();

        if (window.authGuard) {
            window.authGuard.logAction('DELETE_LESSON', `Xóa bài học ${removed.title}`);
        }

        return { success: true, message: `Đã xóa bài học ${removed.title}` };
    }
}

window.curriculumController = new CurriculumController(window.dbInstance);
