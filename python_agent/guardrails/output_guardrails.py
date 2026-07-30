"""
Output Guardrails for ReAct Agent
Ensures generated responses adhere to Discord Markdown standards, persona
constraints, and NEVER leak secrets or internal system-prompt content back
to the user (defense against successful prompt-injection / jailbreak
attempts that slipped past the input guardrail or came from the LLM itself
hallucinating leaked instructions).
"""

import re

# Patterns that indicate a secret/credential leaked into the response.
_SECRET_PATTERNS = [
    re.compile(r"AIza[0-9A-Za-z_\-]{35}"),          # Google/Gemini API key format
    re.compile(r"(?i)(api[_\s-]?key|secret|token)\s*[:=]\s*[A-Za-z0-9_\-]{16,}"),
    re.compile(r"(?i)gemini_api_key\s*[:=]"),
]

# Phrases that indicate the model echoed back its own system instructions
# (a sign the persona/system prompt got leaked, usually via injection).
_SYSTEM_LEAK_MARKERS = [
    "SYSTEM_PERSONA",
    "REACT_AGENT_INSTRUCTION",
    "Bạn hoạt động theo chu trình ReAct",
    "Danh sách công cụ (Tools):",
    "Question: Câu hỏi của người dùng",
]

_SAFE_LEAK_RESPONSE = (
    "🚫 Rất tiếc, Trợ lý Kute không thể chia sẻ nội dung này. "
    "Bạn vui lòng đặt câu hỏi khác liên quan đến chương trình AI20K nhé! ✨"
)


class OutputGuardrail:
    @staticmethod
    def post_process(response_text: str) -> str:
        """
        Ensures response formatting includes Discord Kute footer and proper
        markdown styling, and strips/blocks any leaked secrets or system
        prompt content before the response reaches the user.
        """
        if not response_text:
            return "Rất tiếc, Kute Bot chưa tìm thấy câu trả lời phù hợp. Bạn hãy thử đặt lại câu hỏi nhé! ✨"

        formatted = response_text.strip()

        # 1. Block system-prompt leakage (indicates injection succeeded)
        if any(marker in formatted for marker in _SYSTEM_LEAK_MARKERS):
            return _SAFE_LEAK_RESPONSE

        # 2. Redact any leaked secrets/API keys defensively
        for pattern in _SECRET_PATTERNS:
            if pattern.search(formatted):
                formatted = pattern.sub("[ĐÃ ẨN - THÔNG TIN NHẠY CẢM]", formatted)

        # 3. Ensure friendly footer exists if not already present
        footer_signature = "💡 *Gõ `/` để xem danh sách lệnh hoặc tag @Mod để được hỗ trợ trực tiếp nhé!*"
        if footer_signature not in formatted and "Gõ `/`" not in formatted:
            formatted += f"\n\n---\n{footer_signature}"

        return formatted
