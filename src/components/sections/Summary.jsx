import Section from "../Section";
import SectionTitle from "../ui/SectionTitle";
import styles from "./Summary.module.css";

export default function Summary({ t }) {
    return (
        <Section>
            <SectionTitle>{t.summary}</SectionTitle>
            <div className={styles.summary}>
                <p>{t.about}</p>
            </div>
        </Section>
    );
}
