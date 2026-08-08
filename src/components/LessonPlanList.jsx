import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export const LessonPlanList = ({ lessonPlans, onAddPlan, onDeletePlan, searchQuery }) => {
    const { user } = useAuth();
    const [selectedType, setSelectedType] = useState('ALL');
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        subject: 'TINHOC',
        grade: 3,
        fileType: 'PPTX',
        content: ''
    });

    const filteredPlans = lessonPlans.filter(p => {
        const matchesType = selectedType === 'ALL' || p.fileType === selectedType;
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch = q === '' || p.title.toLowerCase().includes(q) || p.author.toLowerCase().includes(q);
        return matchesType && matchesSearch;
    });

    const handleDownload = (plan) => {
        const contentHeader = `TRƯỜNG TIỂU HỌC NGÔI SAO - KẾ HOẠCH BÀI DẠY (${plan.fileType})\n\n` +
            `Tên bài: ${plan.title}\n` +
            `Môn: ${plan.subject === 'TINHOC' ? 'Tin Học' : 'Công Nghệ'} - Khối ${plan.grade}\n` +
            `Tác giả: ${plan.author}\n` +
            `Ngày tạo: ${plan.createdAt}\n\n` +
            `Nội dung giáo án:\n${plan.content}\n`;

        const blob = new Blob([contentHeader], { type: 'text/plain;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = plan.fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newPlan = {
            id: 'LP-' + Date.now().toString().slice(-4),
            title: formData.title,
            subject: formData.subject,
            grade: parseInt(formData.grade),
            fileType: formData.fileType,
            fileName: `GiaoAn_${formData.subject}_Khoi${formData.grade}_${Date.now().toString().slice(-4)}.${formData.fileType.toLowerCase()}`,
            fileSize: (Math.random() * 3 + 1).toFixed(1) + ' MB',
            author: user ? user.fullName : 'Giáo viên',
            createdAt: new Date().toISOString().split('T')[0],
            content: formData.content || 'Kế hoạch bài dạy theo mẫu 2345 Cấp Tiểu Học.'
        };
        onAddPlan(newPlan);
        setIsUploadModalOpen(false);
        setFormData({ title: '', subject: 'TINHOC', grade: 3, fileType: 'PPTX', content: '' });
    };

    return (
        <section class="tab-panel active">
            <div class="filter-bar">
                <div class="pill-group">
                    <button class={`pill-btn ${selectedType === 'ALL' ? 'active' : ''}`} onClick={() => setSelectedType('ALL')}>Tất Cả Loại File</button>
                    <button class={`pill-btn ${selectedType === 'PPTX' ? 'active' : ''}`} onClick={() => setSelectedType('PPTX')}><i class="fa-solid fa-file-powerpoint" style={{ color: '#D97706' }}></i> File PowerPoint (.pptx)</button>
                    <button class={`pill-btn ${selectedType === 'DOCX' ? 'active' : ''}`} onClick={() => setSelectedType('DOCX')}><i class="fa-solid fa-file-word" style={{ color: '#2563EB' }}></i> File Word (.docx)</button>
                </div>

                <button class="btn btn-primary" onClick={() => setIsUploadModalOpen(true)}>
                    <i class="fa-solid fa-cloud-arrow-up"></i> Tải Lên Giáo Án Mới
                </button>
            </div>

            <div class="grid-container">
                {filteredPlans.map(p => {
                    const isPptx = p.fileType === 'PPTX';
                    return (
                        <div class="lesson-card" key={p.id}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                                    <div>
                                        {isPptx ? 
                                            <i class="fa-solid fa-file-powerpoint" style={{ color: '#D97706', fontSize: '32px' }}></i> : 
                                            <i class="fa-solid fa-file-word" style={{ color: '#2563EB', fontSize: '32px' }}></i>
                                        }
                                    </div>
                                    <div>
                                        <span class={`badge ${isPptx ? 'badge-warning' : 'badge-info'}`}>{p.fileType}</span>
                                        <span class="badge badge-purple" style={{ marginLeft: '4px' }}>Khối {p.grade}</span>
                                    </div>
                                </div>
                                <h3 class="card-title" style={{ fontSize: '15px' }}>{p.title}</h3>
                                <p class="card-desc" style={{ fontSize: '12px' }}>{p.content}</p>
                            </div>
                            <div style={{ marginTop: '14px' }}>
                                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                                    Tác giả: <strong>{p.author}</strong> • Dung lượng: {p.fileSize}
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button class="btn btn-primary" style={{ flex: 1, justifyContent: 'center', fontSize: '12px', padding: '8px 12px' }} onClick={() => handleDownload(p)}>
                                        <i class="fa-solid fa-download"></i> Tải File ({p.fileType})
                                    </button>
                                    <button class="btn btn-secondary" style={{ padding: '8px 12px', fontSize: '12px', color: 'var(--accent-coral)' }} onClick={() => onDeletePlan(p.id)} title="Xóa giáo án">
                                        <i class="fa-solid fa-trash-can"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* MODAL UPLOAD */}
            {isUploadModalOpen && (
                <div class="modal-backdrop show">
                    <div class="modal-card">
                        <div class="modal-header">
                            <h3 class="modal-title">Tải Lên Kế Hoạch Bài Dạy (Giáo Án)</h3>
                            <button class="btn btn-secondary" style={{ padding: '6px 12px' }} onClick={() => setIsUploadModalOpen(false)}><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div class="form-group">
                                <label>Tên bài dạy / Tiêu đề giáo án (*)</label>
                                <input type="text" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required placeholder="Ví dụ: Giáo án Tin học 3: Thành phần của máy tính" />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                <div class="form-group">
                                    <label>Môn học</label>
                                    <select value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })}>
                                        <option value="TINHOC">Môn Tin Học</option>
                                        <option value="CONGNGHE">Môn Công Nghệ</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label>Khối lớp</label>
                                    <select value={formData.grade} onChange={e => setFormData({ ...formData, grade: parseInt(e.target.value) })}>
                                        <option value={3}>Khối 3</option>
                                        <option value={4}>Khối 4</option>
                                        <option value={5}>Khối 5</option>
                                    </select>
                                </div>
                            </div>
                            <div class="form-group">
                                <label>Định dạng Tập tin (*)</label>
                                <select value={formData.fileType} onChange={e => setFormData({ ...formData, fileType: e.target.value })}>
                                    <option value="PPTX">PowerPoint Presentation (.pptx)</option>
                                    <option value="DOCX">Microsoft Word Document (.docx)</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Tóm tắt nội dung giáo án</label>
                                <textarea rows="3" value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })} placeholder="Yêu cầu cần đạt, thiết bị dạy học..." />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
                                <button type="button" class="btn btn-secondary" onClick={() => setIsUploadModalOpen(false)}>Hủy</button>
                                <button type="submit" class="btn btn-primary"><i class="fa-solid fa-upload"></i> Tải Lên Tập Tin</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
};
