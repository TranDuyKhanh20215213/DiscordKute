"""
ReAct Engine Implementation
Handles the Thought -> Action -> Observation -> Final Answer loop with Guardrails & Tools.
"""

import os
import re
import json
import urllib.request
from typing import Dict, Any

from python_agent.prompts.system_prompt import SYSTEM_PERSONA, REACT_AGENT_INSTRUCTION
from python_agent.guardrails.input_guardrails import InputGuardrail
from python_agent.guardrails.output_guardrails import OutputGuardrail
from python_agent.tools.rag_tool import RAGTool
from python_agent.tools.bulletin_tool import BulletinTool
from python_agent.tools.top_questions_tool import TopQuestionsTool

class ReActAgent:
    def __init__(self, data_dir: str = "data"):
        self.rag_tool = RAGTool(data_dir=data_dir)
        self.bulletin_tool = BulletinTool()
        self.top_questions_tool = TopQuestionsTool()
        self.api_key = os.environ.get("GEMINI_API_KEY")

    def _call_llm(self, prompt: str, stop_sequences: list = None) -> str:
        if not self.api_key:
            return ""
        
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={self.api_key}"
        
        payload = {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {
                "temperature": 0.2
            }
        }
        if stop_sequences:
            payload["generationConfig"]["stopSequences"] = stop_sequences

        try:
            req = urllib.request.Request(
                url,
                data=json.dumps(payload).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST"
            )
            with urllib.request.urlopen(req, timeout=15) as response:
                res_data = json.loads(response.read().decode("utf-8"))
                if "candidates" in res_data and len(res_data["candidates"]) > 0:
                    return res_data["candidates"][0]["content"]["parts"][0]["text"]
                return ""
        except Exception as e:
            print(f"[LLM Error] {e}")
            return ""

    def _heuristic_fallback(self, query: str) -> str:
        """
        Fallback logic when LLM is unavailable.
        """
        if "bản tin" in query or "lịch học" in query or "thời khóa biểu" in query:
            return self.bulletin_tool.get_daily_bulletin()
        elif "top câu hỏi" in query or "top 5" in query or "câu hỏi thường gặp" in query:
            return self.top_questions_tool.get_top_questions()
        else:
            rag_data = self.rag_tool.search_handbook(query)
            return f"✨ **Trợ lý Kute Xin Trả Lời Học Viên** ✨\n\n{rag_data}"

    def process_message(self, user_message: str) -> str:
        """
        Processes an incoming user query through Guardrails -> ReAct Reasoning -> Tools -> Output Guardrails.
        """
        # Step 1: Input Guardrail
        is_valid, cleaned_input_or_err = InputGuardrail.validate(user_message)
        if not is_valid:
            return cleaned_input_or_err

        if not self.api_key:
            # Fallback to heuristic if no API key is provided
            ans = self._heuristic_fallback(cleaned_input_or_err)
            return OutputGuardrail.post_process(ans)

        # Step 2: ReAct Loop
        prompt = f"{SYSTEM_PERSONA}\n\n{REACT_AGENT_INSTRUCTION}\n\nQuestion: {cleaned_input_or_err}\n"
        
        max_iterations = 5
        for _ in range(max_iterations):
            response = self._call_llm(prompt, stop_sequences=["\nObservation:"])
            
            if not response:
                break
                
            prompt += response
            
            # Check if LLM reached final answer
            if "Final Answer:" in response:
                final_answer = response.split("Final Answer:")[-1].strip()
                return OutputGuardrail.post_process(final_answer)
            
            # Extract Action and Action Input
            action_match = re.search(r"Action:\s*(.*)", response)
            action_input_match = re.search(r"Action Input:\s*(.*)", response)
            
            if action_match:
                action = action_match.group(1).strip()
                action_input = action_input_match.group(1).strip() if action_input_match else ""
                
                observation = ""
                if action == "get_daily_bulletin":
                    observation = self.bulletin_tool.get_daily_bulletin()
                elif action == "get_top_questions":
                    observation = self.top_questions_tool.get_top_questions()
                elif action == "search_handbook":
                    observation = self.rag_tool.search_handbook(action_input)
                else:
                    observation = f"Công cụ '{action}' không hợp lệ."
                
                prompt += f"\nObservation: {observation}\n"
            else:
                # If format is broken, break the loop and try to get a final answer
                break
                
        # If the loop exhausted or format broken, force final answer
        prompt += "\nThought: Tôi cần đưa ra câu trả lời cuối cùng ngay bây giờ.\nFinal Answer:"
        final_resp = self._call_llm(prompt)
        if final_resp:
            final_answer = final_resp.split("Final Answer:")[-1].strip()
            return OutputGuardrail.post_process(final_answer)

        # Ultimate fallback
        ans = self._heuristic_fallback(cleaned_input_or_err)
        return OutputGuardrail.post_process(ans)
