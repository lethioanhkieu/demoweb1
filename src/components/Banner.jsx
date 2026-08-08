import React from 'react';

export const Banner = ({ studentCount, planCount }) => {
    return (
        <header class="top-header-banner">
            <img src="/banner.jpg" alt="Banner Tin Học & Công Nghệ Tiểu Học" class="banner-img-bg" />
            <div class="banner-content">
                <div class="banner-badge">
                    <i class="fa-solid fa-sparkles"></i> React 18 + Supabase Cloud + Vercel
                </div>
                <h1 class="banner-title">Quản Lý Tin Học & Công Nghệ</h1>
                <p class="banner-desc">
                    Hệ thống Web App chuyên nghiệp xây dựng trên React 18 & Supabase PostgreSQL. Dễ dàng triển khai 1-Click trên Vercel cho Giáo viên và Học sinh Khối 3, Khối 4, Khối 5.
                </p>
                <div class="banner-stats">
                    <div class="stat-pill">
                        <i class="fa-solid fa-user-graduate"></i>
                        <div>
                            <div class="stat-value">{studentCount} Em</div>
                            <div class="stat-text">Học sinh 3 khối</div>
                        </div>
                    </div>
                    <div class="stat-pill">
                        <i class="fa-solid fa-chalkboard-user"></i>
                        <div>
                            <div class="stat-value">6 Lớp</div>
                            <div class="stat-text">Khối 3, 4, 5</div>
                        </div>
                    </div>
                    <div class="stat-pill">
                        <i class="fa-solid fa-file-word"></i>
                        <div>
                            <div class="stat-value">{planCount} Tập tin</div>
                            <div class="stat-text">Giáo án Word/PPT</div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};
