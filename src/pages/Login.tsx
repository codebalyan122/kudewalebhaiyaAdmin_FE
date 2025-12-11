// src/pages/Login.tsx (or wherever it is)
import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { loginUser } from "../store/authSlice";
import type { LoginPayload } from "../services/auth";

import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: LoginPayload = { email, password };

    const resultAction = await dispatch(loginUser(payload));

    if (loginUser.fulfilled.match(resultAction)) {
      // redirect to dashboard (or any route)
      navigate("/dashboard");
    } else {
      // error handled in slice; you can log extra here if needed
      console.log("Login error:", resultAction.payload || resultAction.error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-emerald-900 via-slate-950 to-emerald-800 px-4">
      {/* background blobs */}
      <div className="pointer-events-none fixed inset-0 opacity-30">
        <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-emerald-500 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-56 w-56 rounded-full bg-lime-500 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* left side panel same as before (optional, omitted here for brevity) */}

        {/* Right side – login form */}
        <div className="relative rounded-3xl bg-slate-950/80 border border-emerald-700/40 p-6 sm:p-8 shadow-2xl backdrop-blur-xl w-full max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-2xl bg-emerald-600 flex items-center justify-center text-2xl shadow-lg">
              🧹
            </div>
            <div>
              <h2 className="text-lg font-semibold text-emerald-50">
                Trash Collection Admin
              </h2>
              <p className="text-xs text-emerald-100/70">
                Sign in to manage routes, pickups & users.
              </p>
            </div>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium text-emerald-100/80 mb-1.5"
              >
                Email
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                  placeholder="collector@cityclean.com"
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-emerald-300/70 text-sm">
                  @
                </span>
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-medium text-emerald-100/80 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-400 bg-red-950/30 border border-red-700/40 rounded-xl px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-emerald-500 to-lime-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-700/40 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-lime-300 focus:ring-offset-2 focus:ring-offset-slate-950 transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span>Logging in...</span>
              ) : (
                <>
                  <span>Log in</span>
                  <span className="text-lg">🚛</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 border-t border-emerald-800/40 pt-4">
            <p className="text-[11px] text-emerald-200/70">
              Only authorized staff and collectors are allowed to access this
              portal. All activities are logged for cleanliness & compliance
              tracking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
