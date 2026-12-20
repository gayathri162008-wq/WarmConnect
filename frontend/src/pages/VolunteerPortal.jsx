import { useEffect, useState } from "react";
import API_BASE_URL from "../api";

function VolunteerPortal() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("warmconnectToken");

  // Fetch volunteer tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${API_BASE_URL}/api/fulfillments/volunteer`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to load tasks");
      }

      setTasks(result.data || []);
      setError("");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Update task status
  const updateStatus = async (taskId, status) => {
    try {
      setMessage("");
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/api/fulfillments/${taskId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Status update failed");
      }

      setMessage(result.message);
      await fetchTasks();

    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <h2>Loading your tasks...</h2>;
  }

  return (
    <div style={{ maxWidth: "1000px", margin: "40px auto", padding: "20px" }}>

      <h1>Volunteer Portal</h1>

      <p>Manage your collection and delivery tasks.</p>

      {message && (
        <p style={{ color: "green" }}>{message}</p>
      )}

      {error && (
        <p style={{ color: "red" }}>{error}</p>
      )}

      {tasks.length === 0 ? (
        <h3>No tasks assigned yet.</h3>
      ) : (

        tasks.map((task) => (

          <div
            key={task._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "20px",
              marginTop: "20px"
            }}
          >

            <h2>{task.donation?.item || "Winter Essentials"}</h2>

            <p>
              <strong>Quantity:</strong> {task.quantity}
            </p>

            <p>
              <strong>Donor:</strong> {task.donor?.name || "Donor"}
            </p>

            <p>
              <strong>Collection Location:</strong>{" "}
              {task.donor?.location || "Not available"}
            </p>

            <p>
              <strong>NGO:</strong> {task.ngo?.name || "NGO"}
            </p>

            <p>
              <strong>Delivery Location:</strong>{" "}
              {task.ngo?.location || "Not available"}
            </p>

            <p>
              <strong>Status:</strong> {task.status.toUpperCase()}
            </p>

            {/* Accept task */}
            {task.status === "assigned" && (
              <button
                onClick={() => updateStatus(task._id, "accepted")}
              >
                Accept Task
              </button>
            )}

            {/* Mark as collected */}
            {task.status === "accepted" && (
              <button
                onClick={() => updateStatus(task._id, "collected")}
              >
                Mark as Collected
              </button>
            )}

            {/* Mark as delivered */}
            {task.status === "collected" && (
              <button
                onClick={() => updateStatus(task._id, "delivered")}
              >
                Mark as Delivered
              </button>
            )}

            {task.status === "delivered" && (
              <p style={{ color: "green" }}>
                Waiting for NGO delivery confirmation.
              </p>
            )}

            {task.status === "confirmed" && (
              <p style={{ color: "green" }}>
                Delivery successfully confirmed!
              </p>
            )}

          </div>
        ))
      )}

      <button
        onClick={fetchTasks}
        style={{ marginTop: "20px" }}
      >
        Refresh Tasks
      </button>

    </div>
  );
}

export default VolunteerPortal;