
import { useState } from "react";
import { Search, Filter, Eye, Package } from "lucide-react";
import { useNavigate } from "react-router-dom";
import mockShipments from "../data/mockShipments";

function ShipmentHistory() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const savedShipments = JSON.parse(
    localStorage.getItem("swiftShipments") || "[]"
  );

  const shipments = [...savedShipments, ...mockShipments];

  const filteredShipments = shipments.filter((shipment) => {
    const searchMatch = [
      shipment.id,
      shipment.sender,
      shipment.receiver,
      shipment.currentLocation,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const statusMatch =
      status === "ALL" || shipment.status === status;

    return searchMatch && statusMatch;
  });

  const getStatusStyle = (value) => {
    const styles = {
      IN_TRANSIT: "bg-blue-50 text-blue-700",
      OUT_FOR_DELIVERY: "bg-orange-50 text-orange-700",
      DELIVERED: "bg-emerald-50 text-emerald-700",
      PENDING: "bg-yellow-50 text-yellow-700",
      PICKED_UP: "bg-purple-50 text-purple-700",
    };

    return styles[value] || "bg-slate-100 text-slate-600";
  };

  return (
    <div className="space-y-6">

      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Shipment History
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          View and manage all your shipment records.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4">

          <div className="relative flex-1 min-w-0">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search shipment ID, sender, receiver..."
              className="w-full border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div className="relative md:w-56">
            <Filter
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:border-blue-500 bg-white"
            >
              <option value="ALL">All Statuses</option>
              <option value="PENDING">Pending</option>
              <option value="PICKED_UP">Picked Up</option>
              <option value="IN_TRANSIT">In Transit</option>
              <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
              <option value="DELIVERED">Delivered</option>
            </select>
          </div>

        </div>
      </div>

      {/* Shipment Records */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

        <div className="p-5 border-b border-slate-100">
          <h3 className="font-bold text-slate-900">
            All Shipments ({filteredShipments.length})
          </h3>
        </div>

        {filteredShipments.length > 0 ? (
          <div className="divide-y divide-slate-100">

            {filteredShipments.map((shipment) => (
              <div
                key={shipment.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >

                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Package size={22} />
                  </div>

                  <div className="min-w-0">
                    <h4 className="font-semibold text-blue-600">
                      {shipment.id}
                    </h4>

                    <p className="text-sm text-slate-600 mt-1">
                      {shipment.sender} → {shipment.receiver}
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      {shipment.bookingDate} · {shipment.currentLocation}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3">
                  <span className={`px-3 py-2 rounded-full text-xs font-semibold ${getStatusStyle(shipment.status)}`}>
                    {shipment.status.replaceAll("_", " ")}
                  </span>

                  <button
                    onClick={() =>
                      navigate(`/tracking?id=${shipment.id}`)
                    }
                    className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 px-3 py-2"
                  >
                    <Eye size={17} />
                    View Details
                  </button>
                </div>

              </div>
            ))}

          </div>
        ) : (
          <div className="p-12 text-center">
            <Package size={35} className="mx-auto text-slate-300" />

            <p className="font-semibold text-slate-700 mt-3">
              No shipments found
            </p>

            <p className="text-sm text-slate-400 mt-1">
              Try changing your search or status filter.
            </p>
          </div>
        )}

      </div>

    </div>
  );
}

export default ShipmentHistory;
