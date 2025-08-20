from rest_framework.routers import DefaultRouter
from .views import ClientViewSet, ClientActivityViewSet

# Create a single router instance to avoid duplications
client_router = DefaultRouter()

# Register viewsets with explicit basenames to avoid conflicts
client_router.register(r"", ClientViewSet, basename="client")

client_router.register(r"activities", ClientActivityViewSet, basename="clientactivity")

# Export URLs
urlpatterns = client_router.urls
