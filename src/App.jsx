import { useState } from 'react';
import Header from './components/Header.jsx';
import LoanForm from './components/LoanForm.jsx';
import EmiSummary from './components/EmiSummary.jsx';
import { calculateEMI } from './utils/emiCalculator.js';
import { validateForm, isFormValid } from './utils/validation.js';

const INITIAL_VALUES = {
  amount: '500000',
  rate: '8.5',
  tenure: '20',
};

function App() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [results, setResults] = useState(null);
  const [calcError, setCalcError] = useState(null);

  const handleChange = (field) => (event) => {
    // Special handling for loan amount: Indian currency formatting
    if (field === 'amount') {
      const rawInput = event.target.value;
      // Strip all non-digit characters
      const digits = rawInput.replace(/\D/g, '');

      if (!digits) {
        setValues((prev) => ({ ...prev, amount: '' }));
      } else {
        const num = Number(digits);
        const formatted = new Intl.NumberFormat('en-IN', {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(num);
        setValues((prev) => ({ ...prev, amount: formatted }));
      }

      // Clear results and errors when user modifies amount
      setResults(null);
      setCalcError(null);
      if (errors.amount) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next.amount;
          return next;
        });
      }
      return;
    }

    setValues((prev) => ({ ...prev, [field]: event.target.value }));
    // Clear previous results when user modifies any input so stale
    // calculations are not misleadingly displayed.
    setResults(null);
    // Clear any calculation error when user modifies inputs
    setCalcError(null);
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleCalculate = () => {
    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setCalcError(null);

    if (!isFormValid(validationErrors)) {
      setResults(null);
      return;
    }

    // Strip commas from formatted amount before numeric conversion
    const amount = Number(values.amount.replace(/,/g, ''));
    const calculation = calculateEMI(amount, Number(values.rate), Number(values.tenure));

    // Reject results that are not finite (guard against unexpected engine output)
    if (
      !Number.isFinite(calculation.emi) ||
      !Number.isFinite(calculation.totalPayment) ||
      !Number.isFinite(calculation.totalInterest) ||
      calculation.emi < 0 ||
      calculation.totalPayment < 0 ||
      calculation.totalInterest < 0
    ) {
      setResults(null);
      setCalcError(
        'Unable to calculate EMI for the given values. Please check your inputs and try again.'
      );
      return;
    }

    setResults(calculation);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setResults(null);
    setCalcError(null);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="app">
      <Header />
      <main className="container">
        <div className="calculator-grid">
          <LoanForm
            values={values}
            errors={errors}
            onChange={handleChange}
            onCalculate={handleCalculate}
            onReset={handleReset}
          />
          <EmiSummary
            values={values}
            results={results}
            errors={errors}
            calcError={calcError}
            formatCurrency={formatCurrency}
          />
        </div>
      </main>
    </div>
  );
}

export default App;