
from flask import Flask, render_template, request, jsonify
import requests
import uuid 

app = Flask(__name__)
N8N_WEBHOOK_URL = "https://venkateshbs.app.n8n.cloud/webhook-test/7480a2c9-fc8f-491a-b5e9-816bbc3ab282"
#N8N_WEBHOOK_URL = "https://venkateshbs.app.n8n.cloud/webhook/7480a2c9-fc8f-491a-b5e9-816bbc3ab282"


@app.route("/")
def home():
    return render_template("index.html")

@app.route("/submit", methods=["POST"])
def submit():
    data = request.json
    message = data.get("order")

    # Generate a random session_id (use once per user session or hardcode for testing)
    session_id = str(uuid.uuid4())  # Example: '6f42ecf5-6d9a-4ef6-9f96-d0b4b1d9f2b5'

    try:
        # Send session_id + message to n8n webhook
        res = requests.post(N8N_WEBHOOK_URL, json={
            "session_id": session_id,
            "message": message
        })

        if res.status_code == 200:
            return res.json()
        else:
            return jsonify({"confirmation": f"❌ Error {res.status_code}: {res.text}"})
    except Exception as e:
        return jsonify({"confirmation": f"❌ Exception: {str(e)}"})

if __name__ == "__main__":
    app.run(debug=True)
