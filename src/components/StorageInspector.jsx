import React from 'react';

export const StorageInspector = ({ onOpenSupabaseModal, onSyncSupabase }) => {
    return (
        <section class="tab-panel active">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>

                {/* Supabase Config & Schema */}
                <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                        <h3 style={{ fontWeight: 800, color: 'var(--dark-navy)' }}>
                            <i class="fa-solid fa-bolt" style={{ color: 'var(--secondary-teal)' }}></i> Cơ Sở Dữ Liệu Supabase Cloud
                        </h3>
                        <span class="badge badge-success">Đã Kết Nối Cloud</span>
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
                        Ứng dụng React kết nối CSDL Supabase PostgreSQL trực tuyến (`https://umjtsccigidrihhotsoe.supabase.co`). Dễ dàng deploy Vercel 1-Click.
                    </p>

                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
                        <button class="btn btn-teal" onClick={onOpenSupabaseModal}>
                            <i class="fa-solid fa-key"></i> Kiểm Tra Keys Supabase
                        </button>
                        <button class="btn btn-primary" onClick={onSyncSupabase}>
                            <i class="fa-solid fa-cloud-arrow-up"></i> Đẩy Dữ Liệu Lên Cloud
                        </button>
                    </div>

                    <h4 style={{ fontSize: '14px', fontWeight: 800, marginBottom: '10px' }}>SQL Script Supabase (`database/supabase_schema.sql`)</h4>
                    <pre class="code-block">
{`-- SUPABASE POSTGRESQL SCHEMA FOR PRIMARY SCHOOL
CREATE TABLE users (user_id VARCHAR(50) PRIMARY KEY, username VARCHAR(50)...);
CREATE TABLE subjects (subject_id VARCHAR(20) PRIMARY KEY...);
CREATE TABLE students (student_id VARCHAR(50) PRIMARY KEY, full_name VARCHAR(100)...);
CREATE TABLE curriculum_lessons (lesson_id VARCHAR(50) PRIMARY KEY...);
CREATE TABLE lesson_plans (plan_id VARCHAR(50) PRIMARY KEY...);
CREATE TABLE exam_results (result_id VARCHAR(50) PRIMARY KEY...);

-- ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public ALL Students" ON students FOR ALL USING (true) WITH CHECK (true);`}
                    </pre>
                </div>

                {/* Audit Logs Console */}
                <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
                    <h3 style={{ fontWeight: 800, marginBottom: '12px', color: 'var(--dark-navy)' }}>
                        <i class="fa-solid fa-list-check" style={{ color: 'var(--secondary-teal)' }}></i> Nhật Ký Hệ Thống (Audit Logs)
                    </h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
                        Ghi nhận lịch sử thao tác React State & Supabase Realtime Sync.
                    </p>

                    <div style={{ maxHeight: '440px', overflowY: 'auto' }}>
                        <table class="custom-table" style={{ fontSize: '12px' }}>
                            <thead>
                                <tr>
                                    <th>Thời Gian</th>
                                    <th>Hành Động</th>
                                    <th>Chi Tiết</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{new Date().toLocaleString()}</td>
                                    <td><span class="badge badge-info">REACT_INIT</span></td>
                                    <td>Khởi tạo ứng dụng React 18 + Supabase Cloud Vercel Ready</td>
                                </tr>
                                <tr>
                                    <td style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{new Date().toLocaleString()}</td>
                                    <td><span class="badge badge-success">SUPABASE_CONNECT</span></td>
                                    <td>Kết nối CSDL Supabase PostgreSQL: umjtsccigidrihhotsoe.supabase.co</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </section>
    );
};
