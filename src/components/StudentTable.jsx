import React, { useState } from 'react';

export const StudentTable = ({ students, onAddStudent, onUpdateStudent, onDeleteStudent, searchQuery }) => {
    const [selectedGrade, setSelectedGrade] = useState('ALL');
    const [selectedClass, setSelectedClass] = useState('ALL');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStudent, setEditingStudent] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        grade: 3,
        classId: '3A1',
        gender: 'Nam',
        avatar: '🐱',
        scoreTin: 9.0,
        scoreCN: 8.5
    });

    const filteredStudents = students.filter(s => {
        const matchesGrade = selectedGrade === 'ALL' || s.grade == selectedGrade;
        const matchesClass = selectedClass === 'ALL' || s.classId === selectedClass;
        const query = searchQuery.toLowerCase().trim();
        const matchesSearch = query === '' || 
            s.name.toLowerCase().includes(query) || 
            s.code.toLowerCase().includes(query) ||
            s.classId.toLowerCase().includes(query);
        return matchesGrade && matchesClass && matchesSearch;
    });

    const handleOpenAdd = () => {
        setEditingStudent(null);
        setFormData({ name: '', grade: 3, classId: '3A1', gender: 'Nam', avatar: '🐱', scoreTin: 9.0, scoreCN: 8.5 });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (student) => {
        setEditingStudent(student);
        setFormData({
            name: student.name,
            grade: student.grade,
            classId: student.classId,
            gender: student.gender,
            avatar: student.avatar,
            scoreTin: student.scoreTin,
            scoreCN: student.scoreCN
        });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingStudent) {
            onUpdateStudent(editingStudent.id, formData);
        } else {
            onAddStudent(formData);
        }
        setIsModalOpen(false);
    };

    return (
        <section class="tab-panel active">
            <div class="filter-bar">
                <div class="pill-group">
                    <button class={`pill-btn ${selectedGrade === 'ALL' ? 'active' : ''}`} onClick={() => setSelectedGrade('ALL')}>Tất Cả Khối</button>
                    <button class={`pill-btn ${selectedGrade == 3 ? 'active' : ''}`} onClick={() => setSelectedGrade(3)}>Học Sinh Khối 3</button>
                    <button class={`pill-btn ${selectedGrade == 4 ? 'active' : ''}`} onClick={() => setSelectedGrade(4)}>Học Sinh Khối 4</button>
                    <button class={`pill-btn ${selectedGrade == 5 ? 'active' : ''}`} onClick={() => setSelectedGrade(5)}>Học Sinh Khối 5</button>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                    <select 
                        value={selectedClass} 
                        onChange={(e) => setSelectedClass(e.target.value)}
                        style={{ padding: '8px 14px', borderRadius: '20px', border: '1px solid var(--border-color)', fontWeight: 700 }}
                    >
                        <option value="ALL">Tất cả lớp học</option>
                        <option value="3A1">Lớp 3A1</option>
                        <option value="3A2">Lớp 3A2</option>
                        <option value="4A1">Lớp 4A1</option>
                        <option value="4A2">Lớp 4A2</option>
                        <option value="5A1">Lớp 5A1</option>
                        <option value="5A2">Lớp 5A2</option>
                    </select>

                    <button class="btn btn-primary" onClick={handleOpenAdd}>
                        <i class="fa-solid fa-plus"></i> Thêm Học Sinh
                    </button>
                </div>
            </div>

            <div class="table-card">
                <table class="custom-table">
                    <thead>
                        <tr>
                            <th>Học Sinh</th>
                            <th>Mã HS</th>
                            <th>Khối & Lớp</th>
                            <th>Môn Tin Học</th>
                            <th>Môn Công Nghệ</th>
                            <th>Đánh Giá</th>
                            <th>Thao Tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.length === 0 ? (
                            <tr>
                                <td colSpan="7" style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
                                    <i class="fa-solid fa-folder-open" style={{ fontSize: '32px', marginBottom: '8px' }}></i>
                                    <div>Không tìm thấy dữ liệu học sinh phù hợp</div>
                                </td>
                            </tr>
                        ) : (
                            filteredStudents.map(s => {
                                const statusBadge = s.status === 'Xuất sắc' ? 'badge-success' : (s.status === 'Tốt' ? 'badge-info' : 'badge-warning');
                                return (
                                    <tr key={s.id}>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <span style={{ fontSize: '24px', background: '#F0F4FF', padding: '6px', borderRadius: '50%' }}>{s.avatar}</span>
                                                <div>
                                                    <strong style={{ color: 'var(--dark-navy)' }}>{s.name}</strong>
                                                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{s.gender} - Ngày sinh: {s.dob}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td><span style={{ fontWeight: 700, color: 'var(--primary-blue)' }}>{s.code}</span></td>
                                        <td><span class="badge badge-purple">Khối {s.grade} - Lớp {s.classId}</span></td>
                                        <td><strong style={{ color: 'var(--primary-blue)' }}>{s.scoreTin.toFixed(1)} / 10</strong></td>
                                        <td><strong style={{ color: 'var(--secondary-teal)' }}>{s.scoreCN.toFixed(1)} / 10</strong></td>
                                        <td><span class={`badge ${statusBadge}`}>{s.status}</span></td>
                                        <td>
                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                <button class="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleOpenEdit(s)} title="Sửa điểm">
                                                    <i class="fa-solid fa-pen-to-square"></i>
                                                </button>
                                                <button class="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12px', color: 'var(--accent-coral)' }} onClick={() => onDeleteStudent(s.id)} title="Xóa học sinh">
                                                    <i class="fa-solid fa-trash-can"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {/* MODAL THÊM / SỬA HỌC SINH */}
            {isModalOpen && (
                <div class="modal-backdrop show">
                    <div class="modal-card">
                        <div class="modal-header">
                            <h3 class="modal-title">{editingStudent ? `Sửa Thông Tin (${editingStudent.code})` : 'Thêm Học Sinh Mới'}</h3>
                            <button class="btn btn-secondary" style={{ padding: '6px 12px' }} onClick={() => setIsModalOpen(false)}><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div class="form-group">
                                <label>Họ và tên học sinh (*)</label>
                                <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required placeholder="Ví dụ: Nguyễn An Binh" />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                <div class="form-group">
                                    <label>Khối (*)</label>
                                    <select value={formData.grade} onChange={e => setFormData({ ...formData, grade: parseInt(e.target.value) })}>
                                        <option value={3}>Khối 3</option>
                                        <option value={4}>Khối 4</option>
                                        <option value={5}>Khối 5</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label>Lớp học (*)</label>
                                    <select value={formData.classId} onChange={e => setFormData({ ...formData, classId: e.target.value })}>
                                        <option value="3A1">Lớp 3A1</option>
                                        <option value="3A2">Lớp 3A2</option>
                                        <option value="4A1">Lớp 4A1</option>
                                        <option value="4A2">Lớp 4A2</option>
                                        <option value="5A1">Lớp 5A1</option>
                                        <option value="5A2">Lớp 5A2</option>
                                    </select>
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                <div class="form-group">
                                    <label>Điểm môn Tin học</label>
                                    <input type="number" step="0.1" min="0" max="10" value={formData.scoreTin} onChange={e => setFormData({ ...formData, scoreTin: parseFloat(e.target.value) })} />
                                </div>
                                <div class="form-group">
                                    <label>Điểm môn Công nghệ</label>
                                    <input type="number" step="0.1" min="0" max="10" value={formData.scoreCN} onChange={e => setFormData({ ...formData, scoreCN: parseFloat(e.target.value) })} />
                                </div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
                                <button type="button" class="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Hủy</button>
                                <button type="submit" class="btn btn-primary">Lưu Thông Tin</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
};
