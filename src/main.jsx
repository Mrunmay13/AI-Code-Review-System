import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ReviewProvider } from "./context/ReviewContext";
import './index.css'
import App from './App.jsx'
import { HistoryProvider } from "./context/HistoryContext";
import { NotificationProvider } from "./context/NotificationContext";
createRoot(document.getElementById('root')).render(
 

<ReviewProvider>

    <HistoryProvider>

        <NotificationProvider>

            <App />

        </NotificationProvider>

    </HistoryProvider>

</ReviewProvider>
)
