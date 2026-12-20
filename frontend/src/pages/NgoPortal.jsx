import { useState, useEffect } from "react";
import API_BASE_URL from "../api";
import "./NgoPortal.css";
import donationImage from "../assets/image.png";

function NgoPortal() {
  const [requirements, setRequirements] = useState([]);
  const [matches, setMatches] = useState({});
  const [acceptQuantities, setAcceptQuantities] = useState({});
  const [volunteers, setVolunteers] = useState([]);
  const [fulfillments, setFulfillments] = useState([]);
  const [volunteerSelections, setVolunteerSelections] = useState({});

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [accepting, setAccepting] = useState("");
  const [assigning, setAssigning] = useState("");
  const [confirming, setConfirming] = useState("");

  const [formData, setFormData] = useState({
    location: "",
    item: "",
    quantityNeeded: "",
    urgency: "",
    description: "",
  });

  const token = localStorage.getItem("warmconnectToken");

  // Fetch NGO requirements, matching donations, volunteers and fulfillments
  async function fetchPortalData() {
    try {
      setError("");

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      // Fetch NGO requirements
      const response = await fetch(
        `${API_BASE_URL}/api/requirements/my`,
        { headers }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to fetch requirements");
      }

      const requirementList = result.data || [];
      setRequirements(requirementList);

      // Fetch matching donations for every requirement
      const matchResults = await Promise.all(
        requirementList.map(async (requirement) => {
          try {
            const matchResponse = await fetch(
              `${API_BASE_URL}/api/matches/${requirement._id}`,
              { headers }
            );

            const matchData = await matchResponse.json();

            if (!matchResponse.ok) {
              throw new Error(
                matchData.message || "Unable to fetch matching donations"
              );
            }

            return {
              requirementId: requirement._id,
              donations: (matchData.matches || []).map((donation) => ({
                ...donation,
                _id: donation.donationId,
                quantity: donation.availableQuantity,
                quantityRemaining: donation.availableQuantity,
              })),
            };
          } catch (err) {
            console.error("Matching error:", err.message);

            return {
              requirementId: requirement._id,
              donations: [],
            };
          }
        })
      );

      const matchMap = {};

      matchResults.forEach((item) => {
        matchMap[item.requirementId] = item.donations;
      });

      setMatches(matchMap);

      // Fetch registered volunteers and NGO fulfillment records
      const [volunteerResponse, fulfillmentResponse] = await Promise.all([
        fetch(`${API_BASE_URL}/api/auth/volunteers`, { headers }),
        fetch(`${API_BASE_URL}/api/fulfillments/ngo`, { headers }),
      ]);

      const volunteerData = await volunteerResponse.json();
      const fulfillmentData = await fulfillmentResponse.json();

      if (!volunteerResponse.ok) {
        throw new Error(
          volunteerData.message || "Unable to fetch volunteers"
        );
      }

      if (!fulfillmentResponse.ok) {
        throw new Error(
          fulfillmentData.message || "Unable to fetch fulfillment records"
        );
      }

      setVolunteers(volunteerData.data || []);
      setFulfillments(fulfillmentData.data || []);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      fetchPortalData();
    } else {
      setError("Please log in to access the NGO Portal.");
      setLoading(false);
    }
  }, []);

  // Handle form changes
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // Submit requirement
  async function handleSubmit(e) {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/requirements`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            quantityNeeded: Number(formData.quantityNeeded),
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to publish requirement");
      }

      setMessage("Requirement published successfully!");

      setFormData({
        location: "",
        item: "",
        quantityNeeded: "",
        urgency: "",
        description: "",
      });

      await fetchPortalData();

    } catch (err) {
      setError(err.message);
    }
  }

  // Handle acceptance quantity
  function handleQuantityChange(donationId, value) {
    setAcceptQuantities((previous) => ({
      ...previous,
      [donationId]: value,
    }));
  }

  // Accept matching donation
  async function handleAcceptDonation(requirementId, donation) {
    setMessage("");
    setError("");

    const availableQuantity =
      donation.quantityRemaining ?? donation.quantity;

    const quantity = Number(
      acceptQuantities[donation._id] || availableQuantity
    );

    if (!Number.isInteger(quantity) || quantity < 1) {
      setError("Please enter a valid quantity.");
      return;
    }

    if (quantity > availableQuantity) {
      setError("Accepted quantity cannot exceed available donation quantity.");
      return;
    }

    const requirement = requirements.find(
      (item) => item._id === requirementId
    );

    if (!requirement) {
      setError("Requirement not found.");
      return;
    }

    const remaining =
      requirement.quantityNeeded - requirement.quantityFulfilled;

    if (quantity > remaining) {
      setError(`Only ${remaining} items are still required.`);
      return;
    }

    setAccepting(donation._id);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/matches/${requirementId}/accept`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            donationId: donation._id,
            quantity,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to accept donation");
      }

      setMessage(
        `Donation accepted successfully! ${quantity} items allocated.`
      );

      setAcceptQuantities((previous) => ({
        ...previous,
        [donation._id]: "",
      }));

      await fetchPortalData();

    } catch (err) {
      setError(err.message);
    } finally {
      setAccepting("");
    }
  }

  // Handle volunteer dropdown
  function handleVolunteerChange(fulfillmentId, volunteerId) {
    setVolunteerSelections((previous) => ({
      ...previous,
      [fulfillmentId]: volunteerId,
    }));
  }

  // Assign volunteer to fulfillment
  async function handleAssignVolunteer(fulfillmentId) {
    setMessage("");
    setError("");

    const volunteerId = volunteerSelections[fulfillmentId];

    if (!volunteerId) {
      setError("Please select a volunteer first.");
      return;
    }

    setAssigning(fulfillmentId);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/fulfillments/${fulfillmentId}/assign`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ volunteerId }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to assign volunteer");
      }

      setMessage("Volunteer assigned successfully!");

      await fetchPortalData();

    } catch (err) {
      setError(err.message);
    } finally {
      setAssigning("");
    }
  }

  // NGO confirms delivery
  async function handleConfirmDelivery(fulfillmentId) {
    setMessage("");
    setError("");

    setConfirming(fulfillmentId);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/fulfillments/${fulfillmentId}/confirm`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to confirm delivery");
      }

      setMessage("Delivery confirmed successfully!");

      await fetchPortalData();

    } catch (err) {
      setError(err.message);
    } finally {
      setConfirming("");
    }
  }

  return (
    <div className="ngo-page">

      <section className="ngo-heading">
        <p>SUPPORT YOUR COMMUNITY</p>
        <h1>NGO Portal</h1>
        <span>
          Share your community's winter needs and connect
          with people ready to help.
        </span>
      </section>

      <section className="ngo-form-container">

        <div className="ngo-form-info">

          <h2>Publish a Requirement</h2>

          <p>
            Tell donors what your organisation needs.
            Your requirements help connect winter essentials
            with communities that need them.
          </p>

          <div className="ngo-info-point">
            <span>01</span>
            <div>
              <h3>Share your needs</h3>
              <p>List the winter essentials your community requires.</p>
            </div>
          </div>

          <div className="ngo-info-image">
            <img
              src={donationImage}
              alt="Winter essentials being prepared for community donations"
            />
          </div>

          <div className="ngo-info-point">
            <span>02</span>
            <div>
              <h3>Set your priority</h3>
              <p>Tell donors how urgent your requirement is.</p>
            </div>
          </div>

          <div className="ngo-info-point">
            <span>03</span>
            <div>
              <h3>Connect with donors</h3>
              <p>Receive support through WarmConnect.</p>
            </div>
          </div>

        </div>

        <div className="ngo-form-card">

          <h2>Requirement Details</h2>
          <p>Enter your organisation's requirements.</p>

          <form onSubmit={handleSubmit}>

            <label>Location</label>
            <input
              type="text"
              name="location"
              placeholder="Enter city or area"
              value={formData.location}
              onChange={handleChange}
              required
            />

            <label>Winter Essential Required</label>
            <select
              name="item"
              value={formData.item}
              onChange={handleChange}
              required
            >
              <option value="">Select an item</option>
              <option value="Blankets">Blankets</option>
              <option value="Sweaters">Sweaters</option>
              <option value="Jackets">Jackets</option>
              <option value="Winter Kits">Winter Kits</option>
              <option value="Other">Other</option>
            </select>

            <label>Required Quantity</label>
            <input
              type="number"
              name="quantityNeeded"
              min="1"
              placeholder="Enter quantity"
              value={formData.quantityNeeded}
              onChange={handleChange}
              required
            />

            <label>Urgency Level</label>
            <select
              name="urgency"
              value={formData.urgency}
              onChange={handleChange}
              required
            >
              <option value="">Select urgency</option>
              <option value="critical">Critical Priority</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>

            <label>Additional Details</label>
            <textarea
              name="description"
              rows="3"
              placeholder="Describe your community's needs..."
              value={formData.description}
              onChange={handleChange}
            />

            <button type="submit">
              Publish Requirement
            </button>

          </form>

          {message && (
            <p style={{ color: "green", marginTop: "15px" }}>
              {message}
            </p>
          )}

          {error && (
            <p style={{ color: "red", marginTop: "15px" }}>
              {error}
            </p>
          )}

        </div>

      </section>

      {/* PUBLISHED REQUIREMENTS */}

      <section className="published-requirements">

        <div className="published-heading">
          <p>YOUR SUBMISSIONS</p>
          <h2>Published Requirements</h2>
        </div>

        {loading ? (

          <p>Loading your requirements...</p>

        ) : requirements.length === 0 ? (

          <div className="empty-requirements">
            <span>ðŸ“‹</span>
            <h3>No requirements published yet</h3>
            <p>
              Your submitted winter requirements will appear here.
            </p>
          </div>

        ) : (

          <div className="requirement-grid">

            {requirements.map((requirement) => {

              const remaining =
                requirement.quantityNeeded - requirement.quantityFulfilled;

              const matchingDonations =
                matches[requirement._id] || [];

              return (
                <div
                  className="requirement-card"
                  key={requirement._id}
                >

                  <span
                    className={`ngo-priority ${requirement.urgency}`}
                  >
                    {requirement.urgency} Priority
                  </span>

                  <h3>{requirement.item}</h3>

                  <p>ðŸ“ {requirement.location}</p>

                  <h4>Requirement Progress</h4>

                  <p>
                    Quantity Required: {requirement.quantityNeeded}
                  </p>

                  <p>
                    Fulfilled: {requirement.quantityFulfilled} /{" "}
                    {requirement.quantityNeeded}
                  </p>

                  <p>
                    Remaining: {remaining}
                  </p>

                  <p>
                    Status:{" "}
                    <strong>
                      {requirement.status.replace("_", " ")}
                    </strong>
                  </p>

                  {requirement.description && (
                    <p className="requirement-description">
                      {requirement.description}
                    </p>
                  )}

                  <hr />

                  <h4>Matching Donor Contributions</h4>

                  {requirement.status === "fulfilled" ? (

                    <p>âœ… This requirement has been completely fulfilled!</p>

                  ) : matchingDonations.length === 0 ? (

                    <p>No matching donations available yet.</p>

                  ) : (

                    matchingDonations.map((donation) => {

                      const availableQuantity =
                        donation.quantityRemaining ?? donation.quantity;

                      const maximumAcceptable = Math.min(
                        availableQuantity,
                        remaining
                      );

                      return (
                        <div
                          key={donation._id}
                          style={{
                            border: "1px solid #ddd",
                            padding: "12px",
                            borderRadius: "8px",
                            marginTop: "12px",
                          }}
                        >

                          <p>
                            <strong>Item:</strong> {donation.item}
                          </p>

                          <p>
                            <strong>Donor:</strong>{" "}
                            {donation.donor?.name || "Donor"}
                          </p>

                          <p>
                            <strong>Available Quantity:</strong>{" "}
                            {availableQuantity}
                          </p>

                          <p>
                            <strong>Location:</strong>{" "}
                            {donation.location}
                          </p>

                          <label>Quantity to Accept</label>

                          <input
                            type="number"
                            min="1"
                            max={maximumAcceptable}
                            value={acceptQuantities[donation._id] ?? ""}
                            placeholder={`Maximum ${maximumAcceptable}`}
                            onChange={(e) =>
                              handleQuantityChange(
                                donation._id,
                                e.target.value
                              )
                            }
                          />

                          <button
                            type="button"
                            disabled={accepting === donation._id}
                            onClick={() =>
                              handleAcceptDonation(
                                requirement._id,
                                donation
                              )
                            }
                          >
                            {accepting === donation._id
                              ? "Accepting..."
                              : "Accept Donation"}
                          </button>

                        </div>
                      );
                    })

                  )}

                </div>
              );
            })}

          </div>

        )}

      </section>

      {/* VOLUNTEER ASSIGNMENT AND DELIVERY MANAGEMENT */}

      <section className="published-requirements">

        <div className="published-heading">
          <p>COLLECTION AND DELIVERY</p>
          <h2>Volunteer Assignment & Tracking</h2>
        </div>

        {message && (
          <p className="fulfillment-message">{message}</p>
        )}

        {error && (
          <p className="fulfillment-error">{error}</p>
        )}

        {fulfillments.length === 0 ? (

          <div className="empty-requirements">
            <span>ðŸ“¦</span>
            <h3>No accepted donations yet</h3>
            <p>
              Once you accept a donor contribution, its fulfillment
              details will appear here.
            </p>
          </div>

        ) : (

          <div className="fulfillment-grid">

            {fulfillments.map((fulfillment) => (

              <div
                className="fulfillment-card"
                key={fulfillment._id}
              >

                <span className={`fulfillment-status ${fulfillment.status}`}>
                  {fulfillment.status.replace("_", " ")}
                </span>

                <h3>
                  {fulfillment.donation?.item || "Winter Essential"}
                </h3>

                <p>
                  <strong>Quantity:</strong> {fulfillment.quantity}
                </p>

                <p>
                  <strong>Donor:</strong>{" "}
                  {fulfillment.donor?.name || "Donor"}
                </p>

                <p>
                  <strong>Donor Location:</strong>{" "}
                  {fulfillment.donor?.location || "Not available"}
                </p>

                <hr />

                {fulfillment.volunteer ? (

                  <div className="assigned-volunteer">

                    <h4>Assigned Volunteer</h4>

                    <p>
                      <strong>Name:</strong> {fulfillment.volunteer.name}
                    </p>

                    <p>
                      <strong>Phone:</strong>{" "}
                      {fulfillment.volunteer.phone || "Not available"}
                    </p>

                    <p>
                      <strong>Location:</strong>{" "}
                      {fulfillment.volunteer.location || "Not available"}
                    </p>

                  </div>

                ) : fulfillment.status === "pending" ? (

                  <div className="volunteer-assignment">

                    <h4>Assign a Volunteer</h4>

                    {volunteers.length === 0 ? (

                      <p>No registered volunteers available yet.</p>

                    ) : (

                      <>
                        <select
                          value={
                            volunteerSelections[fulfillment._id] || ""
                          }
                          onChange={(e) =>
                            handleVolunteerChange(
                              fulfillment._id,
                              e.target.value
                            )
                          }
                        >
                          <option value="">Select a volunteer</option>

                          {volunteers.map((volunteer) => (

                            <option
                              key={volunteer._id}
                              value={volunteer._id}
                            >
                              {volunteer.name} - {volunteer.location}
                            </option>

                          ))}

                        </select>

                        <button
                          type="button"
                          disabled={assigning === fulfillment._id}
                          onClick={() =>
                            handleAssignVolunteer(fulfillment._id)
                          }
                        >
                          {assigning === fulfillment._id
                            ? "Assigning..."
                            : "Assign Volunteer"}
                        </button>
                      </>

                    )}

                  </div>

                ) : null}

                <hr />

                <h4>Delivery Progress</h4>

                <p>
                  <strong>Status:</strong>{" "}
                  {fulfillment.status.replace("_", " ")}
                </p>

                {fulfillment.status === "pending" && (
                  <p>Waiting for volunteer assignment.</p>
                )}

                {fulfillment.status === "assigned" && (
                  <p>Volunteer assigned. Waiting for collection.</p>
                )}

                {fulfillment.status === "collected" && (
                  <p>Donation collected. Waiting for delivery.</p>
                )}

                {fulfillment.status === "delivered" && (

                  <div>
                    <p>Donation delivered! Please confirm receipt.</p>

                    <button
                      type="button"
                      disabled={confirming === fulfillment._id}
                      onClick={() =>
                        handleConfirmDelivery(fulfillment._id)
                      }
                    >
                      {confirming === fulfillment._id
                        ? "Confirming..."
                        : "Confirm Delivery"}
                    </button>
                  </div>

                )}

                {fulfillment.status === "confirmed" && (

                  <p className="delivery-complete">
                    âœ… Delivery successfully confirmed!
                  </p>

                )}

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default NgoPortal;
