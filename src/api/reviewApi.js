import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
});

export const reviewCode = async (language, code) => {
  try {
    const response = await API.post("/review", {
      language,
      code,
    });

    return response.data;
  } catch (error) {
    console.error("Review API Error:", error);
    throw error;
  }
};