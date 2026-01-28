# users/models.py
from django.db import models
from django.contrib.auth.models import AbstractUser

class CustomUser(AbstractUser):
    is_admin = models.BooleanField(default=False)      # True for placement admin
    is_student = models.BooleanField(default=True)     # True for students
    resume = models.FileField(upload_to='resumes/', blank=True, null=True)

    def __str__(self):
        return self.username
