import {
  FaHome,
  FaRobot,
  FaHistory,
  FaShieldAlt,
  FaCog,
  FaCode,
  FaBars,
} from "react-icons/fa";

import { useNavigate, useLocation } from "react-router-dom";

function Sidebar({ sidebarOpen, setSidebarOpen }) {

  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      icon: <FaHome size={20} />,
      label: "Dashboard",
      path: "/dashboard",
    },
    {
      icon: <FaRobot size={20} />,
      label: "AI Review",
      path: "/dashboard",
    },
    {
      icon: <FaHistory size={20} />,
      label: "History",
      path: "/history",
    },
    {
      icon: <FaShieldAlt size={20} />,
      label: "Security",
      path: "/security",
    },
    {
      icon: <FaCog size={20} />,
      label: "Settings",
      path: "/settings",
    },
  ];

  return (

    <aside
      className={`${
        sidebarOpen ? "w-64" : "w-20"
      } bg-slate-900 border-r border-slate-800 h-screen flex flex-col transition-all duration-300`}
    >

      {/* Toggle */}

      <div className="flex justify-start px-4 pt-4">

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <FaBars size={18} />
        </button>

      </div>

      {/* Logo */}

      <div
        className={`flex ${
          sidebarOpen
            ? "items-center px-5 py-6"
            : "justify-center py-6"
        }`}
      >

        <div className="bg-blue-600 rounded-xl p-3 shadow-lg">

          <FaCode size={22} className="text-white" />

        </div>

        {sidebarOpen && (

          <div className="ml-4">

            <h1 className="text-xl font-bold text-white">
              CodeGuardian
            </h1>

            <p className="text-sm text-slate-400">
              AI Assistant
            </p>

          </div>

        )}

      </div>

      {/* Navigation */}

      <nav className="flex-1 px-3">

        {menuItems.map((item) => {

          const active = location.pathname === item.path;

          return (

            <div
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`flex items-center ${
                sidebarOpen
                  ? "justify-start gap-4 px-4"
                  : "justify-center"
              } py-3 rounded-xl mb-2 cursor-pointer transition-all duration-200 ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >

              {item.icon}

              {sidebarOpen && (

                <span className="font-medium">

                  {item.label}

                </span>

              )}

            </div>

          );

        })}

      </nav>

      {/* Footer */}

      <div
        className={`border-t border-slate-800 p-4 ${
          sidebarOpen ? "" : "flex justify-center"
        }`}
      >

        {sidebarOpen ? (

          <div>

            <p className="text-xs text-slate-500">
              CodeGuardian
            </p>

            <p className="text-xs text-slate-600">
              Version 1.0
            </p>

          </div>

        ) : (

          <FaCode className="text-slate-500" />

        )}

      </div>

    </aside>

  );

}

export default Sidebar;