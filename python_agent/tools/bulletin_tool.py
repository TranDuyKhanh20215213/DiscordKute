"""
Daily Bulletin & Schedule Tool for ReAct Agent
Generates daily bulletins, schedule summaries, and upcoming deadlines for VinUni AI20K.
"""

from typing import Dict, Any

class BulletinTool:
    @staticmethod
    def get_daily_bulletin(date_str: str = "Hôm nay") -> str:
        """
        Generates structured daily bulletin in Discord Markdown format.
        """
        return f"""📢 **BẢN TIN AI20K BUILD PHASE - {date_str.upper()}** ✨

⏰ **Thời Khóa Biểu Hàng Ngày (VinUni - KĐT Vinhomes Ocean Park)**:
- **09:00 - 13:00**: Học lý thuyết & thực hành có hướng dẫn tại Phòng C401 / E402
- **14:00 - 18:00**: Thực hành Lab & Coding dự án thực tế
- **Buổi tối & Cuối tuần**: Nhóm 3 học viên làm dự án #build, hỗ trợ 24/7 qua Discord & GitHub

🔥 **Lưu Ý Quan Trọng**:
- Điểm danh trực tiếp hàng ngày qua ứng dụng LearnWorlds / Thẻ học viên.
- Nghỉ quá 4 buổi hoặc 2 buổi liên tiếp trong tuần phải có giấy phép Giám đốc chương trình phê duyệt.
- Trợ cấp 8 triệu/tháng chi trả theo đúng cam kết chuyên cần.

💡 *Gõ `/` để xem danh sách lệnh slash-command bổ sung!*"""
