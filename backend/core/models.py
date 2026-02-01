from django.db import models

class ContactRequest(models.Model):
    full_name = models.CharField(max_length=255)
    phone = models.CharField(max_length=50)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.full_name
