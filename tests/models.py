# tests/models.py
from django.db import models

class Test(models.Model):
    title = models.CharField(max_length=200)
    file = models.FileField(upload_to='tests/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title