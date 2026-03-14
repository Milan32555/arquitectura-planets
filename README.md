# Planets API 

API REST desarrollada en Node.js aplicando principios de **Clean Architecture** para la gestión de planetas.

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB Atlas
- JavaScript (ES Modules)

## Arquitectura del proyecto

El proyecto está estructurado siguiendo **Clean Architecture**, separando responsabilidades en diferentes capas:
src/
application → casos de uso
domain → entidades del dominio
infrastructure → controladores, rutas y repositorios
config → configuración de dependencias


## Endpoints

### Crear un planeta

POST /api/planets

Body JSON:


{
"name": "Earth",
"size": 12742
}


### Obtener todos los planetas

GET /api/planets

## Base de datos

La aplicación utiliza **MongoDB Atlas** como sistema de persistencia de datos.

Base de datos:

planetsdb


Colección:

planets


## Ejecución del proyecto

Instalar dependencias:


npm install


Ejecutar servidor:


npm start


El servidor se ejecutará en:


http://localhost:3000


## Autor

Proyecto desarrollado por:

**Misael Gallo Tangarife**  
Estudiante de Ingeniería de Sistemas  
Universidad de Ibagué