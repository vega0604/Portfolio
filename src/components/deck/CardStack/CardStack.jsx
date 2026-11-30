import { Children } from 'react';
import styles from './CardStack.module.css';

/*
A list ('list') or grid ('grid') of cards that can fold into a stack.
Pass the controller from useCardStack(); each child becomes one card.
The first card always sits on top, and every card keeps its size: when collapsed the cards
just slide (via `translate`) and the clipping wrapper shrinks to the stack's height.
While collapsed, only the top card of each column can be hovered or focused.
*/
function CardStack({ id, stack, layout = 'list', children }) {
    const cards = Children.toArray(children);
    return (
        <div className={styles.clip} style={{ height: stack.height ?? undefined }}>
            {/* role="list": Safari/VoiceOver drops list semantics from lists styled with list-style: none */}
            <ul role="list" id={id} ref={stack.listRef} className={`${styles.list} ${layout === 'grid' ? styles.grid : styles.column}`}>
                {cards.map((card, i) => (
                    <li
                        key={card.key ?? i}
                        className={`${styles.item} ${stack.tucked[i] ? styles.tucked : ''}`}
                        style={{ translate: `0 ${stack.offsets[i] ?? 0}px`, zIndex: cards.length - i }}
                    >
                        {card}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default CardStack;
