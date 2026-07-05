# Sistema de Microservicios para Ecommerce (Prácticas 2026)

Este proyecto consiste en una arquitectura de microservicios diseñada con **NestJS** y **Prisma ORM**, utilizando **MySQL** como motor de bases de datos relacionales independientes y comunicación interna mediante el protocolo **TCP**.

---

## 🚀 Arquitectura del Proyecto

El sistema está compuesto por los siguientes servicios distribuidos en directorios independientes:

1. **[api-gateway]**: Puerta de enlace HTTP pública. Se encarga de recibir las peticiones de los clientes, aplicar validaciones de datos y redirigir los comandos correspondientes a los microservicios internos mediante sockets TCP.
2. **[products-ms]**: Microservicio encargado de gestionar el ciclo de vida de los productos. Cuenta con su propia base de datos MySQL gestionada con Prisma.

```mermaid
graph TD
    Client[Cliente / Postman / Navegador] -->|HTTP /3000| Gateway[API Gateway]
    Gateway -->|TCP /3001| ProductsMS[Products Microservice]
    ProductsMS -->|Prisma Client| DBProducts[(MySQL: products-db)]
```

---

## ⚙️ Mapeo de Puertos y Servicios

| Servicio | Tipo | Protocolo | Host | Puerto | Base de Datos (MySQL) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **API Gateway** | Gateway | HTTP | `localhost` | `3000` | *N/A* |
| **Products MS** | Microservicio | TCP | `localhost` | `3001` | `products-db` (Puerto 3306) |

---

## 🛠️ Requisitos Previos

Para ejecutar este proyecto de forma local, asegúrate de contar con:
- **Node.js** (Versión 18 o superior recomendada)
- **pnpm** (Gestor de paquetes utilizado en los microservicios)
- **MySQL Server** activo en el puerto `3306`

---

## 🔧 Configuración del Entorno (.env)

Debes crear o validar la existencia de un archivo `.env` en la raíz de cada microservicio con las siguientes variables:

### 1. En [api-gateway/.env]
```env
HOST=localhost
PORT=3000

PRODUCTS_MS_HOST=localhost
PRODUCTS_MS_PORT=3001
```

### 2. En [products-ms/.env]
```env
HOST="localhost"
PORT=3001
NODE_ENV="development"
DATABASE_URL="mysql://username:password@localhost:3306/products-db"
```

> [!NOTE]  
> Reemplaza `username` y `password` en las cadenas de conexión con tus credenciales locales de MySQL.

---

## 📦 Inicialización y Puesta en Marcha

Sigue estos pasos en orden para cada uno de los directorios:

### Paso 1: Instalación de Dependencias
Accede a cada directorio (`api-gateway`, `products-ms`) y ejecuta:
```bash
pnpm install
```

### Paso 2: Generar el Cliente de Prisma y Sincronizar la BD
En el directorio **[products-ms]**, ejecuta los siguientes comandos para crear las tablas en tu base de datos local y generar el cliente TypeScript:
```bash
npx prisma generate
npx prisma db push
```

### Paso 3: Iniciar los Servicios en Modo Desarrollo
Ejecuta el siguiente comando en terminales separadas para cada uno de los tres directorios:
```bash
pnpm run start:dev
```

---

## 📡 Endpoints del API Gateway (HTTP)

El API Gateway expone las siguientes rutas REST para interactuar con los productos a través de su controlador [products.controller.ts]:

- **`GET /products`**: Obtiene la lista de todos los productos activos.
- **`GET /products/:id`**: Busca un producto específico por su UUID.
- **`POST /products`**: Registra un nuevo producto.
- **`PATCH /products/:id`**: Modifica los atributos de un producto existente.
- **`DELETE /products/:id`**: Elimina físicamente un producto.
- **`PATCH /products/disable/:id`**: Deshabilita temporalmente un producto (`isActive: false`).
- **`PATCH /products/enable/:id`**: Habilita un producto deshabilitado (`isActive: true`).

---

## 🛰️ Patrones de Mensajes TCP (Microservicios Internos)

Los microservicios responden a los siguientes patrones de mensajes definidos mediante NestJS `@MessagePattern`:

### Microservicio de Productos (`products-ms`)
- `{ cmd: 'products.findAll' }`
- `{ cmd: 'products.findOne' }` (Requiere `{ id }`)
- `{ cmd: 'products.create' }` (Requiere DTO de creación)
- `{ cmd: 'products.update' }` (Requiere DTO de actualización)
- `{ cmd: 'products.remove' }` (Requiere `{ id }`)
- `{ cmd: 'products.disable' }` (Requiere `{ id }`)
- `{ cmd: 'products.enable' }` (Requiere `{ id }`)

---