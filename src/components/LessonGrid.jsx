import React, { useState, useEffect } from 'react';

export const LessonGrid = ({ lessons, searchQuery }) => {
    const [selectedSubject, setSelectedSubject] = useState('ALL');
    const [selectedGrade, setSelectedGrade] = useState('ALL');
    const [keyFeedback, setKeyFeedback] = useState('Em hãy thử nhấn phím F hoặc phím J trên bàn phím nhé!');
    const [craftStep, setCraftStep] = useState(0);

    useEffect(() => {
        const handleKeyDown = (e) => {
            const key = e.key.toUpperCase();
            if (key === 'F') {
                setKeyFeedback('🎉 Giỏi lắm! Phím F là vị trí đặt ngón trỏ tay trái!');
            } else if (key === 'J') {
                setKeyFeedback('🌟 Xuất sắc! Phím J là vị trí đặt ngón trỏ tay phải!');
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const filteredLessons = lessons.filter(l => {
        const matchesSubject = selectedSubject === 'ALL' || l.subject === selectedSubject;
        const matchesGrade = selectedGrade === 'ALL' || l.grade == selectedGrade;
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch = q === '' || l.title.toLowerCase().includes(q) || l.summary.toLowerCase().includes(q);
        return matchesSubject && matchesGrade && matchesSearch;
    });

    const runCraftSimulation = () => {
        setCraftStep(1);
        setTimeout(() => setCraftStep(2), 500);
        setTimeout(() => setCraftStep(3), 1000);
        setTimeout(() => setCraftStep(0), 2000);
    };

    return (
        <section class="tab-panel active">
            <div class="filter-bar">
                <div class="pill-group">
                    <button class={`pill-btn ${selectedSubject === 'ALL' ? 'active' : ''}`} onClick={() => setSelectedSubject('ALL')}>Tất Cả Môn</button>
                    <button class={`pill-btn ${selectedSubject === 'TINHOC' ? 'active' : ''}`} onClick={() => setSelectedSubject('TINHOC')}><i class="fa-solid fa-desktop"></i> Môn Tin Học</button>
                    <button class={`pill-btn ${selectedSubject === 'CONGNGHE' ? 'active' : ''}`} onClick={() => setSelectedSubject('CONGNGHE')}><i class="fa-solid fa-gear"></i> Môn Công Nghệ</button>
                </div>

                <div class="pill-group">
                    <button class={`pill-btn ${selectedGrade === 'ALL' ? 'active' : ''}`} onClick={() => setSelectedGrade('ALL')}>Khối Tất Cả</button>
                    <button class={`pill-btn ${selectedGrade == 3 ? 'active' : ''}`} onClick={() => setSelectedGrade(3)}>Khối 3</button>
                    <button class={`pill-btn ${selectedGrade == 4 ? 'active' : ''}`} onClick={() => setSelectedGrade(4)}>Khối 4</button>
                    <button class={`pill-btn ${selectedGrade == 5 ? 'active' : ''}`} onClick={() => setSelectedGrade(5)}>Khối 5</button>
                </div>
            </div>

            <div class="grid-container">
                {filteredLessons.map(l => (
                    <div class="lesson-card" key={l.id}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                                <div class="card-icon">{l.icon}</div>
                                <div>
                                    <span class={`badge ${l.subject === 'TINHOC' ? 'badge-info' : 'badge-warning'}`}>
                                        {l.subject === 'TINHOC' ? 'Tin Học' : 'Công Nghệ'}
                                    </span>
                                    <span class="badge badge-purple" style={{ marginLeft: '4px' }}>Khối {l.grade}</span>
                                </div>
                            </div>
                            <div class="card-unit">{l.unit}</div>
                            <h3 class="card-title">{l.title}</h3>
                            <p class="card-desc">{l.summary}</p>
                        </div>
                        <div class="card-footer">
                            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)' }}>
                                <i class="fa-regular fa-clock"></i> {l.duration} Phút
                            </span>
                            <button class="btn btn-secondary" style={{ padding: '6px 14px', fontSize: '12px' }} onClick={() => alert(`📖 SGK ${l.title}:\n\n${l.summary}`)}>
                                Xem Bài Học <i class="fa-solid fa-arrow-right"></i>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* WIDGET MÔ PHỎNG */}
            <div style={{ marginTop: '32px', background: 'white', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <h3 style={{ fontWeight: 800, color: 'var(--dark-navy)' }}>
                        <i class="fa-solid fa-gamepad" style={{ color: 'var(--accent-coral)' }}></i> Góc Thực Hành Tương Tác Cấp Tiểu Học
                    </h3>
                    <span class="badge badge-purple">Mô Phỏng Trực Quan</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    {/* Widget 1 */}
                    <div style={{ background: '#F8FAFC', borderRadius: 'var(--radius-md)', padding: '20px', textAlign: 'center', border: '1px solid #E2E8F0' }}>
                        <h4 style={{ fontSize: '15px', fontWeight: 800, marginBottom: '8px' }}>⌨️ Luyện Gõ Hàng Phím Cơ Sở (Khối 3)</h4>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '14px' }}>Nhấn phím F hoặc J trên bàn phím để luyện tập ngón trỏ!</p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '12px' }}>
                            <div style={{ width: '50px', height: '50px', background: 'white', border: '2px solid var(--primary-blue)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 900, color: 'var(--primary-blue)', boxShadow: '0 4px 0 var(--primary-blue)' }}>F (Gờ)</div>
                            <div style={{ width: '50px', height: '50px', background: 'white', border: '2px solid var(--accent-coral)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 900, color: 'var(--accent-coral)', boxShadow: '0 4px 0 var(--accent-coral)' }}>J (Gờ)</div>
                        </div>
                        <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--secondary-teal)' }}>{keyFeedback}</div>
                    </div>

                    {/* Widget 2 */}
                    <div style={{ background: '#F8FAFC', borderRadius: 'var(--radius-md)', padding: '20px', textAlign: 'center', border: '1px solid #E2E8F0' }}>
                        <h4 style={{ fontSize: '15px', fontWeight: 800, marginBottom: '8px' }}>🧩 Thử Thách Lắp Ghép Mô Hình (Khối 4 & 5)</h4>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '14px' }}>Bấm nút để hoàn thành quy trình ghép nối kỹ thuật!</p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '12px' }}>
                            <span class={`badge ${craftStep >= 1 ? 'badge-success' : 'badge-info'}`}>1. Chọn Chi Tiết</span>
                            <span class={`badge ${craftStep >= 2 ? 'badge-success' : 'badge-warning'}`}>2. Siết Ốc Vít</span>
                            <span class={`badge ${craftStep >= 3 ? 'badge-success' : 'badge-purple'}`}>3. Hoàn Thành Mô Hình</span>
                        </div>
                        <button class="btn btn-teal" style={{ padding: '8px 16px', fontSize: '12px' }} onClick={runCraftSimulation}>
                            Lắp Ghép Ngay!
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};
