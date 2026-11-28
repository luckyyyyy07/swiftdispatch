
import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const locations = [
  [16.3067, 80.4365],
  [16.5062, 80.6480],
  [17.3850, 78.4867],
];

const createIcon = (color) =>
  L.divIcon({
    className: "",
    html: `<div style="width:16px;height:16px;background:${color};border:3px solid white;border-radius:50%;box-shadow:0 2px 8px #0004"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });

function MapUpdater({ center }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);

  return null;
}

function TrackingMap({ currentLocation = locations[1] }) {
  return (
    <div className="w-full h-[280px] sm:h-[350px] lg:h-[420px] overflow-hidden rounded-2xl border border-slate-200">
      <MapContainer
        center={currentLocation}
        zoom={7}
        scrollWheelZoom={false}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Polyline
          positions={locations}
          pathOptions={{ color: "#2563eb", weight: 4 }}
        />

        <Marker position={locations[0]} icon={createIcon("#16a34a")}>
          <Popup>Pickup Location - Guntur</Popup>
        </Marker>

        <Marker position={currentLocation} icon={createIcon("#2563eb")}>
          <Popup>Current Courier Location</Popup>
        </Marker>

        <Marker position={locations[2]} icon={createIcon("#dc2626")}>
          <Popup>Destination - Hyderabad</Popup>
        </Marker>

        <MapUpdater center={currentLocation} />
      </MapContainer>
    </div>
  );
}

export default TrackingMap;