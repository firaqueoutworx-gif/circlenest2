import { Component } from 'react';
import { Button } from './Button';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('CircleNest UI Error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF9FD] px-6 text-center">
          <div className="max-w-md rounded-[28px] border border-[#E9E5F1] bg-white p-8 shadow-[0_14px_38px_-12px_rgba(36,19,68,0.12)]">
            <h1 className="text-2xl font-extrabold text-[#171522]">Something went wrong</h1>
            <p className="mt-3 text-sm leading-relaxed text-[#6D687C]">
              An unexpected display issue occurred. Please refresh the page or return to the homepage.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Button onClick={() => window.location.reload()}>Refresh page</Button>
              <Button variant="secondary" href="/">
                Go Home
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
