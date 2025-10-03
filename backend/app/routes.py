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
    message = {
        "id": next_id,
        "sender": data.get("sender"),
        "content": data.get("content"),
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }
    messages.append(message)
    next_id += 1
    return jsonify(message), 201