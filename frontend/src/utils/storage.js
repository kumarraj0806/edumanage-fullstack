
const STORAGE_KEY = "edumanage_students_v1";

// Validate individual student record structure
function isValidStudent(student) {
  if (
    !student ||
    typeof student !== "object" ||
    Array.isArray(student)
  ) {
    return false;
  }

  const requiredFields = [
    "id",
    "fullName",
    "email",
    "phone",
    "dateOfBirth",
    "gender",
    "address",
    "rollNumber",
    "department",
    "academicYear",
    "section",
    "createdAt",
  ];

  const hasValidFields = requiredFields.every(
    (field) => typeof student[field] === "string"
  );

  if (!hasValidFields) {
    return false;
  }

  // All required fields except address must be non-empty
  const nonEmptyFields = requiredFields.filter(
    (field) => field !== "address"
  );

  if (
    !nonEmptyFields.every(
      (field) => student[field].trim().length > 0
    )
  ) {
    return false;
  }

  // Validate academic year and section
  if (
    !["1", "2", "3", "4"].includes(student.academicYear) ||
    !["A", "B", "C", "D"].includes(student.section)
  ) {
    return false;
  }

  // Validate registration timestamp
  if (Number.isNaN(Date.parse(student.createdAt))) {
    return false;
  }

  // Validate optional update timestamp
  if (
    student.updatedAt !== undefined &&
    (
      typeof student.updatedAt !== "string" ||
      Number.isNaN(Date.parse(student.updatedAt))
    )
  ) {
    return false;
  }

  return true;
}

// Validate the complete collection of student records
function validateStudentRecords(students) {
  if (!Array.isArray(students)) {
    throw new Error("Invalid student storage format.");
  }

  const ids = new Set();
  const rollNumbers = new Set();
  const emails = new Set();

  for (const student of students) {
    if (!isValidStudent(student)) {
      throw new Error("Invalid student record structure.");
    }

    const id = student.id.trim();

    const rollNumber = student.rollNumber
      .trim()
      .toUpperCase();

    const email = student.email
      .trim()
      .toLowerCase();

    if (ids.has(id)) {
      throw new Error("Duplicate student ID detected.");
    }

    if (rollNumbers.has(rollNumber)) {
      throw new Error("Duplicate roll number detected.");
    }

    if (emails.has(email)) {
      throw new Error("Duplicate email address detected.");
    }

    ids.add(id);
    rollNumbers.add(rollNumber);
    emails.add(email);
  }
}

// Load student records from browser storage
export function loadStudents() {
  try {
    const storedData = localStorage.getItem(
      STORAGE_KEY
    );

    if (storedData === null) {
      return {
        success: true,
        students: [],
      };
    }

    const parsedData = JSON.parse(storedData);

    validateStudentRecords(parsedData);

    return {
      success: true,
      students: parsedData,
    };
  } catch (error) {
    console.error(
      "Failed to load student records:",
      error
    );

    return {
      success: false,
      students: [],
      message:
        "Saved student records could not be loaded.",
    };
  }
}

// Save student records to browser storage
export function saveStudents(students) {
  try {
    validateStudentRecords(students);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(students)
    );

    return {
      success: true,
    };
  } catch (error) {
    console.error(
      "Failed to save student records:",
      error
    );

    return {
      success: false,
      message:
        "Student records could not be saved to browser storage.",
    };
  }
}
