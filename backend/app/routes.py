from flask import Blueprint, request, jsonify
from datetime import datetime
from . import db
from .models import Conversation, Message, Attachment
import os

bp = Blueprint("routes", __name__)

# -------------------------------------------
# CREATE A NEW CONVERSATION
# -------------------------------------------
@bp.route("/api/conversations", methods=["POST"])
def create_conversation():
    data = request.get_json()

    required = ["item_id", "buyer_id", "seller_id"]
    for field in required:
        if field not in data:
            return jsonify({"error": f"Missing {field}"}), 400

    conv = Conversation(
        item_id=data["item_id"],
        buyer_id=data["buyer_id"],
        seller_id=data["seller_id"]
    )

    db.session.add(conv)
    db.session.commit()

    return jsonify({
        "conversation_id": conv.id,
        "created_at": conv.created_at.isoformat()
    }), 201


# -------------------------------------------
# GET ALL CONVERSATIONS
# -------------------------------------------
@bp.route("/api/conversations", methods=["GET"])
def get_conversations():
    conversations = Conversation.query.all()
    out = []

    for c in conversations:
        out.append({
            "id": c.id,
            "item_id": c.item_id,
            "buyer_id": c.buyer_id,
            "seller_id": c.seller_id,
            "created_at": c.created_at.isoformat(),
            "last_message_id": c.last_message_id,
            "last_message_date": c.last_message_date.isoformat() if c.last_message_date else None,
            "buyer_unread_count": c.buyer_unread_count,
            "seller_unread_count": c.seller_unread_count,
            "status": c.status
        })

    return jsonify(out), 200


# -------------------------------------------
# SEND A MESSAGE IN A CONVERSATION
# -------------------------------------------
@bp.route("/api/conversations/<int:conversation_id>/messages", methods=["POST"])
def send_message(conversation_id):
    data = request.get_json()

    if "sender_id" not in data or "content" not in data:
        return jsonify({"error": "sender_id and content required"}), 400

    msg = Message(
        conversation_id=conversation_id,
        sender_id=data["sender_id"],
        content=data["content"],
        type=data.get("type", "text"),
        status="sent"
    )

    db.session.add(msg)

    # Update conversation metadata
    conv = Conversation.query.get(conversation_id)
    if conv:
        conv.last_message_id = msg.id
        conv.last_message_date = datetime.utcnow()

    db.session.commit()

    return jsonify({
        "message_id": msg.id,
        "conversation_id": msg.conversation_id
    }), 201


# -------------------------------------------
# GET ALL MESSAGES FOR A CONVERSATION
# -------------------------------------------
@bp.route("/api/conversations/<int:conversation_id>/messages", methods=["GET"])
def get_messages(conversation_id):
    msgs = Message.query.filter_by(conversation_id=conversation_id)\
                        .order_by(Message.created_at.asc())\
                        .all()

    out = []
    for m in msgs:
        out.append({
            "id": m.id,
            "sender_id": m.sender_id,
            "type": m.type,
            "content": m.content,
            "created_at": m.created_at.isoformat()
        })

    return jsonify(out), 200


# -------------------------------------------
# ADD ATTACHMENT TO MESSAGE
# -------------------------------------------
@bp.route("/api/messages/<int:message_id>/attachments", methods=["POST"])
def upload_attachment(message_id):
    if "file" not in request.files:
        return jsonify({"error": "file_url required"}), 400
    
    file = request.files["file"]
    
    # saving locally for now
    upload_dir = "uploads"
    os.makedirs(upload_dir, exist_ok = True)
    upload_path = os.path.join(upload_dir, file.filename)
    file.save(upload_path)

    new_file_url = f"/uploads/{file.filename}"

    attach = Attachment(
        message_id=message_id,
        type="attachment",
        file_url=new_file_url
    )

    db.session.add(attach)
    db.session.commit()

    return jsonify({"attachment_id": attach.id}), 201
