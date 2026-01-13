import { Routes, Route, Link } from "react-router-dom";
import EmployeesList from "./EmployeesList";
import EmployeeDetails from "./EmployeeDetails";
import FavoritesPage from "./FavoritesPage";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>אפליקציית עובדים</h1>
        <Link to="/מועדפים">מועדפים</Link>
      </div>

      <Routes>
        <Route path="/" element={<EmployeesList />} />
        <Route path="/עובד/:id" element={<EmployeeDetails />} />
        <Route path="/מועדפים" element={<FavoritesPage />} />
      </Routes>
    </div>
  );
}