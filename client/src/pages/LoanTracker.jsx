import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import LoanStatusTimeline from "../components/LoanStatusTimeline.jsx";
import Loader from "../components/Loader.jsx";
import api from "../services/api.js";
import "../css/LoanTracker.css";
import "../css/PageHeader.css";

const SAMPLE_IDS = ["FH20261001", "FH20261002"];

const LoanTracker = () => {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get("id") || "";

  const [applicationNumber, setApplicationNumber] = useState(initialId);
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchApplication = useCallback(async (appNo) => {
    const trimmed = appNo.trim();
    if (!trimmed) {
      setErrorMessage("Please enter your application number.");
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setApplication(null);

    try {
      const response = await api.get(`/loans/track/${encodeURIComponent(trimmed)}`);
      setApplication(response.data.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Could not find an application with that number."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialId) {
      fetchApplication(initialId);
    }
  }, [initialId, fetchApplication]);

  const handleTrack = (e) => {
    e.preventDefault();
    fetchApplication(applicationNumber);
  };

  const handleSampleClick = (id) => {
    setApplicationNumber(id);
    fetchApplication(id);
  };

  return (
    <main>
      <section className="page-header">
        <div className="page-header-inner">
          <span className="page-header-kicker">Real-Time Status</span>
          <h1>Track Your Loan Application</h1>
          <p>Enter your application number to check verification and disbursal progress.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <form className="tracker-form" onSubmit={handleTrack}>
            <input
              type="text"
              placeholder="e.g. FH20261001"
              value={applicationNumber}
              onChange={(e) => setApplicationNumber(e.target.value)}
            />
            <button type="submit" className="btn-primary">
              Track Status
            </button>
          </form>

          <div className="tracker-samples">
            <span>Try sample IDs:</span>
            {SAMPLE_IDS.map((id) => (
              <button
                key={id}
                type="button"
                className="tracker-sample-chip"
                onClick={() => handleSampleClick(id)}
              >
                {id}
              </button>
            ))}
          </div>

          {errorMessage && (
            <div className="alert-banner alert-error tracker-alert">{errorMessage}</div>
          )}

          {loading && <Loader message="Fetching your application status..." />}

          {application && !loading && (
            <div className="tracker-result">
              <div className="tracker-summary">
                <div>
                  <p>Application Number</p>
                  <h4 className="tracker-mono">{application.applicationNumber}</h4>
                </div>
                <div>
                  <p>Applicant Name</p>
                  <h4>{application.fullName}</h4>
                </div>
                <div>
                  <p>Loan Amount</p>
                  <h4 className="tabular-nums">
                    ₹ {Number(application.loanAmount).toLocaleString("en-IN")}
                  </h4>
                </div>
                <div>
                  <p>Current Status</p>
                  <h4 className="tracker-status">{application.status}</h4>
                </div>
              </div>

              {application.decisionReason && (
                <div className="tracker-decision-note">
                  <strong>Assessment note:</strong> {application.decisionReason}
                </div>
              )}

              <LoanStatusTimeline status={application.status} />
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default LoanTracker;
