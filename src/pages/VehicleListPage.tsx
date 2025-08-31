import { useEffect, useState } from "react";
import VehicleGrid from "../components/VehicleGrid";
import { fetchVehicles } from "../api/fetch";
import { Mosaic } from "react-loading-indicators";
import type { Vehicle } from "../types/Vehicle";

const VehicleListPage = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>();
  const imageBaseUrl = import.meta.env.VITE_IMAGE_URL;

  const getVehicles = async () => {
    try {
      const response = await fetchVehicles();
      setVehicles(response.data.vehicles);
    } catch (error) {
      const errorMessage = "Error: " + error.message;
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getVehicles();
  }, []);

  if (loading) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-md w-full flex items-center justify-center h-full">
        <Mosaic color="#32cd32" size="large" text="Loading..." textColor="" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white px-4 pb-4 rounded border-gray-200 flex-1 shadow-md">
        <h1 className="text-bold text-center">Error</h1>
        <p className="text-center">{error}</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Vehicle Catalog</h1>
      <VehicleGrid vehicles={vehicles} />
    </div>
  );
};

export default VehicleListPage;
