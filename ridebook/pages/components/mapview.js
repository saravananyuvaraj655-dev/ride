import React, {
  useEffect,
  useState,
} from "react";

const MapView = ({
  pickup,
  drop,
  bestRoute,
}) => {

  const [
    components,
    setComponents,
  ] = useState(null);

  useEffect(() => {

    const loadMap =
      async () => {

        // 🔥 Dynamic Import
        const L =
          await import("leaflet");

        const RL =
          await import(
            "react-leaflet"
          );

        // 🔥 Leaflet CSS
        await import(
          "leaflet/dist/leaflet.css"
        );

        // 🔥 Fix Marker Icons
        delete L.Icon.Default
          .prototype._getIconUrl;

        L.Icon.Default.mergeOptions({

          iconRetinaUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",

          iconUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

          shadowUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",

        });

        setComponents({

          MapContainer:
            RL.MapContainer,

          TileLayer:
            RL.TileLayer,

          Marker:
            RL.Marker,

          Popup:
            RL.Popup,

          Polyline:
            RL.Polyline,

        });

      };

    loadMap();

  }, []);

  // 🔥 Loading
  if (!components) {

    return (

      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent:
            "center",
          alignItems:
            "center",
          fontSize: "22px",
          fontWeight: "bold",
        }}
      >
        Loading Map...
      </div>

    );
  }

  const {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    Polyline,
  } = components;

  return (

    <MapContainer
      center={[
        pickup.lat,
        pickup.lng,
      ]}
      zoom={13}
      style={{
        height: "100vh",
        width: "100%",
      }}
    >

      {/* MAP */}

      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* PICKUP */}

      <Marker
        position={[
          pickup.lat,
          pickup.lng,
        ]}
      >
        <Popup>
          Pickup Location
        </Popup>
      </Marker>

      {/* DROP */}

      <Marker
        position={[
          drop.lat,
          drop.lng,
        ]}
      >
        <Popup>
          Drop Location
        </Popup>
      </Marker>

      {/* ROUTE */}

      {
        bestRoute &&
        bestRoute.geometry && (

          <Polyline
            positions={
              bestRoute.geometry.coordinates.map(
                (coord) => [
                  coord[1],
                  coord[0],
                ]
              )
            }
          />

        )
      }

    </MapContainer>
  );
};

export default MapView;