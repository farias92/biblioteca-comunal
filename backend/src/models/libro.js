import { Schema, model } from "mongoose";

const libroSchema = new Schema({
  titulo: { type: String, required: [true, "El título es obligatorio"], trim: true },
  autor: { type: String, required: [true, "El autor es obligatorio"], trim: true },
  disponible: { type: Boolean, default: true }
}, {
  timestamps: true,
  toJSON: { virtuals: true, versionKey: false }
});

export const Libro = model("Libro", libroSchema, "libros");