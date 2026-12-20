import {
  MapContainer,
  TileLayer,
  Marker,
  Popup
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./NeedMap.css";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const customIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function NeedMap({ locations = [], selectedLocation }) {

  const mapLocation = selectedLocation
    ? [selectedLocation]
    : locations;

  // Only show markers when valid coordinates exist
  const validLocations = mapLocation.filter(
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
          <span>Explore locations matching your search.</span>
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

          {validLocations.map((location) => (

            <Marker
              key={location.id || location.name}
              position={location.position}
              icon={customIcon}
            >

              <Popup>
                <strong>{location.name}</strong>
                <br />
                {location.location}
              </Popup>

            </Marker>

          ))}

        </MapContainer>

      </div>

      {validLocations.length === 0 && (
        <p>
          NGO map markers will appear when location coordinates are available.
        </p>
      )}

    </section>
  );
}

export default NeedMap;