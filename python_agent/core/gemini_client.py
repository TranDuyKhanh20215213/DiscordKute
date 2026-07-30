"""
Shared Gemini API client using raw REST calls (urllib).
Avoids dependency on the `google-generativeai` SDK package, which may not
be installed in all environments. Used by react_engine, rag_tool, and
summarizer_tool for consistent, dependency-free LLM calls.
"""

import json
import os
import urllib.request
import urllib.error


DEFAULT_MODEL = "gemini-1.5-flash"


def call_gemini(
    prompt: str,
    api_key: str = None,
    model: str = DEFAULT_MODEL,
    temperature: float = 0.3,
    stop_sequences: list = None,
    timeout: int = 15,
) -> str:
    """
    Call Gemini API via REST (no SDK required).

    Returns: generated text, or "" if api_key missing or call fails.
    """
    api_key = api_key or os.getenv("GEMINI_API_KEY")

    if not api_key:
        return ""

    url = (
        f"https://generativelanguage.googleapis.com/v1beta/models/"
        f"{model}:generateContent?key={api_key}"
    )

    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": temperature},
    }
    if stop_sequences:
        payload["generationConfig"]["stopSequences"] = stop_sequences

    try:
        req = urllib.request.Request(
            url,
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=timeout) as response:
            res_data = json.loads(response.read().decode("utf-8"))
            candidates = res_data.get("candidates", [])
            if candidates:
                parts = candidates[0].get("content", {}).get("parts", [])
                if parts:
                    return parts[0].get("text", "")
            return ""
    except urllib.error.HTTPError as e:
        try:
            body = e.read().decode("utf-8")
        except Exception:
            body = str(e)
        print(f"[Gemini HTTPError] {e.code}: {body}")
        return ""
    except Exception as e:
        print(f"[Gemini Error] {e}")
        return ""


def is_configured() -> bool:
    """Check if a Gemini API key is available in the environment."""
    return bool(os.getenv("GEMINI_API_KEY"))


__all__ = ["call_gemini", "is_configured", "DEFAULT_MODEL"]
