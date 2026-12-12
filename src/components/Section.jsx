import styles from "./Section.module.css";

export default function Section({ children, id }) {
    return (
        <section id={id} className={styles.section}>
            {children}
        </section>
    );
}
