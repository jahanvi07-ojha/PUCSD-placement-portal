# placements/serializers.py
from rest_framework import serializers
from .models import Application

class ApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Application
        fields = ['company', 'college', 'education', 'resume']  # Don't include 'student'
        extra_kwargs = {'student': {'read_only': True}}  # Make it read-only

    def create(self, validated_data):
        # Auto-set student from authenticated user
        validated_data['student'] = self.context['request'].user
        return super().create(validated_data)