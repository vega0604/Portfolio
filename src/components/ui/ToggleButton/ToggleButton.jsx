import PixelIcon from '@components/ui/PixelIcon/PixelIcon';
import styles from './ToggleButton.module.css';

// Collapse / Expand control for a card stack. `label` names the section for screen readers.
function ToggleButton({ expanded, onClick, controls, label }) {
    return (
        <button
            type="button"
            className={`sel ${styles.toggle}`}
            aria-expanded={expanded}
            aria-controls={controls}
            onClick={onClick}
        >
            <PixelIcon name="stack" size={18} />
            {expanded ? 'Collapse' : 'Expand'}
            <span className="sr-only"> {label}</span>
        </button>
    );
}

export default ToggleButton;
