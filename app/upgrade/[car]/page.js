// app/upgrade/[car]/page.js

import upgrades from "../../../data/upgrades.json";

export default async function UpgradePage({ params }) {
  const { car: carName } = await params;

  const filtered = upgrades.filter(
    (u) => u.car.toLowerCase() === carName.toLowerCase()
  );

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-5">
        Upgrade page: {carName}
      </h1>

      {filtered.length === 0 ? (
        <p>No upgrades found for this car</p>
      ) : (
        filtered.map((upgrade) => (
          <div key={upgrade.id} className="border p-4 rounded mb-4">
            <h2 className="text-xl font-bold">{upgrade.upgrade}</h2>
            <ul className="list-disc ml-5 mt-2">
              {upgrade.parts.map((part, i) => (
                <li key={i}>{part}</li>
              ))}
            </ul>
          </div>
        ))
      )}
    </main>
  );
}