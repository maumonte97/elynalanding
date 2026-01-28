import styles from './LiveDemoHeader.module.css';

export function LiveDemoHeader() {
  return (
    <div className={styles.header}>
      <p className={styles.label}>Live Demo</p>
    </div>
  );
}
