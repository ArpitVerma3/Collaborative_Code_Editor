import styles from "./home.module.css";

function HomePage() {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.brand}>
          <img
            src="images/Screenshot 2026-07-04 231732.png"
            alt="CodeForge logo"
            className={styles.logo}
          />
          <h1 className={styles.title}>CodeForge</h1>
        </div>

        <div className={styles.formWrap}>
          <h2 className={styles.subtitle}>Enter the Room ID</h2>
          <input
            type="text"
            placeholder="Enter Room ID"
            className={styles.input}
          />
          <input
            type="text"
            placeholder="Enter Username"
            className={styles.input}
          />
          <button type="button" className={styles.button}>
            Join
          </button>
          <p className={styles.helper}>
            Don't have a room ID?{" "}
            <span className={styles.link}>Create New Room</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
