# Modelo de datos - Biblioteca Comunal

## Colección libros

En esta colección se guardan los datos de cada libro y se lleva el control de su disponibilidad.

```javascript
{
  _id: ObjectId("6b2cb986e1eaca8774a09498"),
  titulo: "El principito",
  autor: "Antoine de Saint-Exupéry",
  disponible: true,
  createdAt: ISODate("2026-12-24T06:19:50.756Z"),
  updatedAt: ISODate("2026-12-24T06:19:50.756Z")
}
```

## Colección socios

En esta colección se guardan los datos de los socios de la biblioteca, su tipo de socio y si se encuentran activos o no.

```javascript
{
  _id: ObjectId("6b2cb986e1eaca8774a094a4"),
  nombre: "Mario Hernandez",
  telefono: "8666-3456",
  correo: "mhernandez@gmail.com",
  activo: true,
  tipoSocio: "general",
  createdAt: ISODate("2026-12-24T06:19:50.756Z"),
  updatedAt: ISODate("2026-12-24T06:19:50.756Z")
}
```

## Colección prestamos

En esta colección se lleva el control de los préstamos de libros, registrando el socio que realizó el préstamo y las fechas correspondientes.

```javascript
{
  _id: ObjectId("6b2cb986e1eaca8774a094ae"),
  idLibro: ObjectId("6b2cb986e1eaca8774a09498"),
  idSocio: ObjectId("6b2cb986e1eaca8774a094a4"),
  fechaPrestamo: "2026-10-20",
  fechaDevolucion: "2026-10-25",
  estado: "devuelto",
  createdAt: ISODate("2026-12-24T06:19:50.756Z"),
  updatedAt: ISODate("2026-12-24T06:19:50.756Z")
}
```

## Identificadores y fechas

MongoDB genera automáticamente el campo `_id` de tipo `ObjectId` para identificar cada documento.

Los campos `createdAt` y `updatedAt` permiten llevar el control de la fecha de creación y de la última actualización de cada registro.

Los identificadores y las fechas de los ejemplos pueden cambiar al ejecutar nuevamente el script semilla.

## Relaciones entre colecciones

### Libros y préstamos (1:N)

Se utiliza `idLibro` como referencia al `_id` del libro mediante ObjectId, ya que un mismo libro se puede prestar varias veces sin tener que registrar nuevamente sus datos.

### Socios y préstamos (1:N)

Se utiliza `idSocio` como referencia al `_id` del socio mediante ObjectId, ya que un socio puede solicitar varios préstamos y no es necesario volver a registrar su información en cada uno.
