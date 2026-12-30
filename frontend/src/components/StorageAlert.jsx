import { AlertTriangle, RefreshCw } from "lucide-react";
import "../styles/storage.css";

function StorageAlert({ message, onRetry }) {
  if (!message) return null;

  return (
    <div className="storage-alert" role="alert">
      <div className="storage-alert-icon"><AlertTriangle size={24} /></div>
      <div className="storage-alert-content">
        <h3>Unable to load student records</h3>
        <p>{message}</p>
        <p className="storage-alert-note">Your records remain in MySQL. Retry after checking the server connection.</p>
      </div>
      <button className="btn-secondary" type="button" onClick={onRetry}>
        <RefreshCw size={16} /> Retry
      </button>
    </div>
  );
}

export default StorageAlert;
