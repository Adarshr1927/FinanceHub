// Reusable Loader Component
// Shown while data is being fetched from the backend

import CircularProgress from "@mui/material/CircularProgress";
import "../css/Loader.css";

const Loader = ({ message = "Loading, please wait..." }) => {
  return (
    <div className="loader-wrapper">
      <CircularProgress sx={{ color: "#e53946" }} />
      <p>{message}</p>
    </div>
  );
};

export default Loader;
