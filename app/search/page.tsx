import { pool } from "@/lib/db";

type Props = {
    searchParams: {
        from?: string;
        to?: string;
        category?: string;
    };
};

export default async function SearchPage({ searchParams }: Props) {

    const { from, to, category } = await searchParams;

    const result = await pool.query(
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
            from ? Number(from) : null,
            to ? Number(to) : null,
            category || null
        ]
    );

    type Swaps = {
        id: number;
        title: string;
        slug: string;
        category: string;
        description: string;
        from_car: string;
        to_car: string;
    };


    const swaps: Swaps[] = result.rows;

    return (
        <main className="p-10">

            <h1 className="text-3xl font-bold mb-5">
                Swap Results
            </h1>

            {/* filtros */}
            <div className="border p-4 rounded mb-6">
                <p><strong>FROM:</strong> {from || "Any"}</p>
                <p><strong>TO:</strong> {to || "Any"}</p>
                <p><strong>CATEGORY:</strong> {category || "Any"}</p>
            </div>

            {/* resultados */}
            {swaps.length === 0 ? (
                <p>No swaps found</p>
            ) : (
                swaps.map((swap) => (
                    <div key={swap.id} className="border p-4 rounded mb-4">
                        <div className="border p-4 rounded mb-4">

                            <h2 className="text-xl font-bold">
                                {swap.title}
                            </h2>

                            <p className="text-sm text-gray-600">
                                {swap.from_car} → {swap.to_car}
                            </p>

                            <p className="mt-2">
                                {swap.description}
                            </p>

                            <span className="inline-block mt-2 px-2 py-1 bg-gray-200 rounded">
                                {swap.category}
                            </span>

                        </div>

                    </div>
                ))
            )}

        </main>
    );
}