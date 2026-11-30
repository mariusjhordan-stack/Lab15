from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response


@api_view(['GET'])
def publico(request):
    """Ruta pública accesible sin autenticación."""
    data = {
        'mensaje': 'acceso publico',
    }
    return Response(data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def privado(request):
    """Ruta privada protegida mediante token JWT."""
    data = {
        'mensaje': 'acceso privado',
    }
    return Response(data)
