import { suitPath } from '@utils/deck';

function SuitIcon({ suit, size = 14, color = 'currentColor', className }) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            shapeRendering="crispEdges"
            style={{ display: 'block', flex: 'none' }}
        >
            <path d={suitPath(suit)} fill={color} />
        </svg>
    );
}

export default SuitIcon;
