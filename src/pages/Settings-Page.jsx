import styles from "../styles/settings.module.css";
import EditUsername from "../components/EditUsername";

export default function SettingsPage() {
  return (
    <div className={styles.container}>
      <EditUsername />
    </div>
  );
}
