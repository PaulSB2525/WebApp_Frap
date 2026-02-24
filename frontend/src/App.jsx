import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Layout/Navbar";
import Sidebar from "./components/Layout/Sidebar";

import Dashboard from "./pages/Dashboard";
import Busquedas from "./pages/Busquedas";
import Estadisticas from "./pages/Estadisticas";
import ReportDetail from "./pages/ReportDetail";
import Paramedics from "./pages/Paramedics";
import Inventory from "./pages/Inventory";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className={`sb-nav-fixed ${sidebarOpen ? "" : "sb-sidenav-toggled"}`}>
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div id="layoutSidenav">
        <div id="layoutSidenav_nav">
          <Sidebar />
        </div>

        <div id="layoutSidenav_content">
          <main>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/busquedas" element={<Busquedas />} />
              <Route path="/estadisticas" element={<Estadisticas />} />
              <Route path="/paramedicos" element={<Paramedics />} />
              <Route path="/inventario" element={<Inventory />} />
              <Route path="/reporte/:id" element={<ReportDetail />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;