"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Car = {
  id: number;
  name: string;
};

type Props = {
  cars: Car[];
};

export default function SearchForm({ cars }: Props) {

  const router = useRouter();

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [category, setCategory] = useState("");
  const isDisabled = !from && !to && !category;

  function handleSearch() {
    router.push(
      `/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&category=${encodeURIComponent(category)}`
    );
  }

  return (
    <div className="border p-5 rounded mb-10">

      <h2 className="text-2xl font-bold mb-5">
        Find Swap
      </h2>

      <div className="flex flex-col gap-4">

        {/* FROM */}
        <select
          className="border p-2 rounded"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        >
          <option value="">Select FROM car</option>

          {cars.map((car) => (
            <option key={car.id} value={car.name}>
              {car.name}
            </option>
          ))}
        </select>

        {/* TO */}
        <select
          className="border p-2 rounded"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        >
          <option value="">Select TO car</option>

          {cars.map((car) => (
            <option key={car.id} value={car.name}>
              {car.name}
            </option>
          ))}
        </select>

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