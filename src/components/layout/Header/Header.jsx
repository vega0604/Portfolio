import SuitIcon from '@components/ui/SuitIcon/SuitIcon';
import { PROFILE } from '@data/profile';
import styles from './Header.module.css';

function Header() {
    const [first, last] = PROFILE.initials;
    return (
        <header className={styles.header}>
            <nav aria-label="Main" className={styles.nav}>
                {/* aria-label is ignored on a plain span, so the name is given as visually hidden text */}
                <span className={styles.mark}>
                    <span className="sr-only">{PROFILE.name}</span>
                    <span aria-hidden="true">{first}</span>
                    <SuitIcon suit="spade" size={16} color="var(--link)" />
                    <span aria-hidden="true">{last}</span>
                </span>
                <ul role="list" className={styles.links}>
                    {PROFILE.links.map(({ label, href }) => (
                        <li key={label}>
                            <a href={href} target="_blank" rel="noopener noreferrer" className={styles.link}>
                                {label}
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}

export default Header;
