import { useEffect, useRef, useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { cpp } from "@codemirror/lang-cpp";
import { dracula } from "@uiw/codemirror-theme-dracula";
import { closeBrackets } from "@codemirror/autocomplete";

function Editor({ socketRef, roomId, socketReady }) {
  const [code, setCode] = useState("");
  const skipEmitRef = useRef(false);

  // listen for code changes coming from other clients
  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;

    const handleRemoteChange = ({ code }) => {
      if (code !== null && code !== undefined) {
        skipEmitRef.current = true;
        setCode(code);
      }
    };

    const handleSavedCode = ({ code }) => setCode(code || "");

    socket.on("code-change", handleRemoteChange);
    socket.on("code-state", handleSavedCode);
    return () => {
      socket.off("code-change", handleRemoteChange);
      socket.off("code-state", handleSavedCode);
    };
  }, [socketRef, socketReady]);

  const handleChange = (value) => {
    setCode(value);
    if (skipEmitRef.current) {
      skipEmitRef.current = false;
      return;
    }
    socketRef.current?.emit("code-change", {
      roomId,
      code: value,
    });
  };

  return (
    <CodeMirror
      value={code}
      height="100%"
      theme={dracula}
      extensions={[cpp(), closeBrackets()]}
      onChange={handleChange}
      basicSetup={{
        lineNumbers: true,
        autocompletion: true,
        closeBrackets: true,
        bracketMatching: true,
      }}
      style={{ height: "100%", fontSize: "16px" }}
    />
  );
}

export default Editor;
