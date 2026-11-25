import styles from "./CompanyCredit.module.css";
import { VrCompanyMark } from "./VrCompanyMark";

export default function CompanyCredit({ side = "left" }: { side?: "left" | "right" }) {
  return (
    <a
      className={`${styles.credit} ${side === "right" ? styles.right : ""}`}
      href="https://thevrcompany.in"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit The VR Company website (opens in a new tab)"
      title="Visit The VR Company"
    >
      <VrCompanyMark />
    </a>
  );
}
