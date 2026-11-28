
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  Package,
  Truck,
  MapPin,
  CheckCircle,
  Clock,
  Navigation,
} from "lucide-react";

import TrackingMap from "../components/TrackingMap";
import mockShipments from "../data/mockShipments";

function LiveTracking() {
  const [searchParams] = useSearchParams();

  const [shipmentId, setShipmentId] = useState(
    searchParams.get("id") || "SD1001"
  );

  const [shipment, setShipment] = useState(null);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const findShipment = (id) => {
    const savedShipments = JSON.parse(
      localStorage.getItem("swiftShipments") || "[]"
    );

    return [...savedShipments, ...mockShipments].find(
      (item) => item.id.toLowerCase() === id.trim().toLowerCase()
    );
  };

  const handleTrack = () => {
    if (!shipmentId.trim()) {
      setError("Please enter a shipment ID.");
      setShipment(null);
      return;
    }

    const result = findShipment(shipmentId);

    if (!result) {
      setShipment(null);
      setError("Shipment not found. Please check your shipment ID.");
      return;
    }

    setShipment(result);
    setError("");
    setLastUpdated(new Date());
  };

  useEffect(() => {
    if (searchParams.get("id")) {
      handleInitialSearch();
    }
  }, []);

  const handleInitialSearch = () => {
    const id = searchParams.get("id");
    const result = findShipment(id);

    if (result) {
      setShipment(result);
      setShipmentId(id);
    } else {
      setError("Shipment not found.");
    }
  };

  useEffect(() => {
    if (!shipment) return;

    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, [shipment]);

  const timeline = [
    { label: "Shipment Booked", icon: Package },
    { label: "Package Picked Up", icon: CheckCircle },
    { label: "In Transit", icon: Truck },
    { label: "Out for Delivery", icon: Navigation },
    { label: "Successfully Delivered", icon: CheckCircle },
  ];

  const statusOrder = {
    PENDING: 0,
    PICKED_UP: 1,
    IN_TRANSIT: 2,
    OUT_FOR_DELIVERY: 3,
    DELIVERED: 4,
  };

  const currentStep = shipment
    ? statusOrder[shipment.status] ?? 0
    : 0;

  const getCoordinates = () => {
    const cityCoordinates = {
      Guntur: [16.3067, 80.4365],
      Hyderabad: [17.3850, 78.4867],
      Bengaluru: [12.9716, 77.5946],
      Vijayawada: [16.5062, 80.6480],
    };

    return cityCoordinates[shipment?.currentLocation] || [16.3067, 80.4365];
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">

      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Live Shipment Tracking
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Track your package and monitor its delivery progress.
        </p>
      </div>

      {/* Search */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <label className="block text-sm font-semibold text-slate-700 mb-3">
          Enter Shipment ID
        </label>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            value={shipmentId}
            onChange={(e) => setShipmentId(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleTrack()}
            placeholder="Example: SD1001"
            className="flex-1 min-w-0 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
          />

          <button
            onClick={handleTrack}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6 py-3 flex items-center justify-center gap-2 font-semibold"
          >
            <Search size={18} />
            Track Shipment
          </button>
        </div>

        {error && (
          <p className="text-red-600 text-sm mt-3">{error}</p>
        )}
      </div>

      {shipment && (
        <>
          {/* Shipment Details */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">Shipment ID</p>
                <h3 className="text-xl font-bold text-blue-600 mt-1">
                  {shipment.id}
                </h3>
              </div>

              <span className="bg-blue-50 text-blue-700 rounded-full px-4 py-2 text-xs font-bold">
                {shipment.status.replaceAll("_", " ")}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-6">
              <div>
                <p className="text-xs text-slate-400">Sender</p>
                <p className="font-semibold mt-1">{shipment.sender}</p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Receiver</p>
                <p className="font-semibold mt-1">{shipment.receiver}</p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Current Location</p>
                <p className="font-semibold mt-1 flex items-center gap-2">
                  <MapPin size={16} className="text-blue-600" />
                  {shipment.currentLocation}
                </p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm">
            <div className="mb-4">
              <h3 className="font-bold text-slate-900">
                Courier Location
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                Current shipment location on the map
              </p>
            </div>

            <TrackingMap currentLocation={getCoordinates()} />

            <div className="flex flex-wrap gap-4 mt-4 text-xs text-slate-600">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-600" />
                Pickup
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-600" />
                Courier
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-600" />
                Destination
              </span>
            </div>
          </div>

          {/* Delivery Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <Clock className="text-blue-600" />
                <div>
                  <p className="text-xs text-slate-400">Estimated Delivery</p>
                  <p className="font-semibold mt-1">
                    {shipment.estimatedDelivery || "To be confirmed"}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <Navigation className="text-emerald-600" />
                <div>
                  <p className="text-xs text-slate-400">Last Updated</p>
                  <p className="font-semibold mt-1">
                    {lastUpdated.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7">
            <h3 className="font-bold text-slate-900 mb-6">
              Shipment Progress
            </h3>

            <div className="space-y-6">
              {timeline.map((step, index) => {
                const Icon = step.icon;
                const completed = index <= currentStep;

                return (
                  <div key={step.label} className="flex items-start gap-4">
                    <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${
                      completed
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-slate-100 text-slate-400"
                    }`}>
                      <Icon size={19} />
                    </div>

                    <div className="pt-2">
                      <p className={`text-sm font-semibold ${
                        completed ? "text-slate-900" : "text-slate-400"
                      }`}>
                        {step.label}
                      </p>

                      {index === currentStep && (
                        <p className="text-xs text-blue-600 mt-1">
                          Current shipment stage
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

    </div>
  );
}

export default LiveTracking;
