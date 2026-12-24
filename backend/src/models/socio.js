import { Schema, model } from "mongoose";

const socioSchema = new Schema({
  nombre: { type: String, required: [true, "El nombre es obligatorio"], trim: true },
  telefono: {
    type: String,
    required: [true, "El teléfono es obligatorio"],
    trim: true,
    minlength: [8, "El teléfono debe tener al menos 8 caracteres"],
    maxlength: [9, "El teléfono admite un máximo de 9 caracteres"]
  },
  correo: { type: String, required: [true, "El correo es obligatorio"], trim: true },
  activo: { type: Boolean, default: true },
  tipoSocio: {
    type: String,
    required: [true, "El tipo de socio es obligatorio"],
    enum: {
      values: ["general", "estudiante"],
      message: "El tipo de socio no es válido"
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true, versionKey: false }
});

export const Socio = model("Socio", socioSchema, "socios");