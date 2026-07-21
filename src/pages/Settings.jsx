import { useState, useContext } from "react";
import { HistoryContext } from "../context/HistoryContext";
import { NotificationContext } from "../context/NotificationContext";

function Settings() {

    const { clearHistory } = useContext(HistoryContext);

    const { clearNotifications } = useContext(NotificationContext);

    const [settings, setSettings] = useState(() => {

        return JSON.parse(localStorage.getItem("settings")) || {

            autoSave: true,
            notifications: true,
            autoDetect: true,
            defaultLanguage: "Java",

        };

    });

    const updateSetting = (key, value) => {

        const updated = {

            ...settings,

            [key]: value,

        };

        setSettings(updated);

        localStorage.setItem(

            "settings",

            JSON.stringify(updated)

        );

    };

    return (

        <div className="space-y-8">

            <h1 className="text-4xl font-bold text-white">

                Settings

            </h1>

            <div className="bg-slate-900 rounded-xl p-6 space-y-5">

                <label className="flex justify-between items-center">

                    <span>Auto Save Reviews</span>

                    <input
                        type="checkbox"
                        checked={settings.autoSave}
                        onChange={(e) =>
                            updateSetting(
                                "autoSave",
                                e.target.checked
                            )
                        }
                    />

                </label>

                <label className="flex justify-between items-center">

                    <span>Show Notifications</span>

                    <input
                        type="checkbox"
                        checked={settings.notifications}
                        onChange={(e) =>
                            updateSetting(
                                "notifications",
                                e.target.checked
                            )
                        }
                    />

                </label>

                <label className="flex justify-between items-center">

                    <span>Auto Detect Language</span>

                    <input
                        type="checkbox"
                        checked={settings.autoDetect}
                        onChange={(e) =>
                            updateSetting(
                                "autoDetect",
                                e.target.checked
                            )
                        }
                    />

                </label>

                <div>

                    <p className="mb-2">

                        Default Language

                    </p>

                    <select
                        value={settings.defaultLanguage}
                        onChange={(e) =>
                            updateSetting(
                                "defaultLanguage",
                                e.target.value
                            )
                        }
                        className="bg-slate-800 rounded-lg px-4 py-2"
                    >

                        <option>Java</option>
                        <option>Python</option>
                        <option>JavaScript</option>
                        <option>C</option>
                        <option>C++</option>

                    </select>

                </div>

            </div>

            <div className="bg-slate-900 rounded-xl p-6">

                <h2 className="text-2xl font-bold mb-5">

                    Danger Zone

                </h2>

                <div className="flex gap-4">

                    <button

                        onClick={clearHistory}

                        className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-lg"

                    >

                        Clear History

                    </button>

                    <button

                        onClick={clearNotifications}

                        className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-lg"

                    >

                        Clear Notifications

                    </button>

                </div>

            </div>

        </div>

    );

}

export default Settings;