"use client";

import type { Car } from "@/lib/models/car.model";

export default function CarSelector({ title, value, setValue, body, setBody, cars, groupedCars }: {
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
    <div>
      <style>{`
        .cs-select {
          width: 100%; background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff; font-size: 13px; padding: 10px 14px;
          appearance: none; font-family: inherit;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23CC0000' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
          background-repeat: no-repeat; background-position: right 12px center;
          cursor: pointer; margin-bottom: 12px; transition: border-color 0.2s;
        }
        .cs-select:focus { outline: none; border-color: #CC0000; }
        .cs-select option { background: #1a1a1a; color: #fff; }
        .cs-list { display: flex; flex-direction: column; gap: 6px; max-height: 200px; overflow-y: auto; }
        .cs-list::-webkit-scrollbar { width: 3px; }
        .cs-list::-webkit-scrollbar-thumb { background: #CC0000; }
        .cs-item {
          text-align: left; background: transparent;
          border: 1px solid rgba(255,255,255,0.06);
          color: rgba(255,255,255,0.55); font-size: 12px;
          padding: 9px 14px; cursor: pointer; font-family: inherit;
          display: flex; align-items: center; justify-content: space-between;
          transition: all 0.15s;
        }
        .cs-item:hover { border-color: rgba(204,0,0,0.5); background: rgba(204,0,0,0.06); color: #fff; }
        .cs-item.active { border-color: #CC0000; background: rgba(204,0,0,0.12); color: #fff; }
        .cs-engine { color: rgba(204,0,0,0.7); font-size: 11px; }
        .cs-gen { color: rgba(255,255,255,0.28); font-size: 11px; margin-left: 6px; }
      `}</style>

      <select
        className="cs-select"
        value={body}
        onChange={(e) => { setBody(e.target.value); setValue(null); }}
      >
        <option value="">Seleccionar modelo</option>
        {bodies.map(b => <option key={b} value={b}>{b}</option>)}
      </select>

      {body && (
        <div className="cs-list">
          {groupedCars[body].map(car => (
            <button
              key={car.id}
              type="button"
              className={`cs-item ${value === car.id ? "active" : ""}`}
              onClick={() => setValue(car.id)}
            >
              <span>
                {car.name}
                <span className="cs-gen">{car.generation}</span>
              </span>
              <span className="cs-engine">{car.engine}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}