
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  Users,
  Activity,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import StatCard from "../components/StatCard";
import ShipmentTable from "../components/ShipmentTable";
import mockShipments from "../data/mockShipments";

const dailyData = [
  { day: "Mon", shipments: 18 },
  { day: "Tue", shipments: 25 },
  { day: "Wed", shipments: 20 },
  { day: "Thu", shipments: 32 },
  { day: "Fri", shipments: 28 },
  { day: "Sat", shipments: 40 },
  { day: "Sun", shipments: 35 },
];

const statusData = [
  { name: "Delivered", value: 45, color: "#10b981" },
  { name: "In Transit", value: 30, color: "#2563eb" },
  { name: "Pending", value: 15, color: "#f59e0b" },
  { name: "Out for Delivery", value: 10, color: "#f97316" },
];

function AdminDashboard() {
  const stats = [
    {
      title: "Total Shipments",
      value: "1,284",
      icon: Package,
      color: "bg-blue-50 text-blue-600",
      subtitle: "All registered shipments",
    },
    {
      title: "Active Deliveries",
      value: "326",
      icon: Truck,
      color: "bg-orange-50 text-orange-600",
      subtitle: "Currently in progress",
    },
    {
      title: "Delivered Packages",
      value: "842",
      icon: CheckCircle,
      color: "bg-emerald-50 text-emerald-600",
      subtitle: "Successfully delivered",
    },
    {
      title: "Pending Shipments",
      value: "116",
      icon: Clock,
      color: "bg-purple-50 text-purple-600",
      subtitle: "Awaiting processing",
    },
  ];

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Admin Overview
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Monitor logistics operations and shipment performance.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="font-bold text-slate-900">
            Daily Shipment Activity
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Weekly shipment volume
          </p>

          <div className="h-72 mt-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="shipments"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="font-bold text-slate-900">
            Shipment Status
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Delivery distribution
          </p>

          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={3}
                >
                  {statusData.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {statusData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-600">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}
                </div>
                <span className="font-semibold text-slate-800">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Courier Overview */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Users size={22} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Courier Overview
            </h3>
            <p className="text-sm text-slate-400">
              Demo courier workforce
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-sm text-slate-500">Total Couriers</p>
            <h3 className="text-2xl font-bold mt-2">48</h3>
          </div>

          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-sm text-slate-500">Available</p>
            <h3 className="text-2xl font-bold text-emerald-600 mt-2">32</h3>
          </div>

          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-sm text-slate-500">On Delivery</p>
            <h3 className="text-2xl font-bold text-blue-600 mt-2">16</h3>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <Activity size={21} className="text-blue-600" />
          <h3 className="font-bold text-slate-900">
            Recent Shipment Activities
          </h3>
        </div>

        <ShipmentTable shipments={mockShipments} />
      </div>

    </div>
  );
}

export default AdminDashboard;
