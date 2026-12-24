export function manejarErrores(err, req, res, next) {
  if (err.name === "ValidationError") {
    return res.status(400).json({ error: err.message });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      error: "El identificador o el valor enviado no es válido"
    });
  }

  console.error(err);

  res.status(500).json({ error: "Error interno del servidor" });
}