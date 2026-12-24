import { Router } from "express";
import * as c from "../controllers/prestamo.controlador.js";

const router = Router();

router.get("/", c.listar);
router.get("/estadisticas", c.estadisticas);

export default router;