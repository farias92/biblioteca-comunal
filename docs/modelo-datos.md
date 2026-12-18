# Modelo de datos - Biblioteca Comunal

## Colección libros

En esta colección se guardan los datos de cada libro y se lleva el control de su disponibilidad.

```json
{
  "id": 1,
  "titulo": "El principito",
  "autor": "Antoine de Saint-Exupéry",
  "disponible": true
}
```

## Colección socios

En esta colección se guardan los datos de los socios de la biblioteca, su tipo de socio y si se encuentran activos o no.

```json
{
  "id": 3,
  "nombre": "Mario Hernandez",
  "telefono": "8666-3456",
  "correo": "mhernandez@gmail.com",
  "activo": true,
  "tipoSocio": "general"
}
```

## Colección prestamos

En esta colección se lleva el control de los préstamos de libros, registrando el socio que realizó el préstamo y las fechas correspondientes.

```json
{
  "id": 3,
  "idLibro": 1,
  "idSocio": 3,
  "fechaPrestamo": "2026-10-20",
  "fechaDevolucion": "2026-10-25",
  "estado": "devuelto"
}
```

## Relaciones entre colecciones

### Libros y préstamos (1:N)

Se utiliza `idLibro` como referencia, ya que un mismo libro se puede prestar varias veces sin tener que registrar nuevamente sus datos.

### Socios y préstamos (1:N)

Se utiliza `idSocio` como referencia, ya que un socio puede solicitar varios préstamos y no es necesario volver a registrar su información en cada uno.
