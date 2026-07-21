import { createContext, useState } from "react";

export const NotificationContext = createContext();

export function NotificationProvider({ children }) {

    const [notifications, setNotifications] = useState(() => {

        const saved = localStorage.getItem("notifications");

        return saved ? JSON.parse(saved) : [];

    });

    const addNotification = (message) => {

        const updated = [
            {
                id: Date.now(),
                message,
                time: new Date().toLocaleTimeString(),
            },
            ...notifications,
        ];

        setNotifications(updated);

        localStorage.setItem(
            "notifications",
            JSON.stringify(updated)
        );

    };

    const clearNotifications = () => {

        setNotifications([]);

        localStorage.removeItem("notifications");

    };

    return (

        <NotificationContext.Provider
            value={{
                notifications,
                addNotification,
                clearNotifications,
            }}
        >

            {children}

        </NotificationContext.Provider>

    );

}