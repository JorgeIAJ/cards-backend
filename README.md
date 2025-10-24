# 🃏 Cards Backend API

Una API RESTful para gestión de cartas coleccionables construida con NestJS y SQLite.

## 🚀 Características

- **Gestión de Cartas**: Crear, listar y ver detalles de cartas
- **Tipos de Cartas**: Oro, Plata, Bronce con diferentes rarezas
- **Ciudades**: Cartas asociadas a ciudades alrededor del mundo
- **Base de Datos**: SQLite con TypeORM
- **API RESTful**: Endpoints bien estructurados

## 🛠️ Tecnologías

- [NestJS](https://nestjs.com/)
- [TypeORM](https://typeorm.io/)
- [SQLite](https://www.sqlite.org/)
- [TypeScript](https://www.typescriptlang.org/)

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/JorgeIAJ/cards-backend.git

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run start:dev


📋 API Endpoints
Método	Endpoint	Descripción
GET	/	Estado del API
GET	/cards	Todas las cartas
GET	/cards/:id	Carta específica
POST	/cards	Crear nueva carta
POST	/cards/seed	Crear datos de ejemplo


🗃️ Estructura del Proyecto

src/
├── cards/
│   ├── entities/
│   │   ├── card.entity.ts
│   │   ├── card-type.entity.ts
│   │   └── city.entity.ts
│   ├── cards.controller.ts
│   ├── cards.service.ts
│   └── cards.module.ts
├── app.module.ts
└── main.ts


👨‍💻 Desarrollo

# Modo desarrollo
npm run start:dev

# Compilar
npm run build

# Producción
npm run start:prod


🌟 Ejemplo de Uso

# Crear datos de ejemplo
curl -X POST http://localhost:3000/cards/seed

# Listar todas las cartas
curl http://localhost:3000/cards

# Ver una carta específica
curl http://localhost:3000/cards/1
```
