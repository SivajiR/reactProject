import syles from "./layout.module.css";

export default function Footer() {
    return (
        <footer className={syles.footer}>
            <small>© {new Date().getFullYear()} My Website</small>
        </footer>
    )
}