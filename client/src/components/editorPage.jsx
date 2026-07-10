import { useState, useEffect, useRef } from "react";
import styles from "./editorPage.module.css";
import PrintClients from "./clients";
import Editor from "./editor";
import { initSocket } from "../socket";
import {useLocation, useParams, useNavigate, Navigate} from "react-router-dom"
import toast from "react-hot-toast";

function EditPage() {
  const location = useLocation();
  const socketRef = useRef(null);
  const {roomId} = useParams();
  const navigate = useNavigate();
  const [clients, setClient] = useState([]);

  useEffect(()=>{
    if(!location.state) return;
    const init = async ()=>{
      const handleError = (e) =>{
        console.log('socket error = ', e);
        toast.error("Socket Connection Failed");
        navigate("/");
      }
      socketRef.current = await initSocket();
      socketRef.current.on('connect_error', (err)=>handleError(err));
      socketRef.current.on('connect_failed', (err)=>handleError(err));

      socketRef.current.emit('join', {
        roomId,
        username: location.state?.username,
      });
      socketRef.current.on("joined", ({clients, username, socketId})=>{
        if(username !== location.state?.username){
          toast.success(`${username} Joined`);
        }
        setClient(clients);
      });
      //disconnected
      socketRef.current.on("disconnected", ({socketId, username})=>{
        toast.success(`${username} Leaves`);
        setClient((prev)=>{
          return prev.filter(
            (client)=>client.socketId != client.socketId
          )
        })
      })
    }
    init();

    return ()=>{
      if(socketRef.current){
        socketRef.current.off('connect_error');
        socketRef.current.off('connect_failed');
        socketRef.current.disconnect();
      }
    }
  }, [roomId, location.state, navigate])

  if(!location.state){
    return <Navigate to = "/"/>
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
