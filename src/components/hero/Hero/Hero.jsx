import Button from '@components/ui/Button/Button';
import TypedName, { typingDuration } from '@components/hero/TypedName/TypedName';
import DealtCard from '@components/hero/DealtCard/DealtCard';
import { PROFILE } from '@data/profile';
import styles from './Hero.module.css';

function Hero() {
    // The intro and button fade in once the name has finished typing.
    const after = typingDuration(PROFILE.name);

    return (
        <section aria-labelledby="hero-name" className={styles.hero} style={{ '--after': `${after}s` }}>
            <div className={styles.text}>
                <p className={`label ${styles.label}`}>{PROFILE.label}</p>
                <TypedName id="hero-name" text={PROFILE.name} />
                <p className={styles.intro}>{PROFILE.intro}</p>
                <div className={styles.cta}>
                    <Button href={`mailto:${PROFILE.email}`}>
                        Hire me<span className="sr-only"> by email</span>
                    </Button>
                </div>
            </div>
            <DealtCard />
        </section>
    );
}

export default Hero;
