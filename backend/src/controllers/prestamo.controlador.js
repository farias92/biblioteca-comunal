import { Prestamo } from "../models/prestamo.js";

export async function listar(req, res) {
  res.json(await Prestamo.find().sort({ fechaPrestamo: -1 }));
}

export async function estadisticas(req, res) {
  const datos = await Prestamo.aggregate([
    { $group: { _id: "$estado", cantidad: { $sum: 1 } } },
    { $sort: { _id: 1 } }
  ]);

  res.json(datos.map(d => ({
    estado: d._id,
    cantidad: d.cantidad
  })));
}