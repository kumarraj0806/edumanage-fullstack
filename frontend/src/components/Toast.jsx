
import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  X,
} from "lucide-react";

const toastConfig = {
  success: {
    icon: CheckCircle2,
    color: "#16a34a",
    background: "#dcfce7",
    defaultTitle: "Success",
  },

  error: {
    icon: AlertCircle,
    color: "#dc2626",
    background: "#fee2e2",
    defaultTitle: "Error",
  },

  warning: {
    icon: AlertTriangle,
    color: "#d97706",
    background: "#fef3c7",
    defaultTitle: "Warning",
  },

  info: {
    icon: Info,
    color: "#2563eb",
    background: "#dbeafe",
    defaultTitle: "Information",
  },
};

function Toast({ toast, onClose }) {
  const {
    id,
    title,
    message,
    type = "success",
    duration = 4000,
  } = toast;

  const config =
    toastConfig[type] || toastConfig.info;

  const Icon = config.icon;

  return (
    <div
      className={`toast toast-${type}`}
      role={type === "error" ? "alert" : "status"}
      aria-atomic="true"
      style={{
        "--toast-color": config.color,
        "--toast-background": config.background,
        "--toast-duration": `${duration}ms`,
      }}
    >
      <div className="toast-body">
        <div
          className="toast-icon"
          aria-hidden="true"
        >
          <Icon size={23} />
        </div>

        <div className="toast-content">
          <h4 className="toast-title">
            {title || config.defaultTitle}
          </h4>

          {message && (
            <p className="toast-message">
              {message}
            </p>
          )}
        </div>

        <button
          type="button"
          className="toast-close-btn"
          onClick={() => onClose(id)}
          aria-label="Dismiss notification"
          title="Dismiss notification"
        >
          <X size={18} />
        </button>
      </div>

      <div
        className="toast-progress-track"
        aria-hidden="true"
      >
        <div className="toast-progress-fill" />
      </div>
    </div>
  );
}

export default Toast;
