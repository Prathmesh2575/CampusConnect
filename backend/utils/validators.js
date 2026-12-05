
const isValidNumber = (value, min, max) => {

    if (
        typeof value !== "number" &&
        typeof value !== "string"
    ) {
        return false;
    }

    if (
        typeof value === "string" &&
        value.trim() === ""
    ) {
        return false;
    }

    const number = Number(value);

    return (
        Number.isFinite(number) &&
        number >= min &&
        number <= max
    );
};

const isValidInteger = (value, min, max) => {

    return (
        isValidNumber(value, min, max) &&
        Number.isInteger(Number(value))
    );
};

const isValidEmail = (email) => {

    return (
        typeof email === "string" &&
        email.length <= 254 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    );
};

const isNonEmptyString = (value, maxLength = 200) => {

    return (
        typeof value === "string" &&
        value.trim().length > 0 &&
        value.trim().length <= maxLength
    );
};

module.exports = {
    isValidNumber,
    isValidInteger,
    isValidEmail,
    isNonEmptyString
};
