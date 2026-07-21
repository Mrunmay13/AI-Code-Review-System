import { useContext } from "react";
import { HistoryContext } from "../context/HistoryContext";
import { ReviewContext } from "../context/ReviewContext";
import { useNavigate } from "react-router-dom";
import { NotificationContext } from "../context/NotificationContext";
function History() {

  const {
    history,
    deleteReview,
  } = useContext(HistoryContext);

  const {
    setReviewData,
    searchTerm,
  } = useContext(ReviewContext);

  const navigate = useNavigate();
  const { addNotification } = useContext(NotificationContext);
  const filteredHistory = history.filter((review) => {

    return (

      review.language
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||

      review.score
        .toString()
        .includes(searchTerm) ||

      review.date
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

    );

  });

  const openReview = (review) => {

    setReviewData({
      reviews: 25,
      score: review.score,
      issues: review.issues,
      language: review.language,
      code: review.code,
      security: review.security,
      performance: review.performance,
      suggestions: review.suggestions,
    });

    navigate("/dashboard");

  };

  return (

    <div>

      <h1 className="text-4xl font-bold text-white mb-8">
        Review History
      </h1>

      {filteredHistory.length === 0 ? (

        <div className="text-slate-400">
          No reviews found.
        </div>

      ) : (

        <div className="space-y-5">

          {filteredHistory.map((review) => (

            <div
              key={review.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg"
            >

              <div className="flex justify-between items-center">

                <div>

                  <h2 className="text-2xl font-semibold">
                    {review.language}
                  </h2>

                  <p className="text-slate-400 mt-2">
                    {review.date}
                  </p>

                </div>

                <div className="text-right">

                  <div className="text-green-400 font-bold text-xl">
                    {review.score}/100
                  </div>

                  <div className="text-red-400">
                    {review.issues} Issues
                  </div>

                </div>

              </div>

              <div className="flex gap-4 mt-6">

                <button
                  onClick={() => openReview(review)}
                  className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg"
                >
                  Open Review
                </button>

                <button
                  onClick={() => {

                    if (window.confirm("Delete this review?")) {

                      deleteReview(review.id);
                       addNotification("Review Deleted");
                    }

                  }}
                  className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}

export default History;