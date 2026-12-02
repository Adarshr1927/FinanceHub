import CircularProgress from "@mui/material/CircularProgress";
import "../css/Loader.css";

const Loader = ({ message = "Loading, please wait..." }) => {
  return (
    <div className="loader-wrapper">
      <CircularProgress size={30} sx={{ color: "#0f766e" }} />
      <p>{message}</p>
    </div>
  );
};

export default Loader;
