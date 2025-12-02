from flask import Blueprint, request, jsonify
from datetime import datetime
from . import socketio, db
from .models import Conversation, Message, Attachment, User, Listing
from sqlalchemy import or_, desc
import os
from flask_socketio import emit, join_room, leave_room

bp = Blueprint("routes", __name__, url_prefix="/api")

# -------------------------------------------
# CREATE A NEW CONVERSATION
# -------------------------------------------
@bp.route("/conversations", methods=["POST"])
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
# GET ALL CONVERSATIONS BY USER ID
# -------------------------------------------
@bp.route("/conversations", methods=["GET"])
def get_conversations():

    # /conversations?user_id={user_id}

    user_id = request.args.get("user_id")

    if not user_id:
        return jsonify({"error": "user_id is required"}), 400

    conversations = db.session.query(Conversation).filter(
        or_(
            Conversation.seller_id == user_id,
            Conversation.buyer_id == user_id
        )
    ).order_by(
        desc(Conversation.last_message_date),
        desc(Conversation.created_at)).all()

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
# GET ALL CONVERSATIONS BY CONVERSATION ID
# -------------------------------------------
@bp.route("/conversations/<int:cid>", methods=["GET"])
def get_conversation_by_id(cid):

    if not cid:
        return jsonify({"error": "conversation_id is required"}), 400

    conversation = db.session.query(Conversation).filter(Conversation.id == cid).one()

    out = {
        "id": conversation.id,
        "item_id": conversation.item_id,
        "buyer_id": conversation.buyer_id,
        "seller_id": conversation.seller_id,
        "created_at": conversation.created_at.isoformat(),
        "last_message_id": conversation.last_message_id,
        "last_message_date": conversation.last_message_date.isoformat() if conversation.last_message_date else None,
        "buyer_unread_count": conversation.buyer_unread_count,
        "seller_unread_count": conversation.seller_unread_count,
        "status": conversation.status
    }

    return jsonify(out), 200


# -------------------------------------------
# SEND A MESSAGE IN A CONVERSATION
# -------------------------------------------
@bp.route("/conversations/<int:conversation_id>/messages", methods=["POST"])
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
    db.session.flush()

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
@bp.route("/conversations/<int:conversation_id>/messages", methods=["GET"])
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
            "created_at": m.created_at.isoformat(),
            "attachments": [
                {
                    "id": a.id,
                    "file_url": a.file_url 
                } 
                for a in m.attachments.all()
            ]
        })

    return jsonify(out), 200


# -------------------------------------------
# ADD ATTACHMENT TO MESSAGE
# -------------------------------------------
@bp.route("/messages/<int:message_id>/attachments", methods=["POST"])
def upload_attachment(message_id):
    if "file" not in request.files:
        return jsonify({"error": "file_url required"}), 400
    
    file = request.files["file"]
    
    # saving locally for now
    upload_dir = "app/static/uploads"
    os.makedirs(upload_dir, exist_ok = True)
    upload_path = os.path.join(upload_dir, file.filename)
    file.save(upload_path)

    new_file_url = f"/static/uploads/{file.filename}"

    attach = Attachment(
        message_id=message_id,
        type="attachment",
        file_url=new_file_url
    )

    db.session.add(attach)
    db.session.commit()

    return jsonify({"attachment_id": attach.id}), 201

# -------------------------------------------
# ADD USER
# -------------------------------------------
@bp.route("/users", methods=["POST"])
def create_user():
    data = request.get_json()

    if "first_name" not in data or "last_name" not in data:
        return jsonify({"error": "needs first name and last name"}), 400
    
    user = User(
        first_name=data["first_name"],
        last_name=data["last_name"]
    )

    db.session.add(user)
    db.session.commit()

    return jsonify({"user_id": user.id}), 201

# -------------------------------------------
# GET USER DATA
# -------------------------------------------
@bp.route("/users/<int:user_id>", methods=["GET"])
def get_user_data_by_id(user_id):

    user = db.session.get(User, user_id)
    if not user:
        return jsonify({"error": "user id not found"}), 400
    
    out = {
        "first_name": user.first_name,
        "last_name": user.last_name
    }
    
    return jsonify(out), 200


# -------------------------------------------
# GET LISTING DATA
# -------------------------------------------
@bp.route("/listings/<int:listing_id>", methods=["GET"])
def get_listing_data_by_id(listing_id):

    listing = db.session.get(Listing, listing_id)
    if not listing:
        return jsonify({"error": "listing id not found"}), 400
    
    out = {
        "title": listing.title,
        "content": listing.content,
        "author_id": listing.author_id,
        "price": listing.price,
        "sell_date": listing.sell_date.isoformat() if listing.sell_date else None,
        "created_at": listing.created_at.isoformat() if listing.created_at else None,
        "updated_at": listing.updated_at.isoformat() if listing.updated_at else None,
        "deleted_at": listing.deleted_at.isoformat() if listing.deleted_at else None
    }

    return jsonify(out), 200

# -------------------------------------------
# ADD LISTING
# -------------------------------------------
@bp.route("/listings", methods=["POST"])
def create_listing():
    data = request.get_json()

    if "title" not in data or "content" not in data or "author_id" not in data or "price" not in data:
        return jsonify({"error": "needs title, content, author id, and price"}), 400
    
    if "sell_date" in data:
        sell_date = datetime.fromisoformat(data["sell_date"])
    else:
        sell_date = None


    listing = Listing(
        title=data["title"],
        content=data["content"],
        author_id=data["author_id"],
        price=data["price"],
        sell_date=sell_date
    )

    db.session.add(listing)
    db.session.commit()

    return jsonify({"listing_id": listing.id}), 201


