from rest_framework import serializers
from rest_framework.validators import ValidationError
from .models import Account
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


class AccountSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    class Meta:
        model = Account
        fields = ['email', 'first_name', 'last_name', 'username', 'password', 'is_merchant']
    
    def validate_password(self, value):
        if len(value) < 8:
            raise ValidationError('Password length must be above 8 characters')
    
        return value
    
    def create(self, validated_data):
        password = validated_data.pop('password')
        user = Account(**validated_data)
        user.set_password(password)
        user.save()
        return user
    
class TokenObtainPairAndUserObjectSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        data['user'] = AccountSerializer(self.user).data
        return data
    
class SellerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Account
        fields = ['id', 'first_name', 'last_name']