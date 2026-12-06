import styles from "./navbar.module.css"

function Navbar() {
    return (
        <div className={styles.navbar}>
            <h1 className={styles.logo}>Logo</h1>
            <button className={styles.btn}>Click me</button>
        </div>
    );
}

export default Navbar
