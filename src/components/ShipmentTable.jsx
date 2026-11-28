
import { Eye } from "lucide-react";

function ShipmentTable({ shipments = [], onViewDetails }) {
  const getStatusStyle = (status) => {
    const styles = {
      IN_TRANSIT: "bg-blue-50 text-blue-700",
      OUT_FOR_DELIVERY: "bg-orange-50 text-orange-700",
      DELIVERED: "bg-emerald-50 text-emerald-700",
      PENDING: "bg-yellow-50 text-yellow-700",
    };

    return styles[status] || "bg-slate-100 text-slate-600";
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[650px]">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-4">Shipment ID</th>
              <th className="px-5 py-4">Sender</th>
              <th className="px-5 py-4">Receiver</th>
              <th className="px-5 py-4">Location</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {shipments.length > 0 ? (
              shipments.map((shipment) => (
                <tr key={shipment.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-semibold text-blue-600">
                    {shipment.id}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-700">
                    {shipment.sender}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-700">
                    {shipment.receiver}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {shipment.currentLocation}
                  </td>
                  <td className="px-5 py-4">
                    <span className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(shipment.status)}`}>
                      {shipment.status.replaceAll("_", " ")}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => onViewDetails?.(shipment)}
                      className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800"
                    >
                      <Eye size={16} />
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-5 py-10 text-center text-slate-400">
                  No shipments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ShipmentTable;
