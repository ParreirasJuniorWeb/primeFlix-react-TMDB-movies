import styles from './NoMoviesComponent.module.css';

// import react-router-dom to navigate to movie details page.
import { useNavigate } from "react-router-dom";

const NoMoviesComponent = () => {
    const navigate = useNavigate();
    return (
        <div className={styles.errorContainer}>
            <div className={styles.errorMessage}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8.009 8.009 0 0 1-8 8z" fill="currentColor" />
                    <path d="M11 7h2v6h-2V7zm0 8h2v2h-2v-2z" fill="currentColor" />
                </svg>
                <span>📭 Nenhum filme encontrado</span>
            </div>
            <button onClick={() => navigate(-1)}>Voltar</button>
        </div>
    );
};

export default NoMoviesComponent;
