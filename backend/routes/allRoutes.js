import { Router } from "express";
import {
  getAllInventory,
  getInventoryById,
  getInventoryFiltered,
} from "../src/controllers/inventory.controller.js";

const router = Router();

router.get("/joyas", getAllInventory);
router.get("/joyas/filtros", getInventoryFiltered);
router.get("/joyas/:id", getInventoryById);
export default router;
