const test = require("node:test");
const assert = require("node:assert/strict");
const { validateStudent } = require("../utils/validation");

const good = {
    roll_number: "demo123", name: "Demo Student", email: "DEMO@example.invalid",
    phone: "9000000000", date_of_birth: "2004-02-29", gender: "Other",
    address: " ", department: "CSE (AI & ML)", year: 3, section: "A"
};
test("validates and normalizes all fields", () => {
    const { errors, data } = validateStudent(good);
    assert.deepEqual(errors, {});
    assert.equal(data.roll_number, "DEMO123");
    assert.equal(data.email, "demo@example.invalid");
    assert.equal(data.address, null);
});
for (const [field, value] of [
    ["roll_number", "x!"], ["name", "123"], ["email", "broken"], ["phone", "1234"],
    ["date_of_birth", "2003-02-29"], ["date_of_birth", "2100-01-01"], ["gender", "Unknown"],
    ["department", "Unknown"], ["year", true], ["year", 5], ["section", "X"],
    ["address", "x".repeat(301)]
]) {
    test(`rejects invalid ${field}: ${String(value).slice(0,20)}`, () => {
        assert.ok(validateStudent({ ...good, [field]: value }).errors[field]);
    });
}
test("rejects missing and non-object bodies", () => {
    assert.ok(Object.keys(validateStudent(null).errors).length > 0);
    assert.ok(Object.keys(validateStudent([]).errors).length > 0);
});
