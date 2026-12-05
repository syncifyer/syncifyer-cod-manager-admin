import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";
import ErrorFallback from "src/components/ErrorFallback";

interface ErrorBoundaryProps {
  children: ReactNode;
  level?: "page" | "app";
  /** When this value changes (e.g. the route), the error is cleared and children render again. */
  resetKey?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Catches render errors in its children and shows ErrorFallback instead of a blank screen.
 *
 * Exception to the arrow-function rule: React supports error boundaries ONLY as class
 * components (there is no hook for componentDidCatch / getDerivedStateFromError).
 */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Syncifyer COD Manager error:", error, info?.componentStack);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  private handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return <ErrorFallback level={this.props.level} onRetry={this.handleRetry} />;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
