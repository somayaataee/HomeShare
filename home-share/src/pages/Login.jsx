
import { Eye, EyeClosed, HouseIcon, LockIcon, MailIcon } from "@animateicons/react/lucide";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    setLoading(true);

    // Demo login - backend is not connected yet
    setTimeout(() => {
      setLoading(false);
      navigate("/");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex text-white">

      <main className="flex-1 min-w-0 md:ml-77 flex items-center justify-center px-5 py-10">

        <div className="w-full max-w-2xl">

          <div className="relative overflow-hidden rounded-3xl border border-slate-700/70 bg-blue-950/50 px-6 py-10 sm:px-12 shadow-2xl shadow-black/30">

            {/* Background Decoration */}
            <div className="absolute w-64 h-64 rounded-full " />
            <div className="absolute  w-64 h-64 rounded-full " />

            <div className="relative">

              {/* Header */}
              <div className="text-center mb-9">

                <div className=" mx-auto mb-5  flex items-center justify-center">
                  <HouseIcon size={60}/>
                </div>

                <h1 className="text-3xl font-bold mb-3">
                  Welcome Back!
                </h1>

                <p className="text-slate-400 text-sm leading-6">
                  Login to your HomeShare account and manage your expenses.
                </p>

              </div>

              {/* Form */}
              <form onSubmit={handleLogin} className="space-y-6">

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Email Address
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg">
                     <MailIcon/>
                    </span>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-slate-900/60 border border-slate-700 text-white placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Password
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg">
                      <LockIcon/>
                    </span>

                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      required
                      className="w-full pl-12 pr-12 py-3.5 rounded-xl bg-slate-900/60 border border-slate-700 text-white placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-lg"
                    >
                      {showPassword ? <Eye/> : <EyeClosed/>}
                    </button>
                  </div>
                </div>

                {/* Remember & Forgot */}
                <div className="flex items-center justify-between gap-3 text-sm">

                  <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                    <input
                      type="checkbox"
                      className="accent-blue-600 w-4 h-4"
                    />
                    Remember me
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-blue-400 hover:text-blue-300 transition"
                  >
                    Forgot Password?
                  </Link>

                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-blue-700 text-white font-semibold shadow-lg shadow-blue-900/30 hover:bg-blue-600 hover:-translate-y-1 hover:shadow-blue-500/20 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Logging in..." : "Log In"}
                </button>

              </form>

              {/* Footer */}
              <p className="text-center mt-8 text-sm text-slate-400">
                Don't have an account?

                <Link
                  to="/register"
                  className="text-blue-400 font-semibold ml-2 hover:text-blue-300 transition"
                >
                  Sign Up
                </Link>
              </p>

              <p className="text-center mt-8 text-xs text-slate-500">
                Welcome to HomeShare ❤️
              </p>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Login;
