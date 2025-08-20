from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import extend_schema, extend_schema_view
from django.db import models
from .models import Client, ClientActivity
from .serializers import (
    ClientSerializer,
    ClientListSerializer,
    ClientActivitySerializer,
)


@extend_schema_view(
    list=extend_schema(
        summary="Listar clientes",
        description=(
            "Lista todos os clientes do usuário autenticado " "com filtros opcionais"
        ),
        tags=["Clientes"],
        operation_id="clients_list",
    ),
    create=extend_schema(
        summary="Criar cliente",
        description="Cria um novo cliente",
        tags=["Clientes"],
        operation_id="clients_create",
    ),
    retrieve=extend_schema(
        summary="Obter cliente",
        description="Retorna os detalhes de um cliente específico",
        tags=["Clientes"],
        operation_id="clients_retrieve",
    ),
    update=extend_schema(
        summary="Atualizar cliente",
        description="Atualiza todos os dados de um cliente",
        tags=["Clientes"],
        operation_id="clients_update",
    ),
    partial_update=extend_schema(
        summary="Atualizar cliente parcialmente",
        description="Atualiza parcialmente os dados de um cliente",
        tags=["Clientes"],
        operation_id="clients_partial_update",
    ),
    destroy=extend_schema(
        summary="Deletar cliente",
        description="Remove um cliente do sistema",
        tags=["Clientes"],
        operation_id="clients_destroy",
    ),
)
class ClientViewSet(viewsets.ModelViewSet):
    """ViewSet for Client model"""

    queryset = Client.objects.all()
    permission_classes = [IsAuthenticated]
    filter_backends = [
        DjangoFilterBackend,
        filters.SearchFilter,
        filters.OrderingFilter,
    ]
    filterset_fields = ["stage", "created_by"]
    search_fields = ["name", "email", "company"]
    ordering_fields = ["created_at", "updated_at", "name", "value"]
    ordering = ["-created_at"]

    def get_serializer_class(self):
        if self.action == "list":
            return ClientListSerializer
        return ClientSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        # Filter by current user's clients only
        return queryset.filter(created_by=self.request.user)

    @extend_schema(
        summary="Adicionar atividade ao cliente",
        description="Adiciona uma nova atividade ao histórico do cliente",
        request=ClientActivitySerializer,
        responses={
            201: ClientActivitySerializer,
            400: {"description": "Dados inválidos"},
        },
        tags=["Clientes"],
        operation_id="clients_add_activity",
    )
    @action(detail=True, methods=["post"])
    def add_activity(self, request, pk=None):
        """Add activity to a client"""
        client = self.get_object()
        serializer = ClientActivitySerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(client=client, created_by=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @extend_schema(
        summary="Clientes por estágio",
        description=("Retorna clientes agrupados por estágio do funil de vendas"),
        responses={
            200: {
                "description": "Clientes agrupados por estágio",
                "content": {
                    "application/json": {
                        "example": {"lead": 5, "prospect": 3, "customer": 10}
                    }
                },
            }
        },
        tags=["Clientes"],
        operation_id="clients_by_stage",
    )
    @action(detail=False, methods=["get"])
    def by_stage(self, request):
        """Get clients grouped by stage"""
        queryset = self.get_queryset()
        stages = {}

        for client in queryset:
            stage = client.stage
            if stage not in stages:
                stages[stage] = []

            serializer = ClientListSerializer(client)
            stages[stage].append(serializer.data)

        return Response(stages)

    @extend_schema(
        summary="Estatísticas dos clientes",
        description="Retorna estatísticas gerais dos clientes por estágio",
        responses={200: {"description": "Estatísticas dos clientes"}},
        tags=["Clientes"],
        operation_id="clients_stats",
    )
    @action(detail=False, methods=["get"])
    def stats(self, request):
        """Get client statistics"""
        queryset = self.get_queryset()

        stats = {
            "total": queryset.count(),
            "by_stage": {},
            "total_value": 0,
        }

        for choice in Client.STAGE_CHOICES:
            stage_code, stage_name = choice
            stage_queryset = queryset.filter(stage=stage_code)
            stats["by_stage"][stage_code] = {
                "name": stage_name,
                "count": stage_queryset.count(),
                "value": sum(client.value for client in stage_queryset),
            }

        stats["total_value"] = sum(client.value for client in queryset)

        return Response(stats)


@extend_schema_view(
    list=extend_schema(
        summary="Listar atividades",
        description="Retorna lista de atividades dos clientes",
        tags=["Atividades"],
        operation_id="activities_list",
    ),
    create=extend_schema(
        summary="Criar atividade",
        description="Cria uma nova atividade para um cliente",
        tags=["Atividades"],
        operation_id="activities_create",
    ),
    retrieve=extend_schema(
        summary="Obter atividade",
        description="Retorna detalhes de uma atividade específica",
        tags=["Atividades"],
        operation_id="activities_retrieve",
    ),
    update=extend_schema(
        summary="Atualizar atividade",
        description="Atualiza uma atividade",
        tags=["Atividades"],
        operation_id="activities_update",
    ),
    partial_update=extend_schema(
        summary="Atualizar atividade parcialmente",
        description="Atualiza parcialmente uma atividade",
        tags=["Atividades"],
        operation_id="activities_partial_update",
    ),
    destroy=extend_schema(
        summary="Excluir atividade",
        description="Remove uma atividade",
        tags=["Atividades"],
        operation_id="activities_destroy",
    ),
)
class ClientActivityViewSet(viewsets.ModelViewSet):
    """ViewSet for ClientActivity model"""

    serializer_class = ClientActivitySerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ["client", "activity_type"]
    ordering = ["-created_at"]

    def get_queryset(self):
        # Only activities for clients owned by current user
        return ClientActivity.objects.filter(client__created_by=self.request.user)
