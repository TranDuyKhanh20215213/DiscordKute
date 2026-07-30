"""
RAG Tool for ReAct Agent
Performs semantic and keyword retrieval over:
1. VinUni AI20K Student Handbook (data/handbook.json & data/handbook.txt)
2. Chat Q&A History (data/chatlog_structured.json) for /top-question command
"""

import os
import json
from typing import List, Dict, Any
from python_agent.core.gemini_client import call_gemini
from python_agent.guardrails.prompt_injection import is_meaningful_word

class RAGTool:
    def __init__(self, data_dir: str = "data", api_key: str = None):
        self.data_dir = data_dir
        self.handbook_json_path = os.path.join(data_dir, "handbook.json")
        self.handbook_txt_path = os.path.join(data_dir, "handbook.txt")
        self.chatlog_path = os.path.join(data_dir, "chatlog_structured.json")
        self.data = self._load_data()

        # Gemini is called via REST (no SDK dependency needed)
        self.api_key = api_key or os.getenv("GEMINI_API_KEY")

    def _load_data(self) -> Dict[str, Any]:
        if os.path.exists(self.handbook_json_path):
            try:
                with open(self.handbook_json_path, "r", encoding="utf-8") as f:
                    return json.load(f)
            except Exception as e:
                print(f"[RAGTool] Error loading handbook.json: {e}")
        return {}

    def search_handbook(self, query: str) -> str:
        """
        Searches the handbook JSON/TXT for sections relevant to query.
        Only counts meaningful keywords (length >= 3, not a common
        Vietnamese stopword) as matches — this avoids false-positive
        matches on filler words like "nào"/"không" that would otherwise
        surface unrelated FAQ content and cause wrong answers.
        """
        query_lower = query.lower()
        query_words = [w for w in query_lower.split() if is_meaningful_word(w)]
        results: List[str] = []

        if not query_words:
            return "Không tìm thấy nội dung chi tiết trong Sổ tay Học viên. Vui lòng liên hệ Email: AIThucchien@vinuni.edu.vn hoặc Hotline 024 7108 9779 (Ext. 9903)."

        # 1. Check FAQ
        faqs = self.data.get("faq", [])
        for item in faqs:
            q = item.get("q", "")
            a = item.get("a", "")
            if any(w in q.lower() or w in a.lower() for w in query_words):
                results.append(f"📌 **Hỏi Đáp**: {q}\n👉 **Trả lời**: {a}")

        # 2. Check Key Rules & Facilities
        rules = self.data.get("rules", {})
        for key, val in rules.items():
            if any(w in key or w in val.lower() for w in query_words):
                results.append(f"📋 **Quy định ({key.upper()})**: {val}")

        features = self.data.get("key_features", [])
        for feat in features:
            if any(w in feat.lower() for w in query_words):
                results.append(f"⭐ **Đặc điểm**: {feat}")

        leadership = self.data.get("leadership", {})
        if "liên hệ" in query_lower or "lh" in query_lower or "email" in query_lower or "sđt" in query_lower or "phone" in query_lower or "ban chỉ đạo" in query_lower:
            results.append(f"☎️ **Thông tin liên hệ Ban Chỉ Đạo & BTC**:\n- **Trưởng Ban chỉ đạo**: {leadership.get('steering_committee_head')}\n- **Giám đốc chương trình**: {', '.join(leadership.get('program_directors', []))}\n- **Phụ trách học viên**: {leadership.get('student_affairs')}\n- **Hotline**: {leadership.get('hotline')}")

        if not results:
            # Fallback reading handbook.txt
            if os.path.exists(self.handbook_txt_path):
                with open(self.handbook_txt_path, "r", encoding="utf-8") as f:
                    txt_content = f.read()
                    paras = txt_content.split("\n\n")
                    for p in paras:
                        if any(w in p.lower() for w in query_words):
                            results.append(p)
                            if len(results) >= 3:
                                break

        if results:
            return "\n\n".join(results[:5])

        return "Không tìm thấy nội dung chi tiết trong Sổ tay Học viên. Vui lòng liên hệ Email: AIThucchien@vinuni.edu.vn hoặc Hotline 024 7108 9779 (Ext. 9903)."

    def _load_chatlog(self) -> List[Dict]:
        """Load chatlog_structured.json"""
        if os.path.exists(self.chatlog_path):
            try:
                with open(self.chatlog_path, "r", encoding="utf-8") as f:
                    return json.load(f)
            except Exception as e:
                print(f"[RAGTool] Error loading chatlog: {e}")
        return []

    def get_top_questions(self, limit: int = 5) -> List[Dict]:
        """
        Extract top questions from chat history
        Returns: List of question threads ranked by frequency and engagement
        """
        chatlog = self._load_chatlog()

        if not chatlog:
            return []

        questions = []

        for thread in chatlog:
            topic = thread.get("topic", "Unknown")
            messages = thread.get("messages", [])

            if not messages:
                continue

            # Extract question (first message) and responses
            question_msg = messages[0]
            responses = messages[1:] if len(messages) > 1 else []

            # Calculate engagement score
            engagement_score = len(responses)
            has_coach_response = any(
                "lab coach" in msg.get("sender", "").lower() or
                "trợ lý" in msg.get("sender", "").lower()
                for msg in responses
            )

            questions.append({
                "topic": topic,
                "question": question_msg.get("content", ""),
                "asker": question_msg.get("sender", "Unknown"),
                "responses": responses,
                "response_count": len(responses),
                "has_coach_response": has_coach_response,
                "engagement_score": engagement_score + (5 if has_coach_response else 0),
                "messages": messages
            })

        # Sort by engagement score
        questions.sort(key=lambda x: x["engagement_score"], reverse=True)

        return questions[:limit]

    def format_top_questions_for_bulletin(self, limit: int = 5) -> str:
        """
        Format top questions for Discord bulletin display
        """
        top_questions = self.get_top_questions(limit)

        if not top_questions:
            return "Chưa có câu hỏi nào trong lịch sử chat"

        formatted_lines = []

        for idx, q in enumerate(top_questions, 1):
            topic = q.get("topic", "Unknown")
            question = q.get("question", "")[:100] + ("..." if len(q.get("question", "")) > 100 else "")
            response_count = q.get("response_count", 0)
            coach_badge = "👨‍🏫" if q.get("has_coach_response") else ""

            formatted_lines.append(
                f"{idx}️⃣ **{topic}**\n"
                f"   📝 {question}\n"
                f"   💬 {response_count} câu trả lời {coach_badge}"
            )

        return "🏆 **Top 5 Câu Hỏi Hay Nhất**:\n\n" + "\n".join(formatted_lines)

    def generate_suggested_answer(self, question: str) -> str:
        """
        Generate suggested answer for a question using Gemini
        """
        if not self.api_key:
            return "Không có AI để sinh câu trả lời"

        prompt = f"""
Bạn là một Lab Coach experienced trong AI20K program.
Một học viên hỏi: "{question}"

Hãy trả lời ngắn gọn (2-3 câu), rõ ràng, và hữu ích.
Sử dụng tiếng Việt.
"""

        response_text = call_gemini(prompt, api_key=self.api_key)
        return response_text or "Chưa thể sinh câu trả lời"

    def search_similar_questions(self, query: str) -> List[Dict]:
        """
        Find similar questions from chat history based on keyword matching
        """
        chatlog = self._load_chatlog()
        query_lower = query.lower()

        similar_questions = []

        for thread in chatlog:
            topic = thread.get("topic", "")
            messages = thread.get("messages", [])

            if not messages:
                continue

            first_msg = messages[0].get("content", "").lower()

            # Check if any query words match
            if any(word in first_msg for word in query_lower.split() if len(word) > 2):
                similar_questions.append({
                    "topic": topic,
                    "question": messages[0].get("content", ""),
                    "asker": messages[0].get("sender", "Unknown"),
                    "responses": messages[1:],
                    "response_count": len(messages) - 1
                })

        return similar_questions[:5]
