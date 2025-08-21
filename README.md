برای نمایش درست این فایل در VSCode دکمه‌های **Ctrl + Shift + V** را به‌صورت همزمان فشار دهید.

# 🎤 پروژه تبدیل و تشخیص گفتار (Speech-to-Text)

این پروژه یک **وب‌اپلیکیشن مبتنی بر Flask** است که قابلیت‌های زیر را دارد:
1. تبدیل **فایل‌های صوتی (MP3/WAV)** به متن.
2. تبدیل صدای زنده (میکروفون) به متن.
3. ذخیره خروجی متن به **PDF** یا **Word**.
4. رابط کاربری با **حالت روشن/تاریک (Dark Mode)**.

---

## 📦 پیش‌نیازها

- **Python 3.10 یا بالاتر** (پیشنهادی: 3.11).
- نصب بودن **pip** و **virtualenv**.
- (اختیاری) کارت گرافیک **NVIDIA + CUDA** برای اجرای سریع‌تر مدل Whisper.
- در غیر این صورت، برنامه روی CPU اجرا می‌شود (کندتر خواهد بود).

---

## ⚙️ مراحل نصب و راه‌اندازی

### 1. کلون کردن پروژه (یا دانلود)
```bash
git clone https://github.com/username/repo-name.git
cd repo-name
```

### 2. ساخت محیط مجازی (venv)
```bash
python -m venv venv
```

### 3. فعال کردن محیط مجازی
#### در ویندوز:
```bash
venv\Scripts\activate
```
#### در مک / لینوکس:
```bash
source venv/bin/activate
```

### 4. نصب کتابخانه‌های مورد نیاز
ابتدا PyTorch را نصب کنید (بسته به GPU یا CPU):

#### اگر CUDA (GPU) دارید:
```bash
pip install torch torchaudio torchvision --index-url https://download.pytorch.org/whl/cu121
```

#### اگر فقط CPU دارید:
```bash
pip install torch torchaudio torchvision --index-url https://download.pytorch.org/whl/cpu
```

سپس بقیه کتابخانه‌ها را نصب کنید:
```bash
pip install -r requirements.txt
```

---

## 🚀 اجرای پروژه

برای اجرای سرور Flask:
```bash
python app.py
```
سپس مرورگر را باز کنید و به آدرس زیر بروید:
```
http://127.0.0.1:5000
```

---

## 📝 نکات مهم

1. **مدل Whisper (Small یا Medium):**  
   - این پروژه به صورت پیش‌فرض از مدل **Small** استفاده می‌کند.  
   - اگر بخواهید از مدل **Medium** استفاده کنید (برای دقت بالاتر)، باید فایل `medium.pt` را جداگانه دانلود کنید:
     ```python
     import whisper
     whisper.load_model("medium")
     ```
     این فایل معمولاً در مسیر `~/.cache/whisper` ذخیره می‌شود و **نباید در GitHub قرار بگیرد** (حجم بالا دارد).  
     در `.gitignore` برای جلوگیری از آپلود، این خط اضافه شده:
     ```
     *.pt
     ```

2. **پوشه‌ی `uploads/`:**  
   این پوشه برای ذخیره موقت فایل‌های صوتی استفاده می‌شود.  
   این پوشه در گیت نادیده گرفته می‌شود چون فایل‌های داخل آن ضروری نیستند:
   ```
   uploads/
   ```

3. **محیط مجازی (`venv/`) و کش‌های پایتون (`__pycache__/`)**  
   این فایل‌ها و پوشه‌ها در مخزن ذخیره نمی‌شوند:
   ```
   venv/
   __pycache__/
   ```

4. **کتابخانه‌های نصب‌شده (requirements.txt):**  
   برای نصب روی هر سیستم دیگر:
   ```bash
   pip install -r requirements.txt
   ```
   (PyTorch باید جداگانه نصب شود چون وابسته به GPU/CPU است.)

5. **نمایش فایل README:**  
   برای مشاهده درست این فایل در VSCode:
   ```
   Ctrl + Shift + V
   ```

---

## 📂 ساختار فایل‌های پروژه

- `app.py` → فایل اصلی اجرای برنامه.
- `upload_processor.py` و `stream_processor.py` → پردازش فایل صوتی و صدای زنده.
- `templates/` → فایل‌های HTML.
- `static/` → شامل CSS، JS و فونت‌ها.
- `uploads/` → پوشه ذخیره موقت فایل‌های صوتی (نادیده گرفته شده توسط Git).
- `requirements.txt` → لیست کتابخانه‌های مورد نیاز.

---

## ⚠️ توجه
- اگر قصد دارید پروژه را روی سیستم دیگری اجرا کنید، **مدل Whisper (Small یا Medium)** باید به‌صورت خودکار توسط کتابخانه دانلود شود (اولین بار که اجرا می‌کنید).  
- اگر سرعت برایتان مهم است و GPU ندارید، توصیه می‌شود از مدل **Small** استفاده کنید تا سبک‌تر و سریع‌تر باشد.

---

## 🛠️ بازسازی requirements.txt (در صورت نیاز)
اگر خواستید لیست کتابخانه‌ها را دوباره بسازید:
```bash
pip freeze > requirements.txt
```
ولی به خاطر داشته باشید که **PyTorch** بهتر است جداگانه نصب شود.

---

## 📜 فایل `.gitignore` (محتوای کامل)

```
# Ignore virtual environment
venv/

# Ignore Python cache
__pycache__/

# Ignore uploads (اختیاری)
uploads/

# Ignore Whisper models (حجم بالا)
*.pt

# Ignore macOS system files (در صورت وجود)
.DS_Store
```
