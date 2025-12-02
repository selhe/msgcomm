from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_cors import CORS

db = SQLAlchemy()
migrate = Migrate()

def create_app():
    app = Flask(__name__)

    # MySQL RDS connection
    app.config["SQLALCHEMY_DATABASE_URI"] = (
        "mysql+pymysql://admin:adminMsgComm@msgcommdb.cbci680aq1tu.us-east-2.rds.amazonaws.com:3306/msgcomm"
    )
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    # ⭐ FIXED CORS CONFIG
    # CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=False)
    CORS(app)

    # Init extensions
    db.init_app(app)
    migrate.init_app(app, db)

    # Import models first
    from . import models

    # Register routes AFTER CORS + db
    from .routes import bp
    app.register_blueprint(bp)

    return app
