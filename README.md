# 🪐 Planets API

> REST API desarrollada con **Node.js** y **Clean Architecture** para la gestión de planetas.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ES_Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 📋 Tabla de contenidos

- [Descripción](#descripción)
- [Tecnologías](#tecnologías)
- [Arquitectura](#arquitectura)
- [Endpoints](#endpoints)
- [Base de datos](#base-de-datos)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Autor](#autor)

---

## Descripción

**Planets API** es una API REST que permite crear y consultar planetas, aplicando los principios de **Clean Architecture** para lograr una separación clara de responsabilidades entre capas, facilitando el mantenimiento y la escalabilidad del sistema.

---

## Tecnologías

| Tecnología | Uso |
|---|---|
| **Node.js** | Entorno de ejecución |
| **Express** | Framework HTTP |
| **MongoDB Atlas** | Base de datos en la nube |
| **ES Modules** | Sistema de módulos moderno |

---

## Arquitectura

El proyecto sigue los principios de **Clean Architecture**, organizando el código en capas con responsabilidades bien definidas:

```
src/
├── application/       → Casos de uso
├── domain/            → Entidades del dominio
├── infrastructure/    → Controladores, rutas y repositorios
└── config/            → Configuración e inyección de dependencias
```

### Diagrama del sistema

```mermaid
flowchart TD
    Client["🖥️ Cliente / Postman / Terminal"]
    Routes["📍 Routes (Express)"]
    Controller["🎮 PlanetController"]
    UseCases["⚙️ Use Cases"]
    Repository["🗄️ PlanetRepository"]
    Mongo["☁️ MongoDB Atlas"]

    Client --> Routes
    Routes --> Controller
    Controller --> UseCases
    UseCases --> Repository
    Repository --> Mongo
```

---

## Endpoints

### ➕ Crear un planeta

```http
POST /api/planets
```

**Body (JSON):**

```json
{
  "name": "Earth",
  "size": 12742
}
```

**Respuesta exitosa:** `201 Created`

---

### 📋 Obtener todos los planetas

```http
GET /api/planets
```

**Respuesta exitosa:** `200 OK`

---

## Base de datos

La aplicación utiliza **MongoDB Atlas** como sistema de persistencia.

| Parámetro | Valor |
|---|---|
| **Base de datos** | `planetsdb` |
| **Colección** | `planets` |

---

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/planets-api.git
cd planets-api
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
MONGODB_URI=tu_cadena_de_conexion_mongodb_atlas
PORT=3000
```

### 4. Ejecutar el servidor

```bash
npm start
```

El servidor estará disponible en:

```
http://localhost:3000
```

---

## Autor

Desarrollado por **Misael Gallo Tangarife**  
Estudiante de Ingeniería de Sistemas — Universidad de Ibagué

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/tu-usuario)