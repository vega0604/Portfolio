import { useId } from 'react';
import PixelCard from '@components/cards/PixelCard/PixelCard';
import RankBadge from '@components/cards/RankBadge/RankBadge';
import styles from './ExperienceCard.module.css';

// Focusable (tabIndex 0) so keyboard users can step through experience the same way as the
// project cards; the card is announced as an article named by its heading.
function ExperienceCard({ role, org, dates, summary, rank, suit }) {
    const headingId = useId();
    return (
        <PixelCard as="article" tabIndex={0} aria-labelledby={headingId}>
            <div className={styles.body}>
                <RankBadge rank={rank} suit={suit} />
                <div className={styles.text}>
                    <div className={styles.heading}>
                        <h3 id={headingId} className={styles.role}>
                            {role}{' '}
                            <span className={styles.org}>
                                <span aria-hidden="true">/ </span>
                                <span className="sr-only">at </span>
                                {org}
                            </span>
                        </h3>
                        <span className={`label ${styles.dates}`}>{dates}</span>
                    </div>
                    <p className={styles.summary}>{summary}</p>
                </div>
            </div>
        </PixelCard>
    );
}

export default ExperienceCard;
