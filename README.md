# Lab 15 · Seguridad con JWT

Aplicación de laboratorio con Django REST Framework, SimpleJWT y React. El backend ofrece `/api/publico`, `/api/privado`, emisión de tokens en `/api/token/` y renovación en `/api/token/refresh/`. El frontend protege `/privado`, persiste tokens en `localStorage` y permite cerrar sesión.

## Requisitos y ejecución (macOS / zsh)

```zsh
cd lab15
python3 -m venv venv
source venv/bin/activate
pip install -r backend/requirements.txt
cd backend
python manage.py migrate
python manage.py crear_usuario_demo
python manage.py runserver 127.0.0.1:8001
```

En otra terminal:

```zsh
cd lab15/frontend
npm install
cp .env.example .env
npm run dev
```

Abrir `http://127.0.0.1:5174`; 5173 ya está ocupado por otro Vite de este equipo. En un equipo libre, Vite usa 5173. El backend de esta copia corre en 8001 porque el 8000 ya lo ocupa otro servidor; VITE_API_URL apunta a 8001. El fallback del servicio sigue siendo 8000. Usuario de laboratorio: `demo`; contraseña: `Demo12345!`. El comando `crear_usuario_demo` crea esa cuenta si falta. Esta credencial fija y `CORS_ALLOW_ALL_ORIGINS = True` se usan solo para el laboratorio; no deben usarse en producción.

## Pruebas

Importar `postman/lab15.postman_collection.json`. La colección incluye las seis peticiones indicadas, guarda `access` y `refresh` automáticamente y espera 401 en las solicitudes privadas sin credenciales o con token alterado.

Comprobaciones de frontend ejecutadas: `npm run build` y `npm run lint`. Ver capturas y resultados ejecutados en `docs/capturas/`.

## Versiones

Django y sus dependencias están fijadas en `backend/requirements.txt`. Versiones comprobadas: Django 6.1.3, djangorestframework 3.18.3, SimpleJWT 5.5.1, django-cors-headers 4.9.0, Vite 8.4.0 y react-router-dom 7.18.7.
