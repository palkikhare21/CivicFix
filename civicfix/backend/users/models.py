from django.db import models

# Create your models here.
# from django.db import models
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):

    class Role(models.TextChoices):
        CITIZEN = 'CITIZEN', 'Citizen'
        ADMIN = 'ADMIN', 'Admin'
        STAFF = 'STAFF', 'Department Staff'

    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.CITIZEN
    )

    def __str__(self):
        return self.username