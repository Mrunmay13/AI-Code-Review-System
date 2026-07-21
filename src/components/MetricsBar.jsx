import {
  FaChartBar,
  FaStar,
  FaShieldAlt,
  FaCode,
} from "react-icons/fa";

import { useContext } from "react";
import { ReviewContext } from "../context/ReviewContext";

function MetricsBar() {

    const { reviewData } = useContext(ReviewContext); 
 const metrics = [
  {
    icon: <FaChartBar />,
    label: "Reviews",
    value: reviewData.reviews,
  },
  {
    icon: <FaStar />,
    label: "Score",
    value: reviewData.score + "%",
  },
  {
    icon: <FaShieldAlt />,
    label: "Issues",
    value: reviewData.issues,
  },
  {
    icon: <FaCode />,
    label: "Language",
    value: reviewData.language,
  },
];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
      {metrics.map((item, index) => (
        <div
          key={index}
          className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center gap-4 hover:border-blue-500 transition"
        >
          <div className="text-2xl text-blue-400">
            {item.icon}
          </div>

          <div>
            <p className="text-gray-400 text-sm">
              {item.label}
            </p>

            <h3 className="text-white font-bold">
              {item.value}
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MetricsBar;