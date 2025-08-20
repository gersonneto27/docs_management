#!/usr/bin/env python
"""
Script para validar configuração do Swagger e verificar duplicações
"""
import os
import sys
import django

# Configurar Django
sys.path.append("/projetos/projetosaci/app_aci_5/backend")
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "core.settings")
django.setup()

from django.urls import get_resolver
from rest_framework.routers import DefaultRouter
from drf_spectacular.openapi import AutoSchema
from drf_spectacular.utils import extend_schema
from clients.views import ClientViewSet, ClientActivityViewSet


def check_swagger_duplications():
    """
    Verifica se há duplicações na configuração do Swagger
    """
    print("=== VERIFICAÇÃO DE DUPLICAÇÕES NO SWAGGER ===\n")

    # 1. Verificar URLs registradas
    print("1. URLs registradas:")
    resolver = get_resolver()

    client_urls = []
    for pattern in resolver.url_patterns:
        if hasattr(pattern, "pattern") and "clients" in str(pattern.pattern):
            client_urls.append(str(pattern.pattern))

    print(f"   URLs encontradas com 'clients': {client_urls}")

    # 2. Verificar ViewSets e seus operation_ids
    print("\n2. Operation IDs dos ViewSets:")

    # ClientViewSet
    print("   ClientViewSet:")
    viewset = ClientViewSet()
    actions = ["list", "create", "retrieve", "update", "partial_update", "destroy"]

    for action in actions:
        if hasattr(viewset, action):
            method = getattr(viewset, action)
            if hasattr(method, "kwargs"):
                operation_id = method.kwargs.get("operation_id", "N/A")
                print(f"     {action}: {operation_id}")

    # ClientActivityViewSet
    print("\n   ClientActivityViewSet:")
    activity_viewset = ClientActivityViewSet()

    for action in actions:
        if hasattr(activity_viewset, action):
            method = getattr(activity_viewset, action)
            if hasattr(method, "kwargs"):
                operation_id = method.kwargs.get("operation_id", "N/A")
                print(f"     {action}: {operation_id}")

    # 3. Verificar configuração do DRF
    print("\n3. Configuração DRF:")
    from django.conf import settings

    if hasattr(settings, "REST_FRAMEWORK"):
        schema_class = settings.REST_FRAMEWORK.get("DEFAULT_SCHEMA_CLASS", "N/A")
        print(f"   DEFAULT_SCHEMA_CLASS: {schema_class}")

    if hasattr(settings, "SPECTACULAR_SETTINGS"):
        spectacular = settings.SPECTACULAR_SETTINGS
        print(f"   TITLE: {spectacular.get('TITLE', 'N/A')}")
        print(f"   VERSION: {spectacular.get('VERSION', 'N/A')}")
        print(
            f"   COMPONENT_SPLIT_REQUEST: {spectacular.get('COMPONENT_SPLIT_REQUEST', 'N/A')}"
        )

        tags = spectacular.get("TAGS", [])
        print(f"   TAGS configuradas: {len(tags)} tags")
        for tag in tags:
            print(f"     - {tag.get('name', 'N/A')}: {tag.get('description', 'N/A')}")


if __name__ == "__main__":
    try:
        check_swagger_duplications()
        print("\n✅ Verificação concluída sem erros!")
    except Exception as e:
        print(f"\n❌ Erro durante verificação: {e}")
        import traceback

        traceback.print_exc()
