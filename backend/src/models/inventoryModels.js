import format from "pg-format";
import pool from "../../db/config.js";
import { text } from "express";

//Get all inventory items from the database
export const getAllInventoryModel = async ({
  order_by = "id_ASC",
  limit = 10,
  page = 1,
}) => {
  const [attribute, direction] = order_by.split("_");
  const offset = (page - 1) * limit;
  const SQLquery = format(
    "SELECT * FROM inventario ORDER BY %s %s LIMIT %s OFFSET %s",
    attribute,
    direction,
    limit,
    offset
  );
  //En la siguiente linea hago destructuring para obtener solo rows (response.rows)
  const { rows } = await pool.query(SQLquery);
  return rows;
};

//Get inventory item by ID
export const getInventoryByIdModel = async (id) => {
  const SQLquery = {
    text: "SELECT * FROM inventario WHERE id = $1",
    values: [Number(id)],
  };
  const { rows } = await pool.query(SQLquery);
  return rows[0];
};

//GET inventory filtered
export const getInventoryFilteredModel = async ({
  precio_max,
  precio_min,
  categoria,
  metal,
}) => {
  const filtered = [];
  const values = [];
  // if (precio_max) {
  //   filtered.push(`precio <= ${Number(precio_max)}`);
  // }
  // if (precio_min) {
  //   filtered.push(`precio >= ${Number(precio_min)}`);
  // }

  // if (categoria) {
  //   filtered.push(`categoria = '${categoria}'`);
  // }
  // if (metal) {
  //   filtered.push(`metal = '${metal}'`);
  // }
  if (precio_max) {
    filtered.push(`precio <= $${values.length + 1}`);
    values.push(Number(precio_max));
  }
  if (precio_min) {
    filtered.push(`precio >= $${values.length + 1}`);
    values.push(Number(precio_min));
  }
  if (categoria) {
    filtered.push(`categoria = $${values.length + 1}`);
    values.push(categoria);
  }
  if (metal) {
    filtered.push(`metal = $${values.length + 1}`);
    values.push(metal);
  }
  let SQLquery = "SELECT * FROM inventario";

  if (filtered.length > 0) {
    SQLquery += ` WHERE ${filtered.join(" AND ")}`;
  }
  const { rows } = await pool.query(SQLquery, values);
  return rows;
};
