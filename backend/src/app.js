import express from "express";
import cors from "cors";
import libroRouter from "./routes/libro.rutas.js";
import { manejarErrores } from "./middleware/errores.js";

const app = express();

app.use(cors({ origin: "http://localhost:4200" }));
app.use(express.json());
app.use("/api/libros", libroRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

app.use(manejarErrores);

export default app;