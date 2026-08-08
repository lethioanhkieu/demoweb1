/**
 * Supabase DB Client Initializer & Configuration Manager
 * Dự án: Website Quản lý Môn Tin học & Công nghệ Cấp Tiểu học
 */

class SupabaseManager {
    constructor() {
        this.STORAGE_URL_KEY = 'SUPABASE_PROJECT_URL';
        this.STORAGE_KEY_KEY = 'SUPABASE_ANON_KEY';
        
        this.url = localStorage.getItem(this.STORAGE_URL_KEY) || '';
        this.anonKey = localStorage.getItem(this.STORAGE_KEY_KEY) || '';
        this.client = null;
        this.isConnected = false;

        this.init();
    }

    init() {
        if (this.url && this.anonKey && window.supabase) {
            try {
                this.client = window.supabase.createClient(this.url, this.anonKey);
                this.isConnected = true;
                console.log("🟢 Kết nối Supabase thành công:", this.url);
            } catch (e) {
                console.error("🔴 Lỗi khởi tạo Supabase Client:", e);
                this.isConnected = false;
            }
        } else {
            this.isConnected = false;
        }
    }

    saveCredentials(url, anonKey) {
        localStorage.setItem(this.STORAGE_URL_KEY, url.trim());
        localStorage.setItem(this.STORAGE_KEY_KEY, anonKey.trim());
        this.url = url.trim();
        this.anonKey = anonKey.trim();
        this.init();
        return this.isConnected;
    }

    clearCredentials() {
        localStorage.removeItem(this.STORAGE_URL_KEY);
        localStorage.removeItem(this.STORAGE_KEY_KEY);
        this.client = null;
        this.isConnected = false;
    }

    async testConnection() {
        if (!this.client) return { success: false, message: 'Chưa nhập URL hoặc Anon Key' };
        try {
            const { data, error } = await this.client.from('students').select('count', { count: 'exact', head: true });
            if (error) throw error;
            return { success: true, message: 'Kết nối Supabase Cloud thành công!' };
        } catch (e) {
            return { success: false, message: e.message || 'Không thể truy vấn bảng Supabase' };
        }
    }
}

window.supabaseManager = new SupabaseManager();
