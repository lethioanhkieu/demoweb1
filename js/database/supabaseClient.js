/**
 * Supabase DB Client Initializer & Configuration Manager
 * Dự án: Website Quản lý Môn Tin học & Công nghệ Cấp Tiểu học
 */

class SupabaseManager {
    constructor() {
        this.STORAGE_URL_KEY = 'SUPABASE_PROJECT_URL';
        this.STORAGE_KEY_KEY = 'SUPABASE_ANON_KEY';
        
        // Cấu hình mặc định từ Supabase Project của Người dùng
        this.DEFAULT_URL = 'https://umjtsccigidrihhotsoe.supabase.co';
        this.DEFAULT_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVtanRzY2NpZ2lkcmloaG90c29lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYxOTIzMDAsImV4cCI6MjEwMTc2ODMwMH0.oX-DUSCJOxABSPHeCnPhRKvN6-OIw7y4P6EDVRIPPo8';

        this.url = localStorage.getItem(this.STORAGE_URL_KEY) || this.DEFAULT_URL;
        this.anonKey = localStorage.getItem(this.STORAGE_KEY_KEY) || this.DEFAULT_ANON_KEY;
        this.client = null;
        this.isConnected = false;

        this.init();
    }

    init() {
        if (this.url && this.anonKey && window.supabase) {
            try {
                this.client = window.supabase.createClient(this.url, this.anonKey);
                this.isConnected = true;
                console.log("🟢 Kết nối Supabase Cloud thành công:", this.url);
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
        this.url = this.DEFAULT_URL;
        this.anonKey = this.DEFAULT_ANON_KEY;
        this.init();
    }

    async testConnection() {
        if (!this.client) return { success: false, message: 'Chưa khởi tạo client Supabase' };
        try {
            const { data, error } = await this.client.from('students').select('count', { count: 'exact', head: true });
            if (error) throw error;
            return { success: true, message: 'Truy vấn CSDL Supabase PostgreSQL thành công!' };
        } catch (e) {
            return { success: false, message: e.message || 'Chưa tìm thấy bảng hoặc lỗi RLS' };
        }
    }
}

window.supabaseManager = new SupabaseManager();
