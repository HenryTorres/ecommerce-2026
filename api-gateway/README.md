# API Gateway

Este servicio actúa como puerta de entrada HTTP para el cliente. Recibe las solicitudes REST y las delega a los microservicios mediante TCP con NestJS `ClientProxy`.

## Funcionalidades

- Expone endpoints REST para productos.
- Valida y transforma los datos de entrada con `ValidationPipe`.
- Maneja errores de forma centralizada al comunicar con los microservicios.

## Endpoints disponibles

- GET /products
- GET /products/:id
- POST /products
- PATCH /products/:id
- DELETE /products/:id
- PATCH /products/deactivate/:id
- PATCH /products/activate/:id

## Variables de entorno

```env
HOST=localhost
PORT=3000
PRODUCTS_MS_HOST=localhost
PRODUCTS_MS_PORT=3001
CATEGORIES_MS_HOST=localhost
CATEGORIES_MS_PORT=3002
```

## Ejecución

```bash
pnpm install
pnpm run start:dev
```

## Notas

El gateway está preparado para comunicarse con los microservicios de productos y categorías, aunque actualmente las rutas principales están enfocadas en productos.
