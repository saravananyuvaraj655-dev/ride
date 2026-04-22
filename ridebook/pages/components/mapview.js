import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline
} from "react-leaflet";

export default function MapView({ routes, bestRoute, pickup, drop }) {

  // 🔥 Fix marker issue (ONLY runs in browser)
  useEffect(() => {
    delete L.Icon.Default.prototype._getIconUrl;

    L.Icon.Default.mergeOptions({
      iconRetinaUrl:
        "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
      iconUrl:
        "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
      shadowUrl:
        "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
    });
  }, []);

  // Convert [lng, lat] → [lat, lng]
  const convertCoords = (coords) => {
    return coords.map((c) => [c[1], c[0]]);
  };

  return (
    <MapContainer
      center={[pickup.lat, pickup.lng]}
      zoom={13}
      style={{ height: "100%", width: "100%" }}
    >
      {/* Map Tiles */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* All routes (gray) */}
      {routes.map((route, index) => (
        <Polyline
          key={index}
          positions={convertCoords(route.geometry.coordinates)}
          color="gray"
        />
      ))}

      {/* Best route (blue) */}
      {bestRoute && (
        <Polyline
          positions={convertCoords(bestRoute.geometry.coordinates)}
          color="blue"
          weight={5}
        />
      )}

      {/* Pickup Marker */}
      <Marker position={[pickup.lat, pickup.lng]} />

      {/* Drop Marker */}
      <Marker position={[drop.lat, drop.lng]} />
    </MapContainer>
  );
}