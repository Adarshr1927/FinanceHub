import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import TrackChangesOutlinedIcon from "@mui/icons-material/TrackChangesOutlined";
import { useAuth } from "../context/AuthContext.jsx";
import "../css/Auth.css";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/dashboard";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email.trim() || !formData.password) {
      setError("Please enter both your email and password.");
      return;
    }

    setSubmitting(true);
    try {
      await login(formData);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <aside className="auth-aside">
        <div>
          <span className="auth-aside-kicker">Borrower Portal</span>
          <h1>Manage your loan applications in one place.</h1>
          <p>
            Sign in with your FinanceHub account to view submitted applications, track instant
            underwriting decisions, and pre-fill future applications.
          </p>

          <div className="auth-highlights">
            <div className="auth-highlight-item">
              <LockOutlinedIcon className="auth-highlight-icon" fontSize="small" />
              <div>
                <strong>JWT-Secured Session</strong>
                <span>Stateless token authentication protects your personal loan records.</span>
              </div>
            </div>
            <div className="auth-highlight-item">
              <TrackChangesOutlinedIcon className="auth-highlight-icon" fontSize="small" />
              <div>
                <strong>Real-Time Application History</strong>
                <span>Review application numbers, estimated EMIs, and status updates anytime.</span>
              </div>
            </div>
          </div>
        </div>

        <p className="auth-aside-foot">
          FinanceHub Digital Lending • Encrypted with bcrypt & signed JWT tokens
        </p>
      </aside>

      <section className="auth-form-panel">
        <div className="auth-card">
          <div className="auth-card-header">
            <h2>Sign in to FinanceHub</h2>
            <p>Enter your registered email and password to continue.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {error && <div className="alert-banner alert-error">{error}</div>}

            <div className="form-group">
              <label htmlFor="login-email">Email Address</label>
              <input
                id="login-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <div className="password-input-wrap">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <VisibilityOffOutlinedIcon fontSize="small" />
                  ) : (
                    <VisibilityOutlinedIcon fontSize="small" />
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary auth-submit-btn" disabled={submitting}>
              {submitting ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account? <Link to="/register">Create one</Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Login;
