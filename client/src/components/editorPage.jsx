import { useState, useEffect, useRef } from "react";
import styles from "./editorPage.module.css";
import PrintClients from "./clients";
import Editor from "./editor";
import { initSocket } from "../socket";
import {
  useLocation,
  useParams,
  useNavigate,
  Navigate,
} from "react-router-dom";
import toast from "react-hot-toast";

function EditPage() {
  const location = useLocation();
  const socketRef = useRef(null);
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [clients, setClient] = useState([]);
  const [socketReady, setSocketReady] = useState(false);

  useEffect(() => {
    if (!location.state) return;
    let mounted = true;
    let socket;

    const init = async () => {
      const handleError = (e) => {
        console.log("socket error = ", e);
        toast.error("Socket Connection Failed");
        navigate("/");
      };
      socket = await initSocket();
      if (!mounted) {
        socket.disconnect();
        return;
      }
      socketRef.current = socket;
      socket.on("connect_error", (err) => handleError(err));
      socket.on("connect_failed", (err) => handleError(err));

      socket.emit("join", {
        roomId,
        username: location.state?.username,
      });
      socket.on("joined", ({ clients, username }) => {
        if (username !== location.state?.username) {
          toast.success(`${username} Joined`);
        }
        setClient(clients);
      });
      //disconnected
      socket.on("disconnected", ({ socketId, username }) => {
        toast.success(`${username} Leaves`);
        setClient((prev) => {
          return prev.filter((client) => client.socketId !== socketId);
        });
      });
      setSocketReady(true);
    };
    init();

    return () => {
      mounted = false;
      setSocketReady(false);
      if (socket) {
        socket.off("connect_error");
        socket.off("connect_failed");
        socket.off("joined");
        socket.off("disconnected");
        socket.disconnect();
      }
      socketRef.current = null;
    };
  }, [roomId, location.state, navigate]);

  const copyRoomId = async () => {
    try {
      await navigator.clipboard.writeText(roomId);
      toast.success("Room Id Copied");
    } catch {
      toast.error("Unable To Copy \n Room Id");
    }
  };

  const leaveRoom = () => {
    navigate("/");
  };

  if (!location.state) {
    return <Navigate to="/" />;
  }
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
            <button type="button" onClick={copyRoomId} className={styles.copy}>
              Copy RoomId
            </button>
            <button type="button" onClick={leaveRoom} className={styles.leave}>
              Leave Room
            </button>
          </div>
        </div>
        <div className={styles.right_side}>
          <Editor
            socketRef={socketRef}
            roomId={roomId}
            socketReady={socketReady}
          ></Editor>
        </div>
      </div>
    </div>
  );
}
export default EditPage;
