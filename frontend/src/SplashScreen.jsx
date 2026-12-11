
import { FaBriefcase, FaArrowTrendUp } from "react-icons/fa6";
import "./SplashScreen.css";

function SplashScreen() {
  return (
    <div className="splash-screen">
      <div className="splash-content">

        <div className="logo-icon">
          <FaBriefcase className="briefcase" />
          <FaArrowTrendUp className="trend-icon" />
        </div>

        <h1 className="logo-text">
          Job<span>Nexa</span>
        </h1>

        <p className="tagline">
          Discover Opportunities. Build Your Future.
        </p>

        <div className="loader"></div>

        <p className="loading-text">Loading...</p>

      </div>
    </div>
  );
}

export default SplashScreen;
