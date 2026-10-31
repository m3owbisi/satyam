import styles from "./OrientationModal.module.css";

export default function OrientationModal() {
  return (
    <aside className={styles.overlay} aria-live="polite">
      <div className={styles.iconWrapper} aria-hidden="true">
        <svg className={styles.icon} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
          <path d="M12 18h.01" />
        </svg>
      </div>
      <h2 className={styles.title}>Rotate Device</h2>
      <p className={styles.message}>
        Please rotate your device to landscape for the optimal luxury 360° virtual tour experience.
      </p>
    </aside>
  );
}
