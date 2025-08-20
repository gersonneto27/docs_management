from django.contrib.admin.views.decorators import staff_member_required
from django.utils.decorators import method_decorator
from drf_spectacular.views import (
    SpectacularAPIView,
    SpectacularRedocView,
    SpectacularSwaggerView,
)


@method_decorator(staff_member_required, name="dispatch")
class ProtectedSpectacularAPIView(SpectacularAPIView):
    """
    Protected Schema API view that requires Django admin login
    """

    pass


@method_decorator(staff_member_required, name="dispatch")
class ProtectedSpectacularSwaggerView(SpectacularSwaggerView):
    """
    Protected Swagger UI view that requires Django admin login
    """

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context["title"] = "ACI CRM API - Documentação"
        return context


@method_decorator(staff_member_required, name="dispatch")
class ProtectedSpectacularRedocView(SpectacularRedocView):
    """
    Protected ReDoc view that requires Django admin login
    """

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context["title"] = "ACI CRM API - Documentação"
        return context
