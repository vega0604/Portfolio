import SuitIcon from '@components/ui/SuitIcon/SuitIcon';
import styles from './RankBadge.module.css';

// A miniature white playing card showing a rank over its suit.
function RankBadge({ rank, suit }) {
    return (
        <span aria-hidden="true" className={`px ${styles.badge}`}>
            {rank}
            <SuitIcon suit={suit} size={14} color="var(--bg)" />
        </span>
    );
}

export default RankBadge;
