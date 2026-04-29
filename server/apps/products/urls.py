from rest_framework.routers import SimpleRouter
from . import views
from django.urls import path, include

products_router = SimpleRouter()
products_router.register('products', views.ProductViewSet, basename='products')

urlpatterns = [
    path('', include(products_router.urls))
]
