import { useEffect, useRef, useId } from "react";
import { X } from "lucide-react";

import "../styles/modal.css";

function Modal({
  isOpen,
  onClose,
  title,
  description,
  icon: Icon,
  children,
  size = "large",
}) {
  const dialogRef = useRef(null);

  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !isOpen) {
      return;
    }

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow = previousOverflow;

      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, [isOpen]);

  function handleCancel(event) {
    event.preventDefault();
    onClose();
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  if (!isOpen) {
    return null;
  }

  return (
    <dialog
      ref={dialogRef}
      className={`modal-dialog modal-${size}`}
      aria-labelledby={titleId}
      aria-describedby={
        description ? descriptionId : undefined
      }
      onCancel={handleCancel}
      onClick={handleBackdropClick}
    >
      <div className="modal-container">
        {/* Modal header */}

        <div className="modal-header">
          <div className="modal-heading">
            {Icon && (
              <div className="modal-header-icon">
                <Icon size={24} />
              </div>
            )}

            <div>
              <h2 id={titleId}>{title}</h2>

              {description && (
                <p id={descriptionId}>
                  {description}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={22} />
          </button>
        </div>

        {/* Modal content */}

        <div className="modal-body">
          {children}
        </div>
      </div>
    </dialog>
  );
}

export default Modal;