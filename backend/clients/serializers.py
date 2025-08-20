from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Client, ClientActivity

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email", "first_name", "last_name", "phone"]
        read_only_fields = ["id"]


class ClientActivitySerializer(serializers.ModelSerializer):
    created_by = UserSerializer(read_only=True)

    class Meta:
        model = ClientActivity
        fields = [
            "id",
            "activity_type",
            "title",
            "description",
            "created_by",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]


class ClientSerializer(serializers.ModelSerializer):
    created_by = UserSerializer(read_only=True)
    activities = ClientActivitySerializer(many=True, read_only=True)
    stage_display = serializers.CharField(source="get_stage_display", read_only=True)

    class Meta:
        model = Client
        fields = [
            "id",
            "name",
            "email",
            "phone",
            "company",
            "position",
            "principal_socio",
            "faturamento",
            "is_pessoa_fisica",
            "stage",
            "stage_display",
            "value",
            "notes",
            "created_by",
            "activities",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]

    def create(self, validated_data):
        validated_data["created_by"] = self.context["request"].user
        return super().create(validated_data)


class ClientListSerializer(serializers.ModelSerializer):
    """Serializer for client list view with minimal fields"""

    created_by = UserSerializer(read_only=True)
    stage_display = serializers.CharField(source="get_stage_display", read_only=True)

    class Meta:
        model = Client
        fields = [
            "id",
            "name",
            "email",
            "company",
            "principal_socio",
            "faturamento",
            "is_pessoa_fisica",
            "stage",
            "stage_display",
            "value",
            "created_by",
            "created_at",
        ]
