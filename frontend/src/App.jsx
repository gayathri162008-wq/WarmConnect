import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Donate from "./pages/Donate";
import FindHelp from "./pages/FindHelp";
import Dashboard from "./pages/Dashboard";
import NgoPortal from "./pages/NgoPortal";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VolunteerPortal from "./pages/VolunteerPortal";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/find-help" element={<FindHelp />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Donor Only */}
        <Route
          path="/donate"
          element={
            <ProtectedRoute allowedRoles={["donor"]}>
              <Donate />
            </ProtectedRoute>
          }
        />

        {/* All Logged-in Users */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* NGO Only */}
        <Route
          path="/ngo-portal"
          element={
            <ProtectedRoute allowedRoles={["ngo"]}>
              <NgoPortal />
            </ProtectedRoute>
          }
        />

        {/* Volunteer Only */}
        <Route
          path="/volunteer-portal"
          element={
            <ProtectedRoute allowedRoles={["volunteer"]}>
              <VolunteerPortal />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;