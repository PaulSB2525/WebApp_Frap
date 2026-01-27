import { useState } from "react";
import Navbar from "../components/Layout/Navbar";
import Sidebar from "../components/Layout/Sidebar";

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className={`sb-nav-fixed ${sidebarOpen ? "" : "sb-sidenav-toggled"}`}>
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <Sidebar />
      <div id="layoutSidenav_content">
        {children}
      </div>
    </div>
  );
}