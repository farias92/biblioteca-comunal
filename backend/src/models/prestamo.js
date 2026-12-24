import { Schema, model } from "mongoose";

const prestamoSchema = new Schema({
  idLibro: {
    type: Schema.Types.ObjectId,
    ref: "Libro",
    required: [true, "El libro es obligatorio"]
  },
  idSocio: {
    type: Schema.Types.ObjectId,
    ref: "Socio",
    required: [true, "El socio es obligatorio"]
  },
  fechaPrestamo: { type: String, required: [true, "La fecha de préstamo es obligatoria"] },
  fechaDevolucion: { type: String },
  estado: {
    type: String,
    required: [true, "El estado es obligatorio"],
    enum: {
      values: ["activo", "devuelto"],
      message: "El estado del préstamo no es válido"
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true, versionKey: false }
});

export const Prestamo = model("Prestamo", prestamoSchema, "prestamos");