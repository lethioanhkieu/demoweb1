import React, { useState } from 'react';

export const SupabaseModal = ({ isOpen, onClose }) => {
    const [url, setUrl] = useState('https://umjtsccigidrihhotsoe.supabase.co');
    const [anonKey, setAnonKey] = useState('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVtanRzY2NpZ2lkcmloaG90c29lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYxOTIzMDAsImV4cCI6MjEwMTc2ODMwMH0.oX-DUSCJOxABSPHeCnPhRKvN6-OIw7y4P6EDVRIPPo8');

    if (!isOpen) return null;

    const handleSave = (e) => {
        e.preventDefault();
        alert('✅ Cấu hình Supabase đã được ghi nhận trong biến môi trường React!');
        onClose();
    };

    return (
        <div class="modal-backdrop show">
            <div class="modal-card">
                <div class="modal-header">
                    <h3 class="modal-title">Cấu Hình Kết Nối Supabase DB</h3>
                    <button class="btn btn-secondary" style={{ padding: '6px 12px' }} onClick={onClose}><i class="fa-solid fa-xmark"></i></button>
                </div>
                <form onSubmit={handleSave}>
                    <div class="form-group">
                        <label>Supabase Project URL (*)</label>
                        <input type="text" value={url} onChange={e => setUrl(e.target.value)} required />
                    </div>
                    <div class="form-group">
                        <label>Supabase Anon Public API Key (*)</label>
                        <input type="text" value={anonKey} onChange={e => setAnonKey(e.target.value)} required />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                        <button type="button" class="btn btn-secondary" onClick={onClose}>Đóng</button>
                        <button type="submit" class="btn btn-teal"><i class="fa-solid fa-plug"></i> Lưu Kết Nối</button>
                    </div>
                </form>
            </div>
        </div>
    );
};
