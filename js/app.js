/**
 * Main Application Frontend Coordinator & Interactivity Engine
 * Quản lý tương tác UI, render dữ liệu từ Backend Controllers, Modal, Supabase DB & User Auth
 */

let currentTab = 'students';
let activeStudentGradeFilter = 'ALL';
let activeLessonSubjectFilter = 'ALL';
let activeLessonGradeFilter = 'ALL';
let activePlanTypeFilter = 'ALL';

// Khởi tạo ứng dụng khi DOM tải xong
document.addEventListener('DOMContentLoaded', async () => {
    initTabNavigation();
    initKeyboardSimulation();
    checkSupabaseStatusUI();
    updateUserProfileUI();

    // Nếu đã cấu hình Supabase, thử fetch dữ liệu từ Supabase Cloud
    if (window.supabaseManager && window.supabaseManager.isConnected) {
        await window.dbInstance.fetchFromSupabase();
    }

    renderAllViews();
});

// Chuyển Tab phân hệ
function initTabNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const tab = item.getAttribute('data-tab');
            switchTab(tab);
        });
    });
}

function switchTab(tabName) {
    currentTab = tabName;

    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    const activeNav = document.querySelector(`.nav-item[data-tab="${tabName}"]`);
    if (activeNav) activeNav.classList.add('active');

    document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
    const activePanel = document.getElementById(`panel-${tabName}`);
    if (activePanel) activePanel.classList.add('active');

    const actionLabel = document.getElementById('top-action-label');
    if (tabName === 'students') actionLabel.textContent = 'Thêm Học Sinh';
    else if (tabName === 'lessonplans') actionLabel.textContent = 'Tải Lên Giáo Án';
    else if (tabName === 'learning') actionLabel.textContent = 'Thêm Bài Học';
    else actionLabel.textContent = 'Thực Hiện Thao Tác';

    renderCurrentTabContent();
}

function renderAllViews() {
    updateMetricsBanner();
    renderStudentTable();
    renderLessonsGrid();
    renderLeaderboard();
    renderLessonPlansGrid();
    renderAuditLogs();
}

function renderCurrentTabContent() {
    if (currentTab === 'students') renderStudentTable();
    else if (currentTab === 'learning') renderLessonsGrid();
    else if (currentTab === 'quizzes') renderLeaderboard();
    else if (currentTab === 'lessonplans') renderLessonPlansGrid();
    else if (currentTab === 'storage') renderAuditLogs();
}

// Banner Metrics Stats & Supabase Status
function updateMetricsBanner() {
    const metrics = window.studentController.getMetrics();
    const plans = window.lessonPlanController.getLessonPlans();

    document.getElementById('stat-total-students').textContent = `${metrics.total} Em`;
    document.getElementById('stat-total-plans').textContent = `${plans.length} Tập tin`;
}

function checkSupabaseStatusUI() {
    const pill = document.getElementById('supabase-status-pill');
    const badge = document.getElementById('supabase-status-badge');

    if (window.supabaseManager && window.supabaseManager.isConnected) {
        if (pill) pill.textContent = '🟢 Đã Kết Nối Cloud';
        if (badge) {
            badge.textContent = 'Đã Kết Nối Supabase';
            badge.className = 'badge badge-success';
        }
    } else {
        if (pill) pill.textContent = '⚪ Chế Độ LocalStorage';
        if (badge) {
            badge.textContent = 'Chưa Kết Nối Cloud';
            badge.className = 'badge badge-warning';
        }
    }
}

// ============================================================
// PHÂN HỆ AUTHENTICATION (ĐĂNG NHẬP / ĐĂNG KÝ)
// ============================================================
function updateUserProfileUI() {
    const user = window.authGuard.getCurrentUser();
    const avatarEl = document.getElementById('current-user-avatar');
    const nameEl = document.getElementById('current-user-name');
    const roleEl = document.getElementById('current-user-role');
    const btnHeaderLogin = document.getElementById('btn-header-login');
    const authBtnIcon = document.getElementById('auth-btn-icon');

    if (user) {
        avatarEl.textContent = user.avatar || '👤';
        nameEl.textContent = user.fullName;
        roleEl.textContent = user.role === 'TEACHER' ? 'Giáo Viên Bộ Môn' : 'Học Sinh';
        
        if (btnHeaderLogin) btnHeaderLogin.style.display = 'none';
        if (authBtnIcon) authBtnIcon.className = 'fa-solid fa-right-from-bracket';
    } else {
        avatarEl.textContent = '👤';
        nameEl.textContent = 'Chưa Đăng Nhập';
        roleEl.textContent = 'Khách Truy Cập';

        if (btnHeaderLogin) btnHeaderLogin.style.display = 'inline-flex';
        if (authBtnIcon) authBtnIcon.className = 'fa-solid fa-right-to-bracket';
    }
}

