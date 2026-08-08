import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export const QuizEngine = ({ questions, examResults, onAddExamResult }) => {
    const { user } = useAuth();
    const [selectedSubject, setSelectedSubject] = useState('TINHOC');
    const [selectedGrade, setSelectedGrade] = useState(3);
    const [isQuizActive, setIsQuizActive] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState({});
    const [timeSpent, setTimeSpent] = useState(0);
    const [resultModal, setResultModal] = useState(null);

    const activeQuestions = questions.filter(q => q.subject === selectedSubject && q.grade == selectedGrade);

    useEffect(() => {
        let timer;
        if (isQuizActive) {
            timer = setInterval(() => setTimeSpent(prev => prev + 1), 1000);
        }
        return () => clearInterval(timer);
    }, [isQuizActive]);

    const handleStart = () => {
        if (activeQuestions.length === 0) {
            alert('Chưa có câu hỏi trắc nghiệm cho môn học và khối này!');
            return;
        }
        setIsQuizActive(true);
        setCurrentIndex(0);
        setUserAnswers({});
        setTimeSpent(0);
    };

    const handleSelectOption = (questionId, optionKey) => {
        setUserAnswers({ ...userAnswers, [questionId]: optionKey });
    };

    const handleSubmit = () => {
        setIsQuizActive(false);
        let correctCount = 0;
        activeQuestions.forEach(q => {
            if (userAnswers[q.id] === q.answer) correctCount++;
        });

        const total = activeQuestions.length || 1;
        const score = parseFloat(((correctCount / total) * 10).toFixed(1));

        let badge = '🥉 Huy Chương Chăm Chỉ';
        if (score === 10) badge = selectedSubject === 'TINHOC' ? '🏅 Ong Vàng Tin Học' : '⭐ Bàn Tay Vàng Kỹ Thuật';
        else if (score >= 8) badge = '🚀 Dũng Sĩ Công Nghệ';

        const newResult = {
            id: 'RES_' + Date.now(),
            studentName: user ? user.fullName : 'Em Nguyễn An Binh',
            grade: selectedGrade,
            subject: selectedSubject,
            score,
            total,
            badge,
            date: new Date().toISOString().split('T')[0]
        };

        onAddExamResult(newResult);
        setResultModal(newResult);
    };

    const formatTime = (secs) => {
        const m = Math.floor(secs / 60).toString().padStart(2, '0');
        const s = (secs % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    return (
        <section class="tab-panel active">
            <div class="filter-bar">
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{ fontWeight: 800, fontSize: '14px' }}>Chọn Bài Ôn Tập:</span>
                    <select value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)} style={{ padding: '8px 14px', borderRadius: '20px', border: '1px solid var(--border-color)', fontWeight: 700 }}>
                        <option value="TINHOC">Môn Tin Học</option>
                        <option value="CONGNGHE">Môn Công Nghệ</option>
                    </select>

                    <select value={selectedGrade} onChange={e => setSelectedGrade(parseInt(e.target.value))} style={{ padding: '8px 14px', borderRadius: '20px', border: '1px solid var(--border-color)', fontWeight: 700 }}>
                        <option value={3}>Khối 3</option>
                        <option value={4}>Khối 4</option>
                        <option value={5}>Khối 5</option>
                    </select>
                </div>

                <button class="btn btn-accent" onClick={handleStart}>
                    <i class="fa-solid fa-play"></i> Bắt Đầu Làm Bài Kiểm Tra
                </button>
            </div>

            <div class="quiz-container">
                {!isQuizActive ? (
                    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                        <i class="fa-solid fa-gamepad" style={{ fontSize: '64px', color: 'var(--primary-blue)', marginBottom: '16px' }}></i>
                        <h3 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '10px' }}>Sẵn Sàng Cho Bài Kiểm Tra Sinh Động!</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '14px', maxWidth: '480px', margin: '0 auto 24px auto' }}>
                            Chọn môn học và khối lớp bên trên, sau đó bấm "Bắt Đầu Làm Bài" để trải nghiệm trắc nghiệm tương tác tự động chấm điểm và cấp huy hiệu thưởng!
                        </p>
                        <button class="btn btn-primary" onClick={handleStart}>
                            <i class="fa-solid fa-bolt"></i> Bắt Đầu Ngay
                        </button>
                    </div>
                ) : (
                    <div>
                        <div class="quiz-header">
                            <div>
                                <span class="badge badge-purple" style={{ fontSize: '13px' }}>Câu hỏi {currentIndex + 1} / {activeQuestions.length}</span>
                                <span class="badge badge-info" style={{ marginLeft: '8px' }}>Môn {selectedSubject === 'TINHOC' ? 'Tin Học' : 'Công Nghệ'} Khối {selectedGrade}</span>
                            </div>
                            <div class="quiz-timer">
                                <i class="fa-regular fa-clock"></i> <span>{formatTime(timeSpent)}</span>
                            </div>
                        </div>

                        {activeQuestions[currentIndex] && (
                            <div class="question-box">
                                <h3 class="question-text">{activeQuestions[currentIndex].question}</h3>
                                <div class="options-grid">
                                    {['A', 'B', 'C', 'D'].map(optKey => {
                                        const isSelected = userAnswers[activeQuestions[currentIndex].id] === optKey;
                                        return (
                                            <button 
                                                key={optKey}
                                                class={`option-btn ${isSelected ? 'selected' : ''}`}
                                                onClick={() => handleSelectOption(activeQuestions[currentIndex].id, optKey)}
                                            >
                                                <span style={{ background: 'rgba(0,0,0,0.06)', width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>{optKey}</span>
                                                <span>{activeQuestions[currentIndex].options[optKey]}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px', paddingTop: '16px', borderTop: '1px dashed var(--border-color)' }}>
                            <button class="btn btn-secondary" disabled={currentIndex === 0} onClick={() => setCurrentIndex(prev => prev - 1)}>
                                <i class="fa-solid fa-chevron-left"></i> Câu Trước
                            </button>
                            {currentIndex === activeQuestions.length - 1 ? (
                                <button class="btn btn-accent" onClick={handleSubmit}><i class="fa-solid fa-paper-plane"></i> Nộp Bài Kiểm Tra</button>
                            ) : (
                                <button class="btn btn-primary" onClick={() => setCurrentIndex(prev => prev + 1)}>Câu Tiếp <i class="fa-solid fa-chevron-right"></i></button>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* LEADERBOARD */}
            <div style={{ marginTop: '32px', background: 'white', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
                <h3 style={{ fontWeight: 800, marginBottom: '16px', color: 'var(--dark-navy)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <i class="fa-solid fa-trophy" style={{ color: 'var(--accent-yellow)' }}></i> Bảng Vinh Danh Huy Hiệu Học Sinh
                </h3>
                <div class="table-card">
                    <table class="custom-table">
                        <thead>
                            <tr>
                                <th>Học Sinh</th>
                                <th>Khối</th>
                                <th>Môn Học</th>
                                <th>Điểm Số</th>
                                <th>Huy Hiệu Đạt Được</th>
                                <th>Ngày Kiểm Tra</th>
                            </tr>
                        </thead>
                        <tbody>
                            {examResults.map(r => (
                                <tr key={r.id}>
                                    <td><strong>{r.studentName}</strong></td>
                                    <td><span class="badge badge-purple">Khối {r.grade}</span></td>
                                    <td>{r.subject === 'TINHOC' ? 'Tin Học' : 'Công Nghệ'}</td>
                                    <td><strong style={{ color: 'var(--primary-blue)' }}>{r.score} Điểm</strong></td>
                                    <td><span class="badge badge-success">{r.badge}</span></td>
                                    <td><span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{r.date}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* MODAL RESULT */}
            {resultModal && (
                <div class="modal-backdrop show">
                    <div class="modal-card" style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '72px', marginBottom: '12px' }}>🏆</div>
                        <h3 class="modal-title" style={{ fontSize: '24px', color: 'var(--dark-navy)', marginBottom: '8px' }}>Chúc Mừng Em Đã Hoàn Thành!</h3>
                        <div style={{ background: '#F0F7FF', borderRadius: 'var(--radius-md)', padding: '20px', marginBottom: '20px' }}>
                            <div style={{ fontSize: '36px', fontWeight: 900, color: 'var(--primary-blue)' }}>{resultModal.score} / 10 ĐIỂM</div>
                            <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--accent-purple)', marginTop: '6px' }}>{resultModal.badge}</div>
                        </div>
                        <button class="btn btn-accent" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setResultModal(null)}>
                            Tiếp Tục Ôn Tập
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
};
