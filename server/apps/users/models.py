from django.db import models
from django.contrib.auth.models import AbstractUser
from .managers import AccountManager

# Create your models here.

class Account(AbstractUser):
    email = models.EmailField(unique=True)
    first_name = models.CharField(max_length=150)
    is_merchant = models.BooleanField(default=False)
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username', 'first_name', 'last_name']

    objects = AccountManager()


