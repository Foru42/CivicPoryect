import HondaLanding from "@/app/components/HondaLanding";
import { getCars } from "@/lib/repositories/car.repository";

export default async function Home() {
  const cars = await getCars();

  return <HondaLanding cars={cars} />;
}