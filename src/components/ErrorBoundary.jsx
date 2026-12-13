import { Component } from 'react';

/**
 * React Error Boundary.
 *
 * Catches unexpected rendering errors in its child tree and shows a friendly
 * fallback UI instead of a blank or broken screen. No technical stack traces
 * are exposed to the user.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render shows the fallback UI.
    return { hasError: true, error: null };
  }

  componentDidCatch(error, errorInfo) {
    // Log the error internally for debugging (not shown to users).
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="card error-boundary">
          <h2 className="error-boundary__title">Something went wrong</h2>
          <p className="error-boundary__message">
            We encountered an unexpected problem. Please try again.
          </p>
          <button
            className="btn btn--primary"
            onClick={this.handleRetry}
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;