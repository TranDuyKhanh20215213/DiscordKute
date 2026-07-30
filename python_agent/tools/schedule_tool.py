"""
Schedule Tool for Getting Activity Schedule
Retrieves today's, tomorrow's, and upcoming events from schedule.json
"""

import json
from datetime import datetime, timedelta
from pathlib import Path
from typing import List, Dict, Optional


class ScheduleTool:
    def __init__(self, data_dir: str = "data"):
        """Initialize Schedule Tool"""
        self.data_dir = Path(data_dir)
        self.schedule = self._load_schedule()

    def _load_schedule(self) -> dict:
        """Load schedule.json"""
        schedule_path = self.data_dir / "schedule.json"

        if not schedule_path.exists():
            return {"activities": []}

        with open(schedule_path, "r", encoding="utf-8") as f:
            return json.load(f)

    def _parse_date(self, date_str: str) -> datetime:
        """Parse date string YYYY-MM-DD to datetime"""
        return datetime.strptime(date_str, "%Y-%m-%d")

    def get_today_events(self) -> Dict:
        """Get today's events"""
        today = datetime.now().strftime("%Y-%m-%d")
        return self.get_events_by_date(today)

    def get_tomorrow_events(self) -> Dict:
        """Get tomorrow's events"""
        tomorrow = (datetime.now() + timedelta(days=1)).strftime("%Y-%m-%d")
        return self.get_events_by_date(tomorrow)

    def get_events_by_date(self, date_str: str) -> Dict:
        """
        Get events for specific date
        date_str format: "2026-07-31"

        Returns: {
            "date": "2026-07-31",
            "day": "T5",
            "events": [...],
            "has_events": bool,
            "summary": "string"
        }
        """
        activities = self.schedule.get("activities", [])

        # Find activity for this date
        activity = next(
            (a for a in activities if a.get("date") == date_str),
            None
        )

        if not activity:
            return {
                "date": date_str,
                "day": self._get_day_of_week(date_str),
                "events": [],
                "has_events": False,
                "summary": f"Không có hoạt động nào vào {date_str}"
            }

        events = activity.get("events", [])

        # Generate summary
        if not events:
            summary = f"Ngày {activity.get('day')} ({date_str}): Không có hoạt động"
        else:
            event_types = [e.get("type", "Unknown") for e in events]
            event_summary = " | ".join(event_types)
            summary = f"Ngày {activity.get('day')} ({date_str}): {event_summary}"

        return {
            "date": date_str,
            "day": activity.get("day"),
            "events": events,
            "has_events": len(events) > 0,
            "summary": summary
        }

    def get_week_events(self, start_date: str = None) -> List[Dict]:
        """
        Get events for a week starting from start_date
        If no start_date, use current week

        Returns: List of daily events
        """
        if not start_date:
            start_date = datetime.now().strftime("%Y-%m-%d")

        start_dt = self._parse_date(start_date)
        week_events = []

        for i in range(7):
            current_date = (start_dt + timedelta(days=i)).strftime("%Y-%m-%d")
            week_events.append(self.get_events_by_date(current_date))

        return week_events

    def get_upcoming_events(self, days_ahead: int = 7) -> List[Dict]:
        """Get upcoming events for next N days"""
        today = datetime.now()
        upcoming = []

        for i in range(days_ahead):
            current_date = (today + timedelta(days=i)).strftime("%Y-%m-%d")
            event = self.get_events_by_date(current_date)

            if event["has_events"]:
                upcoming.append(event)

        return upcoming

    def _get_day_of_week(self, date_str: str) -> str:
        """Get day name from date"""
        days = {
            0: "T2",  # Monday
            1: "T3",  # Tuesday
            2: "T4",  # Wednesday
            3: "T5",  # Thursday
            4: "T6",  # Friday
            5: "T7",  # Saturday
            6: "CN"   # Sunday
        }

        dt = self._parse_date(date_str)
        return days.get(dt.weekday(), "Unknown")

    def format_event_for_display(self, event: dict) -> str:
        """Format single event for Discord display"""
        event_type = event.get("type", "Unknown")
        time = event.get("time", "TBA")
        color = event.get("color", "#999")

        return f"• **{event_type}** — {time}"

    def format_day_for_display(self, day_events: Dict) -> str:
        """Format daily events for Discord display"""
        if not day_events["has_events"]:
            return f"🏳️ **{day_events['day']} ({day_events['date']})**: Không có hoạt động"

        events_str = "\n".join(
            self.format_event_for_display(e)
            for e in day_events["events"]
        )

        return f"""
🗓️ **{day_events['day']} ({day_events['date']})**:
{events_str}
"""

    def format_today_bulletin_section(self) -> str:
        """Format today's events for bulletin"""
        today_events = self.get_today_events()

        if not today_events["has_events"]:
            return "📭 **Hôm nay**: Không có hoạt động"

        events_str = "\n".join(
            self.format_event_for_display(e)
            for e in today_events["events"]
        )

        return f"""
🎯 **Hoạt Động Hôm Nay** ({today_events['day']}, {today_events['date']}):
{events_str}
"""

    def format_week_bulletin_section(self) -> str:
        """Format week's events for bulletin"""
        week_events = self.get_week_events()

        busy_days = [d for d in week_events if d["has_events"]]

        if not busy_days:
            return "📭 **Tuần Này**: Không có hoạt động"

        events_str = "\n".join(
            self.format_day_for_display(day)
            for day in busy_days[:5]  # Limit to 5 days for brevity
        )

        return f"""
📅 **Sự Kiện Tuần Này**:
{events_str}
"""

    def get_next_event(self) -> Optional[Dict]:
        """Get next upcoming event"""
        upcoming = self.get_upcoming_events(days_ahead=30)
        return upcoming[0] if upcoming else None

    def get_event_statistics(self) -> Dict:
        """Get statistics about scheduled events"""
        activities = self.schedule.get("activities", [])

        stats = {
            "total_activities": len(activities),
            "workshop_count": 0,
            "office_hours_count": 0,
            "mentor_duty_count": 0,
            "demo_day_count": 0,
            "cohort": self.schedule.get("cohort", "Unknown"),
            "period": self.schedule.get("period", {})
        }

        for activity in activities:
            for event in activity.get("events", []):
                event_type = event.get("type", "").lower()

                if "workshop" in event_type:
                    stats["workshop_count"] += 1
                elif "office hours" in event_type:
                    stats["office_hours_count"] += 1
                elif "mentor duty" in event_type:
                    stats["mentor_duty_count"] += 1
                elif "demo day" in event_type:
                    stats["demo_day_count"] += 1

        return stats


# Export
__all__ = ["ScheduleTool"]
