import { getMeasurements } from "@/lib/api";
import Dashboard from "@/components/Dashboard";

export default async function Home() {
  const measurements = await getMeasurements();

  return <Dashboard initialMeasurements={measurements} />;
}
