
import { useEffect, useState } from "react";
import "./FindHelp.css";
import NeedMap from "../components/NeedMap";

function FindHelp() {
  const [searchText, setSearchText] = useState("");
  const [selectedItem, setSelectedItem] = useState("");
  const [selectedNgo, setSelectedNgo] = useState(null);

  const [requirements, setRequirements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch real NGO requirements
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
          "http://localhost:5000/api/requirements",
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

  // Convert backend data into display data
  const ngos = requirements.map((requirement) => {
    const remaining =
      requirement.quantityNeeded - requirement.quantityFulfilled;

    return {
      id: requirement._id,
      name: requirement.ngo?.name || "Registered NGO",
      location: requirement.location,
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
      position: null,
    };
  });

  // Search and filter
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

      {/* Loading */}
      {loading && (
        <p>Loading NGO requirements...</p>
      )}

      {/* Error */}
      {!loading && error && (
        <p className="no-results">{error}</p>
      )}

      {/* NGO Cards */}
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

      {/* NGO Details Popup */}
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

              <p><strong>Item:</strong> {selectedNgo.item}</p>

              <p>
                <strong>Total Required:</strong>{" "}
                {selectedNgo.quantityNeeded}
              </p>

              <p>
                <strong>Already Fulfilled:</strong>{" "}
                {selectedNgo.quantityFulfilled}
              </p>

              <p>
                <strong>Still Needed:</strong>{" "}
                {selectedNgo.remaining}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {selectedNgo.status}
              </p>

              {selectedNgo.description && (
                <p>
                  <strong>Description:</strong>{" "}
                  {selectedNgo.description}
                </p>
              )}

            </div>

          </div>

        </div>

      )}

      {!loading && !error && (
        <NeedMap locations={filteredNgos} />
      )}

    </div>
  );
}

export default FindHelp;