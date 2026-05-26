import upgrades from "../data/upgrades.json";
import Link from "next/link";

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-5">
        Honda Civic Database
      </h1>

   {upgrades.map((upgrade) => (
  <div key={upgrade.id} className="border p-4 rounded mb-4">
    
    <Link href={`/upgrade/${upgrade.car}`}>
      <h2 className="text-xl font-bold text-blue-600 cursor-pointer">
        {upgrade.car}
      </h2>
    </Link>

    <p>{upgrade.upgrade}</p>

  </div>
))}
    </main>
  );
}