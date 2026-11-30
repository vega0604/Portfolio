import { ICONS } from '@assets/pixel/icons';
import { mapSize, toPixels } from '@utils/pixel';

function PixelIcon({ name, size = 18, className }) {
    const map = ICONS[name];
    const { width, height } = mapSize(map);
    return (
        <svg
            aria-hidden="true"
            className={className}
            width={size}
            height={size}
            viewBox={`0 0 ${width} ${height}`}
            shapeRendering="crispEdges"
            fill="currentColor"
            style={{ display: 'block', flex: 'none' }}
        >
            {toPixels(map).map(({ x, y }) => (
                <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" />
            ))}
        </svg>
    );
}

export default PixelIcon;
