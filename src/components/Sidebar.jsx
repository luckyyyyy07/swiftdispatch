
import {
  LayoutDashboard,
  PackagePlus,
  MapPin,
  History,
  Bell,
  UserCircle,
  LogOut,
  Truck,
  X,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Book Shipment", icon: PackagePlus, path: "/book-shipment" },
  { name: "Track Shipment", icon: MapPin, path: "/tracking" },
  { name: "Shipment History", icon: History, path: "/history" },
  { name: "Notifications", icon: Bell, path: "/notifications" },
  { name: "Profile", icon: UserCircle, path: "/profile" },
];

function Sidebar({ activePath = "/dashboard", onNavigate, isOpen = false, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-950/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-72 bg-white border-r border-slate-200 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-20 px-6 flex items-center justify-between border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <Truck className="text-white" size={23} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">
                SwiftDispatch
              </h1>
              <p className="text-xs text-slate-400">Logistics Platform</p>
            </div>
          </div>

          <button onClick={onClose} className="lg:hidden p-2 rounded-lg hover:bg-slate-100">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-3 py-3">
            Main Menu
          </p>

          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = activePath === item.path;

            return (
              <button
                key={item.path}
                onClick={() => {
                  onNavigate?.(item.path);
                  onClose?.();
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button
            onClick={() => onNavigate?.("/login")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
