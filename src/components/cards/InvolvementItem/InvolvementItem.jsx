import styles from './InvolvementItem.module.css';

function InvolvementItem({ role, org, description }) {
    return (
        <div className={`reveal ${styles.item}`}>
            <h3 className={styles.title}>{role}, {org}</h3>
            <p className={styles.description}>{description}</p>
        </div>
    );
}

export default InvolvementItem;
