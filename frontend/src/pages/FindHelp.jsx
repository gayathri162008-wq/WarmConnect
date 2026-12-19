
import { useState } from "react";
import "./FindHelp.css";
import NeedMap from "../components/NeedMap";

function FindHelp() {
  const [searchText, setSearchText] = useState("");
  const [selectedItem, setSelectedItem] = useState("");
  const [selectedNgo, setSelectedNgo] = useState(null);

  const ngos = [
    {
      name: "Hope Foundation",
      location: "Kukatpally, Hyderabad",
      urgency: "High Priority",
      level: "high",
      items: ["Blankets: 50", "Sweaters: 30"],
      categories: ["Blankets", "Sweaters"],
      position: [17.4849, 78.4138],
    },
    {
      name: "Helping Hands NGO",
      location: "Miyapur, Hyderabad",
      urgency: "Medium Priority",
      level: "medium",
      items: ["Jackets: 25", "Blankets: 40"],
      categories: ["Jackets", "Blankets"],
      position: [17.4968, 78.3568],
    },
    {
      name: "Care & Share Foundation",
      location: "Bachupally, Hyderabad",
      urgency: "High Priority",
      level: "high",
      items: ["Sweaters: 60", "Winter Kits: 20"],
      categories: ["Sweaters", "Winter Kits"],
      position: [17.5449, 78.3850],
    },
  ];

  // SEARCH AND FILTER

  const filteredNgos = ngos.filter((ngo) => {
    const matchesSearch =
      ngo.location.toLowerCase().includes(searchText.toLowerCase()) ||
      ngo.name.toLowerCase().includes(searchText.toLowerCase());

    const matchesItem =
      selectedItem === "" ||
      ngo.categories.includes(selectedItem);

    return matchesSearch && matchesItem;
  });

  return (
    <div className="find-help-page">

      {/* PAGE HEADING */}

      <section className="find-help-heading">
        <h1>Find Winter Support</h1>
        <p>
          Discover NGOs and communities that need
          winter essentials in your area.
        </p>
      </section>

      {/* SEARCH SECTION */}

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
        </select>

        <button
          type="button"
          onClick={() => setSearchText(searchText.trim())}
        >
          Search
        </button>

      </section>

      {/* NGO CARDS */}

      <section className="ngo-list">

        {filteredNgos.length > 0 ? (

          filteredNgos.map((ngo, index) => (

            <div className="ngo-card" key={index}>

              <span className={`urgency ${ngo.level}`}>
                {ngo.urgency}
              </span>

              <h2>{ngo.name}</h2>

              <p className="ngo-location">
                📍 {ngo.location}
              </p>

              <p>Winter Essentials Needed</p>

              <div className="ngo-items">
                {ngo.items.map((item, i) => (
                  <span key={i}>{item}</span>
                ))}
              </div>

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

      {/* NGO DETAILS AND LOCATION POPUP */}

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

            {/* LEFT SIDE: NGO DETAILS */}

            <div className="ngo-details">

              <span className={`urgency ${selectedNgo.level}`}>
                {selectedNgo.urgency}
              </span>

              <h2>{selectedNgo.name}</h2>

              <p>📍 {selectedNgo.location}</p>

              <h3>Winter Essentials Required</h3>

              {selectedNgo.items.map((item, index) => (
                <p key={index}>• {item}</p>
              ))}

              <p className="demo-note">
                Sample requirement data for demonstration.
              </p>

            </div>

            {/* RIGHT SIDE: LOCATION MAP */}

            <div className="ngo-location-map">

              <h3>NGO Location</h3>

              <NeedMap selectedLocation={selectedNgo} />

            </div>

          </div>

        </div>

      )}

      {/* MAIN FILTERED MAP */}

      <NeedMap locations={filteredNgos} />

    </div>
  );
}

export default FindHelp;

