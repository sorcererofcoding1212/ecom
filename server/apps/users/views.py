from django.shortcuts import render
from rest_framework.response import Response
from .serializers import AccountSerializer
from .models import Account
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAdminUser, AllowAny, IsAuthenticated
from lib.permissions import isAdminOrOwner
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.generics import RetrieveAPIView
from rest_framework.views import APIView
from rest_framework.status import HTTP_205_RESET_CONTENT
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import TokenObtainPairAndUserObjectSerializer
from lib.viewsets import BaseModelViewSet

# Create your views here.


class UserViewSet(BaseModelViewSet):
    serializer_class = AccountSerializer
    queryset = Account.objects.all()
    authentication_classes = [JWTAuthentication]

    permission_classes = [IsAdminUser]

    permission_classes_by_action = {
        'list': [IsAdminUser],
        'retrieve': [isAdminOrOwner],
        'destroy': [isAdminOrOwner],
        'update': [isAdminOrOwner],
        'partial_update': [isAdminOrOwner],
        'create': [AllowAny],
    }

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()

        refresh_token = RefreshToken.for_user(user)

        return Response({
            'user': serializer.data,
            'access': str(refresh_token.access_token),
            'refresh': str(refresh_token)
        }, status=201)


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]

    def post(self, request):
        refresh_token = request.data.get('refresh')
        if not refresh_token:
            return Response({
                'detail': 'Refresh token is missing',
            }, status=400)

        try:
            RefreshToken(refresh_token).blacklist()
        except Exception:
            return Response({'detail': 'Invalid token or expired token'}, status=400)

        return Response(status=HTTP_205_RESET_CONTENT)


class TokenObtainPairAndUserObjectView(TokenObtainPairView):
    serializer_class = TokenObtainPairAndUserObjectSerializer


class ValidateTokenView(RetrieveAPIView):
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]
    serializer_class = AccountSerializer

    def get_object(self):
        return self.request.user


class CreateMerchant(APIView):
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]

    def post(self, request, *args, **kwargs):
        user = request.user
        if user.is_merchant:
            return Response({
                'detail': 'User is already a merchant'
            }, status=400)
        user.is_merchant = True
        user.save()
        return Response({
            'detail': 'User has been updated successfully'
        }, status=200)
