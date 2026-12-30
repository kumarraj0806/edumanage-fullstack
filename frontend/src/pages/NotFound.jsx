
import {
  MapPinOff,
  LayoutDashboard,
} from "lucide-react";

import { Link } from "react-router-dom";

import "../styles/not-found.css";

function NotFound() {
  return (
    <section className="not-found-page">
      <div className="not-found-card">
        <div className="not-found-icon">
          <MapPinOff size={36} aria-hidden="true" />
        </div>

        <span className="not-found-code">
          404
        </span>

        <h2>Page Not Found</h2>

        <p>
          The page you are looking for does not
          exist or may have been moved.
        </p>

        <Link to="/" className="btn-primary">
          <LayoutDashboard
            size={18}
            aria-hidden="true"
          />
          Back to Dashboard
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
