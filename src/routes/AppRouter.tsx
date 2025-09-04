import { HashRouter, Route, Routes } from "react-router-dom";
import VehicleListPage from "../pages/VehicleListPage";
import VehicleDetailPage from "../pages/VehicleDetailsPage";
import PageContent from "../components/PageContent";

export default function AppRouter() {
  return (
    <div>
      <HashRouter>
        <Routes>
          <Route path="/" element={<PageContent />}>
            <Route index element={<VehicleListPage />} />
            <Route path="/vehicles/:id" element={<VehicleDetailPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </div>
  );
}
