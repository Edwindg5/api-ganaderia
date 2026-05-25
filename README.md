# API REST Ganadería

API REST completa para gestión de ganadería usando Node.js + Express + MySQL

## 📋 Estructura de Carpetas

```
ganaderia-api/
├── src/
│   ├── database/
│   │   └── db.js                    # Configuración de MySQL y creación de tablas
│   ├── auth/
│   │   ├── auth.routes.js           # Rutas de autenticación
│   │   ├── auth.controller.js       # Controlador de registro y login
│   │   └── auth.model.js            # Funciones de BD para usuarios
│   ├── animales/
│   │   ├── animales.routes.js       # Rutas de animales
│   │   ├── animales.controller.js   # Controlador CRUD de animales
│   │   └── animales.model.js        # Funciones de BD para animales
│   └── middlewares/
│       └── auth.middleware.js       # Middleware de verificación JWT
├── .env                             # Variables de entorno
├── server.js                        # Punto de entrada principal
├── package.json                     # Dependencias del proyecto
└── README.md                        # Este archivo
```

## 🚀 Instalación

### 1. Instalar dependencias
```bash
npm install
```

### 2. Crear la base de datos MySQL
```sql
CREATE DATABASE IF NOT EXISTS ganaderia_db;
```

### 3. Configurar variables de entorno
El archivo `.env` ya está configurado con los valores por defecto:
```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ganaderia_db
JWT_SECRET=ganaderia_secret_2026
```

### 4. Iniciar el servidor
```bash
npm start
```

El servidor se iniciará en `http://localhost:3000` y creará automáticamente las tablas de la base de datos.

## 🔐 Autenticación

La API usa JWT (JSON Web Tokens) para autenticación. 

- **Rutas públicas**: `/api/auth/register`, `/api/auth/login`
- **Rutas protegidas**: Todas las rutas de `/api/animales`

Para las rutas protegidas, incluir el token en el header:
```
Authorization: Bearer <TOKEN_AQUI>
```

## 📡 Endpoints

### 🔓 Autenticación (SIN token)

#### POST `/api/auth/register` - Registrar usuario
```json
{
  "nombre": "Edwin",
  "email": "edwin@gmail.com",
  "password": "123456"
}
```

#### POST `/api/auth/login` - Login
```json
{
  "email": "edwin@gmail.com",
  "password": "123456"
}
```

Respuesta:
```json
{
  "success": true,
  "message": "Login exitoso",
  "data": {
    "id": 1,
    "nombre": "Edwin",
    "email": "edwin@gmail.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### 🔒 Animales (REQUIEREN token JWT)

#### GET `/api/animales` - Listar todos los animales del usuario
Header requerido: `Authorization: Bearer TOKEN`

#### GET `/api/animales/:id` - Obtener animal por ID
Header requerido: `Authorization: Bearer TOKEN`

#### POST `/api/animales` - Crear nuevo animal
Header requerido: `Authorization: Bearer TOKEN`

```json
{
  "nombre": "Manchas",
  "especie": "bovino",
  "peso": 350.5,
  "fecha_nacimiento": "2022-03-15",
  "vacunas": ["fiebre aftosa", "brucelosis"]
}
```

#### PUT `/api/animales/:id` - Actualizar animal
Header requerido: `Authorization: Bearer TOKEN`

```json
{
  "nombre": "Manchas Actualizado",
  "especie": "bovino",
  "peso": 360.0,
  "fecha_nacimiento": "2022-03-15",
  "vacunas": ["fiebre aftosa", "brucelosis", "tuberculosis"]
}
```

#### DELETE `/api/animales/:id` - Eliminar animal
Header requerido: `Authorization: Bearer TOKEN`

---

## 🧪 Pruebas en Postman

### 1. Registrar usuario
```
POST http://localhost:3000/api/auth/register
Body (JSON):
{
  "nombre": "Edwin",
  "email": "edwin@gmail.com",
  "password": "123456"
}
```

### 2. Login
```
POST http://localhost:3000/api/auth/login
Body (JSON):
{
  "email": "edwin@gmail.com",
  "password": "123456"
}
```
Guarda el token que devuelve

### 3. Crear animal (CON TOKEN)
```
POST http://localhost:3000/api/animales
Header:
Authorization: Bearer <PEGA_EL_TOKEN_AQUI>

Body (JSON):
{
  "nombre": "Manchas",
  "especie": "bovino",
  "peso": 350.5,
  "fecha_nacimiento": "2022-03-15",
  "vacunas": ["fiebre aftosa", "brucelosis"]
}
```

### 4. Listar animales (CON TOKEN)
```
GET http://localhost:3000/api/animales
Header:
Authorization: Bearer <PEGA_EL_TOKEN_AQUI>
```

### 5. Obtener un animal (CON TOKEN)
```
GET http://localhost:3000/api/animales/1
Header:
Authorization: Bearer <PEGA_EL_TOKEN_AQUI>
```

### 6. Actualizar animal (CON TOKEN)
```
PUT http://localhost:3000/api/animales/1
Header:
Authorization: Bearer <PEGA_EL_TOKEN_AQUI>

Body (JSON):
{
  "nombre": "Manchas Actualizado",
  "especie": "bovino",
  "peso": 360.0,
  "fecha_nacimiento": "2022-03-15",
  "vacunas": ["fiebre aftosa", "brucelosis", "tuberculosis"]
}
```

### 7. Eliminar animal (CON TOKEN)
```
DELETE http://localhost:3000/api/animales/1
Header:
Authorization: Bearer <PEGA_EL_TOKEN_AQUI>
```

---

## 📊 Esquema de Base de Datos

### Tabla: usuarios
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | INT | Clave primaria, auto-incremento |
| nombre | VARCHAR(100) | Nombre del usuario |
| email | VARCHAR(100) | Email único |
| password | VARCHAR(255) | Contraseña encriptada |
| created_at | TIMESTAMP | Fecha de creación |

### Tabla: animales
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | INT | Clave primaria, auto-incremento |
| nombre | VARCHAR(100) | Nombre del animal |
| especie | VARCHAR(100) | Tipo (bovino, porcino, equino, etc) |
| peso | DECIMAL(8,2) | Peso en kg |
| fecha_nacimiento | DATE | Fecha de nacimiento |
| vacunas | TEXT | Array JSON de vacunas |
| usuario_id | INT | Relación con usuario (FK) |
| created_at | TIMESTAMP | Fecha de creación |

---

## 🛠 Tecnologías Utilizadas

- **Node.js v24** - Runtime de JavaScript
- **Express** - Framework web
- **MySQL2** - Driver de MySQL
- **JWT (jsonwebtoken)** - Autenticación con tokens
- **bcrypt** - Encriptación de contraseñas
- **dotenv** - Gestión de variables de entorno
- **CORS** - Permitir peticiones desde Flutter

---

## 📝 Notas

- Las contraseñas se encriptan con bcrypt antes de guardarse
- Los tokens JWT expiran en 24 horas
- Las tablas se crean automáticamente al iniciar el servidor
- Cada usuario solo puede ver/editar sus propios animales
- Las respuestas siempre están en formato JSON estándar

---

## 👨‍💻 Autor

Edwin - 2026
