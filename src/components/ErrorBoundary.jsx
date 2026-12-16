import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="grid min-h-screen place-items-center p-6 text-center">
        <div>
          <h1 className="text-3xl">Something went wrong</h1>
          <button type="button" className="btn btn-primary mt-6" onClick={() => window.location.reload()}>Reload page</button>
        </div>
      </div>
    );
  }
}
