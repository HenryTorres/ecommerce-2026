# Products Microservice

Este microservicio maneja el catálogo de productos del ecommerce. Expone un servidor NestJS con transporte TCP y usa Prisma para persistir los datos en MySQL.

## Qué hace

- CRUD completo de productos.
- Gestión de activación/desactivación de productos.
- Validación de DTOs con `ValidationPipe`.

## Modelo de datos

El modelo principal es `Product` con campos como:

- id
- name
- description
- price
- stock
- isActive
- categoryId

## Variables de entorno

```env
HOST=localhost
PORT=3001
NODE_ENV=development
DATABASE_URL=mysql://usuario:password@localhost:3306/products_db
```

## Comandos útiles

```bash
pnpm install
pnpm exec prisma generate
pnpm exec prisma db push
pnpm run start:dev
```

## Patrones de mensajes

- products.findAll
- products.findOne
- products.create
- products.update
- products.remove
- products.deactivate
- products.activate
