# =========================
# Import کتابخانه‌ها و توابع آماده
# =========================
from flask import Blueprint, render_template, request
from speech_to_text import save_file, process_file  # استفاده از توابع ذخیره‌سازی و پردازش

# ایجاد Blueprint برای استریم زنده
stream_bp = Blueprint('stream', __name__)

# =========================
# نمایش صفحه استریم (GET)
# =========================
@stream_bp.route('/stream', methods=['GET'])
def live_stream():
    return render_template('stream.html')


# =========================
# دریافت صدا و پردازش (POST)
# =========================
@stream_bp.route('/stream', methods=['POST'])
def handle_stream_audio():
    if 'audio' not in request.files:
        return 'هیچ فایلی ارسال نشده', 400

    file = request.files['audio']

    if file.filename == '':
        return 'نام فایل خالی است', 400

    # ذخیره و پردازش صدا
    filepath = save_file(file)

    try:
        text = process_file(filepath)  # ترنسکرایب با Whisper
        return text
    except Exception as e:
        return f'خطا در پردازش فایل: {str(e)}', 500
