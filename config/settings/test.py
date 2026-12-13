from .dev import *  # noqa: F403

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
    }
}

APP_NAME = 'test-MoneyBook'
