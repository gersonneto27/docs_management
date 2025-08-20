from django.contrib import admin
from .models import Client, ClientActivity


@admin.register(Client)
class ClientAdmin(admin.ModelAdmin):
    list_display = [
        "name",
        "email",
        "company",
        "stage",
        "value",
        "created_by",
        "created_at",
    ]
    list_filter = ["stage", "created_by", "created_at"]
    search_fields = ["name", "email", "company"]
    list_editable = ["stage"]
    ordering = ["-created_at"]


@admin.register(ClientActivity)
class ClientActivityAdmin(admin.ModelAdmin):
    list_display = ["client", "activity_type", "title", "created_by", "created_at"]
    list_filter = ["activity_type", "created_by", "created_at"]
    search_fields = ["client__name", "title", "description"]
    ordering = ["-created_at"]
