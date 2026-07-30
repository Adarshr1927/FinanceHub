// Loan Tracker Page
// Lets the user enter their application number and see the current loan status

import { useState } from "react";
import LoanStatusTimeline from "../components/LoanStatusTimeline.jsx";
import Loader from "../components/Loader.jsx";
import api from "../services/api.js";
import "../css/LoanTracker.css";
import "../css/PageHeader.css";

const LoanTracker = () => {
  const [applicationNumber, setApplicationNumber] = useState("");
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleTrack = async (e) => {
    e.preventDefault();

    if (!applicationNumber.trim()) {
      setErrorMessage("Please enter your application number");
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setApplication(null);

    try {
      const response = await api.get(`/loans/track/${applicationNumber.trim()}`);
      setApplication(response.data.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Could not find an application with that number"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <section className="page-header">
        <h1>Track Your Loan Application</h1>
        <p>Enter your application number below to check your current loan status.</p>
      </section>

      <section className="section">
        <form className="tracker-form" onSubmit={handleTrack}>
          <input
            type="text"
            placeholder="e.g. FH20261234"
            value={applicationNumber}
            onChange={(e) => setApplicationNumber(e.target.value)}
          />
          <button type="submit" className="btn-primary">Track Status</button>
        </form>

        {errorMessage && <p className="tracker-error">{errorMessage}</p>}

        {loading && <Loader message="Fetching your application status..." />}

        {application && !loading && (
          <div className="tracker-result">
            <div className="tracker-summary">
              <div>
                <p>Application Number</p>
                <h4>{application.applicationNumber}</h4>
              </div>
              <div>
                <p>Applicant Name</p>
                <h4>{application.fullName}</h4>
              </div>
              <div>
                <p>Loan Amount</p>
                <h4>₹ {Number(application.loanAmount).toLocaleString("en-IN")}</h4>
              </div>
              <div>
                <p>Current Status</p>
                <h4 className="tracker-status">{application.status}</h4>
              </div>
            </div>

            <LoanStatusTimeline status={application.status} />
          </div>
        )}
      </section>
    </main>
  );
};

export default LoanTracker;
