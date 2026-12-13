/**
 * Loan EMI Calculator - Calculation Engine
 *
 * Uses the standard reducing-balance EMI formula:
 *
 *   EMI = P × R × (1 + R)^N / ((1 + R)^N − 1)
 *
 * For numerical stability with very small interest rates, this implementation
 * uses Math.log1p() and Math.expm1() to avoid floating-point precision loss
 * when computing (1 + R)^N − 1.
 *
 * Where:
 *   P = Principal loan amount
 *   R = Monthly interest rate (annual rate / 12 / 100)
 *   N = Total number of monthly instalments (tenure in years × 12)
 */

const INVALID_RESULT = {
  emi: 0,
  totalPayment: 0,
  totalInterest: 0,
  monthlyRate: 0,
  totalMonths: 0,
};

const MAX_ANNUAL_RATE = 100;
const MIN_TENURE_YEARS = 1;
const MAX_TENURE_YEARS = 30;

/**
 * Validates calculation inputs against the engine's input contract.
 */
function isValidInput(principal, annualRate, years) {
  if (
    typeof principal !== 'number' ||
    typeof annualRate !== 'number' ||
    typeof years !== 'number' ||
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(years)
  ) {
    return false;
  }

  if (principal <= 0) {
    return false;
  }

  if (annualRate < 0 || annualRate > MAX_ANNUAL_RATE) {
    return false;
  }

  if (!Number.isInteger(years) || years < MIN_TENURE_YEARS || years > MAX_TENURE_YEARS) {
    return false;
  }

  return true;
}

/**
 * Calculates EMI, total payment, and total interest for a loan.
 *
 * @param {number} principal - Loan amount in rupees
 * @param {number} annualRate - Annual interest rate in percent (0–100)
 * @param {number} years - Loan tenure in years (whole number, 1–30)
 * @returns {object} { emi, totalPayment, totalInterest, monthlyRate, totalMonths }
 */
export function calculateEMI(principal, annualRate, years) {
  if (!isValidInput(principal, annualRate, years)) {
    return { ...INVALID_RESULT };
  }

  const totalMonths = years * 12;
  const monthlyRate = annualRate / 12 / 100;

  let emi;
  if (monthlyRate === 0) {
    // Zero-interest loan: simple division.
    // Return exact values to avoid floating-point remainders.
    return {
      emi: principal / totalMonths,
      totalPayment: principal,
      totalInterest: 0,
      monthlyRate: 0,
      totalMonths,
    };
  }

  // Use Math.log1p() and Math.expm1() for numerical stability with
  // very small interest rates. (1 + R)^N = exp(N * log1p(R))
  // and (1 + R)^N − 1 = expm1(N * log1p(R)).
  const log1pR = Math.log1p(monthlyRate);
  const nLog1pR = totalMonths * log1pR;
  const powMinusOne = Math.expm1(nLog1pR);
  const pow = powMinusOne + 1;

  emi = (principal * monthlyRate * pow) / powMinusOne;

  // Guard against non-finite results from extreme values
  if (!Number.isFinite(emi) || emi < 0) {
    return { ...INVALID_RESULT };
  }

  const totalPayment = emi * totalMonths;
  const totalInterest = totalPayment - principal;

  return {
    emi,
    totalPayment,
    totalInterest,
    monthlyRate,
    totalMonths,
  };
}

export default { calculateEMI };