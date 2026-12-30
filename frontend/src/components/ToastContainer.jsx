
import Toast from "./Toast";

import "../styles/toast.css";

function ToastContainer({
  toasts = [],
  onRemoveToast,
}) {
  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      className="toast-container"
      role="region"
      aria-label="Notifications"
    >
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          toast={toast}
          onClose={onRemoveToast}
        />
      ))}
    </div>
  );
}

export default ToastContainer;
