import { PORTRAIT } from '@assets/pixel/portrait';
import { mapSize, toPixels } from '@utils/pixel';
import styles from './PixelPortrait.module.css';

const FILL = {
    W: 'var(--white)',
    L: 'var(--link)',
    M: 'var(--blue)',
    E: 'var(--white)',
    S: 'var(--logo-fill, var(--link))'
};

const cells = toPixels(PORTRAIT);
const { width, height } = mapSize(PORTRAIT);

// The hero card's character. Eyes are drawn as navy pixels over skin so a blink just hides them.
function PixelPortrait() {
    return (
        <svg
            aria-hidden="true"
            viewBox={`0 0 ${width} ${height}`}
            shapeRendering="crispEdges"
            className={styles.portrait}
        >
            {cells.map(({ x, y, char }) => (
                <rect
                    key={`${x}-${y}`}
                    x={x}
                    y={y}
                    width="1.02"
                    height="1.02"
                    className={char === 'S' ? styles.logo : undefined}
                    style={{ fill: FILL[char] }}
                />
            ))}
            {cells.filter((c) => c.char === 'E').map(({ x, y }) => (
                <rect key={`eye-${x}-${y}`} x={x} y={y} width="1.02" height="1.02" className={styles.eye} />
            ))}
        </svg>
    );
}

export default PixelPortrait;
