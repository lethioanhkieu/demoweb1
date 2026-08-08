import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Banner } from './components/Banner';
import { StudentTable } from './components/StudentTable';
import { LessonGrid } from './components/LessonGrid';
import { QuizEngine } from './components/QuizEngine';
import { LessonPlanList } from './components/LessonPlanList';
import { StorageInspector } from './components/StorageInspector';
import { AuthModal } from './components/AuthModal';
import { SupabaseModal } from './components/SupabaseModal';

import { initialStudents, initialLessons, initialLessonPlans, initialQuestions } from './data/initialData';
import { supabase } from './lib/supabase';

export function AppContent() {
    const [currentTab, setCurrentTab] = useState('students');
    const [searchQuery, setSearchQuery] = useState('');

    const [students, setStudents] = useState(initialStudents);
    const [lessons, setLessons] = useState(initialLessons);
    const [lessonPlans, setLessonPlans] = useState(initialLessonPlans);
    const [questions, setQuestions] = useState(initialQuestions);
    const [examResults, setExamResults] = useState([
        { id: 'RES01', studentName: 'Nguyễn An Binh', grade: 3, subject: 'TINHOC', score: 10, total: 3, date: '2026-03-01', badge: '🏅 Ong Vàng Tin Học' },
        { id: 'RES02', studentName: 'Phạm Thu Thảo', grade: 3, subject: 'CONGNGHE', score: 10, total: 3, date: '2026-03-02', badge: '⭐ Bàn Tay Vàng Kỹ Thuật' }
    ]);

    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authModalTab, setAuthModalTab] = useState('login');
    const [isSupabaseModalOpen, setIsSupabaseModalOpen] = useState(false);

    // Fetch dữ liệu từ Supabase Cloud khi ứng dụng React khởi động
    useEffect(() => {
        const fetchSupabaseData = async () => {
            try {
                const { data: dbStudents } = await supabase.from('students').select('*');
                if (dbStudents && dbStudents.length > 0) {
                    setStudents(dbStudents.map(s => ({
                        id: s.student_id,
                        code: s.student_code,
                        name: s.full_name,
                        gender: s.gender,
                        grade: s.grade_level,
                        classId: s.class_id,
                        dob: s.dob || '2017-01-01',
                        scoreTin: parseFloat(s.score_tin || 8.0),
                        scoreCN: parseFloat(s.score_cn || 8.0),
                        status: s.status || 'Tốt',
                        avatar: s.avatar || '🐱'
                    })));
                }

                const { data: dbPlans } = await supabase.from('lesson_plans').select('*');
                if (dbPlans && dbPlans.length > 0) {
                    setLessonPlans(dbPlans.map(p => ({
                        id: p.plan_id,
                        lessonId: p.lesson_id || 'TH3-01',
                        title: p.title,
                        subject: p.subject_id === 'SUB_TINHOC' ? 'TINHOC' : 'CONGNGHE',
                        grade: p.grade_level,
                        fileType: p.file_type,
                        fileName: p.file_name,
                        fileSize: p.file_size || '2.0 MB',
                        author: p.author || 'Giáo viên',
                        createdAt: p.created_at ? p.created_at.split('T')[0] : '2026-02-10',
                        content: p.content
                    })));
                }
            } catch (e) {
                console.warn("Chưa tải được từ Supabase Cloud, sử dụng dữ liệu mặc định...", e);
            }
        };
        fetchSupabaseData();
    }, []);

    // Đẩy dữ liệu lên Supabase Cloud
    const syncToSupabase = async () => {
        try {
            const studentPayload = students.map(s => ({
                student_id: s.id,
                student_code: s.code,
                full_name: s.name,
                gender: s.gender,
                grade_level: s.grade,
                class_id: s.classId,
                dob: s.dob,
                score_tin: s.scoreTin,
                score_cn: s.scoreCN,
                status: s.status,
                avatar: s.avatar
            }));
            await supabase.from('students').upsert(studentPayload);
            alert('🎉 Đã đồng bộ dữ liệu React State thành công lên Supabase Cloud!');
        } catch (e) {
            alert('❌ Lỗi đồng bộ Supabase: ' + e.message);
        }
    };

    // CRUD Học Sinh
    const handleAddStudent = async (data) => {
        const newStudent = {
            id: 'HS' + Date.now().toString().slice(-5),
            code: 'HS2026-' + Math.floor(100 + Math.random() * 900),
            name: data.name,
            gender: data.gender || 'Nam',
            grade: parseInt(data.grade),
            classId: data.classId,
            dob: '2017-01-01',
            scoreTin: parseFloat(data.scoreTin || 8.0),
            scoreCN: parseFloat(data.scoreCN || 8.0),
            status: data.scoreTin >= 9 ? 'Xuất sắc' : (data.scoreTin >= 8 ? 'Tốt' : 'Đạt'),
            avatar: data.avatar || '⭐'
        };
        setStudents(prev => [newStudent, ...prev]);

        try {
            await supabase.from('students').insert([{
                student_id: newStudent.id,
                student_code: newStudent.code,
                full_name: newStudent.name,
                gender: newStudent.gender,
                grade_level: newStudent.grade,
                class_id: newStudent.classId,
                dob: newStudent.dob,
                score_tin: newStudent.scoreTin,
                score_cn: newStudent.scoreCN,
                status: newStudent.status,
                avatar: newStudent.avatar
            }]);
        } catch (e) {
            console.error("Lỗi insert Supabase:", e);
        }
    };

    const handleUpdateStudent = (id, data) => {
        setStudents(prev => prev.map(s => {
            if (s.id === id) {
                const scoreTin = parseFloat(data.scoreTin !== undefined ? data.scoreTin : s.scoreTin);
                return {
                    ...s,
                    name: data.name || s.name,
                    grade: parseInt(data.grade || s.grade),
                    classId: data.classId || s.classId,
                    scoreTin: scoreTin,
                    scoreCN: parseFloat(data.scoreCN !== undefined ? data.scoreCN : s.scoreCN),
                    status: scoreTin >= 9 ? 'Xuất sắc' : (scoreTin >= 8 ? 'Tốt' : 'Đạt')
                };
            }
            return s;
        }));
    };

    const handleDeleteStudent = (id) => {
        if (confirm('Bạn có muốn xóa học sinh này?')) {
            setStudents(prev => prev.filter(s => s.id !== id));
        }
    };

    // CRUD Kế Hoạch Bài Dạy
    const handleAddPlan = (newPlan) => {
        setLessonPlans(prev => [newPlan, ...prev]);
    };

    const handleDeletePlan = (id) => {
        if (confirm('Bạn có chắc muốn xóa file giáo án này?')) {
            setLessonPlans(prev => prev.filter(p => p.id !== id));
        }
    };

    // Chấm Điểm Thi Trắc Nghiệm
    const handleAddExamResult = (result) => {
        setExamResults(prev => [result, ...prev]);
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', width: '100vw' }}>
            <Navbar 
                currentTab={currentTab} 
                onTabChange={setCurrentTab}
                onOpenAuthModal={(tab) => { setAuthModalTab(tab); setIsAuthModalOpen(true); }}
            />

            <main class="app-main">
                <Banner studentCount={students.length} planCount={lessonPlans.length} />

                {/* TOOLBAR */}
                <div class="app-toolbar">
                    <div class="search-box">
                        <i class="fa-solid fa-magnifying-glass"></i>
                        <input 
                            type="text" 
                            placeholder="Tìm kiếm học sinh, bài học, giáo án..." 
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div class="action-buttons">
                        <button class="btn btn-teal" onClick={() => setIsSupabaseModalOpen(true)}>
                            <i class="fa-solid fa-bolt"></i> Cấu Hình Supabase DB
                        </button>
                        <button class="btn btn-secondary" onClick={() => { setAuthModalTab('login'); setIsAuthModalOpen(true); }}>
                            <i class="fa-solid fa-user-check"></i> Đăng Nhập / Đăng Ký
                        </button>
                    </div>
                </div>

                {/* PANELS */}
                <div class="content-body">
                    {currentTab === 'students' && (
                        <StudentTable 
                            students={students}
                            onAddStudent={handleAddStudent}
                            onUpdateStudent={handleUpdateStudent}
                            onDeleteStudent={handleDeleteStudent}
                            searchQuery={searchQuery}
                        />
                    )}

                    {currentTab === 'learning' && (
                        <LessonGrid 
                            lessons={lessons}
                            searchQuery={searchQuery}
                        />
                    )}

                    {currentTab === 'quizzes' && (
                        <QuizEngine 
                            questions={questions}
                            examResults={examResults}
                            onAddExamResult={handleAddExamResult}
                        />
                    )}

                    {currentTab === 'lessonplans' && (
                        <LessonPlanList 
                            lessonPlans={lessonPlans}
                            onAddPlan={handleAddPlan}
                            onDeletePlan={handleDeletePlan}
                            searchQuery={searchQuery}
                        />
                    )}

                    {currentTab === 'storage' && (
                        <StorageInspector 
                            onOpenSupabaseModal={() => setIsSupabaseModalOpen(true)}
                            onSyncSupabase={syncToSupabase}
                        />
                    )}
                </div>
            </main>

            <AuthModal 
                isOpen={isAuthModalOpen} 
                onClose={() => setIsAuthModalOpen(false)}
                initialTab={authModalTab}
            />

            <SupabaseModal 
                isOpen={isSupabaseModalOpen} 
                onClose={() => setIsSupabaseModalOpen(false)}
            />
        </div>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
}
