import PixelCard from '@components/cards/PixelCard/PixelCard';
import PixelPortrait from '@components/ui/PixelPortrait/PixelPortrait';
import styles from './DealtCard.module.css';

// The hero playing card: dealt onto the table face down, then flipped over.
function DealtCard() {
    return (
        <div className={styles.dealt} aria-hidden="true">
            <div className={styles.table}>
                <div className={styles.front}>
                    <PixelCard shadow={12} className={styles.card}>
                        <div className={styles.art}><PixelPortrait /></div>
                    </PixelCard>
                </div>
                <div className={`px ${styles.back}`}>
                    <div className={`px ${styles.pattern}`} />
                </div>
            </div>
        </div>
    );
}

export default DealtCard;
