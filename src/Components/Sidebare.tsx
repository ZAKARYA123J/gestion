import { HelpCircle, LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
interface MenuItem {
  label: string;
  href: string;
  icon: LucideIcon;
}
export default function Sidebare({ menuItem }: { menuItem: MenuItem[] }) {
  const location = useLocation();
  const [activepath, setActivePath] = useState(location.pathname);
  useEffect(() => {
    setActivePath(location.pathname);
  }, [location.pathname]);
  const isItemActive = (itempath: string) => activepath === itempath;
  return (
    <>
      <nav className="flex-1 w-full ">
        <ul className="space-y-2 px-2">
          {menuItem.map((item, index) => (
            <li key={index} className="w-full">
              <NavLink
                to={item.href}
                className={`flex flex-col items-center py-3 px-1 transition-all duration-200 rounded-lg w-full
                  ${
                    isItemActive(item.href)
                      ? "bg-blue-700/60 text-white shadow"
                      : "text-blue-100 hover:bg-blue-700/40 hover:text-white"
                  }`}
              >
                <div className="relative">
                  <item.icon size={20} />
                </div>
                <span className="text-xs mt-1 text-center font-medium">
                  {item.label}
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="py-4 w-full px-2">
        <button className="w-full flex flex-col items-center text-blue-200 transition-colors py-3 px-1 hover:bg-blue-700/60 hover:text-white hover:shadow rounded-lg cursor-pointer">
          <HelpCircle size={20} />
          <span className="text-xs mt-1">Aide</span>
        </button>
      </div>
    </>
  );
}
