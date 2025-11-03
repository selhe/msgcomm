from datetime import datetime
from . import db
from sqlalchemy.dialects.postgresql import ENUM

message_type_enum = ENUM('text', 'attachment', 'system', name='message_type_enum', create_type=False)
message_status_enum = ENUM('sent', 'delivered', 'read', name='message_status_enum', create_type=False)
conversation_status_enum = ENUM('open', 'closed', 'blocked', name='conversation_status_enum', create_type=False)

#Message object
class Message(db.Model):
    id = db.Column(db.String, primary_key=True)
    type = db.Column(message_type_enum, nullable=False, default='text')
    item_id = db.Column(db.String, nullable=False)
    buyer_id = db.Column(db.String, nullable=False)
    seller_id = db.Column(db.String, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    last_message_id = db.Column(db.String)
    last_message_date = db.Column(db.DateTime) 
    
    buyer_unread_count = db.Column(db.Integer, default=0)
    seller_unread_count = db.Column(db.Integer, default=0)
    status = db.Column(message_status_enum, nullable=False, default='sent')

#Conversation Object
class Conversation(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    # type: Enum(text|attachment|system)
    type = db.Column(message_type_enum, nullable=False, default='text')
    sender_id = db.Column(db.Integer, nullable=True)
    conversation_id = db.Column(db.Integer, nullable=True)
    content = db.Column(db.String(500), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    status = db.Column(conversation_status_enum, nullable=False, default='open')
    conversation = db.relationship('Conversation', backref=db.backref('messages', lazy='dynamic'))
    attachment = db.relationship('Attachment', backref='message', lazy='dynamic')
    buyer_last_read_msg_id = db.Column(db.String, nullable=True)
    seller_last_read_msg_id = db.Column(db.String, nullable=True)
    
    #HIHIHIHIHIHIHHIHIHIHIHIHIHHIHIHIHIHIHI

class Attachment(db.Model):
    id = db.Column(db.String, primary_key=True)
    type = db.Column(message_type_enum, nullable=False)
    message_id = db.Column(db.String, db.ForeignKey('message.id'),nullable=False)
    file_url = db.Column(db.String, nullable=False)

def __repr__(self):
    return f"<Message {self.id} from {self.sender_id} in conversation {self.conversation_id}>"

    