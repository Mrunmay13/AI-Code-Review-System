import { Outlet } from "react-router-dom";
import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex bg-slate-950 text-white h-screen overflow-hidden">

      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="flex-1 flex flex-col p-5 overflow-hidden">

        <Navbar />

        <div className="flex-1 mt-5 overflow-auto">
          <Outlet />
        </div>

      </div>

    </div>
  );
}

export default DashboardLayout;