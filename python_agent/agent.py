"""
Entrypoint CLI for Python ReAct Agent (AI20K Kute Bot)
Connects Prompts, Tools, Guardrails, and ReAct Core.
"""

import sys
import os
import argparse

# Fix UTF-8 encoding on Windows
if sys.platform == "win32":
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

# Ensure current working directory is in sys.path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from python_agent.core.react_engine import ReActAgent

def main():
    parser = argparse.ArgumentParser(description="AI20K ReAct Agent CLI")
    parser.add_argument("--prompt", type=str, help="User prompt or question")
    parser.add_argument("--command", type=str, help="Slash command executed by user")
    
    args, unknown = parser.parse_known_args()
    
    agent = ReActAgent(data_dir="data")

    query = ""
    if args.command:
        query = args.command
    elif args.prompt:
        query = args.prompt
    elif unknown:
        query = " ".join(unknown)

    if query:
        response = agent.process_message(query)
        print(response)
    else:
        # Interactive mode
        print("🤖 AI20K ReAct Agent (Trợ lý Kute) đã sẵn sàng! Gõ 'exit' để thoát.\n")
        while True:
            try:
                user_input = input("Học viên > ")
                if user_input.strip().lower() in ["exit", "quit"]:
                    break
                reply = agent.process_message(user_input)
                print(f"\nKute Bot > {reply}\n")
            except (KeyboardInterrupt, EOFError):
                break

if __name__ == "__main__":
    main()
