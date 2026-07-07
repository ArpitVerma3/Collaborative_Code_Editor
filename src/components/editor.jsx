import { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { cpp } from "@codemirror/lang-cpp";
import { dracula } from "@uiw/codemirror-theme-dracula";
import { closeBrackets } from "@codemirror/autocomplete";

function Editor() {
  const [code, setCode] = useState("");

  return (
    <CodeMirror
      value={code}
      height="100%"
      theme={dracula}
      extensions={[cpp(), closeBrackets()]}
      onChange={(value) => setCode(value)}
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
