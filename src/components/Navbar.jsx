
import { Menu, Search, Bell, ChevronDown } from "lucide-react";

function Navbar({ onMenuClick, title = "Dashboard" }) {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-slate-100"
          aria-label="Open navigation"
        >
          <Menu size={23} />
        </button>

        <div className="min-w-0">
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate">
            {title}
          </h1>
          <p className="hidden sm:block text-xs text-slate-400 mt-1">
            Welcome to SwiftDispatch
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button
          className="hidden sm:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-400"
          aria-label="Search"
        >
          <Search size={17} />
          <span>Search...</span>
        </button>

        <button
          className="relative p-2 rounded-xl hover:bg-slate-100"
          aria-label="Notifications"
        >
          <Bell size={21} className="text-slate-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
          L
        </div>

        <div className="hidden sm:block">
          <p className="text-sm font-semibold text-slate-800">Lokesh</p>
          <p className="text-xs text-slate-400">Customer</p>
        </div>

        <ChevronDown size={16} className="hidden sm:block text-slate-400" />
      </div>
    </header>
  );
}

export default Navbar;
