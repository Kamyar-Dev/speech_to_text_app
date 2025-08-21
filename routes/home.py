# =========================
# Import و ایجاد Blueprint
# =========================
from flask import Blueprint, render_template

# ایجاد Blueprint برای صفحه اصلی
home_bp = Blueprint('home', __name__)

# =========================
# مسیر صفحه اصلی (GET)
# =========================
@home_bp.route('/')
def index():
    return render_template('index.html')
