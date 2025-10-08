from flask import Blueprint, request, jsonify
from pydantic import BaseModel, ValidationError
from datetime import datetime
from . import db 

bp = Blueprint("routes", __name__)

#Message Model for Pydantic
class MessageModel(BaseModel):
    sender_id: int
    recipient_id: int
    conversation_id: int
    item_id: int
    content: str
    read: bool = False
    delivered: bool = False

#GET message function
@bp.route("/api/messages", methods=["GET"])
def get_messages():
    from .models import Message
    all_messages = Message.query.all()
    result = [
        {
            "id": m.id,
            "sender_id": m.sender_id,
            "recipient_id": m.recipient_id,
            "conversation_id": m.conversation_id,
            "item_id": m.item_id,
            "content": m.content,
            "timestamp": m.timestamp.isoformat() + "Z",
            "read": m.read,
            "delivered": m.delivered
        }
        for m in all_messages
    ]
    return jsonify(result)

#POST Message function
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
        conversation_id=message_data.conversation_id,
        item_id=message_data.item_id,
        content=message_data.content,
        read=message_data.read,
        delivered=message_data.delivered,
        timestamp=datetime.utcnow()
    )
    db.session.add(message)
    db.session.commit()

    return jsonify({
        "id": message.id,
        "sender_id": message.sender_id,
        "recipient_id":message.recipient_id,
        "conversation_id":message.conversation_id,
        "item_id":message.item_id,
        "content": message.content,
        "timestamp": message.timestamp.isoformat() + "Z",
        "read": message.read,
        "delivered": message.delivered
    }), 201

