import Section from "../Section";
import SectionTitle from "../ui/SectionTitle";
import Tag from "../ui/Tag";
import styles from "./Toolset.module.css";

function TagList({ items }) {
    return (
        <div className={styles.taglist}>
            {items.map((item, i) => (
                <Tag key={item} odd={i % 2 === 0}>{item}</Tag>
            ))}
        </div>
    );
}

export default function Toolset({ t }) {
    return (
        <Section>
            <SectionTitle>{t.toolset}</SectionTitle>

            {Object.entries(t.tools).map(([label, items]) => (
                <div key={label}>
                    <p className={styles.label}><strong>{label}</strong></p>
                    <TagList items={items} />
                </div>
            ))}
        </Section>
    );
}
