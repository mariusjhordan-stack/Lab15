# Lab 15 · Seguridad con JWT

Aplicación full-stack para el Laboratorio 15 del curso **Desarrollo de Aplicaciones Empresariales (Tecsup)**. Implementa autenticación basada en JSON Web Tokens (JWT) con **Django REST Framework + SimpleJWT** en el backend y **React (Vite + React Router)** en el frontend.

## Estructura del proyecto

- `backend/`: proyecto Django con la app `api` (`/api/publico`, `/api/privado`, `/api/token/`, `/api/token/refresh/`).
- `frontend/`: aplicación React en JavaScript con inicio de sesión, ruta protegida (`/privado`), renovación automática de token y cierre de sesión.
- `postman/lab15.postman_collection.json`: colección importable con variables y pruebas automatizadas.
- `docs/`: informe del laboratorio y capturas reales en `docs/capturas/`.

## Ejecución en macOS (zsh)

### 1. Backend (Django)

```zsh
python3 -m venv venv
source venv/bin/activate
pip install -r backend/requirements.txt
cd backend
python manage.py migrate
python manage.py crear_usuario_demo
python manage.py runserver 127.0.0.1:8000
```

> **Nota de laboratorio:** El comando `crear_usuario_demo` crea el usuario de prueba `demo` (contraseña `Demo12345!`) **únicamente para este laboratorio**. Asimismo, `CORS_ALLOW_ALL_ORIGINS = True` está habilitado solo para desarrollo local; en producción debe restringirse con `CORS_ALLOWED_ORIGINS`.

### 2. Frontend (React)

```zsh
cd frontend
cp .env.example .env
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`.
