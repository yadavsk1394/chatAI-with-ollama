import subprocess
import json

print("Local Ollama Chat (type 'exit' to quit)")

while True:
    try:
        user_text = input("You1: ").strip()
        if user_text.lower() == "exit":
            print("Exiting chat.")
            break
        if not user_text:
            user_text = "No input provided."

        # ------------------------
        # Call Ollama CLI
        # ------------------------
        result = subprocess.run(
            ["ollama", "query", "mistral", user_text],  # replace 'mistral' with your model
            capture_output=True,
            text=True
        )

        reply = result.stdout.strip() or "No reply received."

        # ------------------------
        # Output JSON
        # ------------------------
        output = {
            "user": user_text,
            "reply": reply
        }
        print(json.dumps(output, indent=2))

    except Exception as e:
        output = {
            "user": user_text if 'user_text' in locals() else "",
            "reply": f"❌ Error: {str(e)}"
        }
        print(json.dumps(output, indent=2))
