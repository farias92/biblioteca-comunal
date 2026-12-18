# Sistema de Gestión de Biblioteca Comunal

## Descripción del proyecto

El proyecto consiste en desarrollar un sistema web para una biblioteca comunal, que permita administrar los libros, socios y préstamos, así como controlar la disponibilidad de los libros y sus devoluciones.

**Estudiante:** Fabián Arias Valverde

## Herramientas utilizadas

- TypeScript
- Angular
- Node.js
- JSON Server
- MongoDB

## Ejecución del proyecto

### Prototipo TypeScript

Ingresar a la carpeta `prototipo-ts` y ejecutar:

```bash
npm install
npm run build
npm start
```

### Proyecto Angular

Ingresar a la carpeta `frontend` y ejecutar:

```bash
npm install
```

Iniciar JSON Server para acceder a los datos del archivo `db.json`:

```bash
npx json-server --watch db.json --port 3000 --delay 800
```

Desde otra terminal, ingresar a la carpeta `frontend` y ejecutar:

```bash
npm start
```

El proyecto Angular se puede visualizar desde http://localhost:4200.

### MongoDB

Con MongoDB en ejecución, ingresar a la carpeta principal del proyecto y ejecutar:

```bash
mongosh "mongodb://127.0.0.1:27017" --file "./datos/semilla.js"
```

El archivo se debe ejecutar una sola vez en una base de datos vacía para no duplicar los registros.

## Avance 1

En este primer avance se desarrollaron los modelos y las reglas de negocio en TypeScript, los bocetos de las pantallas principales y la estructura inicial de Angular.

## Avance 2

En este segundo avance se desarrollaron las páginas de libros, socios y préstamos, así como la navegación entre ellas. Se implementaron las funciones de registro, consulta, edición y eliminación de libros utilizando JSON Server. También se realizó el modelo de datos y se cargaron los registros de las tres colecciones en MongoDB.
