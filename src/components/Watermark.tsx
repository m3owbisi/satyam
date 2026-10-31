import styles from "./Watermark.module.css";

export default function Watermark() {
  return (
    <a
      href="https://thevrcompany.in"
      target="_blank"
      rel="noopener noreferrer"
      className={`hideable enter-down d2 ${styles.watermark}`}
      title="Powered by The VR Company"
      aria-label="Visit The VR Company Website"
    >
      <svg className={styles.icon} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        <circle cx="12" cy="12" r="10" />
      </svg>
      <span>The VR Company</span>
    </a>
  );
}
