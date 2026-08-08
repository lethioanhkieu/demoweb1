/**
 * Database Engine - Simulated Relational Database for Primary School Informatics & Tech System
 * LocalStorage / In-Memory persistence with SQL & JSON backup support
 */

class PrimarySchoolDB {
    constructor() {
        this.STORAGE_KEY = 'PRIMARY_SCHOOL_EDU_DB_V1';
        this.data = null;
        this.init();
    }

    init() {
        const stored = localStorage.getItem(this.STORAGE_KEY);
        if (stored) {
            try {
                this.data = JSON.parse(stored);
            } catch (e) {
                console.error("Lỗi parse CSDL, khởi tạo lại seed data", e);
                this.data = this.getSeedData();
                this.save();
            }
        } else {
            this.data = this.getSeedData();
            this.save();
        }
    }

    save() {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.data));
    }

    resetToDefault() {
        this.data = this.getSeedData();
        this.save();
        return this.data;
    }

    getSeedData() {
        return {
            classes: [
                { id: '3A1', name: 'Lớp 3A1', grade: 3, teacher: 'Cô Nguyễn Thị Hoa', totalStudents: 32 },
                { id: '3A2', name: 'Lớp 3A2', grade: 3, teacher: 'Thầy Trần Văn Minh', totalStudents: 30 },
                { id: '4A1', name: 'Lớp 4A1', grade: 4, teacher: 'Cô Phạm Mai Anh', totalStudents: 34 },
                { id: '4A2', name: 'Lớp 4A2', grade: 4, teacher: 'Thầy Lê Hoàng Nam', totalStudents: 31 },
                { id: '5A1', name: 'Lớp 5A1', grade: 5, teacher: 'Cô Vũ Bích Ngọc', totalStudents: 35 },
                { id: '5A2', name: 'Lớp 5A2', grade: 5, teacher: 'Thầy Đỗ Minh Khoa', totalStudents: 33 }
            ],
            students: [
                // Khối 3
                { id: 'HS301', code: 'HS2026-301', name: 'Nguyễn An Binh', gender: 'Nam', grade: 3, classId: '3A1', dob: '2017-03-15', scoreTin: 9.5, scoreCN: 9.0, status: 'Xuất sắc', avatar: '🐱' },
                { id: 'HS302', code: 'HS2026-302', name: 'Trần Bảo Ngọc', gender: 'Nữ', grade: 3, classId: '3A1', dob: '2017-06-20', scoreTin: 8.5, scoreCN: 9.5, status: 'Tốt', avatar: '🐰' },
                { id: 'HS303', code: 'HS2026-303', name: 'Lê Minh Cường', gender: 'Nam', grade: 3, classId: '3A2', dob: '2017-11-05', scoreTin: 9.0, scoreCN: 8.0, status: 'Tốt', avatar: '🦁' },
                { id: 'HS304', code: 'HS2026-304', name: 'Phạm Thu Thảo', gender: 'Nữ', grade: 3, classId: '3A2', dob: '2017-01-12', scoreTin: 10.0, scoreCN: 10.0, status: 'Xuất sắc', avatar: '🦄' },
                { id: 'HS305', code: 'HS2026-305', name: 'Đoàn Quang Dũng', gender: 'Nam', grade: 3, classId: '3A1', dob: '2017-08-30', scoreTin: 7.5, scoreCN: 8.5, status: 'Đạt', avatar: '🐼' },
                
                // Khối 4
                { id: 'HS401', code: 'HS2026-401', name: 'Vũ Đức Anh', gender: 'Nam', grade: 4, classId: '4A1', dob: '2016-04-18', scoreTin: 9.0, scoreCN: 8.5, status: 'Tốt', avatar: '🐯' },
                { id: 'HS402', code: 'HS2026-402', name: 'Hoàng Phương Anh', gender: 'Nữ', grade: 4, classId: '4A1', dob: '2016-09-22', scoreTin: 9.8, scoreCN: 9.5, status: 'Xuất sắc', avatar: '🦊' },
                { id: 'HS403', code: 'HS2026-403', name: 'Đặng Tuấn Kiệt', gender: 'Nam', grade: 4, classId: '4A2', dob: '2016-02-14', scoreTin: 8.0, scoreCN: 9.0, status: 'Tốt', avatar: '🐻' },
                { id: 'HS404', code: 'HS2026-404', name: 'Bùi Mỹ Linh', gender: 'Nữ', grade: 4, classId: '4A2', dob: '2016-12-01', scoreTin: 9.5, scoreCN: 9.0, status: 'Xuất sắc', avatar: '🐨' },
                
                // Khối 5
                { id: 'HS501', code: 'HS2026-501', name: 'Nông Văn Thắng', gender: 'Nam', grade: 5, classId: '5A1', dob: '2015-05-10', scoreTin: 10.0, scoreCN: 9.5, status: 'Xuất sắc', avatar: '🐉' },
                { id: 'HS502', code: 'HS2026-502', name: 'Lý Thanh Hà', gender: 'Nữ', grade: 5, classId: '5A1', dob: '2015-07-25', scoreTin: 9.2, scoreCN: 8.8, status: 'Tốt', avatar: '🦉' },
                { id: 'HS503', code: 'HS2026-503', name: 'Mai Quốc Huy', gender: 'Nam', grade: 5, classId: '5A2', dob: '2015-10-31', scoreTin: 8.8, scoreCN: 9.2, status: 'Tốt', avatar: '🚀' },
                { id: 'HS504', code: 'HS2026-504', name: 'Ngô Khánh Vân', gender: 'Nữ', grade: 5, classId: '5A2', dob: '2015-03-08', scoreTin: 9.6, scoreCN: 10.0, status: 'Xuất sắc', avatar: '👑' }
            ],
            lessons: [
                // Khối 3 - Tin học
                { id: 'TH3-01', subject: 'TINHOC', grade: 3, unit: 'Chủ đề A: Máy tính và em', title: 'Bài 1: Thông tin và quyết định', duration: 35, summary: 'Học sinh nhận biết thông tin qua hình ảnh, âm thanh và đưa ra quyết định phù hợp.', icon: '💻' },
                { id: 'TH3-02', subject: 'TINHOC', grade: 3, unit: 'Chủ đề A: Máy tính và em', title: 'Bài 2: Thành phần của máy tính', duration: 35, summary: 'Nhận biết 4 bộ phận chính: Màn hình, Thân máy, Bàn phím và Chuột.', icon: '🖥️' },
                { id: 'TH3-03', subject: 'TINHOC', grade: 3, unit: 'Chủ đề C: Tổ chức lưu trữ', title: 'Bài 3: Tập gõ bàn phím hàng phím cơ sở', duration: 35, summary: 'Đặt 8 ngón tay trên hàng phím cơ sở (A, S, D, F và J, K, L, ;).', icon: '⌨️' },
                { id: 'TH3-04', subject: 'TINHOC', grade: 3, unit: 'Chủ đề E: Ứng dụng tin học', title: 'Bài 4: Tập vẽ tranh đơn giản trên MS Paint', duration: 35, summary: 'Sử dụng công cụ Cọ vẽ, Hình chữ nhật, Tô màu để sáng tạo bức tranh em yêu thích.', icon: '🎨' },

                // Khối 3 - Công nghệ
                { id: 'CN3-01', subject: 'CONGNGHE', grade: 3, unit: 'Chủ đề 1: Công nghệ và đời sống', title: 'Bài 1: Tự nhiên và công nghệ', duration: 35, summary: 'Phân biệt sản phẩm tự nhiên (cây cối, núi đồi) và sản phẩm công nghệ (bàn ghế, quạt máy).', icon: '🌳' },
                { id: 'CN3-02', subject: 'CONGNGHE', grade: 3, unit: 'Chủ đề 1: Công nghệ và đời sống', title: 'Bài 2: Sử dụng dụng cụ học tập an toàn', duration: 35, summary: 'Cách cầm kéo, thước kẻ, bút chì an toàn tránh gây tổn thương.', icon: '✂️' },
                { id: 'CN3-03', subject: 'CONGNGHE', grade: 3, unit: 'Chủ đề 2: Thủ công kỹ thuật', title: 'Bài 3: Gấp hình con vật bằng giấy màu', duration: 35, summary: 'Thực hành các nếp gấp cơ bản để làm con thỏ, con ếch nhảy.', icon: '🐸' },

                // Khối 4 - Tin học
                { id: 'TH4-01', subject: 'TINHOC', grade: 4, unit: 'Chủ đề D: Đạo đức & Pháp luật', title: 'Bài 1: Bản quyền phần mềm và an toàn Internet', duration: 35, summary: 'Tôn trọng bản quyền tác giả và quy tắc không chia sẻ thông tin cá nhân trên mạng.', icon: '🛡️' },
                { id: 'TH4-02', subject: 'TINHOC', grade: 4, unit: 'Chủ đề E: Soạn thảo văn bản', title: 'Bài 2: Định dạng đoạn văn bản trong MS Word', duration: 35, summary: 'Căn lề, chỉnh phông chữ, cỡ chữ, màu chữ và kiểu chữ Đậm, Nghiêng, Gạch chân.', icon: '📄' },
                { id: 'TH4-03', subject: 'TINHOC', grade: 4, unit: 'Chủ đề E: Soạn thảo văn bản', title: 'Bài 3: Chèn hình ảnh và bảng biểu', duration: 35, summary: 'Chèn ảnh minh họa và tạo bảng thời khóa biểu trực quan trong Word.', icon: '🖼️' },

                // Khối 4 - Công nghệ
                { id: 'CN4-01', subject: 'CONGNGHE', grade: 4, unit: 'Chủ đề 1: Lắp ghép mô hình', title: 'Bài 1: Lắp ghép mô hình bập bênh', duration: 35, summary: 'Sử dụng bộ lắp ghép kĩ thuật để lắp khung và trục quay.', icon: '🧩' },
                { id: 'CN4-02', subject: 'CONGNGHE', grade: 4, unit: 'Chủ đề 2: Trồng hoa & Cây cảnh', title: 'Bài 2: Chăm sóc cây trồng trong chậu', duration: 35, summary: 'Tưới nước, bắt sâu, tỉa lá sương cho chậu hoa mười giờ tại trường.', icon: '🌻' },

                // Khối 5 - Tin học
                { id: 'TH5-01', subject: 'TINHOC', grade: 5, unit: 'Chủ đề F: Giải quyết vấn đề', title: 'Bài 1: Làm quen lập trình khối Scratch Jr', duration: 35, summary: 'Kéo thả các khối lệnh di chuyển, xoay và phát âm thanh cho chú mèo Scratch.', icon: '🐱' },
                { id: 'TH5-02', subject: 'TINHOC', grade: 5, unit: 'Chủ đề E: Trình chiếu', title: 'Bài 2: Thiết kế bài trình chiếu PowerPoint', duration: 35, summary: 'Tạo các trang slide, chèn hiệu ứng chuyển trang sinh động.', icon: '📊' },

                // Khối 5 - Công nghệ
                { id: 'CN5-01', subject: 'CONGNGHE', grade: 5, unit: 'Chủ đề 1: Kỹ thuật điện', title: 'Bài 1: An toàn khi sử dụng điện gia đình', duration: 35, summary: 'Nhận biết biển cảnh báo nguy hiểm điện, tuyệt đối không chạm tay ướt vào ổ cắm.', icon: '⚡' },
                { id: 'CN5-02', subject: 'CONGNGHE', grade: 5, unit: 'Chủ đề 2: Mô hình thiết kế', title: 'Bài 2: Thiết kế mô hình xe đua chạy bằng dây cao su', duration: 35, summary: 'Lắp ráp bánh xe, trục curoa và ứng dụng lực đàn hồi của cao su.', icon: '🏎️' }
            ],
            lessonPlans: [
                {
                    id: 'LP-TH3-01',
                    lessonId: 'TH3-02',
                    title: 'Giáo án PowerPoint: Thành phần của máy tính (Khối 3)',
                    subject: 'TINHOC',
                    grade: 3,
                    fileType: 'PPTX',
                    fileName: 'GiaoAn_Tin3_ThanhPhanMayTinh.pptx',
                    fileSize: '4.2 MB',
                    author: 'Cô Nguyễn Thị Hoa',
                    createdAt: '2026-02-10',
                    content: 'Bài trình chiếu PowerPoint gồm 15 slide sinh động có hiệu ứng hoạt hình giới thiệu Màn hình, Thân máy, Bàn phím và Chuột.'
                },
                {
                    id: 'LP-TH3-02',
                    lessonId: 'TH3-03',
                    title: 'Giáo án Word: Tập gõ bàn phím hàng phím cơ sở (Khối 3)',
                    subject: 'TINHOC',
                    grade: 3,
                    fileType: 'DOCX',
                    fileName: 'GiaoAn_Tin3_TapGoBanPhim.docx',
                    fileSize: '1.8 MB',
                    author: 'Cô Nguyễn Thị Hoa',
                    createdAt: '2026-02-12',
                    content: 'Kế hoạch bài dạy chi tiết Word theo mẫu 2345: Yêu cầu cần đạt, Đồ dùng dạy học, Tiến trình bài dạy với 4 hoạt động.'
                },
                {
                    id: 'LP-CN3-01',
                    lessonId: 'CN3-03',
                    title: 'Giáo án PowerPoint: Gấp hình con vật bằng giấy (Khối 3)',
                    subject: 'CONGNGHE',
                    grade: 3,
                    fileType: 'PPTX',
                    fileName: 'GiaoAn_CN3_GapGiayConVat.pptx',
                    fileSize: '5.6 MB',
                    author: 'Thầy Trần Văn Minh',
                    createdAt: '2026-02-15',
                    content: 'Slide từng bước gõ nếp gấp chuẩn xác kèm video hướng dẫn mô phỏng.'
                },
                {
                    id: 'LP-TH4-01',
                    lessonId: 'TH4-02',
                    title: 'Giáo án Word: Định dạng đoạn văn bản MS Word (Khối 4)',
                    subject: 'TINHOC',
                    grade: 4,
                    fileType: 'DOCX',
                    fileName: 'GiaoAn_Tin4_SoanThaoVanBan.docx',
                    fileSize: '2.1 MB',
                    author: 'Cô Phạm Mai Anh',
                    createdAt: '2026-03-01',
                    content: 'Kế hoạch dạy học 35 phút có bài thực hành định dạng đoạn thơ "Hạt gạo làng ta".'
                },
                {
                    id: 'LP-TH5-01',
                    lessonId: 'TH5-01',
                    title: 'Giáo án PowerPoint: Lập trình Scratch Jr (Khối 5)',
                    subject: 'TINHOC',
                    grade: 5,
                    fileType: 'PPTX',
                    fileName: 'GiaoAn_Tin5_LapTrinhScratchJr.pptx',
                    fileSize: '8.4 MB',
                    author: 'Cô Vũ Bích Ngọc',
                    createdAt: '2026-03-10',
                    content: 'Bài giảng điện tử tương tác Scratch Jr cho học sinh khối 5 tạo trò chơi chạy đua.'
                },
                {
                    id: 'LP-CN5-01',
                    lessonId: 'CN5-01',
                    title: 'Giáo án Word: An toàn khi sử dụng điện gia đình (Khối 5)',
                    subject: 'CONGNGHE',
                    grade: 5,
                    fileType: 'DOCX',
                    fileName: 'GiaoAn_CN5_AnToanDienGiaDinh.docx',
                    fileSize: '1.5 MB',
                    author: 'Thầy Đỗ Minh Khoa',
                    createdAt: '2026-03-14',
                    content: 'Kế hoạch bài dạy giáo dục Kỹ năng sống & An toàn điện chuẩn Bộ GD&ĐT.'
                }
            ],
            questions: [
                // Tin học Khối 3
                {
                    id: 'Q-TH3-01',
                    subject: 'TINHOC',
                    grade: 3,
                    question: 'Bộ phận nào của máy tính giúp em đưa thông tin vào qua việc bấm chữ và số?',
                    options: { A: 'Màn hình', B: 'Bàn phím', C: 'Thân máy', D: 'Loa máy tính' },
                    answer: 'B',
                    explanation: 'Bàn phím chứa các phím chữ và số giúp em nhập thông tin vào máy tính.'
                },
                {
                    id: 'Q-TH3-02',
                    subject: 'TINHOC',
                    grade: 3,
                    question: 'Hai phím có gờ trên hàng phím cơ sở là hai phím nào?',
                    options: { A: 'Phím A và Phím L', B: 'Phím F và Phím J', C: 'Phím G và Phím H', D: 'Phím Space và Phím Enter' },
                    answer: 'B',
                    explanation: 'Phím F và Phím J có gờ nhỏ giúp hai ngón trỏ đặt đúng vị trí xuất phát.'
                },
                {
                    id: 'Q-TH3-03',
                    subject: 'TINHOC',
                    grade: 3,
                    question: 'Trong phần mềm Paint, công cụ nào dùng để tô màu cho hình vẽ khép kín?',
                    options: { A: 'Bút chì (Pencil)', B: 'Cái tẩy (Eraser)', C: 'Thùng sơn (Fill with color)', D: 'Kính phóng to (Magnifier)' },
                    answer: 'C',
                    explanation: 'Biểu tượng thùng sơn dùng để tô màu nhanh vào vùng vẽ khép kín.'
                },

                // Công nghệ Khối 3
                {
                    id: 'Q-CN3-01',
                    subject: 'CONGNGHE',
                    grade: 3,
                    question: 'Đâu là sản phẩm công nghệ trong các đối tượng sau?',
                    options: { A: 'Cây bàng trong sân trường', B: 'Chiếc quạt máy điện', C: 'Dòng sông quê hương', D: 'Hòn đá ngoài tự nhiên' },
                    answer: 'B',
                    explanation: 'Chiếc quạt máy do con người chế tạo ra nên là sản phẩm công nghệ.'
                },

                // Tin học Khối 4
                {
                    id: 'Q-TH4-01',
                    subject: 'TINHOC',
                    grade: 4,
                    question: 'Để in đậm đoạn văn bản đã chọn trong MS Word, em sử dụng tổ hợp phím nào?',
                    options: { A: 'Ctrl + B', B: 'Ctrl + I', C: 'Ctrl + U', D: 'Ctrl + S' },
                    answer: 'A',
                    explanation: 'Ctrl + B (Bold) dùng để bật/tắt chế độ chữ in đậm.'
                },
                {
                    id: 'Q-TH4-02',
                    subject: 'TINHOC',
                    grade: 4,
                    question: 'Hành động nào sau đây giúp em an toàn khi sử dụng Internet?',
                    options: { A: 'Gửi mật khẩu tài khoản cho bạn thân', B: 'Không tiết lộ tên, địa chỉ nhà, số điện thoại cho người lạ', C: 'Kết bạn với tất cả người lạ trên mạng', D: 'Mở tất cả các liên kết lạ được gửi đến' },
                    answer: 'B',
                    explanation: 'Bảo mật thông tin cá nhân là nguyên tắc quan trọng hàng đầu khi dùng mạng.'
                },

                // Công nghệ Khối 4
                {
                    id: 'Q-CN4-01',
                    subject: 'CONGNGHE',
                    grade: 4,
                    question: 'Khi sử dụng bộ lắp ghép kĩ thuật, em dùng dụng cụ nào để vặn chặt ốc và vít?',
                    options: { A: 'Kéo cắt', B: 'Cờ-lê và tua-vít', C: 'Thước kẻ', D: 'Kìm bấm' },
                    answer: 'B',
                    explanation: 'Cờ-lê giữ đai ốc và tua-vít để xoay vặn chặt thanh kim loại.'
                },

                // Tin học Khối 5
                {
                    id: 'Q-TH5-01',
                    subject: 'TINHOC',
                    grade: 5,
                    question: 'Trong Scratch, nhân vật mặc định xuất hiện trên sân khấu là nhân vật nào?',
                    options: { A: 'Chú Chó', B: 'Chú Mèo', C: 'Chú Chim', D: 'Robot' },
                    answer: 'B',
                    explanation: 'Nhân vật chú mèo Scratch là biểu tượng mặc định của phần mềm.'
                },

                // Công nghệ Khối 5
                {
                    id: 'Q-CN5-01',
                    subject: 'CONGNGHE',
                    grade: 5,
                    question: 'Khi phát hiện dây điện trong nhà bị hở vỏ cách điện, em cần làm gì?',
                    options: { A: 'Tự lấy băng dính dán lại', B: 'Dùng tay chạm vào xem có điện không', C: 'Báo ngay cho người lớn hoặc cha mẹ xử lý', D: 'Dội nước vào dây điện' },
                    answer: 'C',
                    explanation: 'Trẻ em tuyệt đối không tự xử lý sự cố điện mà phải báo ngay người lớn.'
                }
            ],
            examResults: [
                { id: 'RES01', studentId: 'HS301', studentName: 'Nguyễn An Binh', grade: 3, subject: 'TINHOC', score: 10, total: 3, timeSecs: 45, date: '2026-03-01', badge: '🏅 Ong Vàng Tin Học' },
                { id: 'RES02', studentId: 'HS304', studentName: 'Phạm Thu Thảo', grade: 3, subject: 'CONGNGHE', score: 10, total: 3, timeSecs: 38, date: '2026-03-02', badge: '⭐ Bàn Tay Vàng Kỹ Thuật' },
                { id: 'RES03', studentId: 'HS402', studentName: 'Hoàng Phương Anh', grade: 4, subject: 'TINHOC', score: 10, total: 2, timeSecs: 30, date: '2026-03-05', badge: '🚀 Dũng Sĩ Công Nghệ' },
                { id: 'RES04', studentId: 'HS501', studentName: 'Nông Văn Thắng', grade: 5, subject: 'TINHOC', score: 10, total: 2, timeSecs: 25, date: '2026-03-07', badge: '👑 Phù Thủy Scratch' }
            ],
            auditLogs: [
                { id: 'LOG101', action: 'SYSTEM_BOOT', controller: 'APIGateway', details: 'Khởi động hệ thống Quản lý Tin học & Công nghệ Tiểu học', timestamp: '2026-08-08 08:00:00', user: 'Hệ thống' },
                { id: 'LOG102', action: 'LOAD_STUDENTS', controller: 'StudentController', details: 'Truy vấn danh sách học sinh Khối 3, Khối 4, Khối 5', timestamp: '2026-08-08 08:05:12', user: 'Giáo viên Admin' }
            ]
        };
    }
}

// Global DB Singleton
window.dbInstance = new PrimarySchoolDB();
