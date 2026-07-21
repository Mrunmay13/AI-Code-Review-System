import { useContext, useRef } from "react";
import { ReviewContext } from "../context/ReviewContext";
import { reviewCode } from "../api/reviewApi";
import { codeTemplates } from "../utils/codeTemplates";
import { HistoryContext } from "../context/HistoryContext";
import { NotificationContext } from "../context/NotificationContext";

function ControlPanel() {

  const {
    reviewData,
    setReviewData,
    loadCode,
    clearCode,
  } = useContext(ReviewContext);

  const { saveReview } = useContext(HistoryContext);

  const { addNotification } = useContext(NotificationContext);

  const fileInputRef = useRef(null);

  // Upload Button
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  // Read Uploaded File
  const handleFileChange = (event) => {

    const file = event.target.files[0];

    if (!file) return;

    const extension = file.name.split(".").pop().toLowerCase();

    const languageMap = {
      java: "Java",
      py: "Python",
      js: "JavaScript",
      c: "C",
      cpp: "C++",
      cc: "C++",
      cxx: "C++",
    };

    const language = languageMap[extension];

    if (!language) {
      alert("Unsupported file type.");
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {

      loadCode(language, e.target.result);

      // 🔔 Notification
      addNotification(`${language} file uploaded`);

    };

    reader.readAsText(file);

    event.target.value = "";

  };

  // AI Review
  const handleReview = async () => {

    try {

      const result = await reviewCode(
        reviewData.language,
        reviewData.code
      );

      setReviewData({
        ...reviewData,
        score: result.score,
        issues: result.issues,
        language: result.language,
        security: result.security,
        performance: result.performance,
        suggestions: result.suggestions,
      });

      saveReview({
        language: reviewData.language,
        code: reviewData.code,
        score: result.score,
        issues: result.issues,
        security: result.security,
        performance: result.performance,
        suggestions: result.suggestions,
      });

      // 🔔 Notification
      addNotification("AI Review Completed");

    } catch (error) {

      console.error(error);
      alert("Failed to review code.");

    }

  };

  return (

    <div className="flex flex-wrap items-center justify-between gap-4">

      <div className="flex items-center gap-4">

        <select
          value={reviewData.language}
          onChange={(e) => {

            const newLanguage = e.target.value;

            setReviewData({
              ...reviewData,
              language: newLanguage,
              code: codeTemplates[newLanguage],
            });

          }}
          className="bg-slate-800 text-white px-4 py-2 rounded-lg border border-slate-700"
        >

          <option>Java</option>
          <option>Python</option>
          <option>JavaScript</option>
          <option>C++</option>
          <option>C</option>

        </select>

        <input
          ref={fileInputRef}
          type="file"
          style={{ display: "none" }}
          accept=".java,.py,.js,.c,.cpp,.cc,.cxx"
          onChange={handleFileChange}
        />

        <button
          type="button"
          onClick={handleUploadClick}
          className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition"
        >
          📁 Upload File
        </button>

        <button
          type="button"
          onClick={() => {

            clearCode();

            addNotification("Editor Cleared");

          }}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
        >
          🗑 Clear
        </button>

      </div>

      <button
        type="button"
        onClick={handleReview}
        className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold transition"
      >
        🤖 Review Code
      </button>

    </div>

  );

}

export default ControlPanel;