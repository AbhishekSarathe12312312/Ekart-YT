import {
  LayoutDashboard,
  PackagePlus,
  PackageSearch,
  User,
  ShoppingBag,
} from "lucide-react";

import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const navLinks = [
    { to: "/dashboard/sales", label: "Dashboard", icon: LayoutDashboard },
    { to: "/dashboard/add-product", label: "Add Product", icon: PackagePlus },
    { to: "/dashboard/products", label: "Products", icon: PackageSearch },
    { to: "/dashboard/users", label: "Users", icon: User },
    { to: "/dashboard/orders", label: "Orders", icon: ShoppingBag },
  ];

  return (
    <>
      {/* ================= MOBILE VIEW (NO SCROLL) ================= */}
      <div className="sticky top-0 z-40 border-b border-gray-800 bg-gray-900 text-white md:hidden">
        {/* Mobile Top Title */}
        <div className="px-4 pt-3 pb-2">
          <span className="text-base font-bold tracking-wide">Admin Panel</span>
        </div>

        {/* Fixed Navigation */}
        <div className="grid grid-cols-5 gap-1 px-2 pb-3">
          {navLinks.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-[10px] font-semibold transition-all ${
                    isActive
                      ? "bg-white text-black shadow-md"
                      : "border border-gray-800 bg-gray-950/60 text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <Icon size={18} />
                <span className="truncate max-w-full">{link.label}</span>
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* ================= LAPTOP / DESKTOP VIEW ================= */}
      <aside className="hidden md:sticky md:top-0 md:flex md:h-screen md:w-64 md:shrink-0 md:flex-col md:gap-2 md:border-r md:border-gray-800 md:bg-gray-900 md:p-4 md:text-white">
        {/* Sidebar Title */}
        <div className="mb-4 border-b border-gray-800 pb-3 text-xl font-bold">
          Admin Panel
        </div>

        {/* Desktop Navigation */}
        {navLinks.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-white text-black shadow-sm"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`
              }
            >
              <Icon size={20} />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </aside>
    </>
  );
};

export default Sidebar;
