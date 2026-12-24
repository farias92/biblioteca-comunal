import mongoose from "mongoose";
import app from "./app.js";

const PORT = process.env.PORT ?? 3000;

await mongoose.connect(process.env.MONGO_URL);
console.log("Conectado a MongoDB");

app.listen(PORT, () =>
  console.log(`API en http://localhost:${PORT}`));