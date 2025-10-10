import { Outlet } from "react-router-dom";
import Sidebare from "../Components/Sidebare";
import { menuItems } from "../data/products";

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="hidden md:flex w-24 bg-gradient-to-b from-blue-800 to-blue-900 flex-col">
        <Sidebare menuItem={menuItems} />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
}