function openAuthModal(defaultTab = 'login') {
    switchAuthTab(defaultTab);
    openModal('modal-auth');
}

function switchAuthTab(tab) {
    const loginForm = document.getElementById('form-login');
    const regForm = document.getElementById('form-register');
    const btnLogin = document.getElementById('btn-tab-login');
    const btnReg = document.getElementById('btn-tab-register');

    if (tab === 'login') {
        loginForm.style.display = 'block';
        regForm.style.display = 'none';
        btnLogin.classList.add('active');
        btnReg.classList.remove('active');
    } else {
        loginForm.style.display = 'none';
        regForm.style.display = 'block';
        btnLogin.classList.remove('active');
        btnReg.classList.add('active');
    }
}

async function handleLoginSubmit(e) {
    e.preventDefault();
    const uName = document.getElementById('login-username').value;
    const pWord = document.getElementById('login-password').value;

    showToast('🔑 Đang xác thực thông tin tài khoản...');
    const res = await window.authGuard.login({ username: uName, password: pWord });

    if (res.success) {
        showToast(`🎉 ${res.message}`);
        closeModal('modal-auth');
        updateUserProfileUI();
        renderAllViews();
    } else {
        showToast(`❌ ${res.message}`);
    }
}

async function handleRegisterSubmit(e) {
    e.preventDefault();
    const uName = document.getElementById('reg-username').value;
    const pWord = document.getElementById('reg-password').value;
    const fullName = document.getElementById('reg-fullname').value;
    const role = document.getElementById('reg-role').value;
    const avatar = document.getElementById('reg-avatar').value;

    showToast('📝 Đang tạo tài khoản và đồng bộ Supabase...');
    const res = await window.authGuard.register({
        username: uName,
        password: pWord,
        fullName: fullName,
        role: role,
        avatar: avatar
    });

    if (res.success) {
        showToast(`🎉 ${res.message}`);
        closeModal('modal-auth');
        updateUserProfileUI();
        renderAllViews();
    } else {
        showToast(`❌ ${res.message}`);
    }
}

function handleUserAuthButtonClick() {
    const user = window.authGuard.getCurrentUser();
    if (user) {
        if (confirm('Bạn có chắc chắn muốn đăng xuất tài khoản?')) {
            window.authGuard.logout();
            updateUserProfileUI();
            showToast('👋 Đã đăng xuất tài khoản!');
            renderAllViews();
        }
    } else {
        openAuthModal('login');
    }
}

// SUPABASE CONFIGURATION MODAL HANDLERS
function openSupabaseModal() {
    const urlInput = document.getElementById('supabase-url-input');
    const keyInput = document.getElementById('supabase-key-input');

    if (window.supabaseManager) {
        urlInput.value = window.supabaseManager.url || '';
        keyInput.value = window.supabaseManager.anonKey || '';
    }

    openModal('modal-supabase');
}

async function handleSaveSupabaseConfig(e) {
    e.preventDefault();
    const url = document.getElementById('supabase-url-input').value;
    const anonKey = document.getElementById('supabase-key-input').value;

    const isSuccess = window.supabaseManager.saveCredentials(url, anonKey);
    if (isSuccess) {
        showToast('🔄 Đang kiểm tra kết nối Supabase Cloud...');
        const testRes = await window.supabaseManager.testConnection();
        if (testRes.success) {
            showToast('✅ Kết nối Supabase PostgreSQL thành công!');
            checkSupabaseStatusUI();
            closeModal('modal-supabase');
            await window.dbInstance.fetchFromSupabase();
            renderAllViews();
        } else {
            showToast('⚠️ Kết nối thất bại: ' + testRes.message);
        }
    } else {
        showToast('❌ Cấu hình không hợp lệ!');
    }
}

