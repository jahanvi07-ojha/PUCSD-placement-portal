# reports/views.py
from django.shortcuts import render
from rest_framework import viewsets
from .models import Report
from .serializers import ReportSerializer

class ReportViewSet(viewsets.ModelViewSet):
    queryset = Report.objects.all().order_by('-created_at')
    serializer_class = ReportSerializer

def report_list(request):
    reports = Report.objects.all()
    return render(request, 'reports/list.html', {'reports': reports})