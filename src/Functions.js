function higherThan(num) {
    return (element) => element > num;
}

function hasSubstring(substr) {
    return (element) => element.includes(substr);
}

function multiply(num) {
    return (secondNum) => num * secondNum;
}

module.exports = {
    higherThan,
    hasSubstring,
    multiply,
};
