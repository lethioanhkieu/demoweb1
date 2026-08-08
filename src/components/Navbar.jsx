import React from 'react';
import { useAuth } from '../context/AuthContext';

export const Navbar = ({ currentTab, onTabChange, onOpenAuthModal }) => {
    const { user, logout } = useAuth();

    return (
        <aside class="app-sidebar">
            <div class="brand-header">
                <div class="brand-logo">
                    <i class="fa-solid fa-laptop-code"></i>
                </div>
                <div>
                    <div class="brand-title">Tin Học & Công Nghệ</div>
                    <div class="brand-subtitle">React + Supabase</div>
                </div>
            </div>

            <nav class="nav-menu">
                <div class="nav-label">Chức năng chính</div>

                <div 
                    class={`nav-item ${currentTab === 'students' ? 'active' : ''}`}
                    onClick={() => onTabChange('students')}
                >
                    <i class="fa-solid fa-users-gear"></i>
                    <span>Quản Lý Học Sinh</span>
                </div>

                <div 
                    class={`nav-item ${currentTab === 'learning' ? 'active' : ''}`}
                    onClick={() => onTabChange('learning')}
                >
                    <i class="fa-solid fa-book-open-reader"></i>
                    <span>Học Tập</span>
                </div>

                <div 
                    class={`nav-item ${currentTab === 'quizzes' ? 'active' : ''}`}
                    onClick={() => onTabChange('quizzes')}
                >
                    <i class="fa-solid fa-award"></i>
                    <span>Kiểm Tra, Ôn Tập</span>
                </div>

                <div 
                    class={`nav-item ${currentTab === 'lessonplans' ? 'active' : ''}`}
                    onClick={() => onTabChange('lessonplans')}
                >
                    <i class="fa-solid fa-file-powerpoint"></i>
                    <span>Kế Hoạch Bài Dạy</span>
                </div>

                <div class="nav-label">Hệ Thống</div>

                <div 
                    class={`nav-item ${currentTab === 'storage' ? 'active' : ''}`}
                    onClick={() => onTabChange('storage')}
                >
                    <i class="fa-solid fa-database"></i>
                    <span>Lưu Trữ & Supabase</span>
                </div>
            </nav>

            <div class="user-profile-widget">
                <div class="user-avatar">{user ? user.avatar : '👤'}</div>
                <div class="user-info">
                    <div class="user-name">{user ? user.fullName : 'Chưa đăng nhập'}</div>
                    <div class="user-role">{user ? (user.role === 'TEACHER' ? 'Giáo Viên Bộ Môn' : 'Học Sinh') : 'Khách Truy Cập'}</div>
                </div>
                {user ? (
                    <button class="btn btn-secondary" style={{ padding: '6px 10px', borderRadius: '50%' }} title="Đăng Xuất" onClick={logout}>
                        <i class="fa-solid fa-right-from-bracket" style={{ margin: 0 }}></i>
                    </button>
                ) : (
                    <button class="btn btn-primary" style={{ padding: '6px 10px', borderRadius: '50%' }} title="Đăng Nhập" onClick={() => onOpenAuthModal('login')}>
                        <i class="fa-solid fa-right-to-bracket" style={{ margin: 0 }}></i>
                    </button>
                )}
            </div>
        </aside>
    );
};
