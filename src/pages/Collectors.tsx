import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { collectorService } from "../services/collector";
import { GetState, GetCity } from "react-country-state-city";

// ---- Types ----
interface CollectorItem {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  gender?: "male" | "female" | "other";
  joiningDate?: string;
  address?: {
    street: string;
    area: string;
    city: string;
    state: string;
    pinCode: string;
  };
  aadharNumber?: string;
  panNumber?: string;
  documentNotes?: string;
  remarks?: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface RcscState {
  id: number;
  name: string;
  state_code: string;
}

interface RcscCity {
  id: number;
  name: string;
}

// ---- Component ----
const Collector: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState<"male" | "female" | "other" | "">("");
  const [isActive, setIsActive] = useState(true);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Address
  const [street, setStreet] = useState("");
  const [area, setArea] = useState("");
  const [stateName, setStateName] = useState("");
  const [cityName, setCityName] = useState("");
  const [pinCode, setPinCode] = useState("");

  // CSC dropdown state
  const [states, setStates] = useState<RcscState[]>([]);
  const [cities, setCities] = useState<RcscCity[]>([]);
  const [selectedStateId, setSelectedStateId] = useState("");

  // Photos & documents (local only for now)
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
  const [idPhotoFront, setIdPhotoFront] = useState<File | null>(null);
  const [idPhotoBack, setIdPhotoBack] = useState<File | null>(null);
  const [otherDocs, setOtherDocs] = useState<FileList | null>(null);

  // Document details
  const [aadharNumber, setAadharNumber] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [idDescription, setIdDescription] = useState("");

  const [joiningDate, setJoiningDate] = useState("");
  const [remarks, setRemarks] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Table state
  const [collectors, setCollectors] = useState<CollectorItem[]>([]);
  const [collectorsLoading, setCollectorsLoading] = useState(false);
  const [collectorsError, setCollectorsError] = useState<string | null>(null);

