export const initialClasses = [
    { id: '3A1', name: 'Lớp 3A1', grade: 3, teacher: 'Cô Nguyễn Thị Hoa', totalStudents: 32 },
    { id: '3A2', name: 'Lớp 3A2', grade: 3, teacher: 'Thầy Trần Văn Minh', totalStudents: 30 },
    { id: '4A1', name: 'Lớp 4A1', grade: 4, teacher: 'Cô Phạm Mai Anh', totalStudents: 34 },
    { id: '4A2', name: 'Lớp 4A2', grade: 4, teacher: 'Thầy Lê Hoàng Nam', totalStudents: 31 },
    { id: '5A1', name: 'Lớp 5A1', grade: 5, teacher: 'Cô Vũ Bích Ngọc', totalStudents: 35 },
    { id: '5A2', name: 'Lớp 5A2', grade: 5, teacher: 'Thầy Đỗ Minh Khoa', totalStudents: 33 }
];

export const initialStudents = [
    { id: 'HS301', code: 'HS2026-301', name: 'Nguyễn An Binh', gender: 'Nam', grade: 3, classId: '3A1', dob: '2017-03-15', scoreTin: 9.5, scoreCN: 9.0, status: 'Xuất sắc', avatar: '🐱' },
    { id: 'HS302', code: 'HS2026-302', name: 'Trần Bảo Ngọc', gender: 'Nữ', grade: 3, classId: '3A1', dob: '2017-06-20', scoreTin: 8.5, scoreCN: 9.5, status: 'Tốt', avatar: '🐰' },
    { id: 'HS303', code: 'HS2026-303', name: 'Lê Minh Cường', gender: 'Nam', grade: 3, classId: '3A2', dob: '2017-11-05', scoreTin: 9.0, scoreCN: 8.0, status: 'Tốt', avatar: '🦁' },
    { id: 'HS304', code: 'HS2026-304', name: 'Phạm Thu Thảo', gender: 'Nữ', grade: 3, classId: '3A2', dob: '2017-01-12', scoreTin: 10.0, scoreCN: 10.0, status: 'Xuất sắc', avatar: '🦄' },
    { id: 'HS401', code: 'HS2026-401', name: 'Vũ Đức Anh', gender: 'Nam', grade: 4, classId: '4A1', dob: '2016-04-18', scoreTin: 9.0, scoreCN: 8.5, status: 'Tốt', avatar: '🐯' },
    { id: 'HS402', code: 'HS2026-402', name: 'Hoàng Phương Anh', gender: 'Nữ', grade: 4, classId: '4A1', dob: '2016-09-22', scoreTin: 9.8, scoreCN: 9.5, status: 'Xuất sắc', avatar: '🦊' },
    { id: 'HS501', code: 'HS2026-501', name: 'Nông Văn Thắng', gender: 'Nam', grade: 5, classId: '5A1', dob: '2015-05-10', scoreTin: 10.0, scoreCN: 9.5, status: 'Xuất sắc', avatar: '🐉' },
    { id: 'HS502', code: 'HS2026-502', name: 'Lý Thanh Hà', gender: 'Nữ', grade: 5, classId: '5A1', dob: '2015-07-25', scoreTin: 9.2, scoreCN: 8.8, status: 'Tốt', avatar: '🦉' }
];

export const initialLessons = [
    { id: 'TH3-01', subject: 'TINHOC', grade: 3, unit: 'Chủ đề A: Máy tính và em', title: 'Bài 1: Thông tin và quyết định', duration: 35, summary: 'Học sinh nhận biết thông tin qua hình ảnh, âm thanh và đưa ra quyết định phù hợp.', icon: '💻' },
    { id: 'TH3-02', subject: 'TINHOC', grade: 3, unit: 'Chủ đề A: Máy tính và em', title: 'Bài 2: Thành phần của máy tính', duration: 35, summary: 'Nhận biết 4 bộ phận chính: Màn hình, Thân máy, Bàn phím và Chuột.', icon: '🖥️' },
    { id: 'TH3-03', subject: 'TINHOC', grade: 3, unit: 'Chủ đề C: Tổ chức lưu trữ', title: 'Bài 3: Tập gõ bàn phím hàng phím cơ sở', duration: 35, summary: 'Đặt 8 ngón tay trên hàng phím cơ sở (A, S, D, F và J, K, L, ;).', icon: '⌨️' },
    { id: 'CN3-01', subject: 'CONGNGHE', grade: 3, unit: 'Chủ đề 1: Công nghệ và đời sống', title: 'Bài 1: Tự nhiên và công nghệ', duration: 35, summary: 'Phân biệt sản phẩm tự nhiên và sản phẩm công nghệ.', icon: '🌳' },
    { id: 'CN3-02', subject: 'CONGNGHE', grade: 3, unit: 'Chủ đề 1: Công nghệ và đời sống', title: 'Bài 2: Sử dụng dụng cụ học tập an toàn', duration: 35, summary: 'Cách cầm kéo, thước kẻ, bút chì an toàn.', icon: '✂️' },
    { id: 'TH4-01', subject: 'TINHOC', grade: 4, unit: 'Chủ đề D: Đạo đức & Pháp luật', title: 'Bài 1: Bản quyền phần mềm và an toàn Internet', duration: 35, summary: 'Tôn trọng bản quyền tác giả và an toàn thông tin.', icon: '🛡️' },
    { id: 'TH4-02', subject: 'TINHOC', grade: 4, unit: 'Chủ đề E: Soạn thảo văn bản', title: 'Bài 2: Định dạng đoạn văn bản trong MS Word', duration: 35, summary: 'Căn lề, phông chữ và kiểu chữ Đậm, Nghiêng, Gạch chân.', icon: '📄' },
    { id: 'CN4-01', subject: 'CONGNGHE', grade: 4, unit: 'Chủ đề 1: Lắp ghép mô hình', title: 'Bài 1: Lắp ghép mô hình bập bênh', duration: 35, summary: 'Sử dụng bộ lắp ghép kĩ thuật để lắp khung và trục quay.', icon: '🧩' },
    { id: 'TH5-01', subject: 'TINHOC', grade: 5, unit: 'Chủ đề F: Giải quyết vấn đề', title: 'Bài 1: Làm quen lập trình khối Scratch Jr', duration: 35, summary: 'Kéo thả các khối lệnh di chuyển và phát âm thanh.', icon: '🐱' },
    { id: 'CN5-01', subject: 'CONGNGHE', grade: 5, unit: 'Chủ đề 1: Kỹ thuật điện', title: 'Bài 1: An toàn khi sử dụng điện gia đình', duration: 35, summary: 'Nhận biết biển cảnh báo nguy hiểm điện và quy tắc an toàn.', icon: '⚡' }
];

