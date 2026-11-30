from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = "Crea el usuario de demostración del laboratorio si no existe."

    def handle(self, *args, **options):
        User = get_user_model()
        user, created = User.objects.get_or_create(username="demo")
        if created:
            user.set_password("Demo12345!")
            user.save()
            self.stdout.write(self.style.SUCCESS("Usuario demo creado."))
        else:
            self.stdout.write("El usuario demo ya existe; no se modificó.")
