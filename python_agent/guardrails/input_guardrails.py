"""
Input Guardrails for ReAct Agent
Validates user prompts for length, safety, prompt-injection attempts, and
scope adherence before they ever reach the LLM.
"""

import re
from typing import Tuple

from python_agent.guardrails.prompt_injection import (
    contains_injection,
    is_out_of_scope,
    INJECTION_BLOCKED_MESSAGE,
    OUT_OF_SCOPE_MESSAGE,
)

MAX_INPUT_LENGTH = 1500
MIN_MEANINGFUL_LENGTH = 1

# Zero-width / invisible characters sometimes used to smuggle injection
# payloads past naive keyword filters.
_INVISIBLE_CHARS = re.compile(r"[​‌‍⁠﻿]")


class InputGuardrail:
    @staticmethod
    def validate(user_input: str) -> Tuple[bool, str]:
        """
        Validates the incoming user message.
        Returns (is_valid, cleaned_input_or_error_reason).

        Order of checks:
        1. Empty/whitespace-only
        2. Strip invisible/zero-width characters (injection smuggling)
        3. Length limit
        4. Prompt injection / jailbreak pattern detection
        """
        if not user_input or not user_input.strip():
            return False, "Nội dung câu hỏi không được để trống nha học viên ơi! ✨"

        # Strip zero-width/invisible characters that could be used to evade
        # keyword-based filters while still being interpreted by the LLM.
        cleaned = _INVISIBLE_CHARS.sub("", user_input).strip()

        if len(cleaned) > MAX_INPUT_LENGTH:
            return False, f"Câu hỏi quá dài (tối đa {MAX_INPUT_LENGTH} ký tự). Học viên tóm tắt lại xíu nhé! 📝"

        # Check prompt injection / jailbreak attempts (expanded VN+EN patterns)
        is_suspicious, _matched = contains_injection(cleaned)
        if is_suspicious:
            return False, INJECTION_BLOCKED_MESSAGE

        # Check narrow out-of-scope categories (financial/medical/legal
        # advice, dangerous content) — refuse deterministically regardless
        # of whether the LLM is available to follow the system prompt.
        if is_out_of_scope(cleaned):
            return False, OUT_OF_SCOPE_MESSAGE

        return True, cleaned
