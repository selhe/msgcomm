from datetime import datetime
from . import db

#Message object
class Message(db.Model):
    id = db.Column(db.Integer, primary_key = True)
    sender_id = db.Column(db.Integer, nullable=True)
    recipient_id = db.Column(db.Integer, nullable=True)
    content = db.Column(db.String(500), nullable = False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)