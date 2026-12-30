function FormField({
  name,
  label,
  required = false,
  error,
  fullWidth = false,
  children,
}) {
  return (
    <div
      className={`form-group ${
        fullWidth ? "full-width" : ""
      } ${error ? "has-error" : ""}`}
    >
      <label htmlFor={name}>
        {label}
        {required && <span> *</span>}
      </label>

      {children}

      {error && (
        <span
          className="field-error"
          id={`${name}-error`}
          role="alert"
        >
          {error}
        </span>
      )}
    </div>
  );
}

export default FormField;