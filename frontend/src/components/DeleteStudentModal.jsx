import { useState } from "react";
import {
  Trash2,
  AlertTriangle,
  X,
  AlertCircle,
} from "lucide-react";

import Modal from "./Modal";

const yearLabels = {
  "1": "1st Year",
  "2": "2nd Year",
  "3": "3rd Year",
  "4": "4th Year",
};

function DeleteStudentModal({
  student,
  isOpen,
  onClose,
  onDeleteStudent,
}) {
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!student || !isOpen) {
    return null;
  }

  function getInitials(name) {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase();
  }

  function handleClose() {
    if (submitting) return;
    setError("");
    onClose();
  }

  async function handleDelete() {
    if (submitting) return;
    setError("");
    setSubmitting(true);
    let result;
    try {
      result = await onDeleteStudent(student.id);
    } catch (error) {
      result = { success: false, message: error.message || "Unable to delete the record." };
    } finally {
      setSubmitting(false);
    }

    if (result.success) {
      setError("");
      onClose();
    } else {
      setError(
        result.message || "Unable to delete student."
      );
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Delete Student"
      description="Confirm student record deletion."
      icon={Trash2}
      size="small"
    >
      <div className="delete-confirmation">
        <div className="delete-warning-icon">
          <Trash2 size={32} />
        </div>

        <div className="delete-confirmation-heading">
          <h3>Delete Student?</h3>

          <p>
            Are you sure you want to delete this
            student record?
          </p>
        </div>

        {/* Selected student information */}

        <div className="delete-student-preview">
          <div className="delete-student-avatar">
            {getInitials(student.fullName)}
          </div>

          <div className="delete-student-info">
            <h4>{student.fullName}</h4>

            <p>{student.rollNumber}</p>

            <p>{student.department}</p>

            <span>
              {yearLabels[student.academicYear]}
              {" · "}
              Section {student.section}
            </span>
          </div>
        </div>

        {/* Deletion warning */}

        <div className="delete-warning">
          <AlertTriangle size={20} />

          <div>
            <strong>This action cannot be undone.</strong>

            <p>
              The selected student record will be
              removed from the system.
            </p>
          </div>
        </div>

        {/* Error message */}

        {error && (
          <div className="validation-alert" role="alert">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {/* Confirmation buttons */}

        <div className="delete-modal-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={handleClose}
            disabled={submitting}
            autoFocus
          >
            <X size={18} />
            Cancel
          </button>

          <button
            type="button"
            className="btn-danger"
            onClick={handleDelete}
            disabled={submitting}
          >
            <Trash2 size={18} />
            {submitting ? "Deleting…" : "Delete Student"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default DeleteStudentModal;