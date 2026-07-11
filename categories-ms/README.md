# Categories Microservice

Este microservicio gestiona las categorías del ecommerce. Funciona como un servicio NestJS con transporte TCP y usa Prisma para almacenar datos en PostgreSQL.

## Qué hace

- CRUD de categorías.
- Activación y desactivación de categorías.
- Validación de DTOs y transformaciones con `ValidationPipe`.

## Modelo de datos

El modelo principal es `Category` con campos como:

- id
- name
- description
- isActive

## Variables de entorno

```env
HOST=localhost
PORT=3002
NODE_ENV=development
DATABASE_URL=postgresql://usuario:password@localhost:5432/categories_db
```

## Comandos útiles

```bash
pnpm install
pnpm exec prisma generate
pnpm exec prisma db push
pnpm run start:dev
```

## Patrones de mensajes

- categories.create
- categories.findAll
- categories.findOne
- categories.update
- categories.remove
- categories.deactivate
- categories.activate
