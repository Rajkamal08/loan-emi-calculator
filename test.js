import assert from 'node:assert';
import { calculateEMI } from './src/utils/emiCalculator.js';
import { validateForm, isFormValid } from './src/utils/validation.js';

// Helper: check if result is the consistent invalid/zero result
function isInvalidResult(result) {
  return (
    result.emi === 0 &&
    result.totalPayment === 0 &&
    result.totalInterest === 0 &&
    result.monthlyRate === 0 &&
    result.totalMonths === 0
  );
}

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`PASS: ${name}`);
  } catch (err) {
    failed++;
    console.error(`FAIL: ${name} — ${err.message}`);
  }
}

// 1. Normal EMI calculation
test('Normal EMI calculation', () => {
  const result = calculateEMI(500000, 8.5, 20);
  assert.ok(result.emi > 0, 'EMI should be positive');
  assert.ok(result.totalPayment > result.emi, 'totalPayment should exceed EMI');
  assert.ok(result.totalInterest > 0, 'totalInterest should be positive');
  assert.ok(Number.isFinite(result.emi), 'EMI should be finite');
  // Known reference: ₹5,00,000 at 8.5% for 20 years ≈ ₹4,339.12
  assert.ok(Math.abs(result.emi - 4339.12) < 1, 'EMI should be approximately ₹4,339');
});

// 2. Zero-interest calculation
test('Zero-interest calculation', () => {
  const result = calculateEMI(500000, 0, 5);
  assert.strictEqual(result.totalInterest, 0, 'totalInterest should be exactly 0');
  assert.strictEqual(result.totalPayment, 500000, 'totalPayment should equal principal');
  assert.strictEqual(result.monthlyRate, 0, 'monthlyRate should be 0');
  assert.ok(result.emi > 0, 'EMI should be positive');
  assert.ok(Number.isFinite(result.emi), 'EMI should be finite');
  // 500000 / 60 = 8333.33...
  assert.ok(Math.abs(result.emi - 8333.33) < 0.01, 'EMI should be ≈ ₹8,333.33');
});

// 3. Negative interest rate rejected
test('Negative interest rate rejected', () => {
  const result = calculateEMI(500000, -5, 10);
  assert.ok(isInvalidResult(result), 'Negative rate should return invalid result');
});

// 4. Interest rate above 100% rejected
test('Interest rate above 100% rejected', () => {
  const result = calculateEMI(500000, 101, 10);
  assert.ok(isInvalidResult(result), 'Rate > 100% should return invalid result');
});

// 5. Zero principal rejected
test('Zero principal rejected', () => {
  const result = calculateEMI(0, 8.5, 20);
  assert.ok(isInvalidResult(result), 'Zero principal should return invalid result');
});

// 6. Negative principal rejected
test('Negative principal rejected', () => {
  const result = calculateEMI(-100000, 8.5, 20);
  assert.ok(isInvalidResult(result), 'Negative principal should return invalid result');
});

// 7. Invalid tenure (zero) rejected
test('Zero tenure rejected', () => {
  const result = calculateEMI(500000, 8.5, 0);
  assert.ok(isInvalidResult(result), 'Zero tenure should return invalid result');
});

// 8. Negative tenure rejected
test('Negative tenure rejected', () => {
  const result = calculateEMI(500000, 8.5, -5);
  assert.ok(isInvalidResult(result), 'Negative tenure should return invalid result');
});

// 9. Fractional tenure rejected
test('Fractional tenure rejected', () => {
  const result = calculateEMI(500000, 8.5, 10.5);
  assert.ok(isInvalidResult(result), 'Fractional tenure should return invalid result');
});

// 10. Tenure above 30 years rejected
test('Tenure above 30 years rejected', () => {
  const result = calculateEMI(500000, 8.5, 31);
  assert.ok(isInvalidResult(result), 'Tenure > 30 years should return invalid result');
});

// 11. Extremely small positive interest rate (numerical stability)
test('Extremely small positive interest rate', () => {
  const result = calculateEMI(500000, 0.0001, 20);
  assert.ok(Number.isFinite(result.emi), 'EMI should be finite');
  assert.ok(result.emi > 0, 'EMI should be positive');
  assert.ok(Number.isFinite(result.totalPayment), 'totalPayment should be finite');
  assert.ok(Number.isFinite(result.totalInterest), 'totalInterest should be finite');
  assert.ok(result.totalInterest >= 0, 'totalInterest should not be negative');
});

// 12. Non-finite inputs (NaN, Infinity) rejected
test('Non-finite inputs rejected', () => {
  assert.ok(isInvalidResult(calculateEMI(NaN, 8.5, 20)), 'NaN principal rejected');
  assert.ok(isInvalidResult(calculateEMI(Infinity, 8.5, 20)), 'Infinity principal rejected');
  assert.ok(isInvalidResult(calculateEMI(500000, NaN, 20)), 'NaN rate rejected');
  assert.ok(isInvalidResult(calculateEMI(500000, Infinity, 20)), 'Infinity rate rejected');
  assert.ok(isInvalidResult(calculateEMI(500000, 8.5, NaN)), 'NaN tenure rejected');
});

// 13. Result object structure consistency
test('Result object structure consistency', () => {
  const result = calculateEMI(1000000, 7.5, 15);
  assert.ok('emi' in result, 'Result should have emi');
  assert.ok('totalPayment' in result, 'Result should have totalPayment');
  assert.ok('totalInterest' in result, 'Result should have totalInterest');
  assert.ok('monthlyRate' in result, 'Result should have monthlyRate');
  assert.ok('totalMonths' in result, 'Result should have totalMonths');
  assert.strictEqual(result.totalMonths, 180, '15 years = 180 months');
});

// 14. Maximum allowed values accepted
test('Maximum allowed values accepted', () => {
  const result = calculateEMI(100000000, 100, 30);
  assert.ok(Number.isFinite(result.emi), 'Max values: EMI should be finite');
  assert.ok(result.emi > 0, 'Max values: EMI should be positive');
});

// 15. Validation engine and calculation engine are consistent
test('Validation and calculation engines agree on inputs', () => {
  const validCases = [
    { amount: '500000', rate: '8.5', tenure: '20' },
    { amount: '100000', rate: '0', tenure: '1' },
    { amount: '100000000', rate: '100', tenure: '30' },
  ];
  const invalidCases = [
    { amount: '-100', rate: '8.5', tenure: '20' },
    { amount: '500000', rate: '-5', tenure: '20' },
    { amount: '500000', rate: '101', tenure: '20' },
    { amount: '500000', rate: '8.5', tenure: '0' },
    { amount: '500000', rate: '8.5', tenure: '31' },
    { amount: '500000', rate: '8.5', tenure: '10.5' },
  ];

  for (const c of validCases) {
    const errors = validateForm(c);
    assert.ok(isFormValid(errors), `UI validation should accept ${JSON.stringify(c)}`);
    const result = calculateEMI(Number(c.amount), Number(c.rate), Number(c.tenure));
    assert.ok(!isInvalidResult(result), `Calc engine should accept ${JSON.stringify(c)}`);
  }

  for (const c of invalidCases) {
    const errors = validateForm(c);
    assert.ok(!isFormValid(errors), `UI validation should reject ${JSON.stringify(c)}`);
    const result = calculateEMI(Number(c.amount), Number(c.rate), Number(c.tenure));
    assert.ok(isInvalidResult(result), `Calc engine should reject ${JSON.stringify(c)}`);
  }
});

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  process.exit(1);
}