import VehicleCard from "./VehicleCard";

const VehicleGrid = ({ vehicles }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    {vehicles.map(vehicle => (
      <VehicleCard key={vehicle.id} vehicle={vehicle} />
    ))}
  </div>
);

export default VehicleGrid;