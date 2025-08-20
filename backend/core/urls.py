"""
URL configuration for core project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""

from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import JsonResponse
from .docs_views import (
    ProtectedSpectacularAPIView,
    ProtectedSpectacularRedocView,
    ProtectedSpectacularSwaggerView,
)


def api_health(request):
    """
    Health check endpoint para verificar se a API está funcionando.

    Retorna:
    - status: "ok" se a API estiver funcionando
    - message: Mensagem de confirmação
    - version: Versão da API
    """
    return JsonResponse(
        {
            "status": "ok",
            "message": "ACI CRM API está funcionando",
            "version": "1.0.0",
            "endpoints": {
                "clients": "/api/clients/",
                "auth": "/api/auth/",
                "docs": "/api/docs/",
                "schema": "/api/schema/",
            },
        }
    )


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", api_health, name="api_health"),
    path("api/auth/", include("accounts.urls")),
    # API de clientes usando DRF ViewSets
    path("api/clients/", include("clients.urls")),
    # API Documentation (Protected - requires authentication)
    path("api/schema/", ProtectedSpectacularAPIView.as_view(), name="schema"),
    path(
        "api/docs/",
        ProtectedSpectacularSwaggerView.as_view(url_name="schema"),
        name="swagger-ui",
    ),
    path(
        "api/redoc/",
        ProtectedSpectacularRedocView.as_view(url_name="schema"),
        name="redoc",
    ),
]

# Serve media files in development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
