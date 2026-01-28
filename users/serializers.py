# users/serializers.py
from rest_framework import serializers
from .models import CustomUser

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = ['id', 'username', 'email', 'is_admin', 'is_student', 'resume']
        extra_kwargs = {
            'password': {'write_only': True, 'required': False},  # Only needed during register
            'resume': {'required': False}  # Not mandatory
        }