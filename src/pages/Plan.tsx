// src/pages/Plan.tsx
import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { planService } from "../services/plan";

interface PlanItem {
  _id: string;
  name: string;
  frequency: "daily" | "weekly" | "monthly";
  price: number;
  description?: string;
  features?: string[];
  pickupsPerMonth: number;
  isActive: boolean;
  createdAt?: string;
}

const Plan: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState<"daily" | "weekly" | "monthly">(
    "monthly"
  );
  const [price, setPrice] = useState<number>(0);
  const [description, setDescription] = useState("");
  const [featuresInput, setFeaturesInput] = useState(""); // comma-separated in UI
  const [pickupsPerMonth, setPickupsPerMonth] = useState<number>(4);
  const [isActive, setIsActive] = useState(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Table state
  const [plans, setPlans] = useState<PlanItem[]>([]);
  const [plansLoading, setPlansLoading] = useState(false);
  const [plansError, setPlansError] = useState<string | null>(null);

  // Load all plans
  const fetchPlans = async () => {
    try {
      setPlansError(null);
      setPlansLoading(true);
      const res: any = await planService.getPlans();
      // backend returns: { success, count, data: [...] }
      const items: PlanItem[] = res?.data || [];
      setPlans(items);
    } catch (err: any) {
      setPlansError(err?.message || "Failed to load plans");
    } finally {
      setPlansLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const featuresArray = featuresInput
        .split(",")
        .map((f) => f.trim())
        .filter(Boolean);

      await planService.createPlan({
        name,
        frequency,
        price: Number(price),
        description,
        features: featuresArray,
        pickupsPerMonth: Number(pickupsPerMonth),
        isActive,
      });

      setSuccess("Plan created successfully!");

      // reset form
      setName("");
      setFrequency("monthly");
      setPrice(0);
      setDescription("");
      setFeaturesInput("");
      setPickupsPerMonth(4);
      setIsActive(true);

      // refresh list
      fetchPlans();
    } catch (err: any) {
      setError(err?.message || "Failed to create plan");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (iso?: string) => {
    if (!iso) return "-";
    const date = new Date(iso);
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen flex bg-slate-950 text-emerald-50">
      {/* Sidebar on the left */}
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((prev) => !prev)}
      />

      {/* Main content on the right */}
      <main className="flex-1 flex justify-center px-4 py-8 bg-linear-to-br from-slate-950 via-slate-900 to-emerald-950 relative overflow-y-auto">
        {/* Background blobs only for main area */}
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-emerald-500 blur-3xl" />
          <div className="absolute right-0 bottom-0 h-56 w-56 rounded-full bg-lime-500 blur-3xl" />
        </div>

        <div className="relative z-10 w-full max-w-4xl space-y-6">
          {/* Header */}
          <div className="mb-2 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-emerald-50 flex items-center gap-2">
                <span>🧾 Plans</span>
              </h1>
              <p className="text-xs text-emerald-200/80 mt-1">
                Create and manage subscription plans for your trash collection
                service.
              </p>
            </div>
          </div>

          {/* Form card */}
          <div className="rounded-3xl border border-emerald-700/50 bg-slate-950/80 p-6 shadow-2xl shadow-emerald-900/50 backdrop-blur-xl">
            <h2 className="text-sm font-semibold text-emerald-100 mb-4 flex items-center gap-2">
              <span>➕ Create New Plan</span>
            </h2>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Name & Frequency */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                    Plan Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                    placeholder="Premium Household Plan"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                    Frequency
                  </label>
                  <select
                    value={frequency}
                    onChange={(e) =>
                      setFrequency(
                        e.target.value as "daily" | "weekly" | "monthly"
                      )
                    }
                    className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
              </div>

              {/* Price & pickups */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                    placeholder="299"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                    Pickups per Month
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={pickupsPerMonth}
                    onChange={(e) => setPickupsPerMonth(Number(e.target.value))}
                    className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                    placeholder="12"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                  Description
                </label>
                <textarea
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80 resize-none"
                  placeholder="Ideal for families requiring regular trash collection with priority morning pickups."
                />
              </div>

              {/* Features */}
              <div>
                <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                  Features (comma separated)
                </label>
                <input
                  type="text"
                  required
                  value={featuresInput}
                  onChange={(e) => setFeaturesInput(e.target.value)}
                  className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                  placeholder="Doorstep pickup, Priority support, SMS reminders"
                />
                <p className="mt-1 text-[11px] text-emerald-200/70">
                  Example:{" "}
                  <span className="italic">
                    Doorstep pickup, Dry/Wet segregation, Priority support
                  </span>
                </p>
              </div>

              {/* Is Active */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-emerald-100/90">
                    Plan Status
                  </p>
                  <p className="text-[11px] text-emerald-200/70">
                    Control if this plan is visible & available for users.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsActive((prev) => !prev)}
                  className={`relative inline-flex h-7 w-14 items-center rounded-full border transition ${
                    isActive
                      ? "bg-emerald-500 border-emerald-300"
                      : "bg-slate-800 border-slate-500"
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-slate-950 shadow-md transition ${
                      isActive ? "translate-x-7" : "translate-x-1"
                    }`}
                  />
                  <span className="absolute text-[10px] font-medium left-2 text-emerald-100/90">
                    {isActive ? "ON" : ""}
                  </span>
                </button>
              </div>

              {/* Errors / Success */}
              {error && (
                <p className="text-xs text-red-400 bg-red-950/40 border border-red-700/50 rounded-xl px-3 py-2">
                  {error}
                </p>
              )}
              {success && (
                <p className="text-xs text-emerald-300 bg-emerald-950/40 border border-emerald-700/60 rounded-xl px-3 py-2">
                  {success}
                </p>
              )}

              {/* Submit */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-2xl bg-linear-to-r from-emerald-500 to-lime-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-800/60 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-lime-300 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:opacity-60 disabled:cursor-not-allowed transition"
                >
                  {loading ? "Saving..." : "Save Plan"}
                  <img src="/logo.png" alt="Logo" className="h-6 w-6" />
                </button>
              </div>
            </form>
          </div>

          {/* Table card: All plans */}
          <div className="rounded-3xl border border-emerald-700/50 bg-slate-950/85 p-6 shadow-xl shadow-emerald-900/40 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-sm font-semibold text-emerald-100">
                  📋 Existing Plans
                </h2>
                <p className="text-[11px] text-emerald-200/80 mt-1">
                  Overview of all plans configured in the system.
                </p>
              </div>
            </div>

            {plansLoading ? (
              <p className="text-xs text-emerald-200/80">Loading plans...</p>
            ) : plansError ? (
              <p className="text-xs text-red-400">{plansError}</p>
            ) : plans.length === 0 ? (
              <p className="text-xs text-emerald-200/80">
                No plans found. Create your first plan above.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-separate border-spacing-y-1">
                  <thead>
                    <tr className="text-[11px] text-emerald-200/80 text-left">
                      <th className="px-3 py-1 font-medium">Name</th>
                      <th className="px-3 py-1 font-medium">Frequency</th>
                      <th className="px-3 py-1 font-medium">Price (₹)</th>
                      <th className="px-3 py-1 font-medium">Pickups/Month</th>
                      <th className="px-3 py-1 font-medium">Status</th>
                      <th className="px-3 py-1 font-medium">Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plans.map((plan) => (
                      <tr
                        key={plan._id}
                        className="bg-slate-950/80 border border-emerald-800/60 rounded-xl"
                      >
                        <td className="px-3 py-2 rounded-l-xl">
                          <div className="flex flex-col">
                            <span className="font-medium">{plan.name}</span>
                            {plan.description && (
                              <span className="text-[10px] text-emerald-200/70 line-clamp-1">
                                {plan.description}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-3 py-2 capitalize">
                          {plan.frequency}
                        </td>
                        <td className="px-3 py-2">₹{plan.price}</td>
                        <td className="px-3 py-2">
                          {plan.pickupsPerMonth || "-"}
                        </td>
                        <td className="px-3 py-2">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] ${
                              plan.isActive
                                ? "bg-emerald-700/80 text-emerald-50"
                                : "bg-slate-700/80 text-slate-100"
                            }`}
                          >
                            {plan.isActive ? "Active" : "Inactive"}
                          </span>
                        </td>
                        <td className="px-3 py-2 rounded-r-xl">
                          {formatDate(plan.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Plan;
