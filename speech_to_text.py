# =========================
# Import کتابخانه‌ها
# =========================
import os
from werkzeug.utils import secure_filename
import whisper

# =========================
# تنظیمات و بارگذاری مدل Whisper
# =========================
UPLOAD_FOLDER = 'uploads'
model = whisper.load_model("small").to("cuda")
print("مدل با موفقیت بارگذاری شد")

# =========================
# ذخیره‌سازی فایل صوتی در پوشه آپلود
# =========================
def save_file(file):
    if not os.path.exists(UPLOAD_FOLDER):
        os.makedirs(UPLOAD_FOLDER)
    filename = secure_filename(file.filename)
    filepath = os.path.join(UPLOAD_FOLDER, filename)
    file.save(filepath)
    return filepath

# =========================
# پردازش و تبدیل فایل صوتی به متن
# =========================
def process_file(filepath):
    result = model.transcribe(filepath)
    text = result.get("text", "").strip()
    os.remove(filepath)  # حذف فایل پس از پردازش
    return text
