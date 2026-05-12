import { useNavigate, useRouteError } from "react-router-dom";
import "./ErrorRoute.css";
// import useErrorBoundary to handle errors in a more elegant way
import { useErrorBoundary } from 'react-error-boundary';

const ErrorRoute = () => {
    const error = useRouteError();
    const navigate = useNavigate();
    const { resetBoundary, showBoundary } = useErrorBoundary();

    console.log("ErrorRoute error:", error);

    const {
        status: errorStatus,
        statusText: errorStatusText,
        message: errorMessage
    } = error;

    if (!errorStatus && !errorStatusText && !errorMessage) {
        showBoundary(new Error("An unknown error occurred. Please try again later."));
    } else {
        return (
            <div className="error-route">
                <h1>{errorStatus}</h1>
                <h2>Ops {errorStatusText}!</h2>
                <p>ERROR Route: {"Route " + errorStatusText?.toLowerCase() || errorMessage?.toLowerCase()}</p>
                <button className="reset" onClick={() => resetBoundary()}>
                    Tentar novamente
                </button>
                <button onClick={() => navigate(-1)}>Voltar</button>
            </div>
        );
    };
};

export default ErrorRoute;
