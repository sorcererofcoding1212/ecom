from rest_framework.permissions import BasePermission
from django.contrib.auth import get_user_model

Account = get_user_model()


class isAdminOrOwner(BasePermission):
    message = 'You are not allowed to access this object'
    def has_permission(self, request, view):
        return bool(request.user)

    def has_object_permission(self, request, view, obj):
        print("Request reached here")
        if request.user.is_staff:
            return True
        
        print(request.user)
        print(obj)

        if type(obj) == Account:
            return bool(obj == request.user)
        
        else:
            return bool(request.user == obj.user)