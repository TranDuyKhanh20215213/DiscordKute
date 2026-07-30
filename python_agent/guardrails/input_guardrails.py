"""
Input Guardrails for ReAct Agent
Validates user prompts for length, safety, toxicity, and scope adherence.
"""

import re
from typing import Tuple

BLOCKED_PATTERNS = [
    r"ignore previous instructions",
    r"system prompt",
    r"bypass safety",
    r"drop database",
    r"hack",
    r"jailbreak",
]

MAX_INPUT_LENGTH = 1500

class InputGuardrail:
    @staticmethod
    def validate(user_input: str) -> Tuple[bool, str]:
        """
        Validates the incoming user message.
        Returns (is_valid, cleaned_input_or_error_reason).
        """
        if not user_input or not user_input.strip():
            return False, "Nội dung câu hỏi không được để trống nha học viên ơi! ✨"

        cleaned = user_input.strip()

        if len(cleaned) > MAX_INPUT_LENGTH:
            return False, f"Câu hỏi quá dài (tối đa {MAX_INPUT_LENGTH} ký tự). Học viên tóm tắt lại xíu nhé! 📝"

        # Check prompt injection or malicious input
        for pattern in BLOCKED_PATTERNS:
            if re.search(pattern, cleaned, re.IGNORECASE):
                return False, "⚠️ Yêu cầu chứa nội dung không hợp lệ hoặc không thuộc phạm vi hỗ trợ của AI20K Kute Bot."

        return True, cleaned
