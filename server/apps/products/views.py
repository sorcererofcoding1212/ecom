from django.shortcuts import render
from .serializers import ProductSerializer, CategorySerializer
from .models import Product, Category
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.permissions import AllowAny, IsAuthenticated
from lib.viewsets import BaseModelViewSet
from lib.permissions import isAdminOrOwner
from rest_framework.response import Response
from rest_framework.filters import SearchFilter
from rest_framework.pagination import PageNumberPagination

# Create your views here.


class ProductViewSet(BaseModelViewSet):
    serializer_class = ProductSerializer
    queryset = Product.objects.all()
    authentication_classes = [JWTAuthentication]
    pagination_class = PageNumberPagination

    permission_classes_by_action = {
        'list': [AllowAny],
        'create': [IsAuthenticated],
        'retrieve': [IsAuthenticated],
        'update': [isAdminOrOwner],
        'partial_update': [isAdminOrOwner],
        'destroy': [isAdminOrOwner]
    }
    filter_backends = [SearchFilter]
    search_fields = ['product_name', 'product_desc', 'category__category_name']

    def create(self, request, *args, **kwargs):
        user = request.user
        if not user.is_merchant:
            return Response({
                'detail': 'You are not a merchant'
            }, status=403)
        cleaned_post_data = request.data.copy()
        category_name = cleaned_post_data.pop('category')
        category = Category.objects.get(category_name=category_name)
        print(cleaned_post_data)
        serializer = self.get_serializer(data=cleaned_post_data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=400)
        serializer.save(category=category, seller=request.user)
        return Response({
            'detail': 'Product created'
        }, status=201)

    def list(self, request, *args, **kwargs):
        request_param = request.query_params.get('c')
        if not request_param:
            return super().list(request, *args, **kwargs)

        if request_param == 'trending':
            return super().list(request, *args, **kwargs)
        else:
            category = Category.objects.get(
                category_name__icontains=request_param)
            objects = Product.objects.filter(category=category)
            serializer_data = self.serializer_class(objects, many=True).data
            return Response({
                'results': serializer_data
            }, status=200)