function handleClearSupabaseConfig() {
    if (confirm('Bạn có muốn xóa cấu hình Supabase và quay lại CSDL LocalStorage?')) {
        window.supabaseManager.clearCredentials();
        checkSupabaseStatusUI();
        closeModal('modal-supabase');
        showToast('ℹ️ Đã xóa kết nối Supabase.');
    }
}

async function syncDataToSupabaseCloud() {
    if (!window.supabaseManager || !window.supabaseManager.isConnected) {
        showToast('Hãy nhập URL và Anon Key Supabase trước!');
        openSupabaseModal();
        return;
    }

    showToast('☁️ Đang đẩy dữ liệu lên Supabase Cloud...');
    const res = await window.dbInstance.syncToSupabase();
    if (res.success) {
        showToast('🎉 ' + res.message);
    } else {
        showToast('❌ ' + res.message);
    }
}

function exportSupabaseSQLFile() {
    const link = document.createElement('a');
    link.href = 'database/supabase_schema.sql';
    link.download = 'supabase_schema.sql';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('📥 Đã tải xuống file SQL Schema Supabase!');
}

// ============================================================
// PHÂN HỆ 1: QUẢN LÝ HỌC SINH
// ============================================================
function filterStudentsByGrade(grade, btnEl) {
    activeStudentGradeFilter = grade;
    if (btnEl) {
        btnEl.parentElement.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
        btnEl.classList.add('active');
    }
    renderStudentTable();
}

