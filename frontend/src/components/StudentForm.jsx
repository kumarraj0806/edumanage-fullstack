import { useState } from "react";

import {
  UserRound,
  GraduationCap,
  UserPlus,
  RotateCcw,
  AlertCircle,
  Save,
  X,
} from "lucide-react";

import FormField from "./FormField";
import { validateStudent } from "../utils/validation";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  gender: "",
  address: "",
  rollNumber: "",
  department: "",
  academicYear: "",
  section: "",
};

const departments = [
  "CSE",
  "CSE (AI & ML)",
  "CSE (Data Science)",
  "Information Technology",
  "ECE",
  "EEE",
  "Mechanical Engineering",
  "Civil Engineering",
];

function StudentForm({
  onSubmit,
  initialData = null,
  mode = "register",
  onCancel,
}) {
  const isEditMode = mode === "edit";

  const [formData, setFormData] = useState(() => ({
    ...initialForm,
    ...(initialData || {}),
  }));

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSubmitError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;

    setSubmitError("");

    const validationErrors = validateStudent(formData);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstInvalidField =
        Object.keys(validationErrors)[0];

      form.elements
        .namedItem(firstInvalidField)
        ?.focus();

      return;
    }

    const studentData = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      address: formData.address.trim(),
      rollNumber: formData.rollNumber.trim().toUpperCase(),
      department: formData.department,
      academicYear: formData.academicYear,
      section: formData.section,
    };

    setSubmitting(true);
    let result;
    try {
      result = await onSubmit(studentData);
    } catch (error) {
      result = { success: false, message: error.message || "Unable to save the record." };
    } finally {
      setSubmitting(false);
    }

    if (result?.success === false) {
      setErrors(result.errors || {});

      setSubmitError(result.message || "");

      const firstInvalidField = Object.keys(
        result.errors || {}
      )[0];

      if (firstInvalidField) {
        form.elements
          .namedItem(firstInvalidField)
          ?.focus();
      }

      return;
    }

    if (!isEditMode) {
      setFormData({ ...initialForm });
    }

    setErrors({});
  }

  function handleReset() {
    setFormData({ ...initialForm });
    setErrors({});
    setSubmitError("");
  }

  function fieldProps(name) {
    return {
      id: name,
      name,
      value: formData[name],
      onChange: handleChange,
      disabled: submitting,
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name]
        ? `${name}-error`
        : undefined,
    };
  }

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form
      className="student-form"
      onSubmit={handleSubmit}
      aria-busy={submitting}
      noValidate
    >
      {(hasErrors || submitError) && (
        <div className="validation-alert" role="alert">
          <AlertCircle size={22} />

          <span>
            {submitError ||
              "Please correct the highlighted fields before submitting."}
          </span>
        </div>
      )}

      {/* Personal Information */}

      <div className="form-card">
        <div className="form-card-header">
          <div className="form-section-icon personal-icon">
            <UserRound size={24} />
          </div>

          <div>
            <h3>Personal Information</h3>
            <p>Enter the student's personal details.</p>
          </div>
        </div>

        <div className="form-grid">
          <FormField
            name="fullName"
            label="Full Name"
            required
            error={errors.fullName}
          >
            <input
              {...fieldProps("fullName")}
              type="text"
              maxLength={100}
              placeholder="Enter full name"
              autoComplete="name"
              required
            />
          </FormField>

          <FormField
            name="email"
            label="Email Address"
            required
            error={errors.email}
          >
            <input
              {...fieldProps("email")}
              type="email"
              maxLength={100}
              placeholder="student@example.com"
              autoComplete="email"
              required
            />
          </FormField>

          <FormField
            name="phone"
            label="Phone Number"
            required
            error={errors.phone}
          >
            <input
              {...fieldProps("phone")}
              type="tel"
              placeholder="Enter 10-digit phone number"
              inputMode="numeric"
              maxLength={10}
              autoComplete="tel-national"
              required
            />
          </FormField>

          <FormField
            name="dateOfBirth"
            label="Date of Birth"
            required
            error={errors.dateOfBirth}
          >
            <input
              {...fieldProps("dateOfBirth")}
              type="date"
              required
            />
          </FormField>

          <FormField
            name="gender"
            label="Gender"
            required
            error={errors.gender}
          >
            <select
              {...fieldProps("gender")}
              required
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">
                Prefer not to say
              </option>
            </select>
          </FormField>

          <FormField
            name="address"
            label="Address"
            error={errors.address}
            fullWidth
          >
            <textarea
              {...fieldProps("address")}
              rows={3}
              placeholder="Enter residential address"
              maxLength={300}
            />

            <span className="character-count">
              {formData.address.length}/300 characters
            </span>
          </FormField>
        </div>
      </div>

      {/* Academic Information */}

      <div className="form-card">
        <div className="form-card-header">
          <div className="form-section-icon academic-icon">
            <GraduationCap size={24} />
          </div>

          <div>
            <h3>Academic Information</h3>
            <p>Enter the student's academic details.</p>
          </div>
        </div>

        <div className="form-grid">
          <FormField
            name="rollNumber"
            label="Roll Number"
            required
            error={errors.rollNumber}
          >
            <input
              {...fieldProps("rollNumber")}
              type="text"
              placeholder="Enter roll number"
              maxLength={20}
              required
            />
          </FormField>

          <FormField
            name="department"
            label="Department"
            required
            error={errors.department}
          >
            <select
              {...fieldProps("department")}
              required
            >
              <option value="">Select department</option>

              {departments.map((department) => (
                <option
                  key={department}
                  value={department}
                >
                  {department}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            name="academicYear"
            label="Academic Year"
            required
            error={errors.academicYear}
          >
            <select
              {...fieldProps("academicYear")}
              required
            >
              <option value="">Select academic year</option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
            </select>
          </FormField>

          <FormField
            name="section"
            label="Section"
            required
            error={errors.section}
          >
            <select
              {...fieldProps("section")}
              required
            >
              <option value="">Select section</option>
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              <option value="C">Section C</option>
              <option value="D">Section D</option>
            </select>
          </FormField>
        </div>
      </div>

      {/* Form Actions */}

      <div className="form-actions">
        {isEditMode ? (
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
            disabled={submitting}
          >
            <X size={18} />
            Cancel
          </button>
        ) : (
          <button
            type="button"
            className="btn-secondary"
            onClick={handleReset}
            disabled={submitting}
          >
            <RotateCcw size={18} />
            Reset Form
          </button>
        )}

        <button
          type="submit"
          className="btn-primary"
          disabled={submitting}
        >
          {submitting ? "Saving…" : isEditMode ? (
            <>
              <Save size={18} />
              Save Changes
            </>
          ) : (
            <>
              <UserPlus size={18} />
              Register Student
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default StudentForm;