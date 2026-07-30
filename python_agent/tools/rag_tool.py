"""
RAG Tool for ReAct Agent
Performs semantic and keyword retrieval over official VinUni AI20K Student Handbook (data/handbook.json & data/handbook.txt).
"""

import os
import json
from typing import List, Dict, Any

class RAGTool:
    def __init__(self, data_dir: str = "data"):
        self.data_dir = data_dir
        self.handbook_json_path = os.path.join(data_dir, "handbook.json")
        self.handbook_txt_path = os.path.join(data_dir, "handbook.txt")
        self.data = self._load_data()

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
        """
        query_lower = query.lower()
        results: List[str] = []

        # 1. Check FAQ
        faqs = self.data.get("faq", [])
        for item in faqs:
            q = item.get("q", "")
            a = item.get("a", "")
            if any(w in q.lower() or w in a.lower() for w in query_lower.split() if len(w) > 2):
                results.append(f"📌 **Hỏi Đáp**: {q}\n👉 **Trả lời**: {a}")

        # 2. Check Key Rules & Facilities
        rules = self.data.get("rules", {})
        for key, val in rules.items():
            if any(w in key or w in val.lower() for w in query_lower.split() if len(w) > 2):
                results.append(f"📋 **Quy định ({key.upper()})**: {val}")

        features = self.data.get("key_features", [])
        for feat in features:
            if any(w in feat.lower() for w in query_lower.split() if len(w) > 2):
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
                        if any(w in p.lower() for w in query_lower.split() if len(w) > 3):
                            results.append(p)
                            if len(results) >= 3:
                                break

        if results:
            return "\n\n".join(results[:5])
        
        return "Không tìm thấy nội dung chi tiết trong Sổ tay Học viên. Vui lòng liên hệ Email: AIThucchien@vinuni.edu.vn hoặc Hotline 024 7108 9779 (Ext. 9903)."