function renderStudentTable() {
    const classFilter = document.getElementById('select-class-filter').value;
    const searchInput = document.getElementById('global-search-input').value;

    const students = window.studentController.getStudents({
        grade: activeStudentGradeFilter,
        classId: classFilter,
        search: searchInput
    });

    const tbody = document.getElementById('student-table-body');
    if (students.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 30px; color: var(--text-muted);">
                    <i class="fa-solid fa-folder-open" style="font-size: 32px; margin-bottom: 8px;"></i>
                    <div>Không tìm thấy dữ liệu học sinh phù hợp</div>
                </td>
            </tr>`;
        return;
    }

    tbody.innerHTML = students.map(s => {
        const statusBadge = s.status === 'Xuất sắc' ? 'badge-success' : (s.status === 'Tốt' ? 'badge-info' : 'badge-warning');
        return `
            <tr>
                <td>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <span style="font-size: 24px; background: #F0F4FF; padding: 6px; border-radius: 50%;">${s.avatar}</span>
                        <div>
                            <strong style="color: var(--dark-navy);">${s.name}</strong>
                            <div style="font-size: 11px; color: var(--text-muted);">${s.gender} - Ngày sinh: ${s.dob}</div>
                        </div>
                    </div>
                </td>
                <td><span style="font-weight: 700; color: var(--primary-blue);">${s.code}</span></td>
                <td><span class="badge badge-purple">Khối ${s.grade} - Lớp ${s.classId}</span></td>
                <td><strong style="color: var(--primary-blue);">${s.scoreTin.toFixed(1)} / 10</strong></td>
                <td><strong style="color: var(--secondary-teal);">${s.scoreCN.toFixed(1)} / 10</strong></td>
                <td><span class="badge ${statusBadge}">${s.status}</span></td>
                <td>
                    <div style="display: flex; gap: 8px;">
                        <button class="btn btn-secondary" style="padding: 6px 12px; font-size: 12px;" onclick="openEditStudentModal('${s.id}')" title="Sửa điểm / thông tin">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button class="btn btn-secondary" style="padding: 6px 12px; font-size: 12px; color: var(--accent-coral);" onclick="handleDeleteStudent('${s.id}')" title="Xóa học sinh">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </td>
            </tr>`;
    }).join('');
}

function openEditStudentModal(id) {
    const student = window.studentController.getStudents().find(s => s.id === id);
    if (!student) return;

    document.getElementById('modal-student-title').textContent = `Sửa Thông Tin Học Sinh (${student.code})`;
    document.getElementById('student-edit-id').value = student.id;
    document.getElementById('student-name').value = student.name;
    document.getElementById('student-grade').value = student.grade;
    updateClassDropdownOptions();
    document.getElementById('student-class').value = student.classId;
    document.getElementById('student-gender').value = student.gender;
    document.getElementById('student-avatar').value = student.avatar;
    document.getElementById('student-score-tin').value = student.scoreTin;
    document.getElementById('student-score-cn').value = student.scoreCN;

    openModal('modal-student');
}

async function handleSaveStudent(e) {
    e.preventDefault();
    const id = document.getElementById('student-edit-id').value;
    const data = {
        name: document.getElementById('student-name').value,
        grade: document.getElementById('student-grade').value,
        classId: document.getElementById('student-class').value,
        gender: document.getElementById('student-gender').value,
        avatar: document.getElementById('student-avatar').value,
        scoreTin: document.getElementById('student-score-tin').value,
        scoreCN: document.getElementById('student-score-cn').value
    };

    let res;
    if (id) {
        res = window.studentController.updateStudent(id, data);
    } else {
        res = window.studentController.addStudent(data);
    }

    if (res.success) {
        showToast(res.message);
        closeModal('modal-student');
        renderStudentTable();
        updateMetricsBanner();

        if (window.supabaseManager && window.supabaseManager.isConnected) {
            window.dbInstance.syncToSupabase();
        }
    }
}

function handleDeleteStudent(id) {
    if (confirm('Bạn có chắc chắn muốn xóa học sinh này khỏi CSDL?')) {
        const res = window.studentController.deleteStudent(id);
        if (res.success) {
            showToast(res.message);
            renderStudentTable();
            updateMetricsBanner();

            if (window.supabaseManager && window.supabaseManager.isConnected) {
                window.dbInstance.syncToSupabase();
            }
        }
    }
}

function updateClassDropdownOptions() {
    const grade = document.getElementById('student-grade').value;
    const classSelect = document.getElementById('student-class');
    if (grade == '3') {
        classSelect.innerHTML = `<option value="3A1">Lớp 3A1</option><option value="3A2">Lớp 3A2</option>`;
    } else if (grade == '4') {
        classSelect.innerHTML = `<option value="4A1">Lớp 4A1</option><option value="4A2">Lớp 4A2</option>`;
    } else {
        classSelect.innerHTML = `<option value="5A1">Lớp 5A1</option><option value="5A2">Lớp 5A2</option>`;
    }
}

// ============================================================
// PHÂN HỆ 2: HỌC TẬP
// ============================================================
function filterLessonsBySubject(subject, btnEl) {
    activeLessonSubjectFilter = subject;
    if (btnEl) {
        btnEl.parentElement.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
        btnEl.classList.add('active');
    }
    renderLessonsGrid();
}

function filterLessonsByGrade(grade, btnEl) {
    activeLessonGradeFilter = grade;
    if (btnEl) {
        btnEl.parentElement.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
        btnEl.classList.add('active');
    }
    renderLessonsGrid();
}

function renderLessonsGrid() {
    const searchInput = document.getElementById('global-search-input').value;
    const lessons = window.curriculumController.getLessons({
        subject: activeLessonSubjectFilter,
        grade: activeLessonGradeFilter,
        search: searchInput
    });

    const container = document.getElementById('lessons-grid');
    if (lessons.length === 0) {
        container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">Chưa có bài học phù hợp</div>`;
        return;
    }

    container.innerHTML = lessons.map(l => {
        const subjectTag = l.subject === 'TINHOC' ? 
            '<span class="badge badge-info"><i class="fa-solid fa-desktop"></i> Môn Tin Học</span>' : 
            '<span class="badge badge-warning"><i class="fa-solid fa-gear"></i> Môn Công Nghệ</span>';

        return `
            <div class="lesson-card">
                <div>
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;">
                        <div class="card-icon">${l.icon}</div>
                        <div>${subjectTag} <span class="badge badge-purple">Khối ${l.grade}</span></div>
                    </div>
                    <div class="card-unit">${l.unit}</div>
                    <h3 class="card-title">${l.title}</h3>
                    <p class="card-desc">${l.summary}</p>
                </div>
                <div class="card-footer">
                    <span style="font-size: 12px; font-weight: 700; color: var(--text-muted);"><i class="fa-regular fa-clock"></i> ${l.duration} Phút</span>
                    <button class="btn btn-secondary" style="padding: 6px 14px; font-size: 12px;" onclick="viewLessonDetail('${l.id}')">
                        Xem Bài Học <i class="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            </div>`;
    }).join('');
}

function viewLessonDetail(id) {
    const lesson = window.curriculumController.getLessons().find(l => l.id === id);
    if (lesson) {
        alert(`📖 NỘI DUNG BÀI HỌC SGK:\n\n- ${lesson.title}\n- Thuộc ${lesson.unit}\n- Môn: ${lesson.subject === 'TINHOC' ? 'Tin Học' : 'Công Nghệ'} (Khối ${lesson.grade})\n\nNội dung tóm tắt: ${lesson.summary}`);
    }
}

