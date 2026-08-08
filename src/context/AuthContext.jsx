import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const STORAGE_KEY = 'PRIMARY_SCHOOL_REACT_AUTH_V1';
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : {
            id: 'USR_001',
            username: 'giaovien',
            fullName: 'Cô Nguyễn Thị Hoa',
            role: 'TEACHER',
            avatar: '👩‍🏫'
        };
    });

    useEffect(() => {
        if (user) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
        } else {
            localStorage.removeItem(STORAGE_KEY);
        }
    }, [user]);

    const login = async (username, password) => {
        const uName = username.trim().toLowerCase();

        // 1. Kiểm tra Supabase PostgreSQL
        try {
            const { data, error } = await supabase
                .from('users')
                .select('*')
                .eq('username', uName)
                .maybeSingle();

            if (data && data.password_hash === password.trim()) {
                const loggedUser = {
                    id: data.user_id,
                    username: data.username,
                    fullName: data.full_name,
                    role: data.role,
                    avatar: data.avatar || (data.role === 'TEACHER' ? '👩‍🏫' : '🐱')
                };
                setUser(loggedUser);
                return { success: true, message: 'Đăng nhập thành công qua Supabase!' };
            }
        } catch (e) {
            console.warn("Supabase query fallback...", e);
        }

        // 2. Fallback Tài khoản mặc định
        if (uName === 'giaovien' && password === '123456') {
            const teacher = { id: 'USR_001', username: 'giaovien', fullName: 'Cô Nguyễn Thị Hoa', role: 'TEACHER', avatar: '👩‍🏫' };
            setUser(teacher);
            return { success: true, message: 'Đăng nhập Giáo Viên thành công!' };
        } else if (uName === 'hocsinh' && password === '123456') {
            const student = { id: 'USR_002', username: 'hocsinh', fullName: 'Em Nguyễn An Binh', role: 'STUDENT', avatar: '🐱' };
            setUser(student);
            return { success: true, message: 'Đăng nhập Học Sinh thành công!' };
        }

        return { success: false, message: 'Tài khoản không tồn tại hoặc sai mật khẩu!' };
    };

    const register = async ({ username, password, fullName, role = 'STUDENT', avatar = '🐱' }) => {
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

        try {
            const { error } = await supabase.from('users').insert([newUserPayload]);
            if (error) throw error;
        } catch (e) {
            console.error("Lỗi đăng ký Supabase:", e);
        }

        const newUser = { id: userId, username: uName, fullName: fullName.trim(), role, avatar };
        setUser(newUser);
        return { success: true, message: 'Đăng ký tài khoản mới thành công!' };
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
