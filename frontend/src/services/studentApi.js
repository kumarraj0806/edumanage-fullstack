const BASE = (import.meta.env?.VITE_API_URL || "/api").replace(/\/$/, "");

const fieldMap = {
  name: "fullName", roll_number: "rollNumber",
  date_of_birth: "dateOfBirth", year: "academicYear"
};

export function toApiStudent(student) {
  return {
    name: student.fullName,
    roll_number: student.rollNumber,
    email: student.email,
    phone: student.phone,
    date_of_birth: student.dateOfBirth,
    gender: student.gender,
    address: student.address,
    department: student.department,
    year: Number(student.academicYear),
    section: student.section,
  };
}

export function fromApiStudent(student) {
  return {
    id: String(student.id),
    fullName: student.name,
    rollNumber: student.roll_number,
    email: student.email,
    phone: student.phone || "",
    dateOfBirth: student.date_of_birth?.slice(0, 10) || "",
    gender: student.gender || "",
    address: student.address || "",
    department: student.department,
    academicYear: String(student.year),
    section: student.section || "",
    createdAt: student.created_at,
    updatedAt: student.updated_at,
  };
}

async function request(path, { method = "GET", body, signal } = {}) {
  let response;
  try {
    response = await fetch(BASE + path, {
      method, signal, cache: "no-store",
      ...(body ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {})
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error("Could not reach the server. Check that EduManage is running and try again.");
  }
  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.success) {
    const error = new Error(data?.message || `Request failed (HTTP ${response.status}).`);
    error.errors = Object.fromEntries(
      Object.entries(data?.errors || {}).map(([key, value]) => [fieldMap[key] || key, value])
    );
    throw error;
  }
  return data;
}

export async function listStudents(filters = {}, signal) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) query.set(key === "academicYear" ? "year" : key, value);
  }
  const suffix = query.size ? "?" + query.toString() : "";
  const result = await request("/students" + suffix, { signal });
  return result.data.map(fromApiStudent);
}

export async function createStudent(student) {
  const result = await request("/students", { method: "POST", body: toApiStudent(student) });
  return fromApiStudent(result.data);
}

export async function updateStudent(id, student) {
  const result = await request("/students/" + encodeURIComponent(id), {
    method: "PUT", body: toApiStudent(student)
  });
  return fromApiStudent(result.data);
}

export function deleteStudent(id) {
  return request("/students/" + encodeURIComponent(id), { method: "DELETE" });
}
