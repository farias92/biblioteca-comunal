import { Libro } from "../models/libro.js";
import { Prestamo } from "../models/prestamo.js";

export async function listar(req, res) {
  const filtro = {};

  if (req.query.disponible !== undefined) {
    filtro.disponible = req.query.disponible;
  }

  res.json(await Libro.find(filtro).sort({ titulo: 1 }));
}

export async function obtener(req, res) {
  const libro = await Libro.findById(req.params.id);

  if (!libro) {
    return res.status(404).json({ error: "Libro no encontrado" });
  }

  res.json(libro);
}

export async function crear(req, res) {
  res.status(201).json(await Libro.create(req.body));
}

export async function actualizar(req, res) {
  const libro = await Libro.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true
  });

  if (!libro) {
    return res.status(404).json({ error: "Libro no encontrado" });
  }

  res.json(libro);
}

export async function eliminar(req, res) {
  const prestamo = await Prestamo.exists({ idLibro: req.params.id });

  if (prestamo) {
    return res.status(400).json({
      error: "No se puede eliminar un libro con préstamos asociados"
    });
  }

  const libro = await Libro.findByIdAndDelete(req.params.id);

  if (!libro) {
    return res.status(404).json({ error: "Libro no encontrado" });
  }

  res.status(204).end();
}