# placements/views.py
from rest_framework import viewsets, permissions
from .models import Application
from .serializers import ApplicationSerializer

class ApplicationViewSet(viewsets.ModelViewSet):
    queryset = Application.objects.all()
    serializer_class = ApplicationSerializer
    permission_classes = [permissions.IsAuthenticated] 

    def get_serializer_context(self):
        # Always pass request to serializer
        return {'request': self.request}

    def perform_create(self, serializer):
       
        if not self.request.user.is_authenticated:
            raise permissions.PermissionDenied("You must be logged in as student")
        serializer.save(student=self.request.user)