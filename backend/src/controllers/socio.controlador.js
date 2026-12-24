import { Socio } from "../models/socio.js";
import { Prestamo } from "../models/prestamo.js";

export async function listar(req, res) {
  res.json(await Socio.find().sort({ nombre: 1 }));
}

export async function obtener(req, res) {
  const socio = await Socio.findById(req.params.id);

  if (!socio) {
    return res.status(404).json({ error: "Socio no encontrado" });
  }

  res.json(socio);
}

export async function crear(req, res) {
  res.status(201).json(await Socio.create(req.body));
}

export async function actualizar(req, res) {
  const socio = await Socio.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true
  });

  if (!socio) {
    return res.status(404).json({ error: "Socio no encontrado" });
  }

  res.json(socio);
}

export async function eliminar(req, res) {
  const prestamo = await Prestamo.exists({ idSocio: req.params.id });

  if (prestamo) {
    return res.status(400).json({
      error: "No se puede eliminar un socio con préstamos asociados"
    });
  }

  const socio = await Socio.findByIdAndDelete(req.params.id);

  if (!socio) {
    return res.status(404).json({ error: "Socio no encontrado" });
  }

  res.status(204).end();
}