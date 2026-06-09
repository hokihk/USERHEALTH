import React, { ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-6 text-center">
            <div className="max-w-md">
                <h1 className="text-4xl font-bold mb-4">Something went wrong</h1>
                <p className="text-slate-400 mb-8">We're sorry, an unexpected error occurred. Please try refreshing the page.</p>
                <button onClick={() => window.location.reload()} className="px-6 py-3 bg-blue-600 rounded-full font-semibold hover:bg-blue-700 transition">
                    Refresh Page
                </button>
            </div>
        </div>
      );
    }

    // @ts-ignore
    return this.props.children;
  }
}

export default ErrorBoundary;
