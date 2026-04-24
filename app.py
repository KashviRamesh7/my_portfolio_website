from flask import Flask, render_template, request, jsonify, send_from_directory
from datetime import datetime
import os

app = Flask(__name__)
messages = []

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/contact", methods=["POST"])
def contact():
    try:
        data = request.get_json() or {}
        name    = (data.get("name")    or "").strip()
        email   = (data.get("email")   or "").strip()
        subject = (data.get("subject") or "No subject").strip()
        message = (data.get("message") or "").strip()
        if not name or not email or not message:
            return jsonify({"ok": False, "err": "Name, email and message are required!"}), 400
        entry = {
            "id": len(messages)+1, "name": name, "email": email,
            "subject": subject, "message": message,
            "time": datetime.now().strftime("%d %b %Y %I:%M %p")
        }
        messages.append(entry)
        print(f"\n📨 New message from {name} <{email}>: {message}\n")
        return jsonify({"ok": True, "msg": f"Thanks {name}! I'll reply within 24 hrs ✅"})
    except Exception as e:
        return jsonify({"ok": False, "err": str(e)}), 500

@app.route("/api/messages")
def get_messages():
    return jsonify({"count": len(messages), "messages": messages})

@app.route("/api/status")
def status():
    return jsonify({"status": "running", "time": datetime.now().isoformat()})

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    print("\n" + "="*45)
    print("  🚀  Kashvi Ramesh Babu — Portfolio")
    print(f"  🌐  http://0.0.0.0:{port}")
    print("="*45 + "\n")
    app.run(host="0.0.0.0", debug=False, port=port)
