# =========================
# Import کتابخانه‌ها و توابع پردازش
# =========================
from flask import Blueprint, render_template, request
from speech_to_text import save_file, process_file

# ایجاد Blueprint برای آپلود
upload_bp = Blueprint('upload', __name__)

# =========================
# نمایش صفحه آپلود (GET)
# =========================
@upload_bp.route('/upload')
def audio_upload():
    return render_template('upload.html')


# =========================
# هندل کردن آپلود فایل صوتی (POST)
# =========================
@upload_bp.route('/upload', methods=['POST'])
def handle_upload():
    if 'audio' not in request.files:
        return 'هیچ فایلی ارسال نشده', 400
    file = request.files['audio']
    
    if file.filename == '':
        return 'نام فایل خالی است', 400

    # ذخیره و پردازش
    filepath = save_file(file)

    try:
        text = process_file(filepath)
        return text
    except Exception as e:
        return f'خطا در پردازش فایل: {str(e)}', 500
