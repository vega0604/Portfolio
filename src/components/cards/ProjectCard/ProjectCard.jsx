import PixelCard from '@components/cards/PixelCard/PixelCard';
import SuitIcon from '@components/ui/SuitIcon/SuitIcon';
import { isRed } from '@utils/deck';
import styles from './ProjectCard.module.css';

// Renders one entry from PROJECTS (src/data/projects.js) as a playing card.
function ProjectCard({ project, rank, suit }) {
    const { name, description, link, repo, start_date, tech_stack } = project;
    const href = link ?? repo;

    return (
        <PixelCard>
            <div className={styles.body}>
                <p className={`label ${styles.index}`}>
                    <span aria-hidden="true" className={styles.rank}>
                        {rank}
                        <SuitIcon suit={suit} size={14} color={isRed(suit) ? 'var(--link)' : 'var(--white)'} />
                    </span>
                    <span className={styles.year}>
                        <span className="sr-only">Started </span>
                        {start_date.getFullYear()}
                    </span>
                </p>
                <h3 className={styles.name}>
                    {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer">
                            {name}
                            <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                    ) : name}
                </h3>
                <p className={styles.description}>{description}</p>
                <ul role="list" aria-label="Tech stack" className={`label ${styles.stack}`}>
                    {tech_stack.map((tool, i) => (
                        <li key={tool}>
                            {i > 0 && <span aria-hidden="true"> · </span>}
                            {tool}
                        </li>
                    ))}
                </ul>
            </div>
        </PixelCard>
    );
}

export default ProjectCard;
