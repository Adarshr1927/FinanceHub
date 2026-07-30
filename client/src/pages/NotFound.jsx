// 404 Not Found Page
// Shown when the user navigates to a route that doesn't exist

import { Link } from "react-router-dom";
import "../css/NotFound.css";

const NotFound = () => {
  return (
    <main className="not-found">
      <h1>404</h1>
      <p>Oops! The page you are looking for does not exist.</p>
      <Link to="/" className="btn-primary">Go Back Home</Link>
    </main>
  );
};

export default NotFound;
