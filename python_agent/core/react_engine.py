"""
ReAct Engine Implementation
Handles the Thought -> Action -> Observation -> Final Answer loop with Guardrails & Tools.
Integrated tools: RAG, Schedule, History, Summarizer
"""

import os
import re
import json
from typing import Dict, Any
from datetime import datetime

from python_agent.core.gemini_client import call_gemini
from python_agent.prompts.system_prompt import SYSTEM_PERSONA, REACT_AGENT_INSTRUCTION
from python_agent.prompts.top_question_prompt import get_top_question_prompt
from python_agent.prompts.bulletin_prompt import get_bulletin_prompt
from python_agent.guardrails.input_guardrails import InputGuardrail
from python_agent.guardrails.output_guardrails import OutputGuardrail
from python_agent.guardrails.prompt_injection import sanitize_untrusted_block
from python_agent.tools.rag_tool import RAGTool
from python_agent.tools.schedule_tool import ScheduleTool
from python_agent.tools.history_tool import HistoryTool
from python_agent.tools.summarizer_tool import SummarizerTool

class ReActAgent:
    def __init__(self, data_dir: str = "data"):
        self.data_dir = data_dir
        self.rag_tool = RAGTool(data_dir=data_dir)
        self.schedule_tool = ScheduleTool(data_dir=data_dir)
        self.history_tool = HistoryTool(data_dir=data_dir)
        self.summarizer_tool = SummarizerTool(data_dir=data_dir)
        self.api_key = os.environ.get("GEMINI_API_KEY")

    def _call_llm(self, prompt: str, stop_sequences: list = None) -> str:
        return call_gemini(
            prompt,
            api_key=self.api_key,
            temperature=0.2,
            stop_sequences=stop_sequences,
        )

    def _heuristic_fallback(self, query: str) -> str:
        """
        Fallback logic when LLM is unavailable.
        """
        query_lower = query.lower()

        # /bulletin command
        if any(keyword in query_lower for keyword in ["bản tin", "bulletin", "lịch học", "thời khóa biểu", "hoạt động hôm nay"]):
            return self._handle_bulletin_command()

        # /top-question command
        elif any(keyword in query_lower for keyword in ["top câu hỏi", "top 5", "top question", "câu hỏi hay nhất"]):
            return self._handle_top_question_command()

        # Default: search handbook
        else:
            rag_data = self.rag_tool.search_handbook(query)
            return f"✨ **Trợ lý Kute Xin Trả Lời Học Viên** ✨\n\n{rag_data}"

    def _handle_top_question_command(self) -> str:
        """
        Handle /top-question command
        Get top questions from chat history and generate suggestions
        """
        try:
            top_questions = self.rag_tool.get_top_questions(limit=5)

            if not top_questions:
                return "📭 Chưa có câu hỏi nào trong lịch sử chat. Hãy đặt câu hỏi để giúp cộng đồng học tập!"

            # Generate prompt for formatting
            prompt = get_top_question_prompt(top_questions)

            # Call LLM to format questions nicely
            if self.api_key:
                response = self._call_llm(prompt)
                if response:
                    return response

            # Fallback: simple formatting
            return self.rag_tool.format_top_questions_for_bulletin(limit=5)

        except Exception as e:
            print(f"[Top Question Error] {e}")
            return f"❌ Lỗi khi lấy câu hỏi top: {str(e)}"

    def _handle_schedule_command(self) -> str:
        """
        Handle /lichhoc command
        Show this week's Workshop / Office Hours / Mentor Duty schedule
        """
        try:
            return self.schedule_tool.format_week_bulletin_section()
        except Exception as e:
            print(f"[Schedule Error] {e}")
            return f"❌ Lỗi khi lấy lịch học: {str(e)}"

    def _route_known_command(self, query: str):
        """
        Directly route exact slash-command strings to their handler,
        bypassing the LLM ReAct loop entirely for reliability.
        Returns None if the query doesn't match a known command
        (falls through to normal chat/ReAct handling).
        """
        normalized = query.strip().lower().lstrip("/")

        if normalized in ("top-question", "top question", "top_question"):
            return self._handle_top_question_command()

        if normalized in ("daily-bulletin", "bulletin", "daily_bulletin"):
            return self._handle_bulletin_command()

        if normalized == "lichhoc":
            return self._handle_schedule_command()

        return None

    def _handle_bulletin_command(self) -> str:
        """
        Handle /bulletin command
        Generate daily bulletin with today's schedule and yesterday's summary
        """
        try:
            # Get today's events
            today_events_dict = self.schedule_tool.get_today_events()
            today_events_str = self.schedule_tool.format_today_bulletin_section()

            # Get yesterday's discussion summary
            yesterday = (datetime.now()).strftime("%Y-%m-%d")
            discussion_summary = self.summarizer_tool.get_summary_by_date(yesterday)

            # Get yesterday's messages context
            yesterday_history = self.history_tool.format_yesterday_summary()

            # Build prompt for bulletin
            prompt = get_bulletin_prompt(
                today_events=today_events_str,
                yesterday_summary=yesterday_history,
                discussion_summary=discussion_summary,
                discussion_history=yesterday_history
            )

            # Call LLM to generate bulletin
            if self.api_key:
                response = self._call_llm(prompt)
                if response:
                    return response

            # Fallback: simple bulletin
            fallback = f"""
📰 **Bản Tin Hôm Nay** ({datetime.now().strftime("%d/%m/%Y")})

{today_events_str}

{yesterday_history}

💪 Tinh thần AI20K forever! 🚀
"""
            return fallback

        except Exception as e:
            print(f"[Bulletin Error] {e}")
            return f"❌ Lỗi khi tạo bản tin: {str(e)}"

    def process_message(self, user_message: str) -> str:
        """
        Processes an incoming user query through Guardrails -> ReAct Reasoning -> Tools -> Output Guardrails.
        """
        # Step 1: Input Guardrail
        is_valid, cleaned_input_or_err = InputGuardrail.validate(user_message)
        if not is_valid:
            return cleaned_input_or_err

        # Step 1.5: Direct routing for known slash commands (e.g. /top-question,
        # /daily-bulletin, /lichhoc). Bypasses the LLM ReAct loop for reliability -
        # works even without a configured GEMINI_API_KEY.
        direct_response = self._route_known_command(cleaned_input_or_err)
        if direct_response is not None:
            return OutputGuardrail.post_process(direct_response)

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

                # Tool: Bulletin (Daily bulletin)
                if action in ["bulletin", "get_daily_bulletin"]:
                    observation = self._handle_bulletin_command()

                # Tool: Top Questions
                elif action in ["top_question", "get_top_questions"]:
                    observation = self._handle_top_question_command()

                # Tool: RAG (Search handbook)
                elif action == "search_handbook":
                    observation = self.rag_tool.search_handbook(action_input)

                # Tool: Schedule (Get events)
                elif action == "get_schedule":
                    today_events = self.schedule_tool.get_today_events()
                    observation = today_events.get("summary", "Lỗi lấy lịch")

                # Tool: History (Get chat history)
                elif action == "get_history":
                    recent = self.history_tool.get_recent_messages(limit=10)
                    if recent:
                        raw_history = "\n".join([
                            f"- {m['sender']}: {m['content'][:80]}"
                            for m in recent
                        ])
                        # Raw student-authored content — wrap as untrusted
                        # data before it re-enters the reasoning prompt.
                        observation = "Những tin nhắn gần đây:\n" + sanitize_untrusted_block(
                            raw_history, label="TIN NHẮN HỌC VIÊN"
                        )
                    else:
                        observation = "Không có tin nhắn gần đây"

                # Tool: Summarizer (Get discussion summary)
                elif action == "summarize_discussions":
                    target_date = action_input or datetime.now().strftime("%Y-%m-%d")
                    summary = self.summarizer_tool.get_summary_by_date(target_date)
                    if summary:
                        observation = json.dumps(summary, ensure_ascii=False, indent=2)
                    else:
                        observation = f"Không tìm thấy summary cho ngày {target_date}"

                else:
                    observation = f"Công cụ '{action}' không hợp lệ. Các công cụ hợp lệ: bulletin, top_question, search_handbook, get_schedule, get_history, summarize_discussions"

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
