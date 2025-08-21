# =========================
# Import و راه‌اندازی Flask App
# =========================
from flask import Flask
from routes import create_app

# ساخت اپلیکیشن با پیکربندی و مسیرها
app = create_app()

# =========================
# اجرای سرور Flask
# =========================
if __name__ == "__main__":
    app.run(debug=True)
