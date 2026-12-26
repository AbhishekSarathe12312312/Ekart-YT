
import React from "react";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-950 md:flex">

      {/* Sidebar Mobile Top Bar + Desktop Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="min-h-screen min-w-0 flex-1 overflow-x-hidden p-3 text-gray-100 sm:p-6">
        <Outlet />
      </main>

    </div>
  );
};

export default Dashboard;
