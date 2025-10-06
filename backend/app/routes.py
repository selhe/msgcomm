from flask import Blueprint, request, jsonify
from pydantic import BaseModel, ValidationError
from . import db 

bp = Blueprint("routes", __name__)

#Added new Message Model for pydantic
class MessageModel(BaseModel):
    sender_id: int
    recipient_id: int
    content: str

@bp.route("/api/messages", methods=["GET"])
def get_messages():
    from .models import Message
    all_messages = Message.query.all()
    result = [
        {
            "id": m.id,
            "sender_id": m.sender_id,
            "recipient_id": m.recipient_id,
            "content": m.content,
            "timestamp": m.timestamp.isoformat() + "Z"
        }
        for m in all_messages
    ]
    return jsonify(result)

@bp.route("/api/messages", methods=["POST"])
def create_message():
    from .models import Message
    data = request.get_json()

    try:
        message_data = MessageModel(**data)
    except ValidationError as e:
        return jsonify({"error": e.errors()}), 400

    message = Message(
        sender_id=message_data.sender_id,
        recipient_id=message_data.recipient_id,
        content=message_data.content
    )
    db.session.add(message)
    db.session.commit()

    return jsonify({
        "id": message.id,
        "sender_id": message.sender_id,
        "recipient_id": message.recipient_id,
        "content": message.content,
        "timestamp": message.timestamp.isoformat() + "Z"
    }), 201
    #U can fill out the rest of POST here
