/**
 * API Gateway & Auth Guard Middleware
 * Xử lý Đăng ký, Đăng nhập bằng Username & Mật khẩu đồng bộ Supabase DB
 */

class AuthGuard {
    constructor() {
        this.STORAGE_SESSION_KEY = 'PRIMARY_SCHOOL_AUTH_SESSION_V1';
        this.currentUser = null;
        this.initSession();
    }

    initSession() {
        const saved = localStorage.getItem(this.STORAGE_SESSION_KEY);
        if (saved) {
            try {
                this.currentUser = JSON.parse(saved);
            } catch (e) {
                this.currentUser = this.getDefaultTeacher();
            }
        } else {
            this.currentUser = this.getDefaultTeacher();
        }
    }

    getDefaultTeacher() {
        return {
            id: 'USR_001',
            username: 'giaovien',
            fullName: 'Cô Nguyễn Thị Hoa',
            role: 'TEACHER',
            avatar: '👩‍🏫',
            school: 'Trường Tiểu Học Ngôi Sao'
        };
    }

    getCurrentUser() {
        return this.currentUser;
    }

    // ĐĂNG NHẬP (Username & Mật khẩu)
    async login({ username, password }) {
        if (!username || !password) {
            return { success: false, message: 'Vui lòng nhập đầy đủ Username và Mật khẩu!' };
        }

        const uName = username.trim().toLowerCase();

        // 1. Thử xác thực từ Supabase Cloud PostgreSQL
        if (window.supabaseManager && window.supabaseManager.client) {
            try {
                const { data, error } = await window.supabaseManager.client
                    .from('users')
                    .select('*')
                    .eq('username', uName)
                    .single();

                if (data) {
                    if (data.password_hash === password.trim()) {
                        this.currentUser = {
                            id: data.user_id,
                            username: data.username,
                            fullName: data.full_name,
                            role: data.role,
                            avatar: data.avatar || (data.role === 'TEACHER' ? '👩‍🏫' : '🐱'),
                            school: 'Trường Tiểu Học Ngôi Sao'
                        };
                        this.saveSession();
                        this.logAction('USER_LOGIN_SUPABASE', `Đăng nhập thành công tài khoản Supabase: ${data.username}`);
                        return { success: true, user: this.currentUser, message: 'Đăng nhập thành công qua Supabase!' };
                    } else {
                        return { success: false, message: 'Mật khẩu không chính xác!' };
                    }
                }
            } catch (e) {
                console.warn("Chưa tìm thấy user trên Supabase, thử fallback local...", e);
            }
        }

        // 2. Fallback Tài khoản mặc định hệ thống
        if (uName === 'giaovien' && password === '123456') {
            this.currentUser = this.getDefaultTeacher();
            this.saveSession();
            return { success: true, user: this.currentUser, message: 'Đăng nhập Giáo Viên thành công!' };
        } else if (uName === 'hocsinh' && password === '123456') {
            this.currentUser = {
                id: 'USR_002',
                username: 'hocsinh',
                fullName: 'Em Nguyễn An Binh',
                role: 'STUDENT',
                avatar: '🐱',
                school: 'Trường Tiểu Học Ngôi Sao'
            };
            this.saveSession();
            return { success: true, user: this.currentUser, message: 'Đăng nhập Học Sinh thành công!' };
        }

        return { success: false, message: 'Tài khoản không tồn tại hoặc sai mật khẩu!' };
    }

    // ĐĂNG KÝ TÀI KHOẢN MỚI
    async register({ username, password, fullName, role = 'STUDENT', avatar = '🐱' }) {
        if (!username || !password || !fullName) {
            return { success: false, message: 'Vui lòng nhập đủ thông tin Đăng ký!' };
        }

        const uName = username.trim().toLowerCase();
        const userId = 'USR_' + Date.now().toString().slice(-6);

        const newUserPayload = {
            user_id: userId,
            username: uName,
            password_hash: password.trim(),
            full_name: fullName.trim(),
            role: role,
            avatar: avatar
        };

        // 1. Lưu vào Supabase Cloud DB
        if (window.supabaseManager && window.supabaseManager.client) {
            try {
                // Kiểm tra username đã tồn tại chưa
                const { data: existing } = await window.supabaseManager.client
                    .from('users')
                    .select('user_id')
                    .eq('username', uName)
                    .maybeSingle();

                if (existing) {
                    return { success: false, message: 'Tên đăng nhập (Username) này đã được sử dụng!' };
                }

                const { error } = await window.supabaseManager.client
                    .from('users')
                    .insert([newUserPayload]);

                if (error) throw error;

                this.logAction('USER_REGISTER_SUPABASE', `Đăng ký tài khoản Supabase mới: ${uName} (${fullName})`);
            } catch (e) {
                console.error("Lỗi đăng ký Supabase:", e);
                return { success: false, message: 'Lỗi đăng ký Supabase: ' + e.message };
            }
        }

        // Tự động đăng nhập người dùng vừa tạo
        this.currentUser = {
            id: userId,
            username: uName,
            fullName: fullName.trim(),
            role: role,
            avatar: avatar,
            school: 'Trường Tiểu Học Ngôi Sao'
        };
        this.saveSession();

        return { success: true, user: this.currentUser, message: 'Đăng ký tài khoản thành công!' };
    }

    // ĐĂNG XUẤT
    logout() {
        this.logAction('USER_LOGOUT', `Đăng xuất tài khoản ${this.currentUser ? this.currentUser.username : ''}`);
        localStorage.removeItem(this.STORAGE_SESSION_KEY);
        this.currentUser = null;
    }

    saveSession() {
        localStorage.setItem(this.STORAGE_SESSION_KEY, JSON.stringify(this.currentUser));
    }

    logAction(action, details) {
        if (window.dbInstance) {
            window.dbInstance.data.auditLogs.unshift({
                id: 'LOG_' + Date.now(),
                action: action,
                controller: 'AuthGuard',
                details: details,
                timestamp: new Date().toLocaleString('vi-VN'),
                user: this.currentUser ? this.currentUser.fullName : 'Khách'
            });
            window.dbInstance.save();
        }
    }
}

window.authGuard = new AuthGuard();
