from flask import Blueprint, request, jsonify
from datetime import datetime

bp = Blueprint("routes", __name__)

messages = []
next_id = 1

@bp.route("/api/messages", methods=["GET"])
def get_messages():
    return jsonify(messages)

@bp.route("/api/messages", methods=["POST"])
def create_message():
    global next_id
    data = request.get_json()

    if not data or not all(k in data for k in ("sender","recipient","content")):
        return jsonify({"error": "Missing sender, recipient, or content"}), 400

    message = {
        "id": next_id,
        "sender_id": data.get("sender_id"),
        "recipient_id": data.get("recipient_id"),
        "content": data.get("content"),
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }
    messages.append(message)
    next_id += 1
    return jsonify(message), 201