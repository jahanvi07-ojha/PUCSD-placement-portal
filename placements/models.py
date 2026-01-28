# placements/models.py
from django.db import models
from users.models import CustomUser
from companies.models import Company

class Application(models.Model):
    student = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    company = models.ForeignKey(Company, on_delete=models.CASCADE)
    college = models.CharField(max_length=200, blank=True, null=True)
    education = models.CharField(max_length=200, blank=True, null=True)  # e.g. "B.Tech CSE"
    resume = models.FileField(upload_to='application_resumes/', blank=True, null=True)
    applied_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, default='Applied')

    class Meta:
        unique_together = ('student', 'company')  # Prevent double apply

    def __str__(self):
        return f"{self.student.username} applied to {self.company.name}"
