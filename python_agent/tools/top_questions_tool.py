"""
Top Questions & FAQ Tool for ReAct Agent
Provides quick answers for the top 5 most asked questions in AI20K.
"""

TOP_QUESTIONS_DATA = [
    {
        "id": 1,
        "question": "Quy định xin nghỉ phép và nghỉ tối đa bao nhiêu buổi?",
        "answer": "Được phép nghỉ tối đa 04 buổi (sáng/chiều) trong suốt giai đoạn tại VinUni. Không nghỉ quá 2 buổi liên tiếp/tuần. Phải xin phép BTC/mentor và có xác nhận trước."
    },
    {
        "id": 2,
        "question": "Mức trợ cấp và chính sách bồi hoàn như thế nào?",
        "answer": "Học viên được tài trợ 100% học phí + Trợ cấp 8.000.000 VNĐ/tháng. Bồi hoàn 100% nếu tự ý bỏ học, rút khỏi chương trình hoặc vi phạm kỷ luật/bảo mật."
    },
    {
        "id": 3,
        "question": "Cấu hình laptop khuyến nghị cho học viên AI20K?",
        "answer": "CPU Intel i7 / Apple M2 trở lên, RAM tối thiểu 16GB, SSD 256GB+, OS Windows 10/11, macOS hoặc Linux, kết nối internet ổn định."
    },
    {
        "id": 4,
        "question": "Địa điểm thực tập 6 tuần cuối ở đâu?",
        "answer": "Tại các công ty công nghệ thuộc Vingroup như VinSmartFuture, VinSOC, VinRobotics, VinMotion, VinDynamics (Hà Nội & TP.HCM)."
    },
    {
        "id": 5,
        "question": "Kênh học tập LMS chính thức là gì?",
        "answer": "LearnWorlds là hệ thống LMS chính thức để truy cập bài giảng, nộp lab và theo dõi tiến độ đánh giá."
    }
]

class TopQuestionsTool:
    @staticmethod
    def get_top_questions() -> str:
        """
        Returns top 5 most asked questions formatted in Discord Markdown.
        """
        res = "❓ **TOP 5 CÂU HỎI THƯỜNG GẶP TẠI AI20K BUILD PHASE** ✨\n\n"
        for item in TOP_QUESTIONS_DATA:
            res += f"**{item['id']}. {item['question']}**\n👉 {item['answer']}\n\n"
        res += "💡 *Cần hỗ trợ thêm? Gõ câu hỏi của bạn trực tiếp để Kute Bot tra cứu Sổ tay nha!*"
        return res
