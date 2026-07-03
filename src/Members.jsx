import { useNavigate } from "react-router-dom";

function Members() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        background: "#f5f5f5",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "30px",
        }}
      >
        <h2 style={{ color: "#0d6efd" }}>Libris Admin</h2>

        <button
          onClick={() => navigate("/")}
          style={{
            background: "#8B0000",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      {/* Card */}
      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "8px",
          boxShadow: "0px 0px 10px rgba(0,0,0,.2)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "20px",
          }}
        >
          <h2>Manage Members</h2>

          <button
            style={{
              background: "#0d6efd",
              color: "white",
              border: "none",
              padding: "10px 18px",
              borderRadius: "5px",
            }}
          >
            + Add Member
          </button>
        </div>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead
            style={{
              background: "#f1f1f1",
            }}
          >
            <tr>
              <th style={{ padding: "12px" }}>Member ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td style={{ padding: "15px" }}>M001</td>
              <td>Pooja</td>
              <td>BCA</td>
              <td>9876543210</td>

              <td>
                <button
                  style={{
                    background: "#0d6efd",
                    color: "white",
                    border: "none",
                    padding: "7px 12px",
                    marginRight: "10px",
                    borderRadius: "5px",
                  }}
                >
                  Edit
                </button>

                <button
                  style={{
                    background: "#dc3545",
                    color: "white",
                    border: "none",
                    padding: "7px 12px",
                    borderRadius: "5px",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>

        <button
          onClick={() => navigate("/dashboard")}
          style={{
            marginTop: "20px",
            background: "#6c757d",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: "5px",
          }}
        >
          Back
        </button>
      </div>
    </div>
  );
}

export default Members;