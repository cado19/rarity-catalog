import axios from "axios"

const baseUrl = import.meta.env.VITE_BASE_URL;

// fetch all available vehicles 
export const fetchVehicles = async () => {
    const response = await axios.get(baseUrl + '/api/fleet/catalog.php');
    return response;
}

// fetch a vehicle based on id 
export const fetchVehicle = async (id: number) => {
    const response = axios.get(baseUrl + `/api/fleet/read_single.php?id=${id}`);
    return response;
}

// fetch images of a vehicle based on id
export const fetchVehicleImages = async (id: number) => {
    const response = axios.get(baseUrl + `/api/fleet/images.php?id=${id}`);
    return response;
}

export const fetchVehicleExtras = async (id: number) => {
        const response = axios.get(baseUrl + `/api/fleet/read_extras.php?id=${id}`);
    return response;
}