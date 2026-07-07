import { useState } from "react";
import styles from "./editorPage.module.css";
import PrintClients from "./clients";
import Editor from "./editor";

function EditPage() {
  const [clients] = useState([
    { socketId: 1, username: "Arpit" },
    { socketId: 2, username: "Alice" },
    { socketId: 3, username: "Bob" },
  ]);
  return (
    <div className={styles.page}>
      <div className={styles.box}>
        <div className={styles.left_side}>
          <div className={styles.head1}>
            <img
              src="/images/logo1.png"
              alt="CodeForge logo"
              className={styles.logo1}
            />
            <h1 className={styles.title1}>CodeForge</h1>
          </div>
          <div className={styles.line}></div>
          <div className={styles.userBox}>
            {clients.map((client, index) => (
              <PrintClients key={index} name={client.username} />
            ))}
          </div>
          <div className={styles.line}></div>
          <div className={styles.btns}>
            <button type="button" className={styles.copy}>
              Copy RoomId
            </button>
            <button type="button" className={styles.leave}>
              Leave Room
            </button>
          </div>
        </div>
        <div className={styles.right_side}>
          <Editor></Editor>
        </div>
      </div>
    </div>
  );
}
export default EditPage;
