import { createContext, useState } from "react";

export const ReviewContext = createContext();

export function ReviewProvider({ children }) {

  const [reviewData, setReviewData] = useState({
    reviews: 25,
    score: 92,
    issues: 3,
    language: "Java",

    code: `public class Main {

    public static void main(String[] args) {

        System.out.println("Hello CodeGuardian!");

    }

}`,

    security: "",
    performance: "",
    suggestions: [],
  });
const [searchTerm, setSearchTerm] = useState("");
  // Load code into editor
  const loadCode = (language, code) => {
    setReviewData(prev => ({
      ...prev,
      language,
      code,
    }));
  };

  // Clear editor and review
  const clearCode = () => {
    setReviewData(prev => ({
      ...prev,
      code: "",
      score: 0,
      issues: 0,
      security: "",
      performance: "",
      suggestions: [],
    }));
  };

  return (
    <ReviewContext.Provider
     value={{
    reviewData,
    setReviewData,
    loadCode,
    clearCode,
    searchTerm,
    setSearchTerm,
}}
    >
      {children}
    </ReviewContext.Provider>
  );
}