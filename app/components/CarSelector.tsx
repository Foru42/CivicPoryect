"use client";

type Car = {
  id: number;
  name: string;
  generation: string;
  body: string;
  engine: string;
};

export default function CarSelector({
  title,
  value,
  setValue,
  body,
  setBody,
  cars,
  groupedCars,
}: {
  title: string;
  value: number | null;
  setValue: (id: number | null) => void;
  body: string;
  setBody: (body: string) => void;
  cars: Car[];
  groupedCars: Record<string, Car[]>;
}) {
  const bodies = Object.keys(groupedCars);

  return (
    <div className="border rounded p-4">
      <h3 className="font-bold mb-2">{title}</h3>

      <select
        className="border p-2 rounded w-full mb-3"
        value={body}
        onChange={(e) => {
          setBody(e.target.value);
          setValue(null);
        }}
      >
        <option value="">Select body</option>
        {bodies.map((b) => (
          <option key={b} value={b}>
            {b}
          </option>
        ))}
      </select>

      {body && (
        <div className="flex flex-col gap-2">
          {groupedCars[body].map((car) => (
            <button
              key={car.id}
              type="button"
              className={`text-left p-2 rounded hover:bg-gray-200 ${
                value === car.id ? "bg-blue-100" : ""
              }`}
              onClick={() => setValue(car.id)}
            >
              {car.name} ({car.generation}) {car.engine}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}