from . import db
from datetime import datetime

class Message(db.Model):
    id = db.Column(db.Integer, primary_key = True)
    sender_id = db.Column(db.Integer, primary_key, nullable=True)
    recipient_id = db.Column(db.Integer, primary_key, nullable=True)
    content = db.Column(db.Text, nullable = False)
    timestamp = db.Column(db.datetime, default=datetime.utcnow)