const db = require("../config/db");
const { validateStudent } = require("../utils/validation");

const fields = [
    "roll_number", "name", "email", "phone", "date_of_birth",
    "gender", "address", "department", "year", "section"
];

async function findStudent(id) {
    const [rows] = await db.execute("SELECT * FROM students WHERE id = ?", [id]);
    return rows[0] || null;
}

function notFound(res) {
    return res.status(404).json({ success: false, message: "Student not found" });
}

function invalid(res, errors) {
    return res.status(400).json({ success: false, message: "Please correct the highlighted fields.", errors });
}

exports.createStudent = async (req, res, next) => {
    try {
        const { errors, data } = validateStudent(req.body);
        if (Object.keys(errors).length) return invalid(res, errors);

        const [result] = await db.execute(
            `INSERT INTO students (${fields.join(", ")}) VALUES (${fields.map(() => "?").join(", ")})`,
            fields.map(field => data[field])
        );
        const student = await findStudent(result.insertId);
        res.status(201).json({
            success: true,
            message: "Student registered successfully",
            studentId: result.insertId,
            data: student
        });
    } catch (error) { next(error); }
};

exports.getAllStudents = async (req, res, next) => {
    try {
        const { search, department, year, section } = req.query;
        const conditions = [];
        const params = [];
        for (const [field, value] of Object.entries({ search, department, year, section })) {
            if (value !== undefined && (typeof value !== "string" || value.length > 150)) {
                return res.status(400).json({ success: false, message: `Invalid ${field} filter` });
            }
        }
        if (search?.trim()) {
            // Escapes LIKE wildcards; user-entered % and _ are literal.
            const keyword = "%" + search.trim().replace(/[=%_]/g, value => "=" + value) + "%";
            conditions.push("(name LIKE ? ESCAPE '=' OR roll_number LIKE ? ESCAPE '=' OR email LIKE ? ESCAPE '=' OR phone LIKE ? ESCAPE '=')");
            params.push(keyword, keyword, keyword, keyword);
        }
        if (department?.trim()) {
            conditions.push("department = ?");
            params.push(department.trim());
        }
        if (year) {
            if (!/^[1-4]$/.test(year)) {
                return res.status(400).json({ success: false, message: "Invalid academic year" });
            }
            conditions.push("year = ?");
            params.push(Number(year));
        }
        if (section?.trim()) {
            if (!/^[A-D]$/.test(section.trim())) {
                return res.status(400).json({ success: false, message: "Invalid section" });
            }
            conditions.push("section = ?");
            params.push(section.trim());
        }
        const sql = "SELECT * FROM students" +
            (conditions.length ? " WHERE " + conditions.join(" AND ") : "") +
            " ORDER BY id DESC";
        const [students] = await db.execute(sql, params);
        res.json({ success: true, count: students.length, data: students });
    } catch (error) { next(error); }
};

exports.getStudentById = async (req, res, next) => {
    try {
        const student = await findStudent(req.params.id);
        if (!student) return notFound(res);
        res.json({ success: true, data: student });
    } catch (error) { next(error); }
};

exports.updateStudent = async (req, res, next) => {
    try {
        const { errors, data } = validateStudent(req.body);
        if (Object.keys(errors).length) return invalid(res, errors);

        await db.execute(
            `UPDATE students SET ${fields.map(field => field + " = ?").join(", ")} WHERE id = ?`,
            [...fields.map(field => data[field]), req.params.id]
        );
        const student = await findStudent(req.params.id);
        if (!student) return notFound(res);
        res.json({ success: true, message: "Student updated successfully", data: student });
    } catch (error) { next(error); }
};

exports.deleteStudent = async (req, res, next) => {
    try {
        const [result] = await db.execute("DELETE FROM students WHERE id = ?", [req.params.id]);
        if (result.affectedRows === 0) return notFound(res);
        res.json({ success: true, message: "Student deleted successfully" });
    } catch (error) { next(error); }
};
