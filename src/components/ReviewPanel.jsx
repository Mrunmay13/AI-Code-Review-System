import {
  FaShieldAlt,
  FaBolt,
  FaBug,
  FaLightbulb,
  FaCode,
} from "react-icons/fa";

import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

import { useContext } from "react";
import { ReviewContext } from "../context/ReviewContext";

function ReviewPanel() {

  const { reviewData } = useContext(ReviewContext);

  return (
    <div className="h-full overflow-y-auto bg-slate-900 rounded-2xl border border-slate-800 p-6">
      <h2 className="text-2xl font-bold text-white mb-6">
        🤖 AI Review
      </h2>

      <div className="space-y-5">

        {/* Score */}
        <div className="bg-slate-800 rounded-xl p-6 flex items-center justify-between">

          <div>

            <p className="text-gray-400 text-sm">
              Overall Score
            </p>

            <p className="text-gray-300 mt-2">
              {reviewData.score >= 90
                ? "Excellent Quality"
                : reviewData.score >= 70
                ? "Good Quality"
                : "Needs Improvement"}
            </p>

          </div>

          <div className="w-24 h-24">

            <CircularProgressbar
              value={reviewData.score}
              text={`${reviewData.score}%`}
              styles={buildStyles({
                textColor: "#ffffff",
                pathColor:
                  reviewData.score >= 90
                    ? "#22c55e"
                    : reviewData.score >= 70
                    ? "#eab308"
                    : "#ef4444",
                trailColor: "#334155",
              })}
            />

          </div>

        </div>

        {/* Security */}

        <div className="bg-slate-800 rounded-xl p-4">

          <div className="flex items-center gap-2">

            <FaShieldAlt className="text-green-400" />

            <h3 className="font-semibold">
              Security
            </h3>

          </div>

          <p className="text-gray-300 mt-3">
            {reviewData.security}
          </p>

        </div>

        {/* Performance */}

        <div className="bg-slate-800 rounded-xl p-4">

          <div className="flex items-center gap-2">

            <FaBolt className="text-yellow-400" />

            <h3 className="font-semibold">
              Performance
            </h3>

          </div>

          <p className="text-gray-300 mt-3">
            {reviewData.performance}
          </p>

        </div>

        {/* Language */}

        <div className="bg-slate-800 rounded-xl p-4">

          <div className="flex items-center gap-2">

            <FaCode className="text-blue-400" />

            <h3 className="font-semibold">
              Language
            </h3>

          </div>

          <p className="text-gray-300 mt-3">
            {reviewData.language}
          </p>

        </div>

        {/* Suggestions */}

        <div className="bg-slate-800 rounded-xl p-4">

          <div className="flex items-center gap-2">

            <FaLightbulb className="text-yellow-400" />

            <h3 className="font-semibold">
              Suggestions
            </h3>

          </div>

          <ul className="mt-3 space-y-2 text-gray-300">

            {reviewData.suggestions.map((item, index) => (

              <li key={index}>
                • {item}
              </li>

            ))}

          </ul>

        </div>

        {/* Issues */}

        <div className="bg-slate-800 rounded-xl p-4">

          <div className="flex items-center gap-2">

            <FaBug className="text-red-400" />

            <h3 className="font-semibold">
              Issues
            </h3>

          </div>

          <p className="mt-3 text-gray-300">

            {reviewData.issues === 0
              ? "No issues detected."
              : `${reviewData.issues} issue(s) detected.`}

          </p>

        </div>

      </div>

    </div>
  );
}

export default ReviewPanel;