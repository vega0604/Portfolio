
// Turns a pixel map (an array of equal-length strings) into a list of filled cells.
export const toPixels = (rows, empty = '.') => {
    const cells = [];
    rows.forEach((row, y) => {
        [...row].forEach((char, x) => {
            if (char !== empty) cells.push({ x, y, char });
        });
    });
    return cells;
};

export const mapSize = (rows) => ({ width: rows[0]?.length ?? 0, height: rows.length });
