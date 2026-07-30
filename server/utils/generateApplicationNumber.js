// Small helper function to generate a unique loan application number
// Format: FH + current year + 4 random digits, e.g. FH20261234

const generateApplicationNumber = () => {
  const year = new Date().getFullYear();
  const randomDigits = Math.floor(1000 + Math.random() * 9000); // 4 digit number
  return `FH${year}${randomDigits}`;
};

module.exports = generateApplicationNumber;
