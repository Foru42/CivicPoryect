import { pool } from "@/lib/db";

export default async function UpgradePage({ params }) {

  const { slug } = await params;

  const result = await pool.query(`
    SELECT
      swaps.title,
      swaps.description,
      parts.name AS part_name,
      parts.oem
    FROM swaps

    JOIN swap_parts
      ON swaps.id = swap_parts.swap_id

    JOIN parts
      ON parts.id = swap_parts.part_id

    WHERE swaps.slug = $1
  `, [slug]);

  const rows = result.rows;

  if (rows.length === 0) {
    return <p>Upgrade not found</p>;
  }

  const upgrade = {
    title: rows[0].title,
    description: rows[0].description,
    parts: rows
  };

  return (
    <main className="p-10">

      <h1 className="text-3xl font-bold mb-5">
        {upgrade.title}
      </h1>

      <p>{upgrade.description}</p>

      <h2 className="font-bold mt-5">
        Parts
      </h2>

      <ul className="list-disc ml-5 mt-2">
        {upgrade.parts.map((part, i) => (
          <li key={i}>
            {part.part_name}
            {" "}
            ({part.oem})
          </li>
        ))}
      </ul>

    </main>
  );
}