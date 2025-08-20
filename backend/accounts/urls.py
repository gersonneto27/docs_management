from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    CustomTokenObtainPairView,
    RegisterView,
    UserProfileViewSet,
    user_profile,
)

# Create router but don't register the profile viewset since it uses
# current user
router = DefaultRouter()

urlpatterns = [
    path("", include(router.urls)),
    path("login/", CustomTokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("register/", RegisterView.as_view(), name="register"),
    path("me/", user_profile, name="user_profile"),
    # Profile management endpoints without ID parameter
    path(
        "profile/",
        UserProfileViewSet.as_view({"get": "retrieve", "patch": "partial_update"}),
        name="profile-detail",
    ),
    path(
        "profile/change-password/",
        UserProfileViewSet.as_view({"post": "change_password"}),
        name="profile-change-password",
    ),
]
