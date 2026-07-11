# Ecommerce 2026 - Microservicios con NestJS y Prisma

Este repositorio contiene una arquitectura básica de microservicios para un ecommerce, desarrollada con NestJS y Prisma. La comunicación entre el gateway y los microservicios se realiza mediante TCP, mientras que el API Gateway expone endpoints HTTP para el cliente.

---

## 🧱 Servicios incluidos

- api-gateway: punto de entrada HTTP para el cliente.
- products-ms: microservicio encargado del catálogo de productos.
- categories-ms: microservicio encargado del manejo de categorías.

```mermaid
graph TD
    Client[Cliente / Postman / Navegador] -->|HTTP| Gateway[API Gateway :3000]
    Gateway -->|TCP| ProductsMS[Products MS :3001]
    Gateway -->|TCP| CategoriesMS[Categories MS :3002]
    ProductsMS --> DBProducts[(MySQL)]
    CategoriesMS --> DBCategories[(PostgreSQL)]
```

---

## 🔧 Puertos y configuración

| Servicio      | Tipo | Puerto | Base de datos            |
| :------------ | :--- | :----: | :----------------------- |
| api-gateway   | HTTP |  3000  | Sin base de datos propia |
| products-ms   | TCP  |  3001  | MySQL                    |
| categories-ms | TCP  |  3002  | PostgreSQL               |

---

## 🛠️ Requisitos previos

Asegúrate de tener instalado:

- Node.js 18 o superior
- pnpm
- MySQL en ejecución
- PostgreSQL en ejecución

---

## ⚙️ Variables de entorno

### api-gateway

Crea un archivo .env dentro de api-gateway con:

```env
HOST=localhost
PORT=3000
PRODUCTS_MS_HOST=localhost
PRODUCTS_MS_PORT=3001
CATEGORIES_MS_HOST=localhost
CATEGORIES_MS_PORT=3002
```

### products-ms

```env
HOST=localhost
PORT=3001
NODE_ENV=development
DATABASE_URL=mysql://usuario:password@localhost:3306/products_db
```

### categories-ms

```env
HOST=localhost
PORT=3002
NODE_ENV=development
DATABASE_URL=postgresql://usuario:password@localhost:5432/categories_db
```

---

## ▶️ Ejecución local

Desde la raíz del proyecto, instala dependencias en cada servicio:

```bash
cd api-gateway && pnpm install
cd ../products-ms && pnpm install
cd ../categories-ms && pnpm install
```

Luego, en cada microservicio, genera el cliente de Prisma y sincroniza la base de datos:

```bash
pnpm exec prisma generate
pnpm exec prisma db push
```

Finalmente, inicia cada servicio en una terminal distinta:

```bash
cd api-gateway && pnpm run start:dev
cd products-ms && pnpm run start:dev
cd categories-ms && pnpm run start:dev
```

---

## 📡 Endpoints del API Gateway

Actualmente el gateway expone operaciones HTTP para productos:

- GET /products
- GET /products/:id
- POST /products
- PATCH /products/:id
- DELETE /products/:id
- PATCH /products/deactivate/:id
- PATCH /products/activate/:id

---

## 🛰️ Patrones de mensajes de los microservicios

### products-ms

- products.findAll
- products.findOne
- products.create
- products.update
- products.remove
- products.deactivate
- products.activate

### categories-ms

- categories.create
- categories.findAll
- categories.findOne
- categories.update
- categories.remove
- categories.deactivate
- categories.activate

---

## 📁 Estructura general

```text
api-gateway/
products-ms/
categories-ms/
```

Cada servicio tiene su propia configuración, dependencias y base de datos.
