
const VALID_GENDERS = [
  "Male",
  "Female",
  "Other",
  "Prefer not to say",
];

const VALID_DEPARTMENTS = [
  "CSE",
  "CSE (AI & ML)",
  "CSE (Data Science)",
  "Information Technology",
  "ECE",
  "EEE",
  "Mechanical Engineering",
  "Civil Engineering",
];

const VALID_ACADEMIC_YEARS = ["1", "2", "3", "4"];

const VALID_SECTIONS = ["A", "B", "C", "D"];

// Safely normalize string values
function getText(value) {
  return typeof value === "string"
    ? value.trim()
    : "";
}

// Validate actual calendar dates
function isValidCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value
    .split("-")
    .map(Number);

  const date = new Date(`${value}T00:00:00`);

  return (
    !Number.isNaN(date.getTime()) &&
    date.getFullYear() === year &&
    date.getMonth() + 1 === month &&
    date.getDate() === day
  );
}

export function validateStudent(formData) {
  const errors = {};
  const data = formData ?? {};

  const fullName = getText(data.fullName);
  const email = getText(data.email);
  const phone = getText(data.phone);
  const rollNumber = getText(data.rollNumber);
  const dateOfBirth = getText(data.dateOfBirth);
  const address = getText(data.address);

  // Full name validation
  if (!fullName) {
    errors.fullName = "Full name is required.";
  } else if (fullName.length < 3) {
    errors.fullName =
      "Name must contain at least 3 characters.";
  } else if (fullName.length > 100) {
    errors.fullName =
      "Name cannot exceed 100 characters.";
  } else if (
    !/^[\p{L}\p{M} .'\u2019-]+$/u.test(fullName) ||
    !/\p{L}/u.test(fullName)
  ) {
    errors.fullName =
      "Enter a valid name without numbers or invalid symbols.";
  }

  // Email validation
  if (!email) {
    errors.email = "Email address is required.";
  } else if (
    email.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    errors.email = "Enter a valid email address.";
  }

  // Phone number validation
  if (!phone) {
    errors.phone = "Phone number is required.";
  } else if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.phone =
      "Enter a valid 10-digit mobile number.";
  }

  // Date of birth validation
  if (!dateOfBirth) {
    errors.dateOfBirth = "Date of birth is required.";
  } else if (!isValidCalendarDate(dateOfBirth) || Number(dateOfBirth.slice(0, 4)) < 1000) {
    errors.dateOfBirth = "Enter a valid date.";
  } else {
    const dob = new Date(
      `${dateOfBirth}T00:00:00`
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (dob > today) {
      errors.dateOfBirth =
        "Date of birth cannot be in the future.";
    }
  }

  // Gender validation
  if (!VALID_GENDERS.includes(data.gender)) {
    errors.gender = "Please select a valid gender.";
  }

  // Address validation
  if (
    data.address != null &&
    typeof data.address !== "string"
  ) {
    errors.address = "Enter a valid address.";
  } else if (address.length > 300) {
    errors.address =
      "Address cannot exceed 300 characters.";
  }

  // Roll number validation
  if (!rollNumber) {
    errors.rollNumber = "Roll number is required.";
  } else if (!/^[A-Za-z0-9]{3,20}$/.test(rollNumber)) {
    errors.rollNumber =
      "Enter 3-20 letters or numbers.";
  }

  // Department validation
  if (!VALID_DEPARTMENTS.includes(data.department)) {
    errors.department =
      "Please select a valid department.";
  }

  // Academic year validation
  if (!VALID_ACADEMIC_YEARS.includes(data.academicYear)) {
    errors.academicYear =
      "Please select an academic year.";
  }

  // Section validation
  if (!VALID_SECTIONS.includes(data.section)) {
    errors.section = "Please select a section.";
  }

  return errors;
}
