import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AddIcon from "@mui/icons-material/Add";
import Loader from "../components/Loader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";
import "../css/Dashboard.css";

const Dashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyLoans = async () => {
      try {
        const res = await api.get("/loans/my");
        setApplications(res.data.data || []);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load your loan applications.");
      } finally {
        setLoading(false);
      }
    };
    fetchMyLoans();
  }, []);

  const approvedCount = applications.filter(
    (app) => app.status === "Approved" || app.status === "Disbursed"
  ).length;
  const totalRequested = applications.reduce((sum, app) => sum + Number(app.loanAmount || 0), 0);

  const getStatusClass = (status = "") =>
    `status-badge status-${status.toLowerCase().replace(/\s+/g, "-")}`;

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <main>
      <section className="dashboard-header">
        <div className="container dashboard-header-inner">
          <div>
            <span className="dashboard-kicker">Borrower Dashboard</span>
            <h1>Welcome back, {user?.fullName}</h1>
            <p>
              {user?.email} {user?.phone ? `• +91 ${user.phone}` : ""}
            </p>
          </div>

          <div className="dashboard-header-actions">
            <Link to="/loan-tracker" className="btn-outline">
              Track by Number
            </Link>
            <Link to="/apply-loan" className="btn-primary">
              <AddIcon fontSize="small" /> New Loan Application
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="dashboard-stats-grid">
            <div className="dashboard-stat-card">
              <span>Total Applications</span>
              <strong className="tabular-nums">{applications.length}</strong>
            </div>
            <div className="dashboard-stat-card">
              <span>Approved / Disbursed</span>
              <strong className="tabular-nums">{approvedCount}</strong>
            </div>
            <div className="dashboard-stat-card">
              <span>Total Amount Requested</span>
              <strong className="tabular-nums">
                ₹ {totalRequested.toLocaleString("en-IN")}
              </strong>
            </div>
            <div className="dashboard-stat-card">
              <span>Latest Status</span>
              <strong>{applications[0]?.status || "No applications"}</strong>
            </div>
          </div>

          {error && (
            <div className="alert-banner alert-error" style={{ marginBottom: 20 }}>
              {error}
            </div>
          )}

          <div className="dashboard-panel">
            <div className="dashboard-panel-header">
              <h2>Your Loan Applications</h2>
              <span>Authenticated via JWT</span>
            </div>

            {loading ? (
              <Loader message="Loading your applications..." />
            ) : applications.length === 0 ? (
              <div className="dashboard-empty">
                <h3>No loan applications yet</h3>
                <p>
                  Submit your first application to receive an instant eligibility decision and track
                  progress here.
                </p>
                <Link to="/apply-loan" className="btn-primary">
                  Apply for a Personal Loan
                </Link>
              </div>
            ) : (
              <div className="dashboard-table-wrap">
                <table className="dashboard-table">
                  <thead>
                    <tr>
                      <th>Application No.</th>
                      <th>Date</th>
                      <th>Loan Amount</th>
                      <th>Est. EMI</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map((app) => (
                      <tr key={app._id}>
                        <td className="app-number-mono">{app.applicationNumber}</td>
                        <td>{formatDate(app.createdAt)}</td>
                        <td className="tabular-nums">
                          ₹ {Number(app.loanAmount).toLocaleString("en-IN")}
                        </td>
                        <td className="tabular-nums">
                          {app.estimatedEmi > 0
                            ? `₹ ${Number(app.estimatedEmi).toLocaleString("en-IN")}/mo`
                            : "—"}
                        </td>
                        <td>
                          <span className={getStatusClass(app.status)}>{app.status}</span>
                        </td>
                        <td>
                          <Link
                            to={`/loan-tracker?id=${encodeURIComponent(app.applicationNumber)}`}
                            className="dashboard-track-link"
                          >
                            View timeline →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
