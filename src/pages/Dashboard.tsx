// src/pages/Dashboard.tsx
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

const Dashboard: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-950 text-emerald-50">
      {/* Sidebar */}
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((prev) => !prev)}
      />

      {/* Main content */}
      <main className="flex-1 flex flex-col bg-linear-to-br from-slate-950 via-slate-900 to-emerald-950">
        {/* Top bar */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-emerald-800/40 bg-slate-950/70 backdrop-blur-xl">
          <div>
            <h1 className="text-xl font-semibold text-emerald-50">Dashboard</h1>
            <p className="text-xs text-emerald-200/80 mt-1">
              Overview of today&apos;s trash collection operations.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs rounded-full border border-emerald-700/60 bg-slate-900/80 px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Live route tracking active</span>
            </div>
            <button className="rounded-xl border border-emerald-700/60 bg-slate-900/80 px-3 py-1.5 text-xs hover:bg-emerald-700/60 hover:text-slate-950 transition">
              + New Route
            </button>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-emerald-600 flex items-center justify-center text-sm">
                A
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-medium">Admin</p>
                <p className="text-[10px] text-emerald-200/80">
                  City Cleanup Control
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <section className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* KPI cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-emerald-700/40 bg-slate-950/70 p-4 shadow-lg shadow-emerald-900/40">
              <div className="flex items-center justify-between">
                <p className="text-xs text-emerald-200/80">
                  Today&apos;s Pickups
                </p>
                <span className="text-lg">🚛</span>
              </div>
              <p className="mt-3 text-2xl font-semibold">128</p>
              <p className="mt-1 text-[11px] text-emerald-300/80">
                +18 vs yesterday
              </p>
              <div className="mt-3 h-1.5 rounded-full bg-emerald-900/70 overflow-hidden">
                <div className="h-full w-3/4 bg-emerald-400" />
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-700/40 bg-slate-950/70 p-4 shadow-lg shadow-emerald-900/40">
              <div className="flex items-center justify-between">
                <p className="text-xs text-emerald-200/80">
                  Active Subscriptions
                </p>
                <span className="text-lg">🧾</span>
              </div>
              <p className="mt-3 text-2xl font-semibold">642</p>
              <p className="mt-1 text-[11px] text-emerald-300/80">
                92% renewal rate
              </p>
              <div className="mt-3 h-1.5 rounded-full bg-emerald-900/70 overflow-hidden">
                <div className="h-full w-[92%] bg-lime-400" />
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-700/40 bg-slate-950/70 p-4 shadow-lg shadow-emerald-900/40">
              <div className="flex items-center justify-between">
                <p className="text-xs text-emerald-200/80">
                  Pending Complaints
                </p>
                <span className="text-lg">⚠️</span>
              </div>
              <p className="mt-3 text-2xl font-semibold">7</p>
              <p className="mt-1 text-[11px] text-emerald-300/80">
                3 high priority areas
              </p>
              <div className="mt-3 h-1.5 rounded-full bg-red-900/50 overflow-hidden">
                <div className="h-full w-1/3 bg-red-500" />
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-700/40 bg-slate-950/70 p-4 shadow-lg shadow-emerald-900/40">
              <div className="flex items-center justify-between">
                <p className="text-xs text-emerald-200/80">
                  Collection Efficiency
                </p>
                <span className="text-lg">♻️</span>
              </div>
              <p className="mt-3 text-2xl font-semibold">88%</p>
              <p className="mt-1 text-[11px] text-emerald-300/80">
                Goal: 95% by next month
              </p>
              <div className="mt-3 h-1.5 rounded-full bg-emerald-900/70 overflow-hidden">
                <div className="h-full w-[88%] bg-emerald-300" />
              </div>
            </div>
          </div>

          {/* Middle section: Map + Route stats */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Map / area overview (placeholder) */}
            <div className="lg:col-span-2 rounded-2xl border border-emerald-700/40 bg-slate-950/80 p-4 shadow-lg shadow-emerald-900/40">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs text-emerald-200/80">
                    City Collection Overview
                  </p>
                  <p className="text-[11px] text-emerald-300/80">
                    Routes, wards & live truck positions
                  </p>
                </div>
                <button className="text-[11px] px-3 py-1.5 rounded-xl bg-emerald-800/70 hover:bg-emerald-600/80">
                  View full map
                </button>
              </div>
              <div className="mt-2 h-56 rounded-2xl bg-linear-to-br from-emerald-900/70 via-slate-950 to-emerald-800/70 border border-emerald-800/70 flex items-center justify-center text-xs text-emerald-200/80">
                <div className="w-[90%] h-[80%] border border-emerald-700/60 rounded-2xl relative overflow-hidden">
                  {/* Simple “map-like” blocks */}
                  <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 gap-1 p-2">
                    <div className="bg-emerald-900/70 rounded-md border border-emerald-700/70" />
                    <div className="bg-emerald-800/70 rounded-md border border-emerald-600/70" />
                    <div className="bg-emerald-900/70 rounded-md border border-emerald-700/70 relative">
                      <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-emerald-400 flex items-center justify-center text-[10px] shadow">
                        🚛
                      </span>
                    </div>
                    <div className="bg-slate-900/70 rounded-md border border-emerald-700/40" />
                    <div className="bg-emerald-900/80 rounded-md border border-emerald-700/70" />
                    <div className="bg-emerald-800/70 rounded-md border border-emerald-600/70 relative">
                      <span className="absolute -bottom-1 left-1 text-[9px] text-lime-300">
                        Route A
                      </span>
                    </div>
                    <div className="bg-slate-900/70 rounded-md border border-emerald-700/40" />
                    <div className="bg-emerald-900/80 rounded-md border border-emerald-700/70" />
                    <div className="bg-emerald-800/70 rounded-md border border-emerald-600/70 relative">
                      <span className="absolute -top-1 left-1 h-4 w-4 rounded-full bg-red-500 flex items-center justify-center text-[9px]">
                        !
                      </span>
                    </div>
                    <div className="bg-slate-900/70 rounded-md border border-emerald-700/40" />
                    <div className="bg-emerald-900/80 rounded-md border border-emerald-700/70" />
                    <div className="bg-emerald-800/70 rounded-md border border-emerald-600/70" />
                  </div>
                  <p className="absolute bottom-1 left-2 text-[9px] text-emerald-200/80">
                    Legend: 🚛 Active truck · ! Overfilled bins
                  </p>
                </div>
              </div>
            </div>

            {/* Route summary / upcoming pickups */}
            <div className="rounded-2xl border border-emerald-700/40 bg-slate-950/80 p-4 shadow-lg shadow-emerald-900/40 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-emerald-200/80">
                    Upcoming Pickups
                  </p>
                  <p className="text-[11px] text-emerald-300/80">
                    Next 4 routes in schedule
                  </p>
                </div>
                <span className="text-lg">🧹</span>
              </div>

              <ul className="space-y-3 text-xs">
                <li className="flex items-center justify-between rounded-xl bg-emerald-900/60 px-3 py-2 border border-emerald-700/60">
                  <div>
                    <p className="font-medium">Route A – Ward 12</p>
                    <p className="text-[10px] text-emerald-200/80">
                      23 bins · 2 apartments
                    </p>
                  </div>
                  <div className="text-right">
                    <p>06:30 AM</p>
                    <p className="text-[10px] text-lime-300">On time</p>
                  </div>
                </li>
                <li className="flex items-center justify-between rounded-xl bg-slate-900/70 px-3 py-2 border border-emerald-800/60">
                  <div>
                    <p className="font-medium">Route B – Old City</p>
                    <p className="text-[10px] text-emerald-200/80">
                      31 bins · 4 markets
                    </p>
                  </div>
                  <div className="text-right">
                    <p>07:15 AM</p>
                    <p className="text-[10px] text-yellow-300">Traffic delay</p>
                  </div>
                </li>
                <li className="flex items-center justify-between rounded-xl bg-slate-900/70 px-3 py-2 border border-emerald-800/60">
                  <div>
                    <p className="font-medium">Route C – Riverside</p>
                    <p className="text-[10px] text-emerald-200/80">
                      18 bins · 1 park
                    </p>
                  </div>
                  <div className="text-right">
                    <p>08:00 AM</p>
                    <p className="text-[10px] text-emerald-300">On time</p>
                  </div>
                </li>
                <li className="flex items-center justify-between rounded-xl bg-slate-900/70 px-3 py-2 border border-emerald-800/60">
                  <div>
                    <p className="font-medium">Route D – Industrial</p>
                    <p className="text-[10px] text-emerald-200/80">
                      12 bins · 7 factories
                    </p>
                  </div>
                  <div className="text-right">
                    <p>08:45 AM</p>
                    <p className="text-[10px] text-red-300">Low capacity</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Recent pickups table */}
          <div className="rounded-2xl border border-emerald-700/40 bg-slate-950/80 p-4 shadow-lg shadow-emerald-900/40">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-emerald-200/80">Recent Pickups</p>
                <p className="text-[11px] text-emerald-300/80">
                  Last 6 completed collections
                </p>
              </div>
              <button className="text-[11px] px-3 py-1.5 rounded-xl bg-emerald-800/70 hover:bg-emerald-600/80">
                View all
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-separate border-spacing-y-1">
                <thead>
                  <tr className="text-[11px] text-emerald-200/80 text-left">
                    <th className="px-3 py-1 font-medium">Time</th>
                    <th className="px-3 py-1 font-medium">Location</th>
                    <th className="px-3 py-1 font-medium">Collector</th>
                    <th className="px-3 py-1 font-medium">Bins</th>
                    <th className="px-3 py-1 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      time: "06:10 AM",
                      loc: "Ward 12 - Tower A",
                      collector: "Rahul",
                      bins: 8,
                      status: "Completed",
                    },
                    {
                      time: "06:25 AM",
                      loc: "Ward 12 - Tower B",
                      collector: "Rahul",
                      bins: 7,
                      status: "Completed",
                    },
                    {
                      time: "06:40 AM",
                      loc: "Old City - Market St",
                      collector: "Neha",
                      bins: 10,
                      status: "Completed",
                    },
                    {
                      time: "07:05 AM",
                      loc: "Riverside Park",
                      collector: "Amit",
                      bins: 4,
                      status: "Completed",
                    },
                    {
                      time: "07:20 AM",
                      loc: "Industrial Block 3",
                      collector: "Sanjay",
                      bins: 6,
                      status: "Delayed",
                    },
                    {
                      time: "07:35 AM",
                      loc: "Industrial Block 4",
                      collector: "Sanjay",
                      bins: 5,
                      status: "Pending",
                    },
                  ].map((row, idx) => (
                    <tr
                      key={idx}
                      className="bg-slate-950/80 border border-emerald-800/60 rounded-xl"
                    >
                      <td className="px-3 py-2 rounded-l-xl">{row.time}</td>
                      <td className="px-3 py-2">{row.loc}</td>
                      <td className="px-3 py-2">{row.collector}</td>
                      <td className="px-3 py-2">{row.bins}</td>
                      <td className="px-3 py-2 rounded-r-xl">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] ${
                            row.status === "Completed"
                              ? "bg-emerald-700/70 text-emerald-50"
                              : row.status === "Delayed"
                              ? "bg-yellow-700/70 text-yellow-100"
                              : "bg-red-700/70 text-red-100"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
