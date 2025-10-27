#hi, test
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_cors import CORS


db = SQLAlchemy()
migrate = Migrate()

def create_app():
    app = Flask(__name__)

    #Configurations
    #***CHANGE THIS WHEN WE ACTUALLY INTEGRATE THE GMU321 SQL
    app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///messages.db"
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    #Extensions
    db.init_app(app)
    migrate.init_app(app, db)
    CORS(app) #added this for cross origin rq for front end :-)

    from . import models

    #Creating tables
    with app.app_context():
        db.create_all()

    #Blueprints/routes
    from .routes import bp
    app.register_blueprint(bp)

    return app
