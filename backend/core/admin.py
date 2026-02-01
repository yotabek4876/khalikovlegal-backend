from django.contrib import admin
from .models import ContactRequest


@admin.register(ContactRequest)
class ContactRequestAdmin(admin.ModelAdmin):
    list_display = ("full_name", "phone", "message", "created_at")
    search_fields = ("full_name", "phone", "message")
    list_filter = ("created_at",)
    ordering = ("-created_at",)
