"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import CarSelector from "@/app/components/CarSelector";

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

  const [from, setFrom] = useState<number | null>(null);
  const [to, setTo] = useState<number | null>(null);
  const [category, setCategory] = useState("");
  const [fromBody, setFromBody] = useState("");
  const [toBody, setToBody] = useState("");
  const isDisabled = !from && !to && !category;
  const groupedCars = cars.reduce((acc, car) => {
    if (!acc[car.body]) {
      acc[car.body] = [];
    }

    acc[car.body].push(car);

    return acc;
  }, {} as Record<string, Car[]>);
  const bodies = Object.keys(groupedCars);

  function handleSearch() {
    router.push(
      `/search?from=${from ?? ""}&to=${to ?? ""}&category=${category}`
    );
  }

  return (
    <div className="border p-5 rounded mb-10">
      <h2 className="text-2xl font-bold mb-5">Find Swap</h2>

      <div className="flex flex-col gap-4">

        <CarSelector
          title="From car"
          value={from}
          setValue={setFrom}
          body={fromBody}
          setBody={setFromBody}
          cars={cars}
          groupedCars={groupedCars}
        />

        <CarSelector
          title="To car"
          value={to}
          setValue={setTo}
          body={toBody}
          setBody={setToBody}
          cars={cars}
          groupedCars={groupedCars}
        />

        <div className="border rounded p-4">
          <h3 className="font-bold mb-2">Category</h3>

          <select
            className="border p-2 rounded w-full"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select category</option>
            <option value="brakes">Brakes</option>
            <option value="engine">Engine</option>
            <option value="suspension">Suspension</option>
          </select>
        </div>

        <button
          onClick={handleSearch}
          disabled={isDisabled}
          className={`p-2 rounded text-white ${
            isDisabled ? "bg-gray-400" : "bg-blue-600"
          }`}
        >
          Search
        </button>

      </div>
    </div>
  );
}