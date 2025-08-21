# =========================
# Import کتابخانه‌ها و توابع آماده
# =========================
from flask import Blueprint, render_template, request
from speech_to_text import save_file, process_file  # استفاده مجدد از توابع ذخیره‌سازی و پردازش

# ایجاد Blueprint برای ضبط صدا
record_bp = Blueprint('record', __name__)

# =========================
# نمایش صفحه ضبط صدا (GET)
# =========================
@record_bp.route('/record', methods=['GET'])
def record_audio():
    return render_template('record.html')


# =========================
# دریافت صدا و تبدیل به متن (POST)
# =========================
@record_bp.route('/record', methods=['POST'])
def handle_record():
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
