# placements/admin.py
from django.contrib import admin
from .models import Application

@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    list_display = ('student', 'company', 'applied_at')
    list_filter = ('company',)
    search_fields = ('student__username', 'company__name')