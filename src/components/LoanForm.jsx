export default function LoanForm({ values, errors, onChange, onCalculate, onReset }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onCalculate();
  };

  return (
    <section className="card loan-form">
      <h2 className="card__title loan-form__title">Loan Details</h2>
      <p className="loan-form__desc">
        Enter your loan details to calculate the monthly EMI.
      </p>
      <form className="loan-form__form" noValidate onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="loan-amount" className="form-label">
            Loan Amount (₹)
          </label>
          <input
            id="loan-amount"
            type="text"
            inputMode="numeric"
            min="0"
            max="100000000"
            step="any"
            className={`form-input${errors.amount ? ' form-input--error' : ''}`}
            value={values.amount}
            onChange={onChange('amount')}
            placeholder="e.g. 500000"
            aria-invalid={errors.amount ? true : undefined}
            aria-describedby={errors.amount ? 'error-loan-amount' : undefined}
          />
          {errors.amount && (
            <p id="error-loan-amount" className="form-error">{errors.amount}</p>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="interest-rate" className="form-label">
            Annual Interest Rate (%)
          </label>
          <input
            id="interest-rate"
            type="number"
            min="0"
            max="100"
            step="any"
            className={`form-input${errors.rate ? ' form-input--error' : ''}`}
            value={values.rate}
            onChange={onChange('rate')}
            placeholder="e.g. 8.5"
            aria-invalid={errors.rate ? true : undefined}
            aria-describedby={errors.rate ? 'error-interest-rate' : undefined}
          />
          {errors.rate && (
            <p id="error-interest-rate" className="form-error">{errors.rate}</p>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="loan-tenure" className="form-label">
            Loan Tenure (years)
          </label>
          <input
            id="loan-tenure"
            type="number"
            min="1"
            max="30"
            step="1"
            className={`form-input${errors.tenure ? ' form-input--error' : ''}`}
            value={values.tenure}
            onChange={onChange('tenure')}
            placeholder="e.g. 20"
            aria-invalid={errors.tenure ? true : undefined}
            aria-describedby={errors.tenure ? 'error-loan-tenure' : undefined}
          />
          {errors.tenure && (
            <p id="error-loan-tenure" className="form-error">{errors.tenure}</p>
          )}
        </div>
        <div className="form-actions">
          <button
            type="submit"
            className="btn btn--primary"
            disabled={Object.keys(errors).length > 0}
          >
            Calculate
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onReset}
          >
            Reset
          </button>
        </div>
      </form>
    </section>
  );
}