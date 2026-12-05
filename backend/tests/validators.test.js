
const test = require("node:test");
const assert = require("node:assert/strict");

const {
    isValidNumber,
    isValidInteger,
    isValidEmail
} = require("../utils/validators");

test("Valid CGPA should pass", () => {

    assert.equal(
        isValidNumber(7.67, 0, 10),
        true
    );

});

test("CGPA greater than 10 should fail", () => {

    assert.equal(
        isValidNumber(11, 0, 10),
        false
    );

});

test("Negative CGPA should fail", () => {

    assert.equal(
        isValidNumber(-1, 0, 10),
        false
    );

});

test("Empty numeric input should fail", () => {

    assert.equal(
        isValidNumber("", 0, 10),
        false
    );

});

test("Null numeric input should fail", () => {

    assert.equal(
        isValidNumber(null, 0, 10),
        false
    );

});

test("Percentage boundary should pass", () => {

    assert.equal(
        isValidNumber(100, 0, 100),
        true
    );

});

test("Valid backlog count should pass", () => {

    assert.equal(
        isValidInteger(0, 0, 100),
        true
    );

});

test("Decimal backlog count should fail", () => {

    assert.equal(
        isValidInteger(1.5, 0, 100),
        false
    );

});

test("Valid email should pass", () => {

    assert.equal(
        isValidEmail("student@example.com"),
        true
    );

});

test("Invalid email should fail", () => {

    assert.equal(
        isValidEmail("studentexample.com"),
        false
    );

});
