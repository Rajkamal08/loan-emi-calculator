/**
 * Form validation rules for the Loan EMI Calculator.
 *
 * Rules:
 *   Loan amount:  positive number, max ₹10 crore (₹10,00,00,000)
 *   Interest rate: 0–100 percent annually (zero allowed)
 *   Tenure:       positive whole number of years, max 30 years
 */

const MAX_LOAN_AMOUNT = 100000000; // ₹10 crore
const MAX_TENURE_YEARS = 30;

/**
 * Validates all form fields and returns field-specific error messages.
 *
 * @param {object} values - { amount, rate, tenure }
 * @returns {object} - { amount: string|undefined, rate: string|undefined, tenure: string|undefined }
 */
export function validateForm(values) {
  const errors = {};

  const amountStr = String(values.amount).replace(/,/g, '');
  const amount = Number(amountStr);
  const rate = Number(values.rate);
  const tenure = Number(values.tenure);

  // Loan amount validation
  if (values.amount === '' || values.amount === null || values.amount === undefined) {
    errors.amount = 'Loan amount is required.';
  } else if (!Number.isFinite(amount) || Number.isNaN(amount)) {
    errors.amount = 'Please enter a valid loan amount.';
  } else if (amount <= 0) {
    errors.amount = 'Loan amount must be greater than zero.';
  } else if (amount > MAX_LOAN_AMOUNT) {
    errors.amount = `Loan amount cannot exceed ₹${MAX_LOAN_AMOUNT.toLocaleString('en-IN')}.`;
  }

  // Interest rate validation
  if (values.rate === '' || values.rate === null || values.rate === undefined) {
    errors.rate = 'Interest rate is required.';
  } else if (!Number.isFinite(rate) || Number.isNaN(rate)) {
    errors.rate = 'Please enter a valid interest rate.';
  } else if (rate < 0) {
    errors.rate = 'Interest rate cannot be negative.';
  } else if (rate > 100) {
    errors.rate = 'Interest rate cannot exceed 100%.';
  }

  // Tenure validation
  if (values.tenure === '' || values.tenure === null || values.tenure === undefined) {
    errors.tenure = 'Loan tenure is required.';
  } else if (!Number.isFinite(tenure) || Number.isNaN(tenure)) {
    errors.tenure = 'Please enter a valid tenure.';
  } else if (!Number.isInteger(tenure)) {
    errors.tenure = 'Tenure must be a whole number of years.';
  } else if (tenure <= 0) {
    errors.tenure = 'Tenure must be greater than zero.';
  } else if (tenure > MAX_TENURE_YEARS) {
    errors.tenure = `Tenure cannot exceed ${MAX_TENURE_YEARS} years.`;
  }

  return errors;
}

/**
 * Returns true if the validation errors object is empty.
 */
export function isFormValid(errors) {
  return Object.keys(errors).length === 0;
}

export default { validateForm, isFormValid };