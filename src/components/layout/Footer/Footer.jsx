import PixelIcon from '@components/ui/PixelIcon/PixelIcon';
import SuitIcon from '@components/ui/SuitIcon/SuitIcon';
import { PROFILE } from '@data/profile';
import styles from './Footer.module.css';

const DIVIDERS = ['spade', 'heart', 'club', 'diamond'];

function Footer() {
    const links = [
        ...PROFILE.links.map((l) => ({ ...l, external: true })),
        { label: PROFILE.email, href: `mailto:${PROFILE.email}`, icon: 'mail' }
    ];

    return (
        <footer className={styles.footer}>
            <div className={`reveal ${styles.inner}`}>
                <p className={`label ${styles.copyright}`}>© {new Date().getFullYear()} {PROFILE.name}</p>
                <ul role="list" aria-label="Contact" className={styles.links}>
                    {links.map(({ label, href, icon, external }, i) => (
                        <li key={href} className={styles.item}>
                            {i > 0 && <SuitIcon suit={DIVIDERS[(i - 1) % DIVIDERS.length]} size={12} color="var(--link)" />}
                            <a
                                href={href}
                                className={styles.link}
                                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            >
                                <PixelIcon name={icon} size={18} />
                                {label}
                                {external && <span className="sr-only"> (opens in a new tab)</span>}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    );
}

export default Footer;
