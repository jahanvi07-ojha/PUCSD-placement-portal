# placement_cell/urls.py
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter
from users.views import UserViewSet
from companies.views import CompanyViewSet
from tests.views import TestViewSet
from materials.views import MaterialViewSet
from notifications.views import NotificationViewSet
from reports.views import ReportViewSet
from placements.views import ApplicationViewSet  

router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'companies', CompanyViewSet)
router.register(r'tests', TestViewSet)
router.register(r'materials', MaterialViewSet)
router.register(r'notifications', NotificationViewSet)
router.register(r'reports', ReportViewSet)
router.register(r'applications', ApplicationViewSet)  

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]


if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)