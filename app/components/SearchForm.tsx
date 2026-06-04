"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import CarSelector from "@/app/components/CarSelector";
import type { Car } from "@/lib/models/car.model";

type Props = { cars: Car[] };

const CATEGORIES = [
  { value: "brakes",       label: "Brakes",       icon: "⬡" },
  { value: "engine",       label: "Engine",       icon: "◈" },
  { value: "suspension",   label: "Suspension",   icon: "◎" },
  { value: "exhaust",      label: "Exhaust",      icon: "◌" },
  { value: "intake",       label: "Intake",       icon: "◇" },
  { value: "transmission", label: "Transmission", icon: "⬡" },
];

export default function SearchForm({ cars }: Props) {
  const router = useRouter();
  const [from, setFrom] = useState<number | null>(null);
  const [to, setTo] = useState<number | null>(null);
  const [category, setCategory] = useState("");
  const [fromBody, setFromBody] = useState("");
  const [toBody, setToBody] = useState("");

  const isDisabled = !from || !to || !category;

  const groupedCars = cars.reduce((acc, car) => {
    if (!acc[car.body]) acc[car.body] = [];
    acc[car.body].push(car);
    return acc;
  }, {} as Record<string, Car[]>);

  function handleSearch() {
    router.push(`/search?from=${from ?? ""}&to=${to ?? ""}&category=${category}`);
  }

  return (
    <>
      <style>{`
        .hf-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
        .hf-card {
          border: 1px solid rgba(255,255,255,0.07);
          background: rgba(255,255,255,0.025);
          padding: 24px;
          position: relative;
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%);
        }
        .hf-card::before {
          content: ''; position: absolute; top: 0; left: 0;
          width: 3px; height: 100%; background: #CC0000; opacity: 0.7;
        }
        .hf-cat-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; }
        .hf-cat-btn {
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.5); font-size: 11px; letter-spacing: 2px;
          text-transform: uppercase; padding: 16px 10px; cursor: pointer;
          font-family: inherit;
          display: flex; flex-direction: column; align-items: center; gap: 8px;
          transition: all 0.15s;
        }
        .hf-cat-btn:hover { border-color: rgba(204,0,0,0.5); background: rgba(204,0,0,0.06); color: #fff; }
        .hf-cat-btn.active { border-color: #CC0000; background: rgba(204,0,0,0.12); color: #fff; }
        .hf-cat-icon { font-size: 20px; color: #CC0000; }
        .hf-divider {
          height: 1px; margin: 20px 0;
          background: linear-gradient(to right, transparent, rgba(204,0,0,0.4) 30%, rgba(204,0,0,0.4) 70%, transparent);
        }
        .hf-footer { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
        .hf-summary { font-size: 11px; color: rgba(255,255,255,0.3); letter-spacing: 1px; flex: 1; }
        .hf-summary span { color: rgba(255,255,255,0.7); }
        .hf-section-label {
          font-size: 9px; letter-spacing: 3px; text-transform: uppercase;
          color: rgba(255,255,255,0.35); margin-bottom: 16px;
          display: flex; align-items: center; gap: 8px;
        }
        .hf-section-label::before {
          content: ''; width: 3px; height: 3px;
          background: #CC0000; border-radius: 50%; flex-shrink: 0;
        }
        .hf-submit {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 14px 40px; background: #CC0000; color: white;
          font-size: 11px; font-weight: 600; letter-spacing: 2.5px; text-transform: uppercase;
          border: none; cursor: pointer; font-family: inherit;
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
          transition: background 0.2s, transform 0.15s;
        }
        .hf-submit:hover:not(:disabled) { background: #e60000; transform: translateY(-1px); }
        .hf-submit:disabled {
          background: rgba(255,255,255,0.07); color: rgba(255,255,255,0.2);
          cursor: not-allowed; clip-path: none;
        }
        @media (max-width: 640px) {
          .hf-grid { grid-template-columns: 1fr; }
          .hf-cat-grid { grid-template-columns: repeat(2,1fr); }
        }
      `}</style>

      <div className="hf-grid">
        <div className="hf-card">
          <div className="hf-section-label">From — Coche origen</div>
          <CarSelector
            title=""
            value={from}
            setValue={setFrom}
            body={fromBody}
            setBody={setFromBody}
            cars={cars}
            groupedCars={groupedCars}
          />
        </div>
        <div className="hf-card">
          <div className="hf-section-label">To — Coche destino</div>
          <CarSelector
            title=""
            value={to}
            setValue={setTo}
            body={toBody}
            setBody={setToBody}
            cars={cars}
            groupedCars={groupedCars}
          />
        </div>
      </div>

      {/* Category */}
      <div className="hf-card" style={{ clipPath: "none", marginBottom: "20px" }}>
        <div className="hf-section-label">Categoría del swap</div>
        <div className="hf-cat-grid">
          {CATEGORIES.map(cat => (
            <button
              key={cat.value}
              type="button"
              className={`hf-cat-btn ${category === cat.value ? "active" : ""}`}
              onClick={() => setCategory(cat.value)}
            >
              <span className="hf-cat-icon">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="hf-divider" />

      <div className="hf-footer">
        <p className="hf-summary">
          {from && to && category
            ? <>Swap de <span>#{from}</span> → <span>#{to}</span> · Categoría: <span>{category}</span></>
            : "Configura el swap para continuar"
          }
        </p>
        <button
          className="hf-submit"
          onClick={handleSearch}
          disabled={isDisabled}
        >
          Find Parts →
        </button>
      </div>
    </>
  );
}