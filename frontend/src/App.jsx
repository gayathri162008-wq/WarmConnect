
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Donate from "./pages/Donate";
import FindHelp from "./pages/FindHelp";
import Dashboard from "./pages/Dashboard";
import NgoPortal from "./pages/NgoPortal";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/find-help" element={<FindHelp />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/ngo-portal" element={<NgoPortal />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;