function initKeyboardSimulation() {
    window.addEventListener('keydown', (e) => {
        if (currentTab !== 'learning') return;
        const key = e.key.toUpperCase();
        const feedback = document.getElementById('keyboard-feedback');
        const keyF = document.getElementById('key-f');
        const keyJ = document.getElementById('key-j');

        if (!feedback) return;

        if (key === 'F') {
            keyF.style.transform = 'translateY(4px)';
            keyF.style.boxShadow = 'none';
            feedback.textContent = '🎉 Giỏi lắm! Phím F là vị trí đặt ngón trỏ tay trái!';
            feedback.style.color = '#3A86FF';
            setTimeout(() => { keyF.style.transform = 'none'; keyF.style.boxShadow = '0 4px 0 var(--primary-blue)'; }, 200);
        } else if (key === 'J') {
            keyJ.style.transform = 'translateY(4px)';
            keyJ.style.boxShadow = 'none';
            feedback.textContent = '🌟 Xuất sắc! Phím J là vị trí đặt ngón trỏ tay phải!';
            feedback.style.color = '#FF006E';
            setTimeout(() => { keyJ.style.transform = 'none'; keyJ.style.boxShadow = '0 4px 0 var(--accent-coral)'; }, 200);
        }
    });
}

function runCraftSimulation() {
    const s1 = document.getElementById('step-1');
    const s2 = document.getElementById('step-2');
    const s3 = document.getElementById('step-3');

    s1.style.transform = 'scale(1.2)';
    setTimeout(() => {
        s1.style.transform = 'scale(1)';
        s2.style.transform = 'scale(1.2)';
    }, 400);

    setTimeout(() => {
        s2.style.transform = 'scale(1)';
        s3.style.transform = 'scale(1.2)';
    }, 800);

    setTimeout(() => {
        s3.style.transform = 'scale(1)';
        showToast('⚙️ Đã hoàn thành mô hình bập bênh kỹ thuật Công nghệ!');
    }, 1200);
}

// ============================================================
// PHÂN HỆ 3: KIỂM TRA, ÔN TẬP & GAMIFICATION
// ============================================================
let quizState = {
    questions: [],
    currentIndex: 0,
    answers: {},
    timeSpent: 0,
    timerInterval: null
};

function startQuizSession() {
    const subject = document.getElementById('quiz-subject-select').value;
    const grade = document.getElementById('quiz-grade-select').value;

    const questions = window.assessmentController.getQuestions({ subject, grade });
    if (questions.length === 0) {
        showToast('Chưa có câu hỏi cho môn học và khối này!');
        return;
    }

    quizState = {
        questions: questions,
        currentIndex: 0,
        answers: {},
        timeSpent: 0,
        subject: subject,
        grade: grade,
        timerInterval: setInterval(() => { quizState.timeSpent++; updateQuizTimerUI(); }, 1000)
    };

    renderQuestionCard();
}

function updateQuizTimerUI() {
    const timerEl = document.getElementById('quiz-timer-sec');
    if (timerEl) {
        const mins = Math.floor(quizState.timeSpent / 60).toString().padStart(2, '0');
        const secs = (quizState.timeSpent % 60).toString().padStart(2, '0');
        timerEl.textContent = `${mins}:${secs}`;
    }
}

