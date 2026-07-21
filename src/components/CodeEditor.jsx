import Editor from "@monaco-editor/react";
import { useContext, useRef } from "react";
import { ReviewContext } from "../context/ReviewContext";

function CodeEditor() {

  const { reviewData, setReviewData } = useContext(ReviewContext);
   const editorRef = useRef(null);
const monacoRef = useRef(null);
  const languageMap = {
    Java: "java",
    Python: "python",
    JavaScript: "javascript",
    C: "c",
    "C++": "cpp",
  };

  return (

    <div className="h-[700px] rounded-xl overflow-hidden">

      <Editor
        key={reviewData.language}
        height="100%"
        defaultLanguage="java"
        language={languageMap[reviewData.language]}
        theme="vs-dark"
        value={reviewData.code}
        onChange={(value) =>
          setReviewData({
            ...reviewData,
            code: value || "",
          })
        }
        options={{
          fontSize: 15,
          minimap: { enabled: false },
          automaticLayout: true,
          wordWrap: "on",
          smoothScrolling: true,
          scrollBeyondLastLine: false,
        }}
      />

    </div>

  );
}

export default CodeEditor;