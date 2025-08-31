import { HashRouter, Route, Routes } from "react-router-dom";
import VehicleListPage from "../pages/VehicleListPage";
import VehicleDetailPage from "../pages/VehicleDetailsPage";

export default function AppRouter() {
  return (
    <div>
      <HashRouter>
        <Routes>
          <Route path="/" element={<VehicleListPage />} />
          <Route path="/vehicles/:id" element={<VehicleDetailPage />} />
        </Routes>
      </HashRouter>
    </div>
  );
}
