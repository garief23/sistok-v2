import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { Boxes, UserPlus } from "lucide-react";
import useAuth from "../hooks/useAuth.js";
import showToast from "../components/Toast.jsx";

export default function Register() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await registerUser(data);
      showToast("Akun berhasil dibuat, silakan masuk.", "success");
      navigate("/login");
    } catch (err) {
      showToast(err?.response?.data?.message || "Registrasi gagal", "error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-950 p-4">
      <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 p-8">
        <div className="flex flex-col items-center mb-6">
          <div className="p-3 bg-indigo-600 rounded-xl text-white mb-3">
            <Boxes size={28} />
          </div>
          <h1 className="font-extrabold text-xl text-slate-800 dark:text-white">Buat Akun Baru</h1>
          <p className="text-xs text-slate-400 mt-1">Daftar sebagai pemilik atau kasir toko</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Nama Lengkap</label>
            <input
              {...register("name", { required: "Nama wajib diisi" })}
              className="mt-1 w-full px-3 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
          </div>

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
            <input
              type="password"
              {...register("password", { required: "Password wajib diisi", minLength: { value: 6, message: "Minimal 6 karakter" } })}
              className="mt-1 w-full px-3 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
          </div>

          <div>
            <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Konfirmasi Password</label>
            <input
              type="password"
              {...register("confirmPassword", {
                required: "Konfirmasi password wajib diisi",
                validate: (value) => value === watch("password") || "Password tidak sama",
              })}
              className="mt-1 w-full px-3 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.confirmPassword && (
              <p className="text-xs text-red-500 mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold transition disabled:opacity-60"
          >
            <UserPlus size={16} /> {isSubmitting ? "Memproses..." : "Daftar"}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-5">
          Sudah punya akun?{" "}
          <Link to="/login" className="text-indigo-600 font-medium hover:underline">
            Masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
