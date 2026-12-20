import { useEffect } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./NeedMap.css";

// Different marker colours based on urgency
const getMarkerIcon = (urgency) => {
  const colors = {
    low: "#22A06B",
    medium: "#E5A000",
    high: "#E87532",
    critical: "#D93636"
  };

  return L.divIcon({
    className: "need-map-marker",
    html: `<div style="background:${colors[urgency] || "#D97745"}"></div>`,
    iconSize: [25, 25],
    iconAnchor: [12, 12]
  });
};

// Automatically zoom to NGO locations
function MapBounds({ locations }) {
  const map = useMap();

  useEffect(() => {
    if (locations.length === 1) {
      map.setView(locations[0].position, 13);
    } else if (locations.length > 1) {
      map.fitBounds(
        locations.map((location) => location.position),
        { padding: [40, 40], maxZoom: 12 }
      );
    }
  }, [locations, map]);

  return null;
}

function NeedMap({ locations = [], selectedLocation }) {

  const mapLocations = selectedLocation
    ? [selectedLocation]
    : locations;

  const validLocations = mapLocations.filter(
    (location) =>
      Array.isArray(location.position) &&
      location.position.length === 2 &&
      location.position.every(Number.isFinite)
  );

  return (
    <section className="map-section">

      {!selectedLocation && (
        <div className="map-heading">
          <p>EXPLORE COMMUNITY NEEDS</p>
          <h2>Winter Shortage Map</h2>
          <span>
            Explore locations that need winter essentials.
          </span>
        </div>
      )}

      <div className="real-map-container">

        <MapContainer
          center={[17.505, 78.39]}
          zoom={11}
          scrollWheelZoom={true}
          className="real-map"
        >

          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapBounds locations={validLocations} />

          {validLocations.map((location) => (

            <Marker
              key={location.id}
              position={location.position}
              icon={getMarkerIcon(location.level)}
            >

              <Popup>

                <strong>{location.name}</strong>

                <p>📍 {location.location}</p>

                <p>
                  <strong>Item:</strong> {location.item}
                </p>

                <p>
                  <strong>Still Needed:</strong> {location.remaining}
                </p>

                <p>
                  <strong>Priority:</strong> {location.urgency}
                </p>

              </Popup>

            </Marker>

          ))}

        </MapContainer>

      </div>

      {validLocations.length === 0 && (
        <p className="map-note">
          NGO locations will appear when valid coordinates are available.
        </p>
      )}

      <div className="map-legend">
        <span>🟢 Low</span>
        <span>🟡 Medium</span>
        <span>🟠 High</span>
        <span>🔴 Critical</span>
      </div>

    </section>
  );
}

export default NeedMap;