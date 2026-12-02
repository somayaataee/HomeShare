
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidbar from '../components/Layout/Sidbar';

function Logout() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogout = () => {
    setLoading(true);

    //remove information
    localStorage.removeItem("token");

    setTimeout(() => {
      navigate("/login");
    }, 500);
  };

  return (
    <div className="min-h-screen flex text-white">
      <div className="hidden md:block">
        <Sidbar />
      </div>

      <main className="flex-1 min-w-0 md:ml-77 flex items-center justify-center px-5 py-10">

        <div className="w-full max-w-2xl">

          <div className="relative overflow-hidden rounded-3xl border border-slate-700/70 bg-blue-950/50 px-6 py-12 sm:px-12 shadow-2xl shadow-black/30 text-center">

            {/* Background Decoration */}
            <div className="absolute  w-64 h-64  rounded-full " />
            <div className="absolute  w-64 h-64  rounded-full " />

            {/* 3D Door Illustration */}
            <div className="relative flex justify-center mb-9">
              <img width="100" height="100" src="https://img.icons8.com/fluency/48/emergency-exit.png" alt="emergency-exit"/>

                  
            </div>

            {/* Text */}
            <div className="relative">

              <h1 className="text-2xl sm:text-3xl font-bold mb-4">
                Are you sure you want to log out?
              </h1>

              <p className="text-slate-400 text-sm sm:text-base leading-7 max-w-md mx-auto">
                You will be signed out of your account and returned to the
                login page. You can always come back anytime!
              </p>
            </div>

            {/* Buttons */}
            <div className="relative flex flex-col sm:flex-row justify-center gap-4 mt-9">

              <button
                onClick={() => navigate("/")}
                className="px-9 py-3.5 rounded-xl border border-slate-600 text-slate-200 font-semibold hover:bg-slate-700/70 hover:border-slate-500 transition-all duration-300"
              >
                Cancel
              </button>

              <button
                onClick={handleLogout}
                disabled={loading}
                className="px-9 py-3.5 rounded-xl bg-blue-700 text-white font-semibold shadow-lg shadow-blue-900/30 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/20 hover:-translate-y-1 transition-all duration-300 disabled:opacity-60"
              >
                {loading ? "Logging out..." : "Log Out"}
              </button>

            </div>

            {/* Footer */}
            <p className="relative mt-10 text-xs text-slate-500">
              Thank you for using HomeShare ❤️
            </p>

          </div>
        </div>
      </main>
    </div>
  );
}

export default Logout;
