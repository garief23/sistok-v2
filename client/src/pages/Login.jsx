import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { Boxes, LogIn, Eye, EyeOff } from "lucide-react";
import useAuth from "../hooks/useAuth.js";
import showToast from "../components/Toast.jsx";

// Login page. Not present in the original single-file prototype (which
// simulated roles with a sidebar toggle), but styled to match it:
// same indigo-600 / slate-900 palette, rounded-xl cards.
export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await login(data);
      showToast("Berhasil masuk!", "success");
      navigate("/dashboard");
    } catch (err) {
      showToast(err?.response?.data?.message || "Username atau password salah", "error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-950 p-4">
      <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 p-8">
        <div className="flex flex-col items-center mb-6">
          <div className="p-3 bg-indigo-600 rounded-xl text-white mb-3">
            <Boxes size={28} />
          </div>
          <h1 className="font-extrabold text-xl text-slate-800 dark:text-white">
            SiStok <span className="text-xs bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded ml-1">v2.0</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Masuk untuk mengelola toko Anda</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Username</label>
            <input
              {...register("username", { required: "Username wajib diisi" })}
              className="mt-1 w-full px-3 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.username && <p className="text-xs text-red-500 mt-1">{errors.username.message}</p>}
          </div>

          <div>
            <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Password</label>
            <div className="relative mt-1">
              <input
                type={showPassword ? "text" : "password"}
                {...register("password", { required: "Password wajib diisi" })}
                className="w-full px-3 py-2.5 pr-10 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold transition disabled:opacity-60"
          >
            <LogIn size={16} /> {isSubmitting ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-5">
          Belum punya akun?{" "}
          <Link to="/register" className="text-indigo-600 font-medium hover:underline">
            Daftar
          </Link>
        </p>
      </div>
    </div>
  );
}
