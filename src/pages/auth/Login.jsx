import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiUser,
  FiShoppingBag,
  FiBook,
  FiSettings,
} from "react-icons/fi";

const roleOptions = [
  {
    id: "wali",
    label: "Wali Santri",
    icon: FiUser,
    color: "bg-blue-100 text-blue-600",
    path: "/wali",
  },
  {
    id: "merchant",
    label: "Merchant/Kasir",
    icon: FiShoppingBag,
    color: "bg-orange-100 text-orange-600",
    path: "/merchant",
  },
  {
    id: "ustadz",
    label: "Ustadz/Pengajar",
    icon: FiBook,
    color: "bg-purple-100 text-purple-600",
    path: "/ustadz",
  },
  {
    id: "admin",
    label: "Administrator",
    icon: FiSettings,
    color: "bg-pink-100 text-pink-600",
    path: "/admin",
  },
];

export default function Login() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState("wali");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Demo credentials hint
  const getDemoCredentials = () => {
    switch (selectedRole) {
      case "wali":
        return { email: "wali@demo.com", password: "demo123" };
      case "merchant":
        return { email: "kantin@demo.com", password: "demo123" };
      case "ustadz":
        return { email: "ustadz@demo.com", password: "demo123" };
      case "admin":
        return { email: "admin@demo.com", password: "demo123" };
      default:
        return { email: "", password: "" };
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate login
    setTimeout(() => {
      const roleOption = roleOptions.find((r) => r.id === selectedRole);
      const credentials = getDemoCredentials();

      if (email === credentials.email && password === credentials.password) {
        navigate(roleOption.path);
      } else if (email && password) {
        navigate(roleOption.path);
      } else {
        setError("Email dan password harus diisi");
      }
      setIsLoading(false);
    }, 1000);
  };

  const fillDemoCredentials = () => {
    const creds = getDemoCredentials();
    setEmail(creds.email);
    setPassword(creds.password);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/5 -z-20" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 animate-float" />
      <div
        className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/20 rounded-full blur-3xl -z-10 animate-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="w-full max-w-md relative z-10 slide-up">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/30 mb-4 animate-float">
            <span className="text-5xl font-bold text-white tracking-tighter">
              P
            </span>
          </div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-emerald-800">
            Pesantren Digital Pro
          </h1>
          <p className="text-gray-500 font-medium mt-1">
            One Card, One Ecosystem
          </p>
        </div>

        {/* Glass Card */}
        <div className="glass-panel rounded-3xl p-8 backdrop-blur-xl bg-white/60 shadow-xl border border-white/40">
          <h2 className="text-xl font-bold text-gray-800 text-center mb-6">
            Selamat Datang Kembali
          </h2>

          {/* Role Selection */}
          <div className="mb-8">
            <div className="grid grid-cols-2 gap-3">
              {roleOptions.map((role) => {
                const Icon = role.icon;
                const isSelected = selectedRole === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => {
                      setSelectedRole(role.id);
                      setEmail("");
                      setPassword("");
                      setError("");
                    }}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 ${
                      isSelected
                        ? "border-primary bg-primary/10 shadow-sm"
                        : "border-transparent hover:bg-gray-50"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                        isSelected
                          ? "bg-primary text-white"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span
                      className={`text-sm font-semibold ${
                        isSelected ? "text-primary" : "text-gray-500"
                      }`}
                    >
                      {role.label.split("/")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="group">
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 ml-1">
                EMAIL
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-gray-400 group-focus-within:text-primary transition-colors">
                  <FiMail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-12 pr-4 py-3.5 bg-white/50 border border-gray-200/50 rounded-2xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="group">
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 ml-1">
                PASSWORD
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-gray-400 group-focus-within:text-primary transition-colors">
                  <FiLock className="w-5 h-5" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3.5 bg-white/50 border border-gray-200/50 rounded-2xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? (
                    <FiEyeOff className="w-5 h-5" />
                  ) : (
                    <FiEye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-50/50 border border-red-100 rounded-2xl backdrop-blur-sm animate-pulse">
                <p className="text-sm font-medium text-red-600 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                  {error}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Memproses...
                </span>
              ) : (
                "Masuk Sekarang"
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 pt-6 border-t border-gray-100">
            <div className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl border border-gray-100/50">
              <div className="text-xs text-gray-500">
                <p className="font-medium mb-0.5">Mode Demo Aktif</p>
                <p>{getDemoCredentials().email}</p>
              </div>
              <button
                type="button"
                onClick={fillDemoCredentials}
                className="px-4 py-2 bg-white text-primary text-xs font-bold rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all active:scale-95"
              >
                Isi Otomatis
              </button>
            </div>
          </div>

          {/* Kios Link */}
          <div className="mt-6 text-center">
            <a
              href="/kios"
              className="text-sm font-medium text-gray-500 hover:text-primary transition-colors inline-flex items-center gap-1 group"
            >
              Cek saldo santri tanpa login
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </a>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-8 font-medium">
          © 2024 Pesantren Digital Pro
        </p>
      </div>
    </div>
  );
}
