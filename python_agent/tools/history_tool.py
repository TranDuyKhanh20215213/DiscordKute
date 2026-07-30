"""
History Tool for Extracting Chat History
Retrieves messages from chatlog_structured.json filtered by date/channel/etc
"""

import json
from datetime import datetime, timedelta
from pathlib import Path
from typing import List, Dict, Optional


class HistoryTool:
    def __init__(self, data_dir: str = "data"):
        """Initialize History Tool"""
        self.data_dir = Path(data_dir)
        self.chatlog = self._load_chatlog()

    def _load_chatlog(self) -> list:
        """Load chatlog_structured.json"""
        chatlog_path = self.data_dir / "chatlog_structured.json"

        if not chatlog_path.exists():
            return []

        with open(chatlog_path, "r", encoding="utf-8") as f:
            return json.load(f)

    def _parse_timestamp(self, timestamp: str) -> tuple:
        """
        Parse timestamp and extract date

        Formats:
        - "HH:MM" (same day, no date)
        - "HH:MM DD/MM/YY" (full timestamp)
        - "HH:MM 24/7/26"

        Returns: (time_str, date_str) or (time_str, None)
        """
        parts = timestamp.split()

        if len(parts) == 1:
            # Only time, assume today
            return (parts[0], None)
        elif len(parts) >= 2:
            time_str = parts[0]
            date_part = parts[-1]  # Get last part (could have extra words)

            try:
                if "/" in date_part:
                    day, month, year = date_part.split("/")
                    year_full = f"20{year}"
                    date_str = f"{year_full}-{month.zfill(2)}-{day.zfill(2)}"
                    return (time_str, date_str)
            except:
                pass

        return (timestamp, None)

    def get_recent_messages(self, limit: int = 30) -> List[Dict]:
        """
        Get recent messages from chat history

        Returns: List of messages with metadata
        """
        messages = []

        for thread in self.chatlog:
            for msg in thread.get("messages", []):
                messages.append({
                    "topic": thread.get("topic"),
                    "sender": msg.get("sender"),
                    "timestamp": msg.get("timestamp"),
                    "content": msg.get("content")
                })

        # Reverse to get newest first
        messages.reverse()

        return messages[:limit]

    def get_messages_by_date(self, target_date: str) -> List[Dict]:
        """
        Get all messages from specific date
        target_date format: "2026-07-31"

        Returns: List of messages from that date grouped by topic
        """
        result = []

        for thread in self.chatlog:
            thread_messages = []

            for msg in thread.get("messages", []):
                time_str, date_str = self._parse_timestamp(msg.get("timestamp", ""))

                if date_str == target_date:
                    thread_messages.append({
                        "sender": msg.get("sender"),
                        "timestamp": time_str,
                        "content": msg.get("content"),
                        "full_timestamp": msg.get("timestamp")
                    })

            if thread_messages:
                result.append({
                    "topic": thread.get("topic"),
                    "messages": thread_messages,
                    "message_count": len(thread_messages)
                })

        return result

    def get_messages_by_topic(self, topic: str) -> List[Dict]:
        """Get all messages for a specific topic"""
        for thread in self.chatlog:
            if thread.get("topic", "").lower() == topic.lower():
                return thread.get("messages", [])

        return []

    def get_messages_by_date_range(
        self,
        start_date: str,
        end_date: str
    ) -> List[Dict]:
        """
        Get messages within date range
        Dates format: "2026-07-31"

        Returns: List of messages with dates
        """
        start_dt = datetime.strptime(start_date, "%Y-%m-%d")
        end_dt = datetime.strptime(end_date, "%Y-%m-%d")

        result = []

        for thread in self.chatlog:
            thread_messages = []

            for msg in thread.get("messages", []):
                time_str, date_str = self._parse_timestamp(msg.get("timestamp", ""))

                if date_str:
                    msg_dt = datetime.strptime(date_str, "%Y-%m-%d")

                    if start_dt <= msg_dt <= end_dt:
                        thread_messages.append({
                            "topic": thread.get("topic"),
                            "sender": msg.get("sender"),
                            "timestamp": msg.get("timestamp"),
                            "content": msg.get("content"),
                            "date": date_str
                        })

            result.extend(thread_messages)

        return result

    def get_yesterday_messages(self) -> List[Dict]:
        """Get all messages from yesterday"""
        yesterday = (datetime.now() - timedelta(days=1)).strftime("%Y-%m-%d")
        return self.get_messages_by_date(yesterday)

    def get_messages_by_sender(self, sender_name: str) -> List[Dict]:
        """Get all messages from specific sender"""
        result = []

        for thread in self.chatlog:
            for msg in thread.get("messages", []):
                if sender_name.lower() in msg.get("sender", "").lower():
                    result.append({
                        "topic": thread.get("topic"),
                        "sender": msg.get("sender"),
                        "timestamp": msg.get("timestamp"),
                        "content": msg.get("content")
                    })

        return result

    def count_messages_by_date(self, target_date: str) -> int:
        """Count messages on specific date"""
        messages = self.get_messages_by_date(target_date)
        total = sum(thread.get("message_count", 0) for thread in messages)
        return total

    def get_active_topics_for_date(self, target_date: str) -> List[str]:
        """Get list of topics discussed on specific date"""
        messages_by_topic = self.get_messages_by_date(target_date)
        return [t.get("topic") for t in messages_by_topic]

    def get_active_participants_for_date(self, target_date: str) -> List[str]:
        """Get list of participants on specific date"""
        messages = self.get_messages_by_date(target_date)
        participants = set()

        for thread in messages:
            for msg in thread.get("messages", []):
                sender = msg.get("sender", "").strip()
                if sender and sender != "Unknown":
                    # Clean sender name (remove brackets and extra info)
                    clean_sender = (
                        sender
                        .replace("[", "")
                        .replace("]", "")
                        .strip()
                    )
                    participants.add(clean_sender)

        return sorted(list(participants))

    def format_yesterday_summary(self) -> str:
        """Format yesterday's messages as bulletin section"""
        yesterday = (datetime.now() - timedelta(days=1)).strftime("%Y-%m-%d")
        messages_by_topic = self.get_messages_by_date(yesterday)

        if not messages_by_topic:
            return "Hôm qua không có thảo luận"

        # Limit to top 3 topics
        top_topics = messages_by_topic[:3]

        summary_lines = []

        for thread in top_topics:
            topic = thread.get("topic", "Unknown")
            msg_count = thread.get("message_count", 0)
            participants = self._extract_participants_from_thread(thread)

            if msg_count >= 3:  # Only show if has significant discussion
                participant_str = ", ".join(participants[:2])  # Top 2 participants
                if len(participants) > 2:
                    participant_str += f" (+{len(participants) - 2} khác)"

                summary_lines.append(
                    f"• **{topic}** — {msg_count} tin nhắn | {participant_str}"
                )

        if not summary_lines:
            return "Hôm qua: Các thảo luận nhẹ nhàng"

        return "📊 **Thảo Luận Sôi Nổi Hôm Qua**:\n" + "\n".join(summary_lines)

    def _extract_participants_from_thread(self, thread: Dict) -> List[str]:
        """Extract unique participants from thread"""
        participants = {}

        for msg in thread.get("messages", []):
            sender = msg.get("sender", "").strip()
            if sender:
                clean_sender = (
                    sender
                    .replace("[", "")
                    .replace("]", "")
                    .strip()
                )
                participants[clean_sender] = participants.get(clean_sender, 0) + 1

        # Sort by message count descending
        sorted_participants = sorted(
            participants.items(),
            key=lambda x: x[1],
            reverse=True
        )

        return [p[0] for p in sorted_participants]

    def get_discussion_stats(self, target_date: str) -> Dict:
        """Get statistics about discussions on a date"""
        messages_by_topic = self.get_messages_by_date(target_date)
        participants = self.get_active_participants_for_date(target_date)
        topics = self.get_active_topics_for_date(target_date)
        total_messages = self.count_messages_by_date(target_date)

        return {
            "date": target_date,
            "total_messages": total_messages,
            "active_topics": len(topics),
            "active_participants": len(participants),
            "most_discussed_topics": topics[:3],
            "top_participants": participants[:5],
            "topics_summary": messages_by_topic
        }


# Export
__all__ = ["HistoryTool"]
