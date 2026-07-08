import { useState } from "react";
import styles from "./home.module.css";
import { v4 as uuidv4 } from "uuid";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const [roomId, setRoomId] = useState("");
  const [username, setUsername] = useState("");
  const Navigate = useNavigate();

  const generateRoomId = (e) => {
    e.preventDefault();
    const id = uuidv4();
    setRoomId(id);
    toast.success("Room Created Successfully!");
  };
  const joinRoom = () => {
    if (!roomId || !username) {
      toast.error("Please fill in both fields");
      return;
    }
    Navigate(`/editor/${roomId}`, {
      state: { username },
    });
    toast.success("Room is Created !");
  };
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.brand}>
          <img
            src="images/logo1.png"
            alt="CodeForge logo"
            className={styles.logo}
          />
          <h1 className={styles.title}>CodeForge</h1>
        </div>

        <div className={styles.formWrap}>
          <h2 className={styles.subtitle}>Enter the Room ID</h2>
          <input
            value={roomId}
            onChange={(event) => setRoomId(event.target.value)}
            type="text"
            placeholder="Enter Room ID"
            className={styles.input}
          />
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            placeholder="Enter Username"
            className={styles.input}
          />
          <button type="button" className={styles.button} onClick={joinRoom}>
            Join
          </button>
          <p className={styles.helper}>
            Don't have a room ID?{" "}
            <span className={styles.link} onClick={generateRoomId}>
              Create New Room
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
