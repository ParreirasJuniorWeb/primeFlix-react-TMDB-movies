import "./ErrorBoundary.css";

const ErrorBoundary = ({ error, resetErrorBoundary }) => {
    return (
        <div className="error-wrapper">
            <div className="error-heading">
                <h2>Ops! Algo deu errado.</h2>
            </div>
            <div className="error-content">
                <p>Infelizmente, ocorreu um erro ao carregar as informações do filme. Por favor, tente novamente mais tarde.</p>
                <p className="error-details">Detalhes do erro: {error.message}</p>
            </div>
            <div className="error-footer">
                <button onClick={() => resetErrorBoundary()} className="retry-button">Tentar novamente</button>
            </div>
        </div>
    );
};

export default ErrorBoundary;

/**
 *
    import React from "react";
    import { ErrorBoundary, useErrorBoundary } from "react-error-boundary";

    // Fallback UI component
    function ErrorFallback({ error, resetErrorBoundary }) {
    return (
        <div role="alert" style={{ color: "red" }}>
        <p>Something went wrong:</p>
        <pre>{error.message}</pre>
        <button onClick={resetErrorBoundary}>Try again</button>
        </div>
    );
    }

    // Component that can trigger an error manually
    function MyComponent() {
    const { showBoundary } = useErrorBoundary();

    const handleClick = () => {
        // Instead of throwing, we manually trigger the error boundary
        showBoundary(new Error("Manually triggered error!"));
    };

    return (
        <div>
        <h2>Safe Component</h2>
        <button onClick={handleClick}>Trigger Error Boundary</button>
        </div>
    );
    }

    // App with ErrorBoundary
    export default function App() {
    return (
        <ErrorBoundary FallbackComponent={ErrorFallback}>
        <MyComponent />
        </ErrorBoundary>
    );
    }

    Key Points

    showBoundary(error)
    Accepts an Error object (or anything that can be treated as an error).
    Immediately renders the FallbackComponent of the nearest ErrorBoundary.
    When to use
    For controlled error handling (e.g., API failures, validation errors) 
    where you want to show a fallback UI without crashing the whole app.
    
    Resetting
    Use resetErrorBoundary() (passed to your fallback) 
    to recover and re-render the normal UI.

    ✅ This is especially useful for async errors or business logic failures that don’t naturally throw during render.
 
    If you want, I can also show you how to combine showBoundary with async/await API calls so that failed requests automatically trigger the error boundary.
 * 
 */