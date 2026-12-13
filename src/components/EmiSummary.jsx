export default function EmiSummary({ results, errors, calcError, formatCurrency }) {
  const hasErrors = Object.keys(errors).length > 0;
  const showResults = results !== null && !hasErrors;
  const isInitialState = results === null && !hasErrors && !calcError;

  return (
    <section className="card emi-summary">
      <h2 className="card__title emi-summary__title">Results</h2>
      {calcError && (
        <p className="calc-error" role="alert" aria-live="polite">
          {calcError}
        </p>
      )}
      <div className="emi-summary__grid" aria-live="polite">
        <div className="summary-card">
          <p className="summary-card__label">Monthly EMI</p>
          <p className="summary-card__value">
            {showResults ? formatCurrency(results.emi) : isInitialState ? '—' : '₹0'}
          </p>
        </div>
        <div className="summary-card">
          <p className="summary-card__label">Total Interest</p>
          <p className="summary-card__value">
            {showResults ? formatCurrency(results.totalInterest) : isInitialState ? '—' : '₹0'}
          </p>
        </div>
        <div className="summary-card">
          <p className="summary-card__label">Total Payment</p>
          <p className="summary-card__value">
            {showResults ? formatCurrency(results.totalPayment) : isInitialState ? '—' : '₹0'}
          </p>
        </div>
      </div>
      {showResults && (
        <div className="breakdown">
          <p className="breakdown-title">Principal vs Interest</p>
          <div className="breakdown-bar">
            <div
              className="breakdown-segment breakdown-segment--principal"
              style={{
                width: `${((results.totalPayment - results.totalInterest) / results.totalPayment) * 100}%`,
              }}
            />
            <div
              className="breakdown-segment breakdown-segment--interest"
              style={{
                width: `${(results.totalInterest / results.totalPayment) * 100}%`,
              }}
            />
          </div>
          <div className="breakdown-details">
            <div className="breakdown-detail breakdown-detail--principal">
              <span className="breakdown-detail__swatch breakdown-detail__swatch--principal" />
              <span className="breakdown-detail__label">Principal</span>
              <span className="breakdown-detail__value">
                {formatCurrency(results.totalPayment - results.totalInterest)}
              </span>
              <span className="breakdown-detail__pct">
                {(((results.totalPayment - results.totalInterest) / results.totalPayment) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="breakdown-detail breakdown-detail--interest">
              <span className="breakdown-detail__swatch breakdown-detail__swatch--interest" />
              <span className="breakdown-detail__label">Interest</span>
              <span className="breakdown-detail__value">
                {formatCurrency(results.totalInterest)}
              </span>
              <span className="breakdown-detail__pct">
                {((results.totalInterest / results.totalPayment) * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      )}
      {!showResults && results === null && !hasErrors && !calcError && (
        <p className="emi-summary__empty">Enter valid details and click Calculate.</p>
      )}
    </section>
  );
}