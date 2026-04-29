from django.urls import path, include
from . import views
from rest_framework_simplejwt.views import TokenRefreshView
from rest_framework.routers import SimpleRouter

router = SimpleRouter()
router.register('api', views.UserViewSet, basename='users')

urlpatterns = [
    path('', include(router.urls)),
    path('login/', views.TokenObtainPairAndUserObjectView.as_view(), name='login'),
    path('refresh/token/', TokenRefreshView.as_view(), name='refresh_token'),
    path('me/', views.ValidateTokenView.as_view(), name='me'),
    path('logout/', views.LogoutView.as_view(), name='logout'),
    path('merchant/create/', views.CreateMerchant.as_view(), name='create_merchant'),
]


