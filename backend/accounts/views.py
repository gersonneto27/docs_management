from rest_framework import status, permissions
from rest_framework.decorators import api_view, permission_classes, action
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.viewsets import GenericViewSet
from rest_framework.mixins import RetrieveModelMixin, UpdateModelMixin
from rest_framework_simplejwt.views import TokenObtainPairView
from django.contrib.auth import get_user_model
from drf_spectacular.utils import extend_schema, extend_schema_view
from drf_spectacular.openapi import OpenApiParameter, OpenApiTypes
from .serializers import (
    UserRegistrationSerializer,
    UserProfileSerializer,
    ChangePasswordSerializer,
)

User = get_user_model()


@extend_schema(
    summary="Login - Obter tokens JWT",
    description=(
        "Autentica um usuário e retorna tokens de acesso e refresh, "
        "junto com dados do usuário"
    ),
    responses={
        200: {
            "description": "Login realizado com sucesso",
            "content": {
                "application/json": {
                    "examples": {
                        "success": {
                            "value": {
                                "access": "eyJhbGciOiJIUzI1NiJ9...",
                                "refresh": "eyJhbGciOiJIUzI1NiJ9...",
                                "user": {
                                    "id": 1,
                                    "email": "admin@aci.com.br",
                                    "first_name": "Admin",
                                    "last_name": "ACI",
                                },
                            }
                        }
                    }
                }
            },
        },
        401: {"description": "Credenciais inválidas"},
    },
    tags=["Autenticação"],
)
class CustomTokenObtainPairView(TokenObtainPairView):
    """Custom JWT token view that returns user data along with tokens"""

    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)

        if response.status_code == 200:
            user = User.objects.get(email=request.data.get("email"))
            user_data = UserProfileSerializer(user).data
            response.data["user"] = user_data

        return response


@extend_schema(
    summary="Registrar novo usuário",
    description="Cria uma nova conta de usuário no sistema",
    request=UserRegistrationSerializer,
    responses={
        201: UserProfileSerializer,
        400: {"description": "Dados inválidos"},
    },
    tags=["Autenticação"],
)
class RegisterView(APIView):
    """User registration view"""

    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = UserRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            user_data = UserProfileSerializer(user).data
            return Response(
                {"message": "Usuário criado com sucesso", "user": user_data},
                status=status.HTTP_201_CREATED,
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@extend_schema_view(
    retrieve=extend_schema(
        summary="Obter perfil do usuário",
        description="Retorna os dados do perfil do usuário autenticado",
        tags=["Perfil do Usuário"],
    ),
    partial_update=extend_schema(
        summary="Atualizar perfil do usuário",
        description="Atualiza os dados do perfil do usuário autenticado",
        tags=["Perfil do Usuário"],
    ),
    change_password=extend_schema(
        summary="Alterar senha",
        description="Altera a senha do usuário autenticado",
        request=ChangePasswordSerializer,
        responses={
            200: {"description": "Senha alterada com sucesso"},
            400: {"description": "Dados inválidos"},
        },
        tags=["Perfil do Usuário"],
    ),
)
class UserProfileViewSet(RetrieveModelMixin, UpdateModelMixin, GenericViewSet):
    """User profile management"""

    serializer_class = UserProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user

    @action(detail=False, methods=["post"])
    def change_password(self, request):
        """Change user password"""
        serializer = ChangePasswordSerializer(data=request.data)

        if serializer.is_valid():
            user = request.user
            old_password = serializer.validated_data["old_password"]
            new_password = serializer.validated_data["new_password"]

            if not user.check_password(old_password):
                return Response(
                    {"error": "Senha atual incorreta"},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            user.set_password(new_password)
            user.save()

            return Response(
                {"message": "Senha alterada com sucesso"},
                status=status.HTTP_200_OK,
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@extend_schema(
    summary="Obter perfil do usuário atual",
    description="Retorna os dados do perfil do usuário autenticado",
    responses={
        200: UserProfileSerializer,
        401: {"description": "Não autenticado"},
    },
    tags=["Perfil do Usuário"],
)
@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def user_profile(request):
    """Get current user profile"""
    serializer = UserProfileSerializer(request.user)
    return Response(serializer.data)
