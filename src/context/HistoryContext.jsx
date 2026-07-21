import { createContext, useState } from "react";

export const HistoryContext = createContext();

export function HistoryProvider({ children }) {

    const [history, setHistory] = useState(() => {

        const saved = localStorage.getItem("history");

        return saved ? JSON.parse(saved) : [];

    });

    const saveReview = (review) => {

        const updated = [
            {
                id: Date.now(),
                date: new Date().toLocaleString(),
                ...review,
            },
            ...history,
        ];

        setHistory(updated);

        localStorage.setItem(
            "history",
            JSON.stringify(updated)
        );

    };

    const deleteReview = (id) => {

        const updated = history.filter(
            (review) => review.id !== id
        );

        setHistory(updated);

        localStorage.setItem(
            "history",
            JSON.stringify(updated)
        );

    };

    const clearHistory = () => {

        setHistory([]);

        localStorage.removeItem("history");

    };

    return (

        <HistoryContext.Provider
            value={{
                history,
                saveReview,
                deleteReview,
                clearHistory,
            }}
        >

            {children}

        </HistoryContext.Provider>

    );

}