from django.contrib.auth.decorators import user_passes_test
from django.core.exceptions import PermissionDenied

def placement_member_required(view_func):
    """Decorator for views that only placement members or superusers can access"""
    def check(user):
        if user.is_placement_member or user.is_superuser:
            return True
        raise PermissionDenied
    return user_passes_test(check)(view_func)