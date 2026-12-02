import { Link } from "react-router-dom";
import "../css/NotFound.css";

const NotFound = () => {
  return (
    <main className="not-found">
      <span className="not-found-code">404</span>
      <h1>Page not found</h1>
      <p>The page you requested does not exist or may have been moved.</p>
      <Link to="/" className="btn-primary">
        Back to Home
      </Link>
    </main>
  );
};

export default NotFound;