function renderQuestionCard() {
    const q = quizState.questions[quizState.currentIndex];
    const container = document.getElementById('quiz-box-container');

    const totalQ = quizState.questions.length;
    const currentQNum = quizState.currentIndex + 1;

    container.innerHTML = `
        <div class="quiz-header">
            <div>
                <span class="badge badge-purple" style="font-size: 13px;">Câu hỏi ${currentQNum} / ${totalQ}</span>
                <span class="badge badge-info" style="margin-left: 8px;">Môn ${q.subject === 'TINHOC' ? 'Tin Học' : 'Công Nghệ'} Khối ${q.grade}</span>
            </div>
            <div class="quiz-timer">
                <i class="fa-regular fa-clock"></i> <span id="quiz-timer-sec">00:00</span>
            </div>
        </div>

        <div class="question-box">
            <h3 class="question-text">${q.question}</h3>
            <div class="options-grid">
                ${['A', 'B', 'C', 'D'].map(optKey => {
                    const isSelected = quizState.answers[q.id] === optKey;
                    return `
                        <button class="option-btn ${isSelected ? 'selected' : ''}" onclick="selectQuizOption('${q.id}', '${optKey}')">
                            <span style="background: rgba(0,0,0,0.06); width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 800;">${optKey}</span>
                            <span>${q.options[optKey]}</span>
                        </button>`;
                }).join('')}
            </div>
        </div>

        <div style="display: flex; justify-content: space-between; margin-top: 24px; padding-top: 16px; border-top: 1px dashed var(--border-color);">
            <button class="btn btn-secondary" ${quizState.currentIndex === 0 ? 'disabled' : ''} onclick="prevQuestion()">
                <i class="fa-solid fa-chevron-left"></i> Câu Trước
            </button>
            ${currentQNum === totalQ ? 
                `<button class="btn btn-accent" onclick="submitQuizFinal()"><i class="fa-solid fa-paper-plane"></i> Nộp Bài Kiểm Tra</button>` :
                `<button class="btn btn-primary" onclick="nextQuestion()">Câu Tiếp <i class="fa-solid fa-chevron-right"></i></button>`
            }
        </div>`;

    updateQuizTimerUI();
}

function selectQuizOption(questionId, optionKey) {
    quizState.answers[questionId] = optionKey;
    renderQuestionCard();
}

function prevQuestion() {
    if (quizState.currentIndex > 0) {
        quizState.currentIndex--;
        renderQuestionCard();
    }
}

function nextQuestion() {
    if (quizState.currentIndex < quizState.questions.length - 1) {
        quizState.currentIndex++;
        renderQuestionCard();
    }
}

function submitQuizFinal() {
    clearInterval(quizState.timerInterval);

    const currentUser = window.authGuard.getCurrentUser();
    const res = window.assessmentController.submitQuiz({
        studentId: currentUser ? currentUser.id : 'HS301',
        studentName: currentUser ? currentUser.fullName : 'Nguyễn An Binh',
        grade: quizState.grade,
        subject: quizState.subject,
        answers: quizState.answers,
        timeSpentSecs: quizState.timeSpent
    });

    if (res.success) {
        document.getElementById('quiz-result-score').textContent = `${res.score} / 10 ĐIỂM`;
        document.getElementById('quiz-result-badge').textContent = `${res.badge}`;
        document.getElementById('quiz-result-text').textContent = `Em làm đúng ${res.correctCount}/${res.total} câu trong thời gian ${res.timeSpentSecs} giây.`;

        openModal('modal-quiz-result');
        renderLeaderboard();
        renderStudentTable();
        updateMetricsBanner();
    }
}

function renderLeaderboard() {
    const leaderboard = window.assessmentController.getLeaderboard();
    const tbody = document.getElementById('leaderboard-table-body');

    if (!tbody) return;
    if (leaderboard.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted);">Chưa có lượt nộp bài kiểm tra</td></tr>`;
        return;
    }

    tbody.innerHTML = leaderboard.map(r => `
        <tr>
            <td><strong>${r.studentName}</strong></td>
            <td><span class="badge badge-purple">Khối ${r.grade}</span></td>
            <td>${r.subject === 'TINHOC' ? 'Tin Học' : 'Công Nghệ'}</td>
            <td><strong style="color: var(--primary-blue);">${r.score} Điểm</strong></td>
            <td><span class="badge badge-success">${r.badge}</span></td>
            <td><span style="font-size: 12px; color: var(--text-muted);">${r.date}</span></td>
        </tr>`).join('');
}

// ============================================================
// PHÂN HỆ 4: KẾ HOẠCH BÀI DẠY
// ============================================================
function filterPlansByType(type, btnEl) {
    activePlanTypeFilter = type;
    if (btnEl) {
        btnEl.parentElement.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
        btnEl.classList.add('active');
    }
    renderLessonPlansGrid();
}

