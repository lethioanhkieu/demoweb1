/**
 * Assessment & Grading Controller + Gamification Engine
 * Quản lý ngân hàng câu hỏi trắc nghiệm, tạo đề thi, tự động chấm điểm và trao huy hiệu thưởng
 */

class AssessmentController {
    constructor(db) {
        this.db = db;
    }

    // Lấy danh sách câu hỏi kiểm tra
    getQuestions({ subject = 'ALL', grade = 'ALL' } = {}) {
        let questions = this.db.data.questions;
        if (subject !== 'ALL') {
            questions = questions.filter(q => q.subject === subject);
        }
        if (grade !== 'ALL') {
            questions = questions.filter(q => q.grade == grade);
        }
        return questions;
    }

    // Thêm câu hỏi mới vào ngân hàng
    addQuestion(data) {
        const newQuestion = {
            id: 'Q-' + (data.subject === 'TINHOC' ? 'TH' : 'CN') + data.grade + '-' + Date.now().toString().slice(-4),
            subject: data.subject,
            grade: parseInt(grade),
            question: data.question,
            options: {
                A: data.optionA,
                B: data.optionB,
                C: data.optionC,
                D: data.optionD
            },
            answer: data.correctOption,
            explanation: data.explanation || 'Đáp án chính xác theo chương trình GDPT 2018.'
        };

        this.db.data.questions.push(newQuestion);
        this.db.save();

        if (window.authGuard) {
            window.authGuard.logAction('ADD_QUESTION', `Tạo câu hỏi trắc nghiệm mới cho môn ${newQuestion.subject} Khối ${newQuestion.grade}`);
        }

        return { success: true, question: newQuestion, message: 'Đã thêm câu hỏi vào Ngân hàng câu hỏi!' };
    }

    // Chấm điểm tự động và cấp huy hiệu thưởng (Gamification)
    submitQuiz({ studentId = 'HS301', studentName = 'Nguyễn An Binh', grade = 3, subject = 'TINHOC', answers = {}, timeSpentSecs = 40 }) {
        const questions = this.getQuestions({ subject, grade });
        let correctCount = 0;
        const details = [];

        questions.forEach(q => {
            const userAnswer = answers[q.id];
            const isCorrect = userAnswer === q.answer;
            if (isCorrect) correctCount++;

            details.push({
                questionId: q.id,
                questionText: q.question,
                userAnswer: userAnswer || 'Chưa chọn',
                correctAnswer: q.answer,
                isCorrect: isCorrect,
                explanation: q.explanation
            });
        });

        const total = questions.length || 1;
        const score = parseFloat(((correctCount / total) * 10).toFixed(1));

        // Gamification Engine Badge Generator
        let badge = '🥉 Huy Chương Chăm Chỉ';
        if (score === 10) {
            badge = subject === 'TINHOC' ? '🏅 Ong Vàng Tin Học' : '⭐ Bàn Tay Vàng Kỹ Thuật';
        } else if (score >= 8) {
            badge = '🚀 Dũng Sĩ Công Nghệ';
        } else if (score >= 6) {
            badge = '👍 Học Viên Tích Cực';
        }

        const resultRecord = {
            id: 'RES_' + Date.now(),
            studentId,
            studentName,
            grade,
            subject,
            score,
            total,
            correctCount,
            timeSecs: timeSpentSecs,
            date: new Date().toISOString().split('T')[0],
            badge,
            details
        };

        this.db.data.examResults.unshift(resultRecord);

        // Cập nhật điểm của học sinh trong CSDL nếu có studentId
        const studentIndex = this.db.data.students.findIndex(s => s.id === studentId);
        if (studentIndex !== -1) {
            if (subject === 'TINHOC') {
                this.db.data.students[studentIndex].scoreTin = Math.max(this.db.data.students[studentIndex].scoreTin, score);
            } else {
                this.db.data.students[studentIndex].scoreCN = Math.max(this.db.data.students[studentIndex].scoreCN, score);
            }
        }

        this.db.save();

        if (window.authGuard) {
            window.authGuard.logAction('SUBMIT_QUIZ', `Học sinh ${studentName} làm bài ${subject} Khối ${grade}: ${score}/10 Điểm. Nhận huy hiệu: ${badge}`);
        }

        return {
            success: true,
            score,
            total,
            correctCount,
            badge,
            timeSpentSecs,
            result: resultRecord
        };
    }

    // Lấy bảng xếp hạng điểm (Leaderboard)
    getLeaderboard() {
        return this.db.data.examResults.slice(0, 10);
    }
}

window.assessmentController = new AssessmentController(window.dbInstance);
