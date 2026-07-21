import {
  FaSearch,
  FaBell,
  FaUserCircle,
  FaChevronDown,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";

import { ReviewContext } from "../context/ReviewContext";
import { NotificationContext } from "../context/NotificationContext";

import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const [showNotifications, setShowNotifications] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const { searchTerm, setSearchTerm } = useContext(ReviewContext);

  const { notifications } = useContext(NotificationContext);

  const handleLogout = () => {

    localStorage.removeItem("user");

    navigate("/login");

  };

  return (

    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-6 py-4 flex items-center justify-between shadow-lg">

      {/* Left */}

      <div className="flex items-center gap-6">

        <div className="flex items-center bg-slate-800 rounded-xl px-4 py-2 w-96">

          <FaSearch className="text-slate-400 mr-3" />

          <input
            type="text"
            placeholder="Search reviews..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent outline-none w-full text-white placeholder-slate-500"
          />

        </div>

        <h2 className="text-3xl font-bold text-white">

          <span className="mr-2">👋</span>

          Good Evening, {user?.name || "Developer"}

        </h2>

      </div>

      {/* Right */}

      <div className="flex items-center gap-8">

        {/* Notifications */}

        <div className="relative">

          <button

            onClick={() =>
              setShowNotifications(!showNotifications)
            }

            className="flex items-center gap-2"

          >

            <div className="relative">

              <FaBell className="text-3xl text-white hover:text-blue-400 transition" />

              {notifications.length > 0 && (

                <span className="absolute -top-2 -right-2 bg-red-600 rounded-full w-5 h-5 text-xs flex items-center justify-center">

                  {notifications.length}

                </span>

              )}

            </div>

            <FaChevronDown
              className={`text-slate-400 transition ${
                showNotifications ? "rotate-180" : ""
              }`}
            />

          </button>

          {showNotifications && (

            <div className="absolute right-0 mt-4 w-80 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50">

              <div className="p-4 border-b border-slate-700">

                <h2 className="font-bold text-lg text-white">

                  Notifications

                </h2>

              </div>

              <div className="max-h-80 overflow-y-auto">

                {notifications.length === 0 ? (

                  <div className="p-5 text-slate-400">

                    No Notifications

                  </div>

                ) : (

                  notifications.map((notification) => (

                    <div
                      key={notification.id}
                      className="p-4 border-b border-slate-700 hover:bg-slate-700 transition"
                    >

                      <p className="text-white">

                        {notification.message}

                      </p>

                      <p className="text-xs text-slate-400 mt-1">

                        {notification.time}

                      </p>

                    </div>

                  ))

                )}

              </div>

            </div>

          )}

        </div>

        {/* Profile */}

        <div className="relative">

          <div

            onClick={() => setOpen(!open)}

            className="flex items-center gap-3 cursor-pointer"

          >

            <FaUserCircle className="text-white text-5xl" />

            <div>

              <h3 className="text-white font-bold text-xl">

                {user?.name}

              </h3>

              <p className="text-slate-400">

                Developer

              </p>

            </div>

            <FaChevronDown
              className={`text-slate-400 transition ${
                open ? "rotate-180" : ""
              }`}
            />

          </div>

          {open && (

            <div className="absolute right-0 mt-4 w-60 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50">

              <button

                onClick={() => {

                  navigate("/profile");

                  setOpen(false);

                }}

                className="w-full flex items-center gap-3 px-5 py-4 hover:bg-slate-700 transition"

              >

                <FaUser />

                My Profile

              </button>

              <button

                onClick={handleLogout}

                className="w-full flex items-center gap-3 px-5 py-4 hover:bg-red-600 transition"

              >

                <FaSignOutAlt />

                Logout

              </button>

            </div>

          )}

        </div>

      </div>

    </div>

  );

}

export default Navbar;