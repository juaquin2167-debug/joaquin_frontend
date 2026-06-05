# Frontend LSC

Frontend web para consumir la API REST del backend.

## Requisitos

- Node.js 18+
- Backend corriendo en `http://127.0.0.1:8000`

## Variables de entorno

El archivo `.env` en esta carpeta debe contener:

```env
VITE_API_URL=/api
```

## Instalacion

```powershell
npm install
```

El proyecto usa Vite + Tailwind. La plantilla responsive vive en:

```text
src/assets/styles/main.css
tailwind.config.js
postcss.config.js
```

La estructura usa clases semanticas del DOM (`view`, `container`, `left-panel`, `right-panel`, `card`, `history`, etc.) mapeadas a utilidades Tailwind para mantener layouts fluidos por grid/flex y adaptarse a distintos dispositivos.

## Ejecutar

```powershell
npm run dev
```

Vite envia `/api/*` al backend local `http://127.0.0.1:8000`.

Abre:

```text
http://127.0.0.1:5173
```

## Produccion con Nginx

`nginx.conf` sirve el build de Vite desde `frontend/dist` y hace reverse proxy local:

```text
/api/* -> http://127.0.0.1:8000/*
```

Build local:

```powershell
npm run build
```

Configura tu Nginx local para cargar `frontend/nginx.conf` y reinicia Nginx.

El token de sesion se guarda en `localStorage` con la clave `lsc_token`.
