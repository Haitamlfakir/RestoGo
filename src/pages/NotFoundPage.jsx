import styles from "./NotFoundPage.module.css";

function NotFoundPage() {
    return (
        <main className={styles.notFound}>
            <h1>404</h1>
            <p>Page not found</p>
        </main>
    );
}

export default NotFoundPage