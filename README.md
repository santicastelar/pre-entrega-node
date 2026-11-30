
# Proyecto Final - Node.js | API REST

## 🌐 API desplegada en Vercel

# [ACCEDER A LA API ONLINE](https://pre-entrega-node-delta.vercel.app/)

**URL de producción:** https://pre-entrega-node-delta.vercel.app

**Listado de productos:**  
https://pre-entrega-node-delta.vercel.app/api/products

---

## Descripción del proyecto

Proyecto final del curso de Node.js, basado en el desarrollo de una API REST para la gestión de productos.

La aplicación permite consultar, crear y eliminar productos almacenados en Firebase Firestore, utilizando autenticación mediante JSON Web Token (JWT) para proteger las operaciones de escritura.

El backend se encuentra desplegado en Vercel y puede ser probado de forma remota mediante Postman, sin necesidad de ejecutar el proyecto localmente.

## Tecnologías utilizadas

- Node.js
- Express
- Firebase Firestore
- Firebase Admin SDK
- JSON Web Token (JWT)
- Dotenv
- CORS
- Body Parser
- Git y GitHub
- Postman
- Vercel

## Funcionalidades

- Consulta de todos los productos.
- Consulta de un producto por ID.
- Creación de productos.
- Eliminación de productos.
- Autenticación de usuarios.
- Generación y validación de tokens JWT.
- Protección de rutas mediante middleware.
- Manejo de errores HTTP.
- Persistencia de datos en Firebase Firestore.
- Configuración mediante variables de entorno.
- Despliegue en la nube mediante Vercel.

## Estructura del proyecto

```text
pre-entrega-node/
├── config/
│   └── firebase.config.js
├── controllers/
│   ├── auth.controller.js
│   └── products.controller.js
├── middlewares/
│   ├── auth.middleware.js
│   └── notFound.middleware.js
├── models/
│   └── products.model.js
├── routes/
│   ├── auth.routes.js
│   └── products.routes.js
├── services/
│   ├── auth.service.js
│   └── products.service.js
├── .env.example
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Arquitectura

El proyecto utiliza una arquitectura modular basada en capas, separando las responsabilidades de cada componente.

```text
Cliente / Postman
        ↓
      Routes
        ↓
   Controllers
        ↓
     Services
        ↓
      Models
        ↓
 Firebase Admin SDK
        ↓
 Firebase Firestore
```

Las operaciones protegidas pasan previamente por el middleware de autenticación JWT.

## Endpoints disponibles

| Método | Endpoint | Autenticación |
|--------|----------|---------------|
| GET | / | No |
| GET | /api/products | No |
| GET | /api/products/:id | No |
| POST | /auth/login | No |
| POST | /api/products/create | JWT |
| DELETE | /api/products/:id | JWT |

## Pruebas de la API con Postman

### 1. Verificar funcionamiento de la API

Método: GET

```http
https://pre-entrega-node-delta.vercel.app/
```

### 2. Obtener todos los productos

Método: GET

```http
https://pre-entrega-node-delta.vercel.app/api/products
```

### 3. Obtener un producto por ID

Método: GET

```http
https://pre-entrega-node-delta.vercel.app/api/products/ID_DEL_PRODUCTO
```

### 4. Autenticación y generación de token

Método: POST

```http
https://pre-entrega-node-delta.vercel.app/auth/login
```

En Postman seleccionar Body > raw > JSON.

```json
{
  "username": "TU_USUARIO",
  "password": "TU_CONTRASEÑA"
}
```

Las credenciales de acceso para las pruebas protegidas se proporcionan de forma privada.

Si las credenciales son correctas, la API devuelve un token JWT con una duración de una hora.

### 5. Crear un producto

Método: POST

```http
https://pre-entrega-node-delta.vercel.app/api/products/create
```

En Authorization seleccionar Bearer Token e ingresar el token obtenido anteriormente.

En Body > raw > JSON:

```json
{
  "title": "Producto de prueba",
  "price": 1500,
  "category": "Tecnologia"
}
```

Respuesta esperada: 201 Created.

### 6. Eliminar un producto

Método: DELETE

```http
https://pre-entrega-node-delta.vercel.app/api/products/ID_DEL_PRODUCTO
```

En Authorization seleccionar Bearer Token e ingresar un token válido.

Respuesta esperada: 200 OK.

## Códigos de respuesta HTTP

| Código | Descripción |
|--------|-------------|
| 200 | Operación exitosa |
| 201 | Recurso creado correctamente |
| 400 | Solicitud incorrecta |
| 401 | Credenciales incorrectas o token ausente |
| 403 | Token inválido o expirado |
| 404 | Recurso o ruta no encontrada |
| 500 | Error interno del servidor |

## Instalación y ejecución local

### Clonar el repositorio

```bash
git clone https://github.com/santicastelar/pre-entrega-node.git
cd pre-entrega-node
```

### Instalar dependencias

```bash
npm install
```

### Configurar variables de entorno

Crear un archivo `.env` tomando como referencia el archivo `.env.example`.

```env
PORT=3000
JWT_SECRET=your_jwt_secret

FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_service_account_email
FIREBASE_PRIVATE_KEY="your_private_key"

ADMIN_USERNAME=your_username
ADMIN_PASSWORD=your_password
```

Para ejecutar el proyecto localmente se necesitan credenciales válidas de una cuenta de servicio de Firebase y los valores correspondientes a la autenticación.

Las credenciales reales no se incluyen en el repositorio.

### Iniciar el servidor

```bash
npm start
```

Servidor local:

```http
http://localhost:3000
```

## Seguridad

- Autenticación mediante JWT.
- Middleware de protección de rutas.
- Credenciales administradas mediante variables de entorno.
- Conexión a Firestore mediante Firebase Admin SDK.
- Exclusión de archivos sensibles mediante .gitignore.
- Comunicación HTTPS en el entorno de producción.

## Despliegue

La aplicación se encuentra desplegada en Vercel, utilizando el repositorio de GitHub y la rama main.

Las variables de entorno de producción se administran desde la plataforma de Vercel.

- Plataforma: Vercel
- Base de datos: Firebase Firestore
- Entorno: Producción
- Rama: main

## Autor

**Santiago**

Proyecto final del curso de Node.js.

GitHub: https://github.com/santicastelar

---

## 🚀 API disponible online

**https://pre-entrega-node-delta.vercel.app/**
