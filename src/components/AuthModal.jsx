import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export const AuthModal = ({ isOpen, onClose, initialTab = 'login' }) => {
    const { login, register } = useAuth();
    const [activeTab, setActiveTab] = useState(initialTab);
    const [loginUser, setLoginUser] = useState('');
    const [loginPass, setLoginPass] = useState('');

    const [regUser, setRegUser] = useState('');
    const [regPass, setRegPass] = useState('');
    const [regName, setRegName] = useState('');
    const [regRole, setRegRole] = useState('STUDENT');
    const [regAvatar, setRegAvatar] = useState('🐱');

    if (!isOpen) return null;

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        const res = await login(loginUser, loginPass);
        if (res.success) {
            alert(res.message);
            onClose();
        } else {
            alert('❌ ' + res.message);
        }
    };

    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        const res = await register({
            username: regUser,
            password: regPass,
            fullName: regName,
            role: regRole,
            avatar: regAvatar
        });
        if (res.success) {
            alert(res.message);
            onClose();
        } else {
            alert('❌ ' + res.message);
        }
    };

    return (
        <div class="modal-backdrop show">
            <div class="modal-card">
                <div class="modal-header">
                    <div style={{ display: 'flex', gap: '10px' }} class="pill-group">
                        <button class={`pill-btn ${activeTab === 'login' ? 'active' : ''}`} onClick={() => setActiveTab('login')}>Đăng Nhập</button>
                        <button class={`pill-btn ${activeTab === 'register' ? 'active' : ''}`} onClick={() => setActiveTab('register')}>Đăng Ký Tài Khoản</button>
                    </div>
                    <button class="btn btn-secondary" style={{ padding: '6px 12px' }} onClick={onClose}><i class="fa-solid fa-xmark"></i></button>
                </div>

                {activeTab === 'login' ? (
                    <form onSubmit={handleLoginSubmit}>
                        <div class="form-group">
                            <label>Tên đăng nhập (Username) (*)</label>
                            <input type="text" value={loginUser} onChange={e => setLoginUser(e.target.value)} placeholder="Ví dụ: giaovien hoặc hocsinh" required />
                        </div>
                        <div class="form-group">
                            <label>Mật khẩu (*)</label>
                            <input type="password" value={loginPass} onChange={e => setLoginPass(e.target.value)} placeholder="Nhập mật khẩu (Mặc định: 123456)" required />
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                            💡 <strong>Tài khoản sẵn có:</strong><br />
                            • Giáo viên: Username <code>giaovien</code> | Mật khẩu <code>123456</code><br />
                            • Học sinh: Username <code>hocsinh</code> | Mật khẩu <code>123456</code>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                            <button type="button" class="btn btn-secondary" onClick={onClose}>Hủy</button>
                            <button type="submit" class="btn btn-primary"><i class="fa-solid fa-right-to-bracket"></i> Đăng Nhập</button>
                        </div>
                    </form>
                ) : (
                    <form onSubmit={handleRegisterSubmit}>
                        <div class="form-group">
                            <label>Tên đăng nhập (Username) (*)</label>
                            <input type="text" value={regUser} onChange={e => setRegUser(e.target.value)} placeholder="Nhập tên đăng nhập duy nhất" required />
                        </div>
                        <div class="form-group">
                            <label>Mật khẩu (*)</label>
                            <input type="password" value={regPass} onChange={e => setRegPass(e.target.value)} placeholder="Nhập mật khẩu" required />
                        </div>
                        <div class="form-group">
                            <label>Họ và tên đầy đủ (*)</label>
                            <input type="text" value={regName} onChange={e => setRegName(e.target.value)} placeholder="Ví dụ: Nguyễn An Binh" required />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                            <div class="form-group">
                                <label>Vai trò</label>
                                <select value={regRole} onChange={e => setRegRole(e.target.value)}>
                                    <option value="TEACHER">👩‍🏫 Giáo Viên Bộ Môn</option>
                                    <option value="STUDENT">🐱 Học Sinh</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Biểu tượng Avatar</label>
                                <select value={regAvatar} onChange={e => setRegAvatar(e.target.value)}>
                                    <option value="👩‍🏫">👩‍🏫 Giáo Viên</option>
                                    <option value="🐱">🐱 Chú Mèo</option>
                                    <option value="🐰">🐰 Chú Thỏ</option>
                                    <option value="🦁">🦁 Sư Tử</option>
                                    <option value="🚀">🚀 Tên Lửa</option>
                                </select>
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                            <button type="button" class="btn btn-secondary" onClick={onClose}>Hủy</button>
                            <button type="submit" class="btn btn-teal"><i class="fa-solid fa-user-plus"></i> Đăng Ký & Đồng Bộ Supabase</button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};
