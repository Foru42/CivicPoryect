"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Car = {
  id: number;
  name: string;
  generation: string;
  body: string;
  engine: string;
};

type Props = {
  cars: Car[];
};

export default function SearchForm({ cars }: Props) {

  const router = useRouter();

  const [selectedBody, setSelectedBody] = useState("");
  const [from, setFrom] = useState<number | null>(null);
  const [to, setTo] = useState<number | null>(null);
  const [openBodyFrom, setOpenBodyFrom] = useState<string | null>(null);
  const [openBodyTo, setOpenBodyTo] = useState<string | null>(null);
  const [category, setCategory] = useState("");
  const isDisabled = !from && !to && !category;
  const groupedCars = cars.reduce((acc, car) => {
    if (!acc[car.body]) {
      acc[car.body] = [];
    }

    acc[car.body].push(car);

    return acc;
  }, {} as Record<string, Car[]>);


  function handleSearch() {
    router.push(
      `/search?from=${from ?? ""}&to=${to}&category=${category}`
    );
  }

  return (
    <div className="border p-5 rounded mb-10">

      <h2 className="text-2xl font-bold mb-5">
        Find Swap
      </h2>

      <div className="flex flex-col gap-4">

        {/* FROM */}
        <div className="border rounded p-2">
          <h3 className="font-bold mb-2">Select car</h3>

          {Object.entries(groupedCars).map(([body, cars]) => (
            <div key={body} className="mb-2">

              {/* HEADER CLICKABLE */}
              <button
                type="button"
                className="w-full text-left font-semibold p-2 bg-gray-100 rounded"
                onClick={() =>
                  setOpenBodyFrom(openBodyFrom === body ? null : body)
                }
              >
                {body} {openBodyFrom === body ? "▲" : "▼"}
              </button>

              {/* DROPDOWN CONTENT */}
              {openBodyFrom === body && (
                <div className="pl-4 mt-2 flex flex-col gap-2">
                  {cars.map((car) => (
                    <button
                      key={car.id}
                      type="button"
                      className={`text-left p-2 rounded hover:bg-gray-200 ${from === car.id ? "bg-blue-100" : ""
                        }`}
                      onClick={() => setFrom(car.id)}
                    >
                      {car.name} ({car.generation}) {car.engine}
                    </button>
                  ))}
                </div>
              )}

            </div>
          ))}
        </div>

        {/* TO */}
        <div className="border rounded p-2">
          <h3 className="font-bold mb-2">Select car To Swap</h3>

          {Object.entries(groupedCars).map(([body, cars]) => (
            <div key={body} className="mb-2">

              {/* HEADER CLICKABLE */}
              <button
                type="button"
                className="w-full text-left font-semibold p-2 bg-gray-100 rounded"
                onClick={() =>
                  setOpenBodyTo(openBodyTo === body ? null : body)
                }
              >
                {body} {openBodyTo === body ? "▲" : "▼"}
              </button>

              {/* DROPDOWN CONTENT */}
              {openBodyTo === body && (
                <div className="pl-4 mt-2 flex flex-col gap-2">
                  {cars.map((car) => (
                    <button
                      key={car.id}
                      type="button"
                      className={`text-left p-2 rounded hover:bg-gray-200 ${to === car.id ? "bg-blue-100" : ""
                        }`}
                      onClick={() => setTo(car.id)}
                    >
                      {car.name} ({car.generation}) {car.engine}
                    </button>
                  ))}
                </div>
              )}

            </div>
          ))}
        </div>

        {/* CATEGORY */}
        <select
          className="border p-2 rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select category</option>

          <option value="brakes">Brakes</option>
          <option value="engine">Engine</option>
          <option value="suspension">Suspension</option>
        </select>

        <button
          onClick={handleSearch}
          disabled={isDisabled}
          className={`p-2 rounded text-white ${isDisabled ? "bg-gray-400" : "bg-blue-600"
            }`}
        >
          Search
        </button>

      </div>
    </div>
  );
}