"""
Verificação manual dos endpoints registrados
"""

from django.urls import reverse, NoReverseMatch
from rest_framework.routers import DefaultRouter
from clients.views import ClientViewSet, ClientActivityViewSet


def check_duplicate_endpoints():
    router = DefaultRouter()
    router.register(r"", ClientViewSet, basename="client")
    router.register(r"activities", ClientActivityViewSet, basename="activity")

    print("URLs registradas pelo router:")
    for pattern in router.urls:
        print(f"Pattern: {pattern.pattern}")
        print(f"Name: {pattern.name}")
        print("---")


if __name__ == "__main__":
    check_duplicate_endpoints()
