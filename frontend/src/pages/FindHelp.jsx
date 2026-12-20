import { useEffect, useState } from "react";
import API_BASE_URL from "../api";
import "./FindHelp.css";
import NeedMap from "../components/NeedMap";

function FindHelp() {
  const [searchText, setSearchText] = useState("");
  const [selectedItem, setSelectedItem] = useState("");
  const [selectedNgo, setSelectedNgo] = useState(null);

  const [requirements, setRequirements] = useState([]);
  const [coordinatesByLocation, setCoordinatesByLocation] = useState({});

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch NGO requirements
  useEffect(() => {
    async function fetchRequirements() {
      try {
        const token = localStorage.getItem("warmconnectToken");

        if (!token) {
          setError("Please login to view NGO requirements.");
          setLoading(false);
          return;
        }

        const response = await fetch(
          `${API_BASE_URL}/api/requirements`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          setError(result.message || "Unable to load requirements.");
          return;
        }

        setRequirements(result.data || []);

      } catch (err) {
        setError("Unable to connect to the server.");
      } finally {
        setLoading(false);
      }
    }

    fetchRequirements();
  }, []);

  // Convert NGO locations into map coordinates
  useEffect(() => {
    if (requirements.length === 0) return;

    let cancelled = false;

    async function getCoordinates() {
      const locations = [
        ...new Set(
          requirements
            .map((requirement) => requirement.location?.trim())
            .filter(Boolean)
        ),
      ];

      const coordinates = {};

      for (const location of locations) {
        try {
          const query = /india/i.test(location)
            ? location
            : `${location}, India`;

          const response = await fetch(
            `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=1`
          );

          if (!response.ok) continue;

          const result = await response.json();

          // Photon returns coordinates as [longitude, latitude]
          const point = result.features?.[0]?.geometry?.coordinates;

          if (
            point &&
            Number.isFinite(point[0]) &&
            Number.isFinite(point[1])
          ) {
            coordinates[location] = [point[1], point[0]];
          }

          // Small delay between location searches
          await new Promise((resolve) => setTimeout(resolve, 300));

        } catch (err) {
          console.error("Unable to locate:", location, err);
        }
      }

      if (!cancelled) {
        setCoordinatesByLocation(coordinates);
      }
    }

    getCoordinates();

    return () => {
      cancelled = true;
    };
  }, [requirements]);

  // Prepare NGO details
  const ngos = requirements.map((requirement) => {
    const remaining =
      requirement.quantityNeeded - requirement.quantityFulfilled;

    const location = requirement.location?.trim() || "";

    return {
      id: requirement._id,
      name: requirement.ngo?.name || "Registered NGO",
      location,
      urgency:
        requirement.urgency.charAt(0).toUpperCase() +
        requirement.urgency.slice(1) +
        " Priority",
      level: requirement.urgency,
      item: requirement.item,
      quantityNeeded: requirement.quantityNeeded,
      quantityFulfilled: requirement.quantityFulfilled,
      remaining,
      description: requirement.description,
      status: requirement.status,

      // Coordinates obtained from Photon
      position: coordinatesByLocation[location] || null,
    };
  });

  // Search and filter NGOs
  const filteredNgos = ngos.filter((ngo) => {
    const matchesSearch =
      ngo.location.toLowerCase().includes(searchText.toLowerCase()) ||
      ngo.name.toLowerCase().includes(searchText.toLowerCase());

    const matchesItem =
      selectedItem === "" || ngo.item === selectedItem;

    return matchesSearch && matchesItem;
  });

  return (
    <div className="find-help-page">

      <section className="find-help-heading">
        <h1>Find Winter Support</h1>
        <p>
          Discover NGOs and communities that need
          winter essentials in your area.
        </p>
      </section>

      <section className="help-search">
        <input
          type="text"
          placeholder="Search by NGO or city..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <select
          value={selectedItem}
          onChange={(e) => setSelectedItem(e.target.value)}
        >
          <option value="">All Winter Essentials</option>
          <option value="Blankets">Blankets</option>
          <option value="Sweaters">Sweaters</option>
          <option value="Jackets">Jackets</option>
          <option value="Winter Kits">Winter Kits</option>
          <option value="Other">Other</option>
        </select>

        <button
          type="button"
          onClick={() => setSearchText(searchText.trim())}
        >
          Search
        </button>
      </section>

      {loading && <p>Loading NGO requirements...</p>}

      {!loading && error && (
        <p className="no-results">{error}</p>
      )}

      {!loading && !error && (
        <section className="ngo-list">
          {filteredNgos.length > 0 ? (
            filteredNgos.map((ngo) => (
              <div className="ngo-card" key={ngo.id}>

                <span className={`urgency ${ngo.level}`}>
                  {ngo.urgency}
                </span>

                <h2>{ngo.name}</h2>

                <p className="ngo-location">
                  📍 {ngo.location}
                </p>

                <p>Winter Essentials Needed</p>

                <div className="ngo-items">
                  <span>
                    {ngo.item}: {ngo.remaining} remaining
                  </span>
                </div>

                <p>
                  Fulfilled: {ngo.quantityFulfilled} / {ngo.quantityNeeded}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedNgo(ngo)}
                >
                  View Requirements
                </button>

              </div>
            ))
          ) : (
            <p className="no-results">
              No matching NGO requirements found.
            </p>
          )}
        </section>
      )}

      {/* NGO requirement popup */}
      {selectedNgo && (
        <div
          className="ngo-modal"
          onClick={() => setSelectedNgo(null)}
        >
          <div
            className="ngo-modal-content"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="close-modal"
              onClick={() => setSelectedNgo(null)}
            >
              ×
            </button>

            <div className="ngo-details">

              <span className={`urgency ${selectedNgo.level}`}>
                {selectedNgo.urgency}
              </span>

              <h2>{selectedNgo.name}</h2>

              <p>📍 {selectedNgo.location}</p>

              <h3>Winter Essentials Required</h3>

              <p>
                <strong>Item:</strong> {selectedNgo.item}
              </p>

              <p>
                <strong>Total Required:</strong> {selectedNgo.quantityNeeded}
              </p>

              <p>
                <strong>Already Fulfilled:</strong> {selectedNgo.quantityFulfilled}
              </p>

              <p>
                <strong>Still Needed:</strong> {selectedNgo.remaining}
              </p>

              <p>
                <strong>Status:</strong> {selectedNgo.status}
              </p>

              {selectedNgo.description && (
                <p>
                  <strong>Description:</strong> {selectedNgo.description}
                </p>
              )}

            </div>
          </div>
        </div>
      )}

      {/* Winter shortage map */}
      {!loading && !error && (
        <NeedMap locations={filteredNgos} />
      )}

    </div>
  );
}

export default FindHelp;