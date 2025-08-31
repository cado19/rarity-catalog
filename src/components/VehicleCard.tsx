import { Link } from "react-router-dom";
import carimg from "../assets/car-img.png";

const VehicleCard = ({ vehicle }) => {
  const imageUrl = import.meta.env.VITE_IMAGE_URL;
  return (
    <Link
      to={`/vehicles/${vehicle.id}`}
      className="block rounded-lg shadow-md hover:shadow-xl transition"
    >
      {vehicle.url ? (
        <img
          src={`${imageUrl}/${vehicle.url}`}
          alt={vehicle.model}
          className="w-full h-48 object-cover rounded-t-lg"
        />
      ) : (
        <img
          src={carimg}
          alt={vehicle.model}
          className="w-full h-48 object-cover rounded-t-lg"
        />
      )}

      <div className="p-4">
        <h3 className="text-lg font-semibold">
          {vehicle.make} {vehicle.model}
        </h3>
        <p className="text-sm text-gray-600">{vehicle.category_name} | {vehicle.drive_train} | {vehicle.fuel}</p>
      </div>
    </Link>
  );
};

export default VehicleCard;
