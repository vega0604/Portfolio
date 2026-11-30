import styles from './PixelCard.module.css';

/*
The shared card shell: an offset blue pixel shadow, a white stepped frame and a navy face.
`shadow` is the shadow offset in px; `corners` adds the corner-only hover/focus selection.
*/
function PixelCard({ as: Tag = 'div', shadow = 6, corners = true, className = '', style, children, ...rest }) {
    return (
        <Tag
            {...rest}
            className={`${corners ? 'sel' : ''} ${styles.card} ${className}`}
            style={{ '--shadow': `${shadow}px`, ...style }}
        >
            <span aria-hidden="true" className={`px ${styles.shadow}`} />
            <div className={`px ${styles.frame}`}>
                <div className={`px ${styles.face}`}>{children}</div>
            </div>
        </Tag>
    );
}

export default PixelCard;
