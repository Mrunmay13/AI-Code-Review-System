import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import AIReview from "./pages/AIReview";
import History from "./pages/History";
import Security from "./pages/Security";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";

import DashboardLayout from "./layouts/DashboardLayout";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Navigate to="/login" />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Dashboard Layout */}

        <Route element={<DashboardLayout />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/ai-review"
            element={<AIReview />}
          />

          <Route
            path="/history"
            element={<History />}
          />

          <Route
            path="/security"
            element={<Security />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

        </Route>

      </Routes>

    </BrowserRouter>

  );

}

export default App;