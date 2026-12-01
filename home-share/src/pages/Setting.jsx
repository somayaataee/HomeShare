
import { useState } from "react";
import Sidbar from "../components/Layout/Sidbar";

function Settings() {

    // Get saved settings
    const [buildingName, setBuildingName] = useState(
        localStorage.getItem("buildingName") || "Sunrise Building"
    );

    const [currency, setCurrency] = useState(
        localStorage.getItem("currency") || "USD"
    );

    const [theme, setTheme] = useState(
        localStorage.getItem("theme") || "Dark"
    );

    const [notifications, setNotifications] = useState(
        localStorage.getItem("notifications") !== "false"
    );

    const [saved, setSaved] = useState(false);

    // Check theme
    const isDark = theme === "Dark";

    // Save Home Information
    const handleSave = () => {
        localStorage.setItem("buildingName", buildingName);
        localStorage.setItem("currency", currency);

        setSaved(true);

        setTimeout(() => {
            setSaved(false);
        }, 2000);
    };

    // Change Theme
    const handleTheme = (selectedTheme) => {
        setTheme(selectedTheme);
        localStorage.setItem("theme", selectedTheme);
    };

    // Change Notifications
    const handleNotifications = () => {
        const newValue = !notifications;

        setNotifications(newValue);

        localStorage.setItem("notifications", newValue);
    };

    // Card Style
    const cardStyle = `
        border rounded-xl p-6 transition-colors duration-300
        ${
            isDark
                ? "bg-slate-800 border-slate-700"
                : "bg-white border-gray-200"
        }
    `;

    // Input Style
    const inputStyle = `
        w-full border rounded-lg p-3 outline-none
        focus:border-blue-600 transition
        ${
            isDark
                ? "bg-slate-900 border-slate-700 text-white"
                : "bg-gray-50 border-gray-300 text-slate-900"
        }
    `;

    const mutedText = isDark ? "text-gray-400" : "text-gray-500";

    return (

        <div
            className={`min-h-screen flex transition-colors duration-300 ${
                isDark
                    ? "bg-slate-900 text-white"
                    : "bg-gray-100 text-slate-900"
            }`}
        >

            {/* Sidebar */}

            <div className="md:block hidden">
                <Sidbar />
            </div>


            {/* Main Content */}

            <main className="flex-1 min-w-0 md:ml-77 mx-10 my-6">

                {/* Header */}

                <header className="my-8 md:my-0 mb-8">

                    <h1 className="font-bold text-xl">
                        Settings
                    </h1>

                    <p className={mutedText}>
                        Manage your HomeShare settings
                    </p>

                </header>


                <div className="space-y-6">


                    {/* Home Information */}

                    <section className={cardStyle}>

                        <div className="mb-6">

                            <h2 className="text-lg font-semibold">
                                🏠 Home Information
                            </h2>

                            <p className={`text-sm mt-1 ${mutedText}`}>
                                Update your building information
                            </p>

                        </div>


                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {/* Building Name */}

                            <div>

                                <label className={`block mb-2 text-sm ${mutedText}`}>
                                    Building Name
                                </label>

                                <input
                                    type="text"
                                    value={buildingName}
                                    onChange={(e) => setBuildingName(e.target.value)}
                                    placeholder="Enter building name"
                                    className={inputStyle}
                                />

                            </div>


                            {/* Currency */}

                            <div>

                                <label className={`block mb-2 text-sm ${mutedText}`}>
                                    Currency
                                </label>

                                <select
                                    value={currency}
                                    onChange={(e) => setCurrency(e.target.value)}
                                    className={inputStyle}
                                >

                                    <option value="USD">USD ($)</option>

                                    <option value="AFN">AFN (؋)</option>

                                    <option value="EUR">EUR (€)</option>

                                </select>

                            </div>

                        </div>


                        {/* Save Button */}

                        <div className="flex justify-end mt-6">

                            <button
                                onClick={handleSave}
                                className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-lg transition"
                            >
                                {saved ? "✓ Saved Successfully" : "Save Changes"}
                            </button>

                        </div>

                    </section>


                    {/* Appearance */}

                    <section className={cardStyle}>

                        <div className="mb-5">

                            <h2 className="text-lg font-semibold">
                                🎨 Appearance
                            </h2>

                            <p className={`text-sm mt-1 ${mutedText}`}>
                                Choose your preferred theme
                            </p>

                        </div>


                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            {/* Light Mode */}

                            <button
                                onClick={() => handleTheme("Light")}
                                className={`p-4 rounded-lg border text-left transition ${
                                    !isDark
                                        ? "border-blue-600 bg-blue-600/10 text-blue-500"
                                        : "border-slate-700 bg-slate-900 text-white"
                                }`}
                            >

                                ☀️ Light Mode

                                {!isDark && (
                                    <span className="float-right text-blue-500">
                                        ✓
                                    </span>
                                )}

                            </button>


                            {/* Dark Mode */}

                            <button
                                onClick={() => handleTheme("Dark")}
                                className={`p-4 rounded-lg border text-left transition ${
                                    isDark
                                        ? "border-blue-600 bg-blue-600/10 text-blue-500"
                                        : "border-gray-300 bg-gray-100 text-slate-900"
                                }`}
                            >

                                🌙 Dark Mode

                                {isDark && (
                                    <span className="float-right text-blue-500">
                                        ✓
                                    </span>
                                )}

                            </button>

                        </div>

                    </section>


                    {/* Notifications */}

                    <section className={cardStyle}>

                        <div className="flex justify-between items-center gap-4">

                            <div>

                                <h2 className="text-lg font-semibold">
                                    🔔 Notifications
                                </h2>

                                <p className={`text-sm mt-1 ${mutedText}`}>
                                    Manage your notification preferences
                                </p>

                            </div>


                            {/* Toggle Button */}

                            <button
                                type="button"
                                onClick={handleNotifications}
                                aria-label="Toggle notifications"
                                aria-pressed={notifications}
                                className={`w-12 h-6 rounded-full relative transition ${
                                    notifications
                                        ? "bg-blue-600"
                                        : "bg-slate-600"
                                }`}
                            >

                                <span
                                    className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                                        notifications
                                            ? "left-7"
                                            : "left-1"
                                    }`}
                                />

                            </button>

                        </div>


                        <p className={`text-sm mt-4 ${mutedText}`}>
                            Notifications are {notifications ? "enabled" : "disabled"}.
                        </p>

                    </section>


                    {/* About HomeShare */}

                    <section className={cardStyle}>

                        <h2 className="text-lg font-semibold">
                            ℹ️ About HomeShare
                        </h2>

                        <p className={`text-sm mt-2 ${mutedText}`}>
                            HomeShare helps you manage home expenses
                            and share costs with other members.
                        </p>


                        <div className={`border-t mt-5 pt-4 ${
                            isDark
                                ? "border-slate-700"
                                : "border-gray-200"
                        }`}>

                            <p className={`text-sm ${mutedText}`}>
                                HomeShare Version 1.0.0
                            </p>

                        </div>

                    </section>


                </div>

            </main>

        </div>

    );
}

export default Settings;
