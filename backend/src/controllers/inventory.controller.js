import e from "express";
import HATEOAS from "../helpers/hateoas.js";
import {
  getAllInventoryModel,
  getInventoryByIdModel,
  getInventoryFilteredModel,
} from "../models/inventoryModels.js";

//
//Get all inventory items
export const getAllInventory = async (req, res) => {
  try {
    const { order_by, limit, page } = req.query;
    const inventory = await getAllInventoryModel({ order_by, limit, page });
    const inventoryHATEOAS = await HATEOAS("joyas", inventory);
    res.status(200).json(inventoryHATEOAS);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error al procesar la solicitud" });
  }
};

//Get inventory item by ID
export const getInventoryById = async (req, res) => {
  const { id } = req.params;
  const idNum = Number(id);
  try {
    if (!id || isNaN(idNum)) {
      return res.status(400).json({ message: "ID es requerido" });
    }
    const inventoryItem = await getInventoryByIdModel(id);
    res
      .status(!inventoryItem ? 404 : 200)
      .json(!inventoryItem ? { error: "Item no encontrado" } : inventoryItem);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error al procesar la solicitud" });
  }
};

//GET inventory filtered
export const getInventoryFiltered = async (req, res) => {
  const filters = req.query;
  try {
    const filteredInventory = await getInventoryFilteredModel(filters);
    res.status(200).json({ filteredInventory });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error al procesar la solicitud" });
  }
};
