from django.shortcuts import render
from rest_framework.viewsets import ModelViewSet
from .serializer import OrderSerializer
from rest_framework.permissions import IsAuthenticated
from .models import Order
from rest_framework_simplejwt.authentication import JWTAuthentication

# Create your views here.


class OrderViewSet(ModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]

    def get_queryset(self):
        return Order.objects.filter(order_by=self.request.user)

    def perform_create(self, serializer):
        serializer.save(order_by=self.request.user)
