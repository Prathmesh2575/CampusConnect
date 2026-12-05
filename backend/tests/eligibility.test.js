
const test = require("node:test");
const assert = require("node:assert/strict");

const checkEligibility =
    require("../utils/checkEligibility");

// Sample student data

const student = {
    branch: "IT",
    graduationYear: 2027,
    cgpa: 7.67,
    tenthPercentage: 92,
    twelfthPercentage: 73,
    backlogs: 0,
    skills: ["Java", "SQL", "React"]
};

// Sample placement drive data

const job = {
    companyName: "Test Company",
    jobRole: "Software Developer",
    package: 4,
    deadline: new Date(Date.now() + 86400000),
    status: "Open",

    minCGPA: 7,
    minTenthPercentage: 60,
    minTwelfthPercentage: 60,
    allowedBranches: ["IT", "Computer"],
    graduationYear: 2027,
    maxBacklogs: 0,
    requiredSkills: ["Java", "SQL"]
};

// Test 1: Eligible student

test("Eligible student should pass", () => {

    const result = checkEligibility(student, job);

    assert.equal(result.eligible, true);

});

// Test 2: Low CGPA

test("Low CGPA should fail", () => {

    const result = checkEligibility(
        { ...student, cgpa: 6 },
        job
    );

    assert.equal(result.eligible, false);
    assert.ok(result.reasons.length > 0);

});

// Test 3: CGPA boundary value

test("CGPA equal to requirement should pass", () => {

    const result = checkEligibility(
        { ...student, cgpa: 7 },
        job
    );

    assert.equal(result.eligible, true);

});

// Test 4: Wrong branch

test("Wrong branch should fail", () => {

    const result = checkEligibility(
        { ...student, branch: "Mechanical" },
        job
    );

    assert.equal(result.eligible, false);

});

// Test 5: Active backlog

test("Active backlog should fail", () => {

    const result = checkEligibility(
        { ...student, backlogs: 1 },
        job
    );

    assert.equal(result.eligible, false);

});

// Test 6: Missing required skill

test("Missing required skill should fail", () => {

    const result = checkEligibility(
        { ...student, skills: ["Java"] },
        job
    );

    assert.equal(result.eligible, false);

});

// Test 7: Wrong graduation year

test("Wrong graduation year should fail", () => {

    const result = checkEligibility(
        { ...student, graduationYear: 2028 },
        job
    );

    assert.equal(result.eligible, false);

});

// Test 8: Expired placement drive

test("Expired placement drive should fail", () => {

    const result = checkEligibility(
        student,
        {
            ...job,
            deadline: new Date(Date.now() - 86400000)
        }
    );

    assert.equal(result.eligible, false);

});

// Test 9: Missing student profile

test("Missing student profile should fail", () => {

    const result = checkEligibility(null, job);

    assert.equal(result.eligible, false);

});
