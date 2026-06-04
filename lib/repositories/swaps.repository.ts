// lib/queries/swaps.ts

import { pool } from "@/lib/db";

export async function getSwaps(filters: {from?: number;to?: number;category?: string;}) {
  return pool.query(
    `
    SELECT
      swaps.id,
      swaps.title,
      swaps.slug,
      swaps.category,
      swaps.description,
      c1.name AS from_car,
      c2.name AS to_car
    FROM swaps
    JOIN cars c1 ON swaps.from_car_id = c1.id
    JOIN cars c2 ON swaps.to_car_id = c2.id
    WHERE
      ($1::int IS NULL OR swaps.from_car_id = $1)
      AND ($2::int IS NULL OR swaps.to_car_id = $2)
      AND ($3::text IS NULL OR swaps.category = $3)
    ORDER BY swaps.id DESC
    `,
    [
      filters.from ?? null,
      filters.to ?? null,
      filters.category ?? null
    ]
  );
}