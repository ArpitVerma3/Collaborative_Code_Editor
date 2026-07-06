import styles from "./editor.module.css";

function EditPage() {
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
        </div>
        <div className={styles.right_side}>editor</div>
      </div>
    </div>
  );
}
export default EditPage;
