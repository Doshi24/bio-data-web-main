import { Component } from 'react';

// Shown if a page fails to download (for example on a weak mobile network).
class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="page-shell text-center">
        <p className="text-5xl" aria-hidden="true">📡</p>
        <h2 className="mt-4 text-2xl text-wine">This page could not load</h2>
        <p className="mt-2 text-ink">Please check your internet connection.</p>
        <button type="button" onClick={() => window.location.reload()} className="mt-6 rounded-md bg-wine px-6 py-3 font-semibold text-white">
          Try again
        </button>
      </div>
    );
  }
}

export default ErrorBoundary;
