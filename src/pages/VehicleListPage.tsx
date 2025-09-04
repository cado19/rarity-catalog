import { useEffect, useState } from "react";
import VehicleGrid from "../components/VehicleGrid";
import { fetchVehicles } from "../api/fetch";
import { Mosaic } from "react-loading-indicators";
import type { Vehicle } from "../types/Vehicle";

const VehicleListPage = () => {
  const [filters, setFilters] = useState({
    make: "",
    model: "",
    category_name: "",
    drive_train: "",
  });
  const [currentPage, setCurrentPage] = useState(1);

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>();
  const imageBaseUrl = import.meta.env.VITE_IMAGE_URL;

  // Filter vehicles based on selection
  const filteredVehicles = vehicles.filter(
    (v) =>
      (!filters.make || v.make === filters.make) &&
      (!filters.model || v.model === filters.model) &&
      (!filters.category_name || v.category_name === filters.category_name) &&
      (!filters.drive_train || v.drive_train === filters.drive_train)
  );

  const makes = [...new Set(vehicles.map((v) => v.make))];
  const models = [...new Set(vehicles.map((v) => v.model))];
  const categories = [...new Set(vehicles.map((v) => v.category_name))];
  const driveTrains = [...new Set(vehicles.map((v) => v.drive_train))];

  // Pagination block
  const itemsPerPage = 12; // items per page for pagination

  const totalPages = Math.ceil(filteredVehicles.length / itemsPerPage);
  const paginatedVehicles = filteredVehicles.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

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
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <select
          value={filters.make}
          onChange={(e) => setFilters({ ...filters, make: e.target.value })}
          className="border px-3 py-2 rounded"
        >
          <option value="">All Makes</option>
          {makes.map((make) => (
            <option key={make} value={make}>
              {make}
            </option>
          ))}
        </select>

        <select
          value={filters.model}
          onChange={(e) => setFilters({ ...filters, model: e.target.value })}
          className="border px-3 py-2 rounded"
        >
          <option value="">All Models</option>
          {models.map((model) => (
            <option key={model} value={model}>
              {model}
            </option>
          ))}
        </select>

        <select
          value={filters.category_name}
          onChange={(e) => setFilters({ ...filters, category_name: e.target.value })}
          className="border px-3 py-2 rounded"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={filters.drive_train}
          onChange={(e) =>
            setFilters({ ...filters, drive_train: e.target.value })
          }
          className="border px-3 py-2 rounded"
        >
          <option value="">All Drive Trains</option>
          {driveTrains.map((dt) => (
            <option key={dt} value={dt}>
              {dt}
            </option>
          ))}
        </select>
      </div>
      <VehicleGrid vehicles={paginatedVehicles} />
    </div>
  );
};

export default VehicleListPage;
