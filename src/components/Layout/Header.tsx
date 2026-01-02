import { NavLink } from "react-router-dom";
import styles from "./layout.module.css";

function linkClass({ isActive}: { isActive: boolean}) {
    return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.brand}>My Simple Website</div>
            <nav className={styles.nav}>
                <NavLink to="/" className={linkClass}>Home</NavLink>
                <NavLink to="/about" className={linkClass}>About</NavLink>
                <NavLink to="/contact" className={linkClass}>Contact</NavLink>
                <NavLink to="/cities" className={linkClass}>Cities</NavLink>
            </nav>
        </header>  
        
    )
}