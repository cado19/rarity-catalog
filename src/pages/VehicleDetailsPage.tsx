import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Mosaic } from "react-loading-indicators";
import { TiTick } from "react-icons/ti";
import { IoMdClose } from "react-icons/io";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // default styles

import type { Vehicle } from "../types/Vehicle";
import {
  fetchVehicle,
  fetchVehicleExtras,
  fetchVehicleImages,
} from "../api/fetch";
import carimg from "../assets/car-img.png";

const VehicleDetailPage = () => {
  const imageUrl = import.meta.env.VITE_IMAGE_URL;
  const { id } = useParams();
  const numericId = Number(id);
  const [vehicle, setVehicle] = useState<Vehicle>();
  const [extras, setExtras] = useState<Vehicle[]>([]);
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>();

  const getVehicle = async () => {
    try {
      const response = await fetchVehicle(numericId);
      setVehicle(response.data);
      console.log(response.data);
    } catch (error) {
      const errorMessage =
        "Error: " + (error instanceof Error ? error.message : String(error));
      setError(errorMessage);
    }
  };

  const getVehicleImages = async () => {
    try {
      const response = await fetchVehicleImages(numericId);
      const rawImages = response.data.data;
      const fullUrls = rawImages.map(
        (img: { url: string }) => `${imageUrl}/${img.url}`
      );
      setImages(fullUrls);
      // console.log(rawImages)
    } catch (error) {
      const errorMessage =
        "Error: " + (error instanceof Error ? error.message : String(error));
      setError(errorMessage);
    }
  };

  const getVehicleExtras = async () => {
    try {
      const response = await fetchVehicleExtras(numericId);
      setExtras(response.data.extras);
      console.log(response);
    } catch (error) {
      const errorMessage =
        "Error: " + (error instanceof Error ? error.message : String(error));
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getVehicle();
    getVehicleImages();
    getVehicleExtras();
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
      {vehicle && (
        <>
          <h2 className="text-2xl font-bold mb-3">
            {vehicle.make} {vehicle.model}
          </h2>
          {images.length > 0 ? (
            <Carousel
              showThumbs={false}
              infiniteLoop
              useKeyboardArrows
              autoPlay
              className="rounded-lg overflow-hidden"
            >
              {images.map((url, index) => (
                <div key={index}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    <img
                      src={url}
                      alt={`Vehicle image ${index + 1}`}
                      className="object-cover h-64 w-full cursor-pointer"
                    />
                  </a>
                </div>
              ))}
            </Carousel>
          ) : (
            <img
              src={carimg}
              className="w-full h-64 object-cover rounded-lg mb-4"
            />
          )}
          {/* <h2 className="text-2xl font-bold">
            {vehicle.make} {vehicle.model}
          </h2>
          <p className="text-gray-700 mt-2">
            Number Plate: {vehicle.number_plate}
          </p> */}
          {/* Add more details here */}

          <div className="mt-6 bg-white rounded-lg shadow-md p-4">
            <h3 className="text-xl font-semibold mb-4">Specifications</h3>
            <div className="grid grid-cols-2 gap-4 text-gray-700">
              <div>
                <span className="font-medium">Drivetrain:</span>{" "}
                {vehicle.drive_train}
              </div>
              <div>
                <span className="font-medium">Fuel Type:</span> {vehicle.fuel}
              </div>
              <div>
                <span className="font-medium">Transmission:</span>{" "}
                {vehicle.transmission}
              </div>
              {vehicle.category_name && (
                <div>
                  <span className="font-medium">Body Type:</span>{" "}
                  {vehicle.category_name}
                </div>
              )}
              {vehicle.colour && (
                <div>
                  <span className="font-medium">Color:</span> {vehicle.colour}
                </div>
              )}
            </div>
          </div>
          <div className="mt-6 bg-white rounded-lg shadow-md p-4">
            <h3 className="text-xl font-semibold mb-4">Extras</h3>
            <div className="grid grid-cols-2 gap-4 text-gray-700">
              <div className="flex items-center justify-center gap-2">
                <span className="font-medium">Bluetooth:</span>
                {extras.bluetooth == 'Yes' ? (<TiTick className="text-green-600" />) : (<IoMdClose className="text-red-600" />)}
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="font-medium">GPS:</span> {extras.gps == 'Yes' ? (<TiTick className="text-green-600" />) : (<IoMdClose className="text-red-600" />)}
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="font-medium">Keyless Entry:</span>{" "}
                {extras.keyless_entry == 'Yes' ? (<TiTick className="text-green-600" />) : (<IoMdClose className="text-red-600" />)}
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="font-medium">Reverse Cam:</span>{" "}
                {extras.reverse_cam == 'Yes' ? (<TiTick className="text-green-600" />) : (<IoMdClose className="text-red-600" />)}
              </div>

              <div className="flex items-center justify-center gap-2">
                <span className="font-medium">Audio input:</span>{" "}

                {extras.audio_input == 'Yes' ? (<TiTick className="text-green-600" />) : (<IoMdClose className="text-red-600" />)}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default VehicleDetailPage;
