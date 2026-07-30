"""
Output Guardrails for ReAct Agent
Ensures generated responses adhere to Discord Markdown standards and persona constraints.
"""

class OutputGuardrail:
    @staticmethod
    def post_process(response_text: str) -> str:
        """
        Ensures response formatting includes Discord Kute footer and proper markdown styling.
        """
        if not response_text:
            return "Rất tiếc, Kute Bot chưa tìm thấy câu trả lời phù hợp. Bạn hãy thử đặt lại câu hỏi nhé! ✨"

        formatted = response_text.strip()

        # Ensure friendly footer exists if not already present
        footer_signature = "💡 *Gõ `/` để xem danh sách lệnh hoặc tag @Mod để được hỗ trợ trực tiếp nhé!*"
        if footer_signature not in formatted and "Gõ `/`" not in formatted:
            formatted += f"\n\n---\n{footer_signature}"

        return formatted
