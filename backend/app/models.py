from datetime import datetime
from . import db

#Message object
class Message(db.Model):
    id = db.Column(db.Integer, primary_key = True)
    sender_id = db.Column(db.Integer, nullable=True)
    recipient_id = db.Column(db.Integer, nullable=True)
    conversation_id = db.Column(db.Integer, nullable=True)
    item_id = db.Column(db.Integer, nullable=False)
    content = db.Column(db.String(500), nullable = False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    read = db.Column(db.Boolean, default=False, nullable=False)
    delivered = db.Column(db.Boolean, default=False, nullable=False)