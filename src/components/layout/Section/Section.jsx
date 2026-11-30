import ToggleButton from '@components/ui/ToggleButton/ToggleButton';
import styles from './Section.module.css';

// A titled page section. Pass `stack` (from useCardStack) and `controls` to add a Collapse toggle.
function Section({ id, title, stack, controls, size = 'large', children }) {
    const headingId = `${id}-heading`;
    return (
        <section id={id} aria-labelledby={headingId} className={styles.section}>
            <div className={styles.header}>
                <h2 id={headingId} className={`${styles.title} ${styles[size]}`}>{title}</h2>
                {stack && (
                    <ToggleButton
                        expanded={!stack.collapsed}
                        onClick={stack.toggle}
                        controls={controls}
                        label={title}
                    />
                )}
            </div>
            {children}
        </section>
    );
}

export default Section;
