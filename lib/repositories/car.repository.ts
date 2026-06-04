import { pool } from "@/lib/db";
import { Car } from "../models/car.model";

export async function getCars(): Promise<Car[]> {
  const result = await pool.query("SELECT * FROM cars");
  return result.rows;
}