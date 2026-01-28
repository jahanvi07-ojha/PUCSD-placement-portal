# tests/views.py
from rest_framework import viewsets, permissions
from rest_framework.exceptions import PermissionDenied
from .models import Test
from .serializers import TestSerializer

class TestViewSet(viewsets.ModelViewSet):
    queryset = Test.objects.all().order_by('-created_at')
    serializer_class = TestSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]  # View for all, add for authenticated

    def perform_create(self, serializer):
        if not self.request.user.is_admin:
            raise PermissionDenied("Only admin can add tests")
        serializer.save()