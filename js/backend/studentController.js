/**
 * Student Management Controller
 * Quản lý danh sách học sinh Khối 3, Khối 4, Khối 5 & bảng điểm môn học
 */

class StudentController {
    constructor(db) {
        this.db = db;
    }

    // Lấy danh sách học sinh theo Khối, Lớp hoặc Từ khóa tìm kiếm
    getStudents({ grade = 'ALL', classId = 'ALL', search = '' } = {}) {
        let students = this.db.data.students;

        if (grade !== 'ALL') {
            students = students.filter(s => s.grade == grade);
        }

        if (classId !== 'ALL') {
            students = students.filter(s => s.classId === classId);
        }

        if (search.trim() !== '') {
            const query = search.toLowerCase().trim();
            students = students.filter(s => 
                s.name.toLowerCase().includes(query) || 
                s.code.toLowerCase().includes(query) ||
                s.classId.toLowerCase().includes(query)
            );
        }

        return students;
    }

    // Lấy danh sách Lớp học theo Khối
    getClasses(grade = 'ALL') {
        let classes = this.db.data.classes;
        if (grade !== 'ALL') {
            classes = classes.filter(c => c.grade == grade);
        }
        return classes;
    }

    // Thêm mới Học sinh
    addStudent(data) {
        const newStudent = {
            id: 'HS' + Date.now().toString().slice(-5),
            code: 'HS2026-' + Math.floor(100 + Math.random() * 900),
            name: data.name,
            gender: data.gender || 'Nam',
            grade: parseInt(data.grade),
            classId: data.classId,
            dob: data.dob || '2017-01-01',
            scoreTin: parseFloat(data.scoreTin || 8.0),
            scoreCN: parseFloat(data.scoreCN || 8.0),
            status: data.scoreTin >= 9 ? 'Xuất sắc' : (data.scoreTin >= 8 ? 'Tốt' : 'Đạt'),
            avatar: data.avatar || '⭐'
        };

        this.db.data.students.unshift(newStudent);
        this.db.save();

        if (window.authGuard) {
            window.authGuard.logAction('ADD_STUDENT', `Thêm mới học sinh ${newStudent.name} (${newStudent.code}) Lớp ${newStudent.classId}`);
        }

        return { success: true, student: newStudent, message: 'Thêm học sinh thành công!' };
    }

    // Cập nhật thông tin Học sinh
    updateStudent(id, data) {
        const index = this.db.data.students.findIndex(s => s.id === id);
        if (index === -1) return { success: false, message: 'Không tìm thấy học sinh' };

        const current = this.db.data.students[index];
        const updated = {
            ...current,
            name: data.name || current.name,
            gender: data.gender || current.gender,
            grade: parseInt(data.grade || current.grade),
            classId: data.classId || current.classId,
            scoreTin: parseFloat(data.scoreTin !== undefined ? data.scoreTin : current.scoreTin),
            scoreCN: parseFloat(data.scoreCN !== undefined ? data.scoreCN : current.scoreCN),
            avatar: data.avatar || current.avatar
        };

        updated.status = updated.scoreTin >= 9 ? 'Xuất sắc' : (updated.scoreTin >= 8 ? 'Tốt' : 'Đạt');
        this.db.data.students[index] = updated;
        this.db.save();

        if (window.authGuard) {
            window.authGuard.logAction('UPDATE_STUDENT', `Cập nhật điểm & thông tin học sinh ${updated.name}`);
        }

        return { success: true, student: updated, message: 'Cập nhật thông tin thành công!' };
    }

    // Xóa học sinh
    deleteStudent(id) {
        const index = this.db.data.students.findIndex(s => s.id === id);
        if (index === -1) return { success: false, message: 'Không tìm thấy học sinh' };

        const removed = this.db.data.students.splice(index, 1)[0];
        this.db.save();

        if (window.authGuard) {
            window.authGuard.logAction('DELETE_STUDENT', `Xóa học sinh ${removed.name} khỏi hệ thống`);
        }

        return { success: true, message: `Đã xóa học sinh ${removed.name}` };
    }

    // Tổng hợp số liệu thống kê
    getMetrics() {
        const students = this.db.data.students;
        const total = students.length;
        const grade3Count = students.filter(s => s.grade == 3).length;
        const grade4Count = students.filter(s => s.grade == 4).length;
        const grade5Count = students.filter(s => s.grade == 5).length;

        const avgTin = (students.reduce((acc, s) => acc + s.scoreTin, 0) / (total || 1)).toFixed(1);
        const avgCN = (students.reduce((acc, s) => acc + s.scoreCN, 0) / (total || 1)).toFixed(1);

        const excellentCount = students.filter(s => s.scoreTin >= 9.0).length;

        return {
            total,
            grade3Count,
            grade4Count,
            grade5Count,
            avgTin,
            avgCN,
            excellentCount
        };
    }
}

window.studentController = new StudentController(window.dbInstance);
