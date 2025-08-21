# =========================
# Import کتابخانه‌ها و Blueprints
# =========================
from flask import Flask
from .home import home_bp
from .upload import upload_bp
from .record import record_bp
from .stream import stream_bp

# =========================
# ایجاد و پیکربندی اپ Flask
# =========================
def create_app():
    app = Flask(__name__, template_folder='../templates', static_folder='../static')

    # ثبت Blueprints (مسیرهای جداگانه)
    app.register_blueprint(home_bp)
    app.register_blueprint(upload_bp)
    app.register_blueprint(record_bp)
    app.register_blueprint(stream_bp)

    return app