function renderLessonPlansGrid() {
    const searchInput = document.getElementById('global-search-input').value;
    const plans = window.lessonPlanController.getLessonPlans({
        fileType: activePlanTypeFilter,
        search: searchInput
    });

    const container = document.getElementById('plans-grid');
    if (plans.length === 0) {
        container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">Chưa có Kế hoạch bài dạy nào</div>`;
        return;
    }

    container.innerHTML = plans.map(p => {
        const isPptx = p.fileType === 'PPTX';
        const fileIcon = isPptx ? 
            '<i class="fa-solid fa-file-powerpoint" style="color: #D97706; font-size: 32px;"></i>' : 
            '<i class="fa-solid fa-file-word" style="color: #2563EB; font-size: 32px;"></i>';

        const fileBadge = isPptx ? 'badge-warning' : 'badge-info';

        return `
            <div class="lesson-card">
                <div>
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
                        <div>${fileIcon}</div>
                        <div>
                            <span class="badge ${fileBadge}">${p.fileType}</span>
                            <span class="badge badge-purple">Khối ${p.grade}</span>
                        </div>
                    </div>
                    <h3 class="card-title" style="font-size: 15px;">${p.title}</h3>
                    <p class="card-desc" style="font-size: 12px;">${p.content}</p>
                </div>
                <div style="margin-top: 14px;">
                    <div style="font-size: 11px; color: var(--text-muted); margin-bottom: 12px;">
                        Tác giả: <strong>${p.author}</strong> • Dung lượng: ${p.fileSize}
                    </div>
                    <div style="display: flex; gap: 8px;">
                        <button class="btn btn-primary" style="flex: 1; justify-content: center; font-size: 12px; padding: 8px 12px;" onclick="downloadLessonFile('${p.id}')">
                            <i class="fa-solid fa-download"></i> Tải File (${p.fileType})
                        </button>
                        <button class="btn btn-secondary" style="padding: 8px 12px; font-size: 12px; color: var(--accent-coral);" onclick="deleteLessonPlanItem('${p.id}')" title="Xóa giáo án">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </div>
            </div>`;
    }).join('');
}

function openUploadPlanModal() {
    openModal('modal-plan');
}

function handleSaveLessonPlan(e) {
    e.preventDefault();
    const data = {
        title: document.getElementById('plan-title').value,
        subject: document.getElementById('plan-subject').value,
        grade: document.getElementById('plan-grade').value,
        fileType: document.getElementById('plan-type').value,
        content: document.getElementById('plan-content').value
    };

    const res = window.lessonPlanController.addLessonPlan(data);
    if (res.success) {
        showToast(res.message);
        closeModal('modal-plan');
        renderLessonPlansGrid();
        updateMetricsBanner();

        if (window.supabaseManager && window.supabaseManager.isConnected) {
            window.dbInstance.syncToSupabase();
        }
    }
}

function downloadLessonFile(id) {
    const res = window.lessonPlanController.downloadFile(id);
    if (res.success) {
        showToast(`📁 ${res.message}`);
    }
}

function deleteLessonPlanItem(id) {
    if (confirm('Bạn có chắc chắn muốn xóa file giáo án này?')) {
        const res = window.lessonPlanController.deleteLessonPlan(id);
        if (res.success) {
            showToast(res.message);
            renderLessonPlansGrid();
            updateMetricsBanner();

            if (window.supabaseManager && window.supabaseManager.isConnected) {
                window.dbInstance.syncToSupabase();
            }
        }
    }
}

// ============================================================
// PHÂN HỆ 5: LƯU TRỮ & AUDIT LOGS
// ============================================================
function renderAuditLogs() {
    const logs = window.dbInstance.data.auditLogs;
    const tbody = document.getElementById('audit-logs-body');

    if (!tbody) return;
    tbody.innerHTML = logs.map(l => `
        <tr>
            <td style="color: var(--text-muted); font-size: 11px;">${l.timestamp}</td>
            <td><span class="badge badge-info">${l.action}</span></td>
            <td>${l.details}</td>
        </tr>`).join('');
}

function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add('show');
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove('show');
}

function openContextModal() {
    if (currentTab === 'students') {
        document.getElementById('student-edit-id').value = '';
        document.getElementById('form-student').reset();
        document.getElementById('modal-student-title').textContent = 'Thêm Học Sinh Mới';
        openModal('modal-student');
    } else if (currentTab === 'lessonplans') {
        openUploadPlanModal();
    } else {
        showToast('Hãy chọn phân hệ Quản lý Học sinh hoặc Kế hoạch bài dạy để thêm mới!');
    }
}

function handleGlobalSearch() {
    renderCurrentTabContent();
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #06D6A0;"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
