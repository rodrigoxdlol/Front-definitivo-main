from pathlib import Path
import os
from dotenv import load_dotenv
import dj_database_url

# =========================
# Paths y .env
# =========================
BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

# =========================
# Seguridad básica
# =========================
SECRET_KEY = os.getenv("SECRET_KEY", "dev-only-insecure-key-change-in-production")

# DEBUG: True en desarrollo, False en producción
DEBUG = os.getenv("DEBUG", "True").lower() == "true"

# =========================
# Frontend / Backend base URLs
# =========================
FRONTEND_URL = os.environ.get("FRONTEND_URL", "http://127.0.0.1:5173").rstrip("/")
BACKEND_URL = os.environ.get("BACKEND_URL", "http://127.0.0.1:8000").rstrip("/")

RECAPTCHA_SECRET_KEY = os.getenv("RECAPTCHA_SECRET_KEY")

# =========================
# ALLOWED_HOSTS (importante para ngrok)
# =========================
# En producción (ngrok) agrega .ngrok-free.dev / .ngrok-free.app
ALLOWED_HOSTS_STR = os.getenv(
    "ALLOWED_HOSTS",
    "127.0.0.1,localhost,.ngrok-free.app,.ngrok-free.dev"
)
ALLOWED_HOSTS = [host.strip() for host in ALLOWED_HOSTS_STR.split(",") if host.strip()]

# Si estás en DEBUG ayuda a no pelear con hosts cambiantes (ngrok)
if DEBUG and "*" not in ALLOWED_HOSTS:
    ALLOWED_HOSTS.append("*")

# =========================
# Email configuration
# =========================
EMAIL_BACKEND = "django.core.mail.backends.smtp.EmailBackend"
EMAIL_HOST = "smtp.gmail.com"
EMAIL_PORT = 587
EMAIL_USE_TLS = True
EMAIL_HOST_USER = os.environ.get("EMAIL_HOST_USER")
EMAIL_HOST_PASSWORD = os.environ.get("EMAIL_HOST_PASSWORD")
DEFAULT_FROM_EMAIL = EMAIL_HOST_USER

# =========================
# Application definition
# =========================
INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "rest_framework",
    "corsheaders",
    "accounts",
    "shop",
]

MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",  # 👈 siempre primero
    "django.middleware.security.SecurityMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "core.urls"
WSGI_APPLICATION = "core.wsgi.application"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.debug",
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

# =========================
# Base de datos
# =========================
if os.getenv("DATABASE_URL"):
    DATABASES = {
        "default": dj_database_url.config(
            default=os.getenv("DATABASE_URL"),
            conn_max_age=600,
            conn_health_checks=True,
        )
    }
else:
    DATABASES = {
        "default": {
            "ENGINE": "django.db.backends.sqlite3",
            "NAME": BASE_DIR / "db.sqlite3",
        }
    }

# =========================
# CORS y CSRF (CORREGIDO para desarrollo local + Vercel + ngrok)
# =========================

# Permite cookies
CORS_ALLOW_CREDENTIALS = True

# Mantén tus orígenes fijos (LOCAL) aquí
CORS_ALLOWED_ORIGINS = [
    "http://127.0.0.1:5173",
    "http://localhost:5173",
    "http://127.0.0.1:8000",
    "http://localhost:8000",
]

# Acepta CUALQUIER subdominio de Vercel y ngrok (incluso multi-nivel)
# Ejemplos válidos:
#   - https://tienda-appel-ehf5ntb7l-frnnnnns-projects.vercel.app
#   - https://johnsie-oxidative-rudy.ngrok-free.dev
CORS_ALLOWED_ORIGIN_REGEXES = [
    r"^https://.*\.vercel\.app$",      # Cualquier *.vercel.app (multi-nivel)
    r"^https://.*\.ngrok-free\.dev$",  # Cualquier *.ngrok-free.dev
    r"^https://.*\.ngrok-free\.app$",  # Cualquier *.ngrok-free.app
]

# CSRF trusted para desarrollo LOCAL + Vercel + ngrok
CSRF_TRUSTED_ORIGINS = [
    # 🔥 URLs locales HTTP (desarrollo)
    "http://127.0.0.1:5173",
    "http://localhost:5173",
    "http://127.0.0.1:8000",
    "http://localhost:8000",
    # Producción HTTPS
    "https://*.vercel.app",
    "https://*.ngrok-free.dev",
    "https://*.ngrok-free.app",
]

# Agregar explícitamente FRONTEND_URL y BACKEND_URL si vienen definidos y son diferentes
for u in (FRONTEND_URL, BACKEND_URL):
    if u.startswith("http") and u not in CSRF_TRUSTED_ORIGINS:
        CSRF_TRUSTED_ORIGINS.append(u)

# Cookies cross-site: si tu FRONT y BACK son https, necesitas SameSite=None y Secure=True
IS_HTTPS_FRONT = FRONTEND_URL.startswith("https://")
IS_HTTPS_BACK = BACKEND_URL.startswith("https://")
CROSS_SITE = IS_HTTPS_FRONT and IS_HTTPS_BACK

SESSION_COOKIE_SAMESITE = "None" if CROSS_SITE else "Lax"
CSRF_COOKIE_SAMESITE = "None" if CROSS_SITE else "Lax"
SESSION_COOKIE_SECURE = True if CROSS_SITE else False
CSRF_COOKIE_SECURE = True if CROSS_SITE else False

# =========================
# DRF
# =========================
REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework.authentication.SessionAuthentication",
    ],
    "DEFAULT_PERMISSION_CLASSES": [
        "rest_framework.permissions.AllowAny",
    ],
    "DEFAULT_THROTTLE_CLASSES": [
        "rest_framework.throttling.AnonRateThrottle",
        "rest_framework.throttling.UserRateThrottle",
        "rest_framework.throttling.ScopedRateThrottle",
    ],
    "DEFAULT_THROTTLE_RATES": {
        "anon": "1000/day",
        "user": "5000/day",
        "chatbot": "15/minute",
        "contact_form": "5/hour",
        "contact": "10/hour",
    },
}

# =========================
# Seguridad HTTPS (Producción)
# =========================
SECURE_SSL_REDIRECT = False
SECURE_HSTS_SECONDS = 0
SECURE_HSTS_INCLUDE_SUBDOMAINS = False
SECURE_HSTS_PRELOAD = False
# SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")

# =========================
# Password validators
# =========================
AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {
        "NAME": "django.contrib.auth.password_validation.MinimumLengthValidator",
        "OPTIONS": {"min_length": 8},
    },
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]

# =========================
# Internacionalización
# =========================
LANGUAGE_CODE = "es-cl"
TIME_ZONE = "America/Santiago"
USE_I18N = True
USE_TZ = True

# =========================
# Archivos estáticos y media
# =========================
STATIC_URL = "static/"
STATIC_ROOT = BASE_DIR / "staticfiles"
STATICFILES_STORAGE = "whitenoise.storage.CompressedManifestStaticFilesStorage"

MEDIA_URL = "/media/"
MEDIA_ROOT = BASE_DIR / "media"

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# =========================
# Mercado Pago
# =========================
MERCADOPAGO_ACCESS_TOKEN = os.getenv("MERCADOPAGO_ACCESS_TOKEN", "")
