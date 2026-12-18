db = db.getSiblingDB("biblioteca_comunal");

db.libros.insertOne({
  id: 1,
  titulo: "El principito",
  autor: "Antoine de Saint-Exupéry",
  disponible: true
});

db.libros.insertOne({
  id: 2,
  titulo: "Cocorí",
  autor: "Joaquín Gutiérrez",
  disponible: false
});

db.libros.insertOne({
  id: 3,
  titulo: "Orgullo y prejuicio",
  autor: "Jane Austen",
  disponible: true
});

db.libros.insertOne({
  id: 4,
  titulo: "Hábitos atómicos",
  autor: "James Clear",
  disponible: true
});

db.libros.insertOne({
  id: 5,
  titulo: "La isla del tesoro",
  autor: "Robert Louis Stevenson",
  disponible: true
});

db.libros.insertOne({
  id: 6,
  titulo: "Única mirando al mar",
  autor: "Fernando Contreras Castro",
  disponible: true
});

db.libros.insertOne({
  id: 7,
  titulo: "El alquimista",
  autor: "Paulo Coelho",
  disponible: false
});

db.libros.insertOne({
  id: 8,
  titulo: "Crónica de una muerte anunciada",
  autor: "Gabriel García Márquez",
  disponible: true
});

db.socios.insertOne({
  id: 1,
  nombre: "Fabian Arias",
  telefono: "8888-1234",
  correo: "farias@gmail.com",
  activo: true,
  tipoSocio: "general"
});

db.socios.insertOne({
  id: 2,
  nombre: "Kirsten Hoppe",
  telefono: "8777-2345",
  correo: "khoppe@outlook.com",
  activo: true,
  tipoSocio: "estudiante"
});

db.socios.insertOne({
  id: 3,
  nombre: "Mario Hernandez",
  telefono: "8666-3456",
  correo: "mhernandez@gmail.com",
  activo: true,
  tipoSocio: "general"
});

db.socios.insertOne({
  id: 4,
  nombre: "Valeria Fan",
  telefono: "8555-4567",
  correo: "vfan@outlook.com",
  activo: false,
  tipoSocio: "estudiante"
});

db.socios.insertOne({
  id: 5,
  nombre: "Jose Suarez",
  telefono: "8444-5678",
  correo: "jsuarez@outlook.com",
  activo: true,
  tipoSocio: "general"
});

db.socios.insertOne({
  id: 6,
  nombre: "Jarreth Mc Carthy",
  telefono: "8333-6789",
  correo: "jmccarthy@gmail.com",
  activo: true,
  tipoSocio: "estudiante"
});

db.prestamos.insertOne({
  id: 1,
  idLibro: 7,
  idSocio: 1,
  fechaPrestamo: "2026-10-28",
  estado: "activo"
});

db.prestamos.insertOne({
  id: 2,
  idLibro: 2,
  idSocio: 2,
  fechaPrestamo: "2026-11-02",
  estado: "activo"
});

db.prestamos.insertOne({
  id: 3,
  idLibro: 1,
  idSocio: 3,
  fechaPrestamo: "2026-10-20",
  fechaDevolucion: "2026-10-25",
  estado: "devuelto"
});

db.prestamos.insertOne({
  id: 4,
  idLibro: 5,
  idSocio: 5,
  fechaPrestamo: "2026-10-27",
  fechaDevolucion: "2026-11-01",
  estado: "devuelto"
});

db.prestamos.insertOne({
  id: 5,
  idLibro: 8,
  idSocio: 6,
  fechaPrestamo: "2026-10-30",
  fechaDevolucion: "2026-11-03",
  estado: "devuelto"
});