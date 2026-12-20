import { useEffect, useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({});
  const [role, setRole] = useState("");
  const [fulfillments, setFulfillments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const token = localStorage.getItem("warmconnectToken");

        if (!token) {
          throw new Error("Please log in to view your dashboard.");
        }

        // Fetch dashboard statistics
        const statsResponse = await fetch(
          "http://localhost:5000/api/dashboard/stats",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const statsResult = await statsResponse.json();

        if (!statsResponse.ok) {
          throw new Error(statsResult.message || "Unable to load statistics");
        }

        setStats(statsResult.data);
        setRole(statsResult.role);

        // Fetch fulfillment records based on role
        let endpoint = "";

        if (statsResult.role === "donor") {
          endpoint = "/api/fulfillments/donor";
        } else if (statsResult.role === "ngo") {
          endpoint = "/api/fulfillments/ngo";
        } else if (statsResult.role === "volunteer") {
          endpoint = "/api/fulfillments/volunteer";
        }

        if (endpoint) {
          const fulfillmentResponse = await fetch(
            `http://localhost:5000${endpoint}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          const fulfillmentResult = await fulfillmentResponse.json();

          if (!fulfillmentResponse.ok) {
            throw new Error(
              fulfillmentResult.message || "Unable to load donation records"
            );
          }

          setFulfillments(fulfillmentResult.data || []);
        }

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboard();
  }, []);

  const dashboardData = {
    donor: [
      { title: "Total Donations", value: stats.totalDonations ?? 0, icon: "🎁" },
      { title: "Blankets Donated", value: stats.totalBlanketsDonated ?? 0, icon: "🧣" },
      { title: "Available Blankets", value: stats.availableBlankets ?? 0, icon: "📦" },
      { title: "Allocated Blankets", value: stats.allocatedBlankets ?? 0, icon: "❤️" },
    ],

    ngo: [
      { title: "Total Requirements", value: stats.totalRequirements ?? 0, icon: "📋" },
      { title: "Blankets Needed", value: stats.totalBlanketsNeeded ?? 0, icon: "🧣" },
      { title: "Blankets Fulfilled", value: stats.totalBlanketsFulfilled ?? 0, icon: "❤️" },
      { title: "Pending Deliveries", value: stats.pendingDeliveries ?? 0, icon: "🚚" },
      { title: "Completed Deliveries", value: stats.completedDeliveries ?? 0, icon: "✅" },
    ],

    volunteer: [
      { title: "Assigned Tasks", value: stats.totalAssignedTasks ?? 0, icon: "📋" },
      { title: "Pending Tasks", value: stats.pendingTasks ?? 0, icon: "⏳" },
      { title: "Delivered Tasks", value: stats.deliveredTasks ?? 0, icon: "🚚" },
      { title: "Completed Tasks", value: stats.completedTasks ?? 0, icon: "✅" },
    ],
  };

  if (loading) {
    return <div className="dashboard-page">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="dashboard-page">{error}</div>;
  }

  return (
    <div className="dashboard-page">

      <section className="dashboard-heading">
        <p>WARMCONNECT OVERVIEW</p>
        <h1>Impact Dashboard</h1>
        <span>
          Every contribution brings warmth to someone in need.
        </span>
      </section>

      {/* STATISTICS */}

      <section className="dashboard-stats">
        {(dashboardData[role] || []).map((stat, index) => (
          <div className="stat-card" key={index}>
            <span>{stat.icon}</span>
            <div>
              <h3>{stat.value}</h3>
              <p>{stat.title}</p>
            </div>
          </div>
        ))}
      </section>

      {/* RECENT DONATIONS */}

      <section className="dashboard-content">

        <div className="recent-donations">
          <h2>Recent Donations</h2>
          <p>Track the progress of winter essentials.</p>

          {fulfillments.length === 0 ? (
            <p>No donation fulfillment records available yet.</p>
          ) : (
            <div className="donation-table">

              <div className="table-header">
                <span>Item</span>
                <span>Quantity</span>
                <span>NGO</span>
                <span>Status</span>
              </div>

              {fulfillments.map((record) => (
                <div className="table-row" key={record._id}>

                  <span>
                    {record.donation?.item || "Winter Essential"}
                  </span>

                  <span>{record.quantity}</span>

                  <span>
                    {record.ngo?.name || "NGO"}
                  </span>

                  <span>
                    <b className={`status ${record.status}`}>
                      {record.status}
                    </b>
                  </span>

                </div>
              ))}

            </div>
          )}
        </div>

        {/* DONATION JOURNEY */}

        <div className="impact-timeline">
          <h2>Donation Journey</h2>
          <p>From your contribution to its destination.</p>

          {fulfillments.length === 0 ? (
            <p>Your donation journey will appear here.</p>
          ) : (
            fulfillments.map((record) => (
              <div className="timeline" key={record._id}>

                <div className="timeline-item">
                  <span className="timeline-dot"></span>
                  <div>
                    <h3>{record.status.toUpperCase()}</h3>
                    <p>
                      {record.donation?.item || "Donation"} —{" "}
                      {record.quantity} units
                    </p>
                  </div>
                </div>

              </div>
            ))
          )}
        </div>

      </section>

      <p className="dashboard-note">
        Live information retrieved from WarmConnect.
      </p>

    </div>
  );
}

export default Dashboard;