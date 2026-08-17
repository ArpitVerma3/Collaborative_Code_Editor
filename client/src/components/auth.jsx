import { useState } from "react";
import toast from "react-hot-toast";
import { authenticate } from "../api";
import styles from "./auth.module.css";

function AuthPage({ initialMode = "login", onAuthenticated }) {
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const user = await authenticate(mode, email, password);
      onAuthenticated(user);
      toast.success(mode === "login" ? "Welcome back" : "Account created");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.page}>
      <section className={styles.formCard}>
        <div className={styles.brand}>
          <img src="/images/logo1.png" alt="CodeForge logo" />
          <span>CodeForge</span>
        </div>
        <div className={styles.tabs}>
          <button
            className={mode === "login" ? styles.active : ""}
            onClick={() => setMode("login")}
          >
            Sign in
          </button>
          <button
            className={mode === "register" ? styles.active : ""}
            onClick={() => setMode("register")}
          >
            Create account
          </button>
        </div>
        <form onSubmit={submit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 6 characters"
              minLength="6"
              required
            />
          </label>
          <button className={styles.submit} disabled={loading}>
            {loading
              ? "Working..."
              : mode === "login"
                ? "Enter CodeForge"
                : "Start coding"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default AuthPage;
