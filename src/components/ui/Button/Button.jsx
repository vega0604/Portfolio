import styles from './Button.module.css';

// A sharp, solid call-to-action link with an offset pixel shadow and the corner selection.
function Button({ href, children, className = '' }) {
    return (
        <a href={href} className={`sel ${styles.button} ${className}`}>
            {children}
        </a>
    );
}

export default Button;
