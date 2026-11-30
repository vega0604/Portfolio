import styles from './TypedName.module.css';

/*
Types the name in one letter at a time, in reading order, then shows a blinking block cursor.
Screen readers get the plain name as visually hidden text; the letter spans are hidden from them.
`--i` is each letter's position, which sets its delay in CSS.
*/
function TypedName({ text, id }) {
    let index = 0;
    const words = text.split(' ').map((word) => {
        const letters = [...word].map((char) => ({ char, i: index++ }));
        index += 1; // the space between words takes a beat too
        return letters;
    });

    return (
        <h1 id={id} className={styles.name}>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
                {words.map((letters, w) => (
                    <span key={w}>
                        {w > 0 && ' '}
                        <span className={styles.word}>
                            {letters.map(({ char, i }) => (
                                <span key={i} className={styles.letter} style={{ '--i': i }}>{char}</span>
                            ))}
                        </span>
                    </span>
                ))}
                <span className={styles.cursor} style={{ '--i': index }} />
            </span>
        </h1>
    );
}

// Seconds until the name has finished typing; the rest of the hero waits for it.
export const typingDuration = (text) => 0.15 + (text.length + 1) * 0.065;

export default TypedName;