export const initialLessonPlans = [
    { id: 'LP-TH3-01', lessonId: 'TH3-02', title: 'Giáo án PowerPoint: Thành phần của máy tính (Khối 3)', subject: 'TINHOC', grade: 3, fileType: 'PPTX', fileName: 'GiaoAn_Tin3_ThanhPhanMayTinh.pptx', fileSize: '4.2 MB', author: 'Cô Nguyễn Thị Hoa', createdAt: '2026-02-10', content: 'Bài trình chiếu PowerPoint gồm 15 slide sinh động giới thiệu Màn hình, Thân máy, Bàn phím và Chuột.' },
    { id: 'LP-TH3-02', lessonId: 'TH3-03', title: 'Giáo án Word: Tập gõ bàn phím hàng phím cơ sở (Khối 3)', subject: 'TINHOC', grade: 3, fileType: 'DOCX', fileName: 'GiaoAn_Tin3_TapGoBanPhim.docx', fileSize: '1.8 MB', author: 'Cô Nguyễn Thị Hoa', createdAt: '2026-02-12', content: 'Kế hoạch bài dạy chi tiết Word theo mẫu 2345.' },
    { id: 'LP-CN3-01', lessonId: 'CN3-03', title: 'Giáo án PowerPoint: Gấp hình con vật bằng giấy (Khối 3)', subject: 'CONGNGHE', grade: 3, fileType: 'PPTX', fileName: 'GiaoAn_CN3_GapGiayConVat.pptx', fileSize: '5.6 MB', author: 'Thầy Trần Văn Minh', createdAt: '2026-02-15', content: 'Slide hướng dẫn từng bước gấp nếp chuẩn xác.' },
    { id: 'LP-TH4-01', lessonId: 'TH4-02', title: 'Giáo án Word: Định dạng đoạn văn bản MS Word (Khối 4)', subject: 'TINHOC', grade: 4, fileType: 'DOCX', fileName: 'GiaoAn_Tin4_SoanThaoVanBan.docx', fileSize: '2.1 MB', author: 'Cô Phạm Mai Anh', createdAt: '2026-03-01', content: 'Kế hoạch bài dạy 35 phút có bài thực hành định dạng bài thơ.' }
];

export const initialQuestions = [
    { id: 'Q-TH3-01', subject: 'TINHOC', grade: 3, question: 'Bộ phận nào của máy tính giúp em đưa thông tin vào qua việc bấm chữ và số?', options: { A: 'Màn hình', B: 'Bàn phím', C: 'Thân máy', D: 'Loa máy tính' }, answer: 'B', explanation: 'Bàn phím chứa các phím chữ và số giúp em nhập thông tin vào máy tính.' },
    { id: 'Q-TH3-02', subject: 'TINHOC', grade: 3, question: 'Hai phím có gờ trên hàng phím cơ sở là hai phím nào?', options: { A: 'Phím A và Phím L', B: 'Phím F và Phím J', C: 'Phím G và Phím H', D: 'Phím Space và Phím Enter' }, answer: 'B', explanation: 'Phím F và Phím J có gờ nhỏ giúp hai ngón trỏ đặt đúng vị trí xuất phát.' },
    { id: 'Q-CN3-01', subject: 'CONGNGHE', grade: 3, question: 'Đâu là sản phẩm công nghệ trong các đối tượng sau?', options: { A: 'Cây bàng trong sân trường', B: 'Chiếc quạt máy điện', C: 'Dòng sông quê hương', D: 'Hòn đá ngoài tự nhiên' }, answer: 'B', explanation: 'Chiếc quạt máy do con người chế tạo ra nên là sản phẩm công nghệ.' },
    { id: 'Q-TH4-01', subject: 'TINHOC', grade: 4, question: 'Để in đậm đoạn văn bản đã chọn trong MS Word, em sử dụng tổ hợp phím nào?', options: { A: 'Ctrl + B', B: 'Ctrl + I', C: 'Ctrl + U', D: 'Ctrl + S' }, answer: 'A', explanation: 'Ctrl + B (Bold) dùng để bật/tắt chế độ chữ in đậm.' },
    { id: 'Q-TH5-01', subject: 'TINHOC', grade: 5, question: 'Trong Scratch, nhân vật mặc định xuất hiện trên sân khấu là nhân vật nào?', options: { A: 'Chú Chó', B: 'Chú Mèo', C: 'Chú Chim', D: 'Robot' }, answer: 'B', explanation: 'Nhân vật chú mèo Scratch là biểu tượng mặc định của phần mềm.' }
];
