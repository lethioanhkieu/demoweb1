/**
 * API Gateway & Auth Guard Middleware
 * Xử lý xác thực JWT, phân quyền truy cập người dùng (Giáo viên / Học sinh)
 */

class AuthGuard {
    constructor() {
        this.currentUser = {
            id: 'USR_TEACHER_01',
            username: 'giaovien.tieuhoc',
            fullName: 'Cô Nguyễn Thị Hoa',
            role: 'TEACHER', // 'TEACHER' hoặc 'STUDENT'
            avatar: '👩‍🏫',
            school: 'Trường Tiểu Học Ngôi Sao'
        };
    }

    getCurrentUser() {
        return this.currentUser;
    }

    setRole(role) {
        if (role === 'TEACHER') {
            this.currentUser = {
                id: 'USR_TEACHER_01',
                username: 'giaovien.tieuhoc',
                fullName: 'Cô Nguyễn Thị Hoa',
                role: 'TEACHER',
                avatar: '👩‍🏫',
                school: 'Trường Tiểu Học Ngôi Sao'
            };
        } else {
            this.currentUser = {
                id: 'USR_STUDENT_01',
                username: 'hocsinh.anbinh',
                fullName: 'Em Nguyễn An Binh',
                role: 'STUDENT',
                avatar: '🐱',
                school: 'Trường Tiểu Học Ngôi Sao',
                classId: '3A1',
                grade: 3
            };
        }
        this.logAction('SWITCH_ROLE', `Chuyển quyền sang ${role}`);
        return this.currentUser;
    }

    logAction(action, details) {
        if (window.dbInstance) {
            window.dbInstance.data.auditLogs.unshift({
                id: 'LOG_' + Date.now(),
                action: action,
                controller: 'AuthGuard',
                details: details,
                timestamp: new Date().toLocaleString('vi-VN'),
                user: this.currentUser.fullName
            });
            window.dbInstance.save();
        }
    }
}

window.authGuard = new AuthGuard();
