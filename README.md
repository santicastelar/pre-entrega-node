# Proyecto Final Node.js

API REST desarrollada con Node.js y Express, utilizando Firebase Firestore como base de datos y JWT para autenticación.

## Tecnologías utilizadas

- Node.js
- Express
- Firebase / Firestore
- JSON Web Token
- CORS
- body-parser
- dotenv
- Git & GitHub

## Estructura del proyecto

```text
config/
controllers/
middlewares/
models/
routes/
services/
index.js
package.json
.env.example
```

## Instalación

Clonar el repositorio e instalar las dependencias:

```bash
npm install
```

Crear un archivo `.env` tomando como referencia `.env.example`:

```env
PORT=3000
JWT_SECRET=tu_clave_secreta
```

## Ejecutar el proyecto

```bash
npm run start
```

El servidor se ejecutará en:

```text
http://localhost:3000
```

## Endpoints

### Productos

- `GET /api/products`  
  Devuelve todos los productos almacenados en Firestore.

- `GET /api/products/:id`  
  Devuelve un producto según su ID.

- `POST /api/products/create`  
  Crea un nuevo producto. Requiere autenticación mediante Bearer Token.

- `DELETE /api/products/:id`  
  Elimina un producto según su ID. Requiere autenticación mediante Bearer Token.

### Autenticación

- `POST /auth/login`  
  Valida las credenciales y genera un token JWT.

Ejemplo de body:

```json
{
  "username": "admin",
  "password": "1234"
}
```

## Autenticación con JWT

Las rutas protegidas requieren enviar el token recibido durante el login mediante:

```text
Authorization: Bearer TOKEN
```

## Ejemplo para crear un producto

```json
{
  "title": "Producto de prueba",
  "price": 1000,
  "category": "general"
}
```

## Códigos de respuesta

- `200` OK
- `201` Created
- `400` Bad Request
- `401` Unauthorized
- `403` Forbidden
- `404` Not Found
- `500` Internal Server Error

## Arquitectura

El proyecto está organizado por capas:

```text
Routes
  ↓
Controllers
  ↓
Services
  ↓
Models
  ↓
Firestore
```

Además incluye middlewares para autenticación JWT y manejo de rutas no encontradas.