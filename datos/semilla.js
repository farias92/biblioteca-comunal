db = db.getSiblingDB("biblioteca_comunal");

db.prestamos.deleteMany({});
db.libros.deleteMany({});
db.socios.deleteMany({});

const ahora = new Date();

const libros = [
  {
    titulo: "El principito",
    autor: "Antoine de Saint-Exupéry",
    disponible: true
  },
  {
    titulo: "Cocorí",
    autor: "Joaquín Gutiérrez",
    disponible: false
  },
  {
    titulo: "Orgullo y prejuicio",
    autor: "Jane Austen",
    disponible: true
  },
  {
    titulo: "Hábitos atómicos",
    autor: "James Clear",
    disponible: true
  },
  {
    titulo: "La isla del tesoro",
    autor: "Robert Louis Stevenson",
    disponible: true
  },
  {
    titulo: "Única mirando al mar",
    autor: "Fernando Contreras Castro",
    disponible: true
  },
  {
    titulo: "El alquimista",
    autor: "Paulo Coelho",
    disponible: false
  },
  {
    titulo: "Crónica de una muerte anunciada",
    autor: "Gabriel García Márquez",
    disponible: true
  },
  {
    titulo: "Don Quijote de la Mancha",
    autor: "Miguel de Cervantes",
    disponible: true
  },
  {
    titulo: "La odisea",
    autor: "Homero",
    disponible: true
  }
].map(libro => ({
  ...libro,
  createdAt: ahora,
  updatedAt: ahora
}));

const idsLibros = Object.values(db.libros.insertMany(libros).insertedIds);

const idLibro = (titulo) => idsLibros[libros.findIndex(libro => libro.titulo === titulo)];

const socios = [
  {
    nombre: "Fabian Arias",
    telefono: "8888-1234",
    correo: "farias@gmail.com",
    activo: true,
    tipoSocio: "general"
  },
  {
    nombre: "Kirsten Hoppe",
    telefono: "8777-2345",
    correo: "khoppe@outlook.com",
    activo: true,
    tipoSocio: "estudiante"
  },
  {
    nombre: "Mario Hernandez",
    telefono: "8666-3456",
    correo: "mhernandez@gmail.com",
    activo: true,
    tipoSocio: "general"
  },
  {
    nombre: "Valeria Fan",
    telefono: "8555-4567",
    correo: "vfan@outlook.com",
    activo: false,
    tipoSocio: "estudiante"
  },
  {
    nombre: "Jose Suarez",
    telefono: "8444-5678",
    correo: "jsuarez@outlook.com",
    activo: true,
    tipoSocio: "general"
  },
  {
    nombre: "Jarreth Mc Carthy",
    telefono: "8333-6789",
    correo: "jmccarthy@gmail.com",
    activo: true,
    tipoSocio: "estudiante"
  },
  {
    nombre: "Cristian Jimenez",
    telefono: "8222-7890",
    correo: "cjimenez@gmail.com",
    activo: true,
    tipoSocio: "general"
  },
  {
    nombre: "Carlos Obando",
    telefono: "8111-8901",
    correo: "cobando@outlook.com",
    activo: true,
    tipoSocio: "estudiante"
  },
  {
    nombre: "Ana Valverde",
    telefono: "8500-9012",
    correo: "avalverde@gmail.com",
    activo: true,
    tipoSocio: "general"
  },
  {
    nombre: "Alexis Arias",
    telefono: "8999-0123",
    correo: "aarias@outlook.com",
    activo: false,
    tipoSocio: "estudiante"
  }
].map(socio => ({
  ...socio,
  createdAt: ahora,
  updatedAt: ahora
}));

const idsSocios = Object.values(db.socios.insertMany(socios).insertedIds);

const idSocio = (nombre) => idsSocios[socios.findIndex(socio => socio.nombre === nombre)];

db.prestamos.insertMany([
  {
    idLibro: idLibro("El alquimista"),
    idSocio: idSocio("Fabian Arias"),
    fechaPrestamo: "2026-10-28",
    estado: "activo"
  },
  {
    idLibro: idLibro("Cocorí"),
    idSocio: idSocio("Kirsten Hoppe"),
    fechaPrestamo: "2026-11-02",
    estado: "activo"
  },
  {
    idLibro: idLibro("El principito"),
    idSocio: idSocio("Mario Hernandez"),
    fechaPrestamo: "2026-10-20",
    fechaDevolucion: "2026-10-25",
    estado: "devuelto"
  },
  {
    idLibro: idLibro("La isla del tesoro"),
    idSocio: idSocio("Jose Suarez"),
    fechaPrestamo: "2026-10-27",
    fechaDevolucion: "2026-11-01",
    estado: "devuelto"
  },
  {
    idLibro: idLibro("Crónica de una muerte anunciada"),
    idSocio: idSocio("Jarreth Mc Carthy"),
    fechaPrestamo: "2026-10-30",
    fechaDevolucion: "2026-11-03",
    estado: "devuelto"
  },
  {
    idLibro: idLibro("Don Quijote de la Mancha"),
    idSocio: idSocio("Cristian Jimenez"),
    fechaPrestamo: "2026-11-04",
    fechaDevolucion: "2026-11-12",
    estado: "devuelto"
  },
  {
    idLibro: idLibro("La odisea"),
    idSocio: idSocio("Carlos Obando"),
    fechaPrestamo: "2026-11-10",
    fechaDevolucion: "2026-11-16",
    estado: "devuelto"
  },
  {
    idLibro: idLibro("Hábitos atómicos"),
    idSocio: idSocio("Ana Valverde"),
    fechaPrestamo: "2026-11-14",
    fechaDevolucion: "2026-11-21",
    estado: "devuelto"
  },
  {
    idLibro: idLibro("Única mirando al mar"),
    idSocio: idSocio("Mario Hernandez"),
    fechaPrestamo: "2026-11-18",
    fechaDevolucion: "2026-11-25",
    estado: "devuelto"
  },
  {
    idLibro: idLibro("Orgullo y prejuicio"),
    idSocio: idSocio("Fabian Arias"),
    fechaPrestamo: "2026-11-25",
    fechaDevolucion: "2026-12-02",
    estado: "devuelto"
  }
].map(prestamo => ({
  ...prestamo,
  createdAt: ahora,
  updatedAt: ahora
})));

print(`Datos cargados: ${db.libros.countDocuments()} libros, ${db.socios.countDocuments()} socios y ${db.prestamos.countDocuments()} préstamos`);