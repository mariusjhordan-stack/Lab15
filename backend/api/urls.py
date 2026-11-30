from django.urls import path
from . import views

# Rutas de la aplicación api
urlpatterns = [
    path('publico', views.publico),
    path('privado', views.privado),
]
