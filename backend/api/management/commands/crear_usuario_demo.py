from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    """Crea el usuario de prueba 'demo' solo para este laboratorio."""

    help = 'Crea el usuario de prueba demo si no existe (solo para el laboratorio).'

    def handle(self, *args, **options):
        User = get_user_model()
        username = 'demo'
        if User.objects.filter(username=username).exists():
            self.stdout.write(
                self.style.WARNING(f"El usuario '{username}' ya existe.")
            )
            return

        User.objects.create_user(
            username=username,
            password='Demo12345!',
            email='demo@tecsup.edu.pe',
        )
        self.stdout.write(
            self.style.SUCCESS(
                f"Usuario '{username}' creado correctamente (solo para el laboratorio)."
            )
        )
