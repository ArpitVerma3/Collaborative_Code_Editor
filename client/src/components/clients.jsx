import Avatar from "react-avatar";
import styles from "./editorPage.module.css";

function PrintClients({ name }) {
  return (
    <div className={styles.rows}>
      <Avatar name={name} size={50} round="14px" />
      <div className={styles.cNames}>{name}</div>
    </div>
  );
}

export default PrintClients;
