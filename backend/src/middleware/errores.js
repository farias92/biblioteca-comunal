export function manejarErrores(err, req, res, next) {
  if (err.name === "ValidationError") {
    const mensajes = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ error: mensajes.join(", ") });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
     error: "El identificador o el valor enviado no es válido"
    });
  }
  console.error(err);

  res.status(500).json({ error: "Error interno del servidor" });
}