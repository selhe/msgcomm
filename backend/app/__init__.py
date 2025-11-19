from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_cors import CORS

db = SQLAlchemy()
migrate = Migrate()

def create_app():
    app = Flask(__name__)

    app.config["SQLALCHEMY_DATABASE_URI"] = (
        "mysql+pymysql://admin:adminMsgComm@msgcommdb.cbci680aq1tu.us-east-2.rds.amazonaws.com:3306/msgcomm_db"
    )

    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    # INIT EXTENSIONS
    db.init_app(app)
    migrate.init_app(app, db)
    CORS(app)

    # Import models so Flask-Migrate can detect them
    from . import models

    # REGISTER BLUEPRINTS
    from .routes import bp
    app.register_blueprint(bp)

    return app
