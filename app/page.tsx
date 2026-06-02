import { pool } from "@/lib/db";
import SearchForm from "@/app/components/SearchForm";

type Car = {
  id: number;
  name: string;
  generation: string;
  body: string;
  engine: string;
};

export default async function Home() {

  const result = await pool.query(`
    SELECT * FROM cars
  `);

  const cars: Car[] = result.rows;

  return (
    <main className="p-10">

      <h1 className="text-3xl font-bold mb-5">
        Honda Civic Database
      </h1>

      <SearchForm cars={cars} />

    </main>
  );
}