  const formatDate = (iso?: string) => {
    if (!iso) return "-";
    const d = new Date(iso);
    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatShortAddress = (addr?: CollectorItem["address"]) => {
    if (!addr) return "-";
    const parts = [addr.area, addr.city];
    return parts.filter(Boolean).join(", ");
  };

  // ---- Load India states (country id 101) ----
  useEffect(() => {
    const loadStates = async () => {
      try {
        const res = (await GetState(101)) as RcscState[];
        setStates(res || []);
      } catch (err) {
        console.error(
          "Failed to load states from react-country-state-city:",
          err
        );
      }
    };
    loadStates();
  }, []);

  const handleStateChange = async (stateId: string) => {
    setSelectedStateId(stateId);

    const st = states.find((s) => String(s.id) === stateId);
    setStateName(st ? st.name : "");

    if (stateId) {
      try {
        const res = (await GetCity(101, Number(stateId))) as RcscCity[];
        setCities(res || []);
      } catch (err) {
        console.error(
          "Failed to load cities from react-country-state-city:",
          err
        );
        setCities([]);
      }
    } else {
      setCities([]);
    }

    setCityName("");
  };

  const handleCityChange = (city: string) => {
    setCityName(city);
  };

  const fetchCollectors = async () => {
    try {
      setCollectorsError(null);
      setCollectorsLoading(true);
      const res: any = await collectorService.getCollectors();
      const items: CollectorItem[] = res?.data || [];
      setCollectors(items);
    } catch (err: any) {
      console.error("Error fetching collectors:", err);
      setCollectorsError(err?.message || "Failed to load collectors");
    } finally {
      setCollectorsLoading(false);
    }
  };

  useEffect(() => {
    fetchCollectors();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      if (!password || !confirmPassword) {
        setLoading(false);
        return setError("Password and confirm password are required");
      }

      if (password.length < 8) {
        setLoading(false);
        return setError("Password must be at least 8 characters");
      }

      if (password !== confirmPassword) {
        setLoading(false);
        return setError("Passwords do not match");
      }

      if (!stateName) {
        setLoading(false);
        return setError("Please select a state");
      }

      if (!cityName) {
        setLoading(false);
        return setError("Please select a city");
      }

      const payload: any = {
        name,
        phone,
        email: email || undefined,
        gender: gender || undefined,
        joiningDate: joiningDate || undefined,
        address: {
          street,
          area,
          city: cityName,
          state: stateName,
          pinCode,
        },
        aadharNumber: aadharNumber || undefined,
        panNumber: panNumber || undefined,
        documentNotes: idDescription || undefined,
        remarks: remarks || undefined,
        isActive,
        password,
        confirmPassword,
        // In future: upload files & send URLs here:
        // profileImage, idCardFrontImage, idCardBackImage, otherDocuments
      };

      console.log("Collector payload:", payload);

      const res = await collectorService.createCollector(payload);
      console.log("Collector created:", res);

      setSuccess("Collector added successfully!");

      // Reset form
      setName("");
      setPhone("");
      setEmail("");
      setGender("");
      setIsActive(true);
      setPassword("");
      setConfirmPassword("");
      setStreet("");
      setArea("");
      setStateName("");
      setCityName("");
      setPinCode("");
      setSelectedStateId("");
      setCities([]);
      setAadharNumber("");
      setPanNumber("");
      setIdDescription("");
      setJoiningDate("");
      setRemarks("");
      setProfilePhoto(null);
      setIdPhotoFront(null);
      setIdPhotoBack(null);
      setOtherDocs(null);

      // Refresh table
      fetchCollectors();
    } catch (err: any) {
      console.error("Error creating collector:", err);
      setError(err?.message || "Failed to add collector");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-emerald-50">
      {/* Sidebar */}
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((prev) => !prev)}
      />

      <main className="flex-1 flex justify-center px-4 py-8 bg-linear-to-br from-slate-950 via-slate-900 to-emerald-950 relative overflow-y-auto">
        {/* Background blobs */}
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-emerald-500 blur-3xl" />
          <div className="absolute right-0 bottom-0 h-56 w-56 rounded-full bg-lime-500 blur-3xl" />
        </div>

        <div className="relative z-10 w-full max-w-5xl space-y-6">
          {/* Header */}
          <div className="mb-2 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-emerald-50 flex items-center gap-2">
                <span>👷 Collectors</span>
              </h1>
              <p className="text-xs text-emerald-200/80 mt-1">
                Add and manage collectors for your trash collection service.
              </p>
            </div>
          </div>

          {/* Form card */}
          <div className="rounded-3xl border border-emerald-700/50 bg-slate-950/80 p-6 shadow-2xl shadow-emerald-900/50 backdrop-blur-xl">
            <h2 className="text-sm font-semibold text-emerald-100 mb-4 flex items-center gap-2">
              <span>➕ Add New Collector</span>
            </h2>

            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Basic Info */}
              <section className="space-y-4">
                <h3 className="text-xs font-semibold text-emerald-200/90 uppercase tracking-wide">
                  Basic Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                      placeholder="Ramesh Kumar"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                      placeholder="9876543210"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      Email (optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                      placeholder="collector@example.com"
                    />
                  </div>
                </div>

                {/* Password row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                      placeholder="Minimum 8 characters"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                      placeholder="Re-enter password"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      Gender
                    </label>
                    <select
                      value={gender}
                      onChange={(e) =>
                        setGender(
                          e.target.value as "male" | "female" | "other" | ""
                        )
                      }
                      className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                    >
                      <option className="bg-slate-900 text-emerald-50" value="">
                        Select
                      </option>
                      <option
                        className="bg-slate-900 text-emerald-50"
                        value="male"
                      >
                        Male
                      </option>
                      <option
                        className="bg-slate-900 text-emerald-50"
                        value="female"
                      >
                        Female
                      </option>
                      <option
                        className="bg-slate-900 text-emerald-50"
                        value="other"
                      >
                        Other
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      Joining Date
                    </label>
                    <input
                      type="date"
                      value={joiningDate}
                      onChange={(e) => setJoiningDate(e.target.value)}
                      className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-emerald-100/90">
                        Collector Status
                      </p>
                      <p className="text-[11px] text-emerald-200/70">
                        Control if this collector is active on the field.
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
                </div>
              </section>

              {/* Address */}
              <section className="space-y-4">
                <h3 className="text-xs font-semibold text-emerald-200/90 uppercase tracking-wide">
                  Address Details
                </h3>

                {/* Country (fixed India) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      Country
                    </label>
                    <input
                      type="text"
                      value="India"
                      readOnly
                      className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/60 px-4 py-2.5 text-sm text-emerald-200 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                    Street / House No.
                  </label>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                    placeholder="123, Main Road"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      Area / Locality
                    </label>
                    <input
                      type="text"
                      required
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                      placeholder="Raj Nagar Extension"
                    />
                  </div>

                  {/* State dropdown */}
                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      State (India)
                    </label>
                    <select
                      required
                      value={selectedStateId}
                      onChange={(e) => handleStateChange(e.target.value)}
                      className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                    >
                      <option value="" className="bg-slate-900 text-emerald-50">
                        Select State
                      </option>
                      {states.map((s) => (
                        <option
                          key={s.id}
                          value={s.id}
                          className="bg-slate-900 text-emerald-50"
                        >
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* City dropdown */}
                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      City
                    </label>
                    <select
                      required
                      value={cityName}
                      onChange={(e) => handleCityChange(e.target.value)}
                      disabled={!selectedStateId}
                      className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80 disabled:opacity-60"
                    >
                      <option value="" className="bg-slate-900 text-emerald-50">
                        {selectedStateId ? "Select City" : "Select state first"}
                      </option>
                      {cities.map((c) => (
                        <option
                          key={c.id}
                          value={c.name}
                          className="bg-slate-900 text-emerald-50"
                        >
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      PIN Code
                    </label>
                    <input
                      type="text"
                      required
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                      className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                      placeholder="201001"
                    />
                  </div>
                </div>
              </section>

              {/* Photos */}
              <section className="space-y-4">
                <h3 className="text-xs font-semibold text-emerald-200/90 uppercase tracking-wide">
                  Photos & Identification
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      Profile Photo
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setProfilePhoto(e.target.files?.[0] || null)
                      }
                      className="w-full text-[11px] text-emerald-100 file:mr-2 file:rounded-xl file:border-0 file:bg-emerald-500/90 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-slate-950 hover:file:bg-emerald-400/90"
                    />
                    {profilePhoto && (
                      <p className="mt-1 text-[10px] text-emerald-200/80">
                        Selected: {profilePhoto.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      ID Card Front
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setIdPhotoFront(e.target.files?.[0] || null)
                      }
                      className="w-full text-[11px] text-emerald-100 file:mr-2 file:rounded-xl file:border-0 file:bg-emerald-500/90 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-slate-950 hover:file:bg-emerald-400/90"
                    />
                    {idPhotoFront && (
                      <p className="mt-1 text-[10px] text-emerald-200/80">
                        Selected: {idPhotoFront.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      ID Card Back
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setIdPhotoBack(e.target.files?.[0] || null)
                      }
                      className="w-full text-[11px] text-emerald-100 file:mr-2 file:rounded-xl file:border-0 file:bg-emerald-500/90 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-slate-950 hover:file:bg-emerald-400/90"
                    />
                    {idPhotoBack && (
                      <p className="mt-1 text-[10px] text-emerald-200/80">
                        Selected: {idPhotoBack.name}
                      </p>
                    )}
                  </div>
                </div>
              </section>

              {/* Document details & extra docs */}
              <section className="space-y-4">
                <h3 className="text-xs font-semibold text-emerald-200/90 uppercase tracking-wide">
                  Document Details
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      Aadhar Number
                    </label>
                    <input
                      type="text"
                      value={aadharNumber}
                      onChange={(e) => setAadharNumber(e.target.value)}
                      className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                      placeholder="XXXX-XXXX-XXXX"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      PAN Number
                    </label>
                    <input
                      type="text"
                      value={panNumber}
                      onChange={(e) => setPanNumber(e.target.value)}
                      className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80"
                      placeholder="ABCDE1234F"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                      Other Documents (PDF / Images)
                    </label>
                    <input
                      type="file"
                      multiple
                      accept="image/*,.pdf"
                      onChange={(e) => setOtherDocs(e.target.files)}
                      className="w-full text-[11px] text-emerald-100 file:mr-2 file:rounded-xl file:border-0 file:bg-emerald-500/90 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-slate-950 hover:file:bg-emerald-400/90"
                    />
                    {otherDocs && otherDocs.length > 0 && (
                      <p className="mt-1 text-[10px] text-emerald-200/80">
                        {otherDocs.length} file(s) selected
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-emerald-100/90 mb-1.5">
                    Document Notes / Description
                  </label>
                  <textarea
                    value={idDescription}
                    onChange={(e) => setIdDescription(e.target.value)}
                    rows={3}
                    className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80 resize-none"
                    placeholder="Eg. Aadhar verified, local police verification done, temporary ID card issued."
                  />
                </div>
              </section>

              {/* Remarks */}
              <section className="space-y-2">
                <h3 className="text-xs font-semibold text-emerald-200/90 uppercase tracking-wide">
                  Internal Remarks
                </h3>
                <textarea
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  rows={3}
                  className="w-full rounded-2xl border border-emerald-700/60 bg-slate-900/70 px-4 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/80 focus:border-lime-400/80 resize-none"
                  placeholder="Any special instructions or notes for this collector."
                />
              </section>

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
                  {loading ? "Saving..." : "Save Collector"}
                  <img src="/logo.png" alt="Logo" className="h-6 w-6" />
                </button>
              </div>
            </form>
          </div>

          {/* Collectors table */}
          <div className="rounded-3xl border border-emerald-700/50 bg-slate-950/85 p-6 shadow-xl shadow-emerald-900/40 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-sm font-semibold text-emerald-100">
                  📋 Existing Collectors
                </h2>
                <p className="text-[11px] text-emerald-200/80 mt-1">
                  Overview of all collectors added in the system.
                </p>
              </div>
              <button
                type="button"
                onClick={fetchCollectors}
                className="text-[11px] rounded-2xl border border-emerald-500/70 bg-emerald-500/10 px-3 py-1.5 font-medium text-emerald-200 hover:bg-emerald-500/20 transition"
              >
                Refresh
              </button>
            </div>

            {collectorsLoading ? (
              <p className="text-xs text-emerald-200/80">
                Loading collectors...
              </p>
            ) : collectorsError ? (
              <p className="text-xs text-red-400">{collectorsError}</p>
            ) : collectors.length === 0 ? (
              <p className="text-xs text-emerald-200/80">
                No collectors found. Add your first collector above.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-separate border-spacing-y-1">
                  <thead>
                    <tr className="text-[11px] text-emerald-200/80 text-left">
                      <th className="px-3 py-1 font-medium">Name</th>
                      <th className="px-3 py-1 font-medium">Phone</th>
                      <th className="px-3 py-1 font-medium">Area / City</th>
                      <th className="px-3 py-1 font-medium">State</th>
                      <th className="px-3 py-1 font-medium">Status</th>
                      <th className="px-3 py-1 font-medium">Joining</th>
                      <th className="px-3 py-1 font-medium">Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {collectors.map((collector) => (
                      <tr
                        key={collector._id}
                        className="bg-slate-950/80 border border-emerald-800/60 rounded-xl"
                      >
                        <td className="px-3 py-2 rounded-l-xl">
                          <div className="flex flex-col">
                            <span className="font-medium">
                              {collector.name}
                            </span>
                            {collector.email && (
                              <span className="text-[10px] text-emerald-200/70">
                                {collector.email}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-3 py-2">
                          <span>{collector.phone}</span>
                        </td>
                        <td className="px-3 py-2">
                          {formatShortAddress(collector.address)}
                        </td>
                        <td className="px-3 py-2">
                          {collector.address?.state || "-"}
                        </td>
                        <td className="px-3 py-2">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] ${
                              collector.isActive
                                ? "bg-emerald-700/80 text-emerald-50"
                                : "bg-slate-700/80 text-slate-100"
                            }`}
                          >
                            {collector.isActive ? "Active" : "Inactive"}
                          </span>
                        </td>
                        <td className="px-3 py-2">
                          {formatDate(collector.joiningDate)}
                        </td>
                        <td className="px-3 py-2 rounded-r-xl">
                          {formatDate(collector.createdAt)}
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

export default Collector;
