const departments = [
    "CSE", "CSE (AI & ML)", "CSE (Data Science)", "Information Technology",
    "ECE", "EEE", "Mechanical Engineering", "Civil Engineering"
];
const genders = ["Male", "Female", "Other", "Prefer not to say"];

function validateStudent(input) {
    const body = input && typeof input === "object" && !Array.isArray(input) ? input : {};
    const errors = {};
    const text = key => typeof body[key] === "string" ? body[key].trim() : "";
    const data = {
        roll_number: text("roll_number").toUpperCase(),
        name: text("name"),
        email: text("email").toLowerCase(),
        phone: text("phone"),
        date_of_birth: text("date_of_birth"),
        gender: text("gender"),
        address: text("address") || null,
        department: text("department"),
        year: typeof body.year === "number" || typeof body.year === "string" && /^[1-4]$/.test(body.year) ? Number(body.year) : NaN,
        section: text("section")
    };
    if (!/^[A-Z0-9]{3,20}$/.test(data.roll_number)) errors.roll_number = "Enter 3–20 letters or numbers.";
    if (data.name.length < 3 || data.name.length > 100 || !/^[\p{L}\p{M} .'\u2019-]+$/u.test(data.name) || !/\p{L}/u.test(data.name)) errors.name = "Enter a valid full name (3–100 characters).";
    if (data.email.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Enter a valid email address (up to 100 characters).";
    if (!/^[6-9]\d{9}$/.test(data.phone)) errors.phone = "Enter a valid 10-digit mobile number.";
    const dob = data.date_of_birth;
    const date = new Date(dob + "T00:00:00Z");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dob) || Number(dob.slice(0,4)) < 1000 || Number.isNaN(date.getTime()) || date.toISOString().slice(0,10) !== dob || date > new Date()) errors.date_of_birth = "Enter a valid date of birth in the past or today.";
    if (!genders.includes(data.gender)) errors.gender = "Select a valid gender.";
    if ((body.address != null && typeof body.address !== "string") || (data.address && data.address.length > 300)) errors.address = "Address cannot exceed 300 characters.";
    if (!departments.includes(data.department)) errors.department = "Select a valid department.";
    if (!Number.isInteger(data.year) || data.year < 1 || data.year > 4) errors.year = "Select an academic year from 1 to 4.";
    if (!/^[A-D]$/.test(data.section)) errors.section = "Select a valid section.";
    return { errors, data };
}
module.exports = { validateStudent };
