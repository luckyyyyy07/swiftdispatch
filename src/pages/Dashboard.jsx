
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  ArrowUpRight,
  Plus,
  MapPin,
  CalendarDays,
} from "lucide-react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

import StatCard from "../components/StatCard";
import ShipmentTable from "../components/ShipmentTable";
import mockShipments from "../data/mockShipments";
import { useNavigate } from "react-router-dom";

const statusData = [
  { name: "In Transit", value: 12, color: "#2563eb" },
  { name: "Delivered", value: 24, color: "#10b981" },
  { name: "Pending", value: 6, color: "#f59e0b" },
];

function Dashboard() {
  const navigate = useNavigate();

  const stats = [
    {
      title: "Total Shipments",
      value: "42",
      icon: Package,
      color: "bg-blue-50 text-blue-600",
      subtitle: "All registered shipments",
    },
    {
      title: "Active Shipments",
      value: "12",
      icon: Truck,
      color: "bg-orange-50 text-orange-600",
      subtitle: "Currently on the move",
    },
    {
      title: "Delivered",
      value: "24",
      icon: CheckCircle,
      color: "bg-emerald-50 text-emerald-600",
      subtitle: "Successfully delivered",
    },
    {
      title: "Pending",
      value: "6",
      icon: Clock,
      color: "bg-purple-50 text-purple-600",
      subtitle: "Awaiting pickup",
    },
  ];

  return (
    <div className="space-y-6">

      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Good day, Lokesh!
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Here's what's happening with your shipments today.
          </p>
        </div>

        <button
          onClick={() => navigate("/book-shipment")}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold text-sm transition-colors"
        >
          <Plus size={19} />
          Book Shipment
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Chart and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <div>
            <h3 className="font-bold text-slate-900">
              Shipment Overview
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              Current shipment status distribution
            </p>
          </div>

          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                >
                  {statusData.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap justify-center gap-5">
            {statusData.map((item) => (
              <div key={item.name} className="flex items-center gap-2 text-xs text-slate-600">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.name}: {item.value}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-slate-900">
            Quick Actions
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Manage your shipments
          </p>

          <div className="space-y-3 mt-6">
            <button
              onClick={() => navigate("/book-shipment")}
              className="w-full flex items-center gap-3 p-4 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 transition-colors"
            >
              <Package size={21} />
              <span className="font-semibold text-sm">Book New Shipment</span>
              <ArrowUpRight size={17} className="ml-auto" />
            </button>

            <button
              onClick={() => navigate("/tracking")}
              className="w-full flex items-center gap-3 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors"
            >
              <MapPin size={21} />
              <span className="font-semibold text-sm">Track Shipment</span>
              <ArrowUpRight size={17} className="ml-auto" />
            </button>

            <button
              onClick={() => navigate("/history")}
              className="w-full flex items-center gap-3 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors"
            >
              <CalendarDays size={21} />
              <span className="font-semibold text-sm">View History</span>
              <ArrowUpRight size={17} className="ml-auto" />
            </button>
          </div>
        </div>
      </div>

      {/* Recent Shipments */}
      <div className="bg-white border border-slate-100 rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="font-bold text-slate-900">
              Recent Shipments
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              Latest shipment activity
            </p>
          </div>

          <button
            onClick={() => navigate("/history")}
            className="text-sm font-semibold text-blue-600 hover:text-blue-800 whitespace-nowrap"
          >
            View All
          </button>
        </div>

        <ShipmentTable
          shipments={mockShipments}
          onViewDetails={(shipment) =>
            navigate(`/tracking?id=${shipment.id}`)
          }
        />
      </div>

    </div>
  );
}

export default Dashboard;