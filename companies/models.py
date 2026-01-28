# companies/models.py
from django.db import models

class Company(models.Model):
    name = models.CharField(max_length=200)
    job_description = models.TextField(blank=True)
    salary_offered = models.CharField(max_length=100, blank=True)
    visit_date = models.DateField(blank=True, null=True)

    def __str__(self):
        return self.name