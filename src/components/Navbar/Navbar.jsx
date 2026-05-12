import { useState } from "react";
import styles from "./Navbar.module.css";
// import Link component from react-router-dom
import { Link, useNavigate } from "react-router-dom";

// import Toastifly Toast Component
import { toast } from 'react-toastify';

const Navbar = () => {

    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setQuery("");

        if (query) {
            navigate(`/search?query=${encodeURI(query)}`);
        } else {
            return toast.error("Prencha o campo de busca.");
        }
    };

    return (
        <header className={styles.header}>
            <nav className={styles.navbar}>
                <h1 className={styles.logo}>
                    <Link
                        to="/"
                    >
                        PremiFlix
                    </Link>
                </h1>
                <form
                    onSubmit={handleSubmit}
                    className={styles.form}
                >
                    <input
                        type="search"
                        name="search-movie"
                        id="search-movie"
                        required
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Busque por um filme aqui..."
                    />
                    <label>
                        Pressione "Enter" para buscar.
                    </label>
                </form>
                <Link
                    to="/favorites"
                    className={styles.favorites}
                >
                    Favoritos
                </Link>
            </nav>
        </header>
    );
};

export default Navbar;
