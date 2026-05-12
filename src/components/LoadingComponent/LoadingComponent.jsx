import styles from "./LoadingComponent.module.css";

const LoadingComponent = ({ loadingMsg = "⏳ Carregando filmes... 🔄" }) => (
    <div className={styles.loadingContainer}>
        <div className={styles.spinner}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8.009 8.009 0 0 1-8 8z" fill="currentColor" />
                <path d="M10.14 2.16a10.015 10.015 0 0 0-7.07 7.07A1.5 1.5 0 1 0 4.21 9.21a7.01 7.01 0 0 1 4.95-4.95A1.5 1.5 0 1 0 10.14 2.16z" fill="currentColor" />
            </svg>
            <span>{loadingMsg}</span>
        </div>
    </div>
);

export default LoadingComponent;