from rest_framework import viewsets
from rest_framework.permissions import AllowAny

class BaseModelViewSet(viewsets.ModelViewSet):
    permission_classes = [AllowAny]
    permission_classes_by_action = {}

    def get_permissions(self):
        try:
            return [permission() for permission in self.permission_classes_by_action[self.action]]
        except KeyError:
            return [permission() for permission in self.permission_classes]