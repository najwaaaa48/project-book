import { VscEye, VscEyeClosed } from "react-icons/vsc";
import { Link } from "react-router-dom";
import Background from "../components/Background";
import { useRegister } from "../hooks/useRegister";

const Register = () => {
  const {
    formRegister,
    message,
    errors,
    show,
    setShow,
    handleChange,
    handleRegister,
  } = useRegister();

  return (
    <div className="flex min-h-screen">
      <div className="w-5/12">
        <Background />
      </div>

      <div className="flex-1 flex flex-col justify-center items-center px-6 py-12 bg-white min-h-screen">
        <div className="md:hidden text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-[#9B8EC7] rounded-lg flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                  stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="font-semibold text-gray-800 text-lg">BookShelf</span>
          </div>
        </div>

        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Buat Akun</h2>
            <p className="text-gray-500 text-sm mt-1">
              Isi detail di bawah untuk mendaftar.
            </p>
          </div>

          {message && (
            <div className={`mb-5 px-4 py-3 rounded-xl text-sm font-medium
              ${message.toLowerCase().includes("berhasil")
                ? "bg-green-50 text-green-700 border border-green-200"
                : "bg-red-50 text-red-700 border border-red-200"
              }`}>
              {message}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Nama
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                </span>
                <input
                  name="name"
                  type="text"
                  value={formRegister.name}
                  onChange={handleChange}
                  placeholder="Masukkan nama Anda"
                  className={`w-full pl-9 pr-3.5 py-2 text-sm rounded-xl border transition-all outline-none
                    bg-white text-gray-900 placeholder:text-gray-400
                    focus:ring-2 focus:ring-[#9B8EC7]/30 focus:border-[#9B8EC7]
                    ${errors.name ? "border-red-400 bg-red-50" : "border-gray-200 hover:border-gray-300"}`}
                />
              </div>
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <span>⚠</span> {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Email
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                </span>
                <input
                  name="email"
                  type="email"
                  value={formRegister.email}
                  onChange={handleChange}
                  placeholder="nama@email.com"
                  className={`w-full pl-9 pr-3.5 py-2 text-sm rounded-xl border transition-all outline-none
                    bg-white text-gray-900 placeholder:text-gray-400
                    focus:ring-2 focus:ring-[#9B8EC7]/30 focus:border-[#9B8EC7]
                    ${errors.email ? "border-red-400 bg-red-50" : "border-gray-200 hover:border-gray-300"}`}
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <span>⚠</span> {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </span>
                <input
                  name="password"
                  type={show ? "text" : "password"}
                  value={formRegister.password}
                  onChange={handleChange}
                  placeholder="Masukkan password"
                  className={`w-full pl-9 pr-11 py-2 text-sm rounded-xl border transition-all outline-none
                    bg-white text-gray-900 placeholder:text-gray-400
                    focus:ring-2 focus:ring-[#9B8EC7]/30 focus:border-[#9B8EC7]
                    ${errors.password ? "border-red-400 bg-red-50" : "border-gray-200 hover:border-gray-300"}`}
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                >
                  {show ? <VscEye size={16} /> : <VscEyeClosed size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <span>⚠</span> {errors.password}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Konfirmasi Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </span>
                <input
                  name="password_confirmation"
                  type={show ? "text" : "password"}
                  value={formRegister.password_confirmation}
                  onChange={handleChange}
                  placeholder="Ulangi password"
                  className={`w-full pl-9 pr-11 py-2 text-sm rounded-xl border transition-all outline-none
                    bg-white text-gray-900 placeholder:text-gray-400
                    focus:ring-2 focus:ring-[#9B8EC7]/30 focus:border-[#9B8EC7]
                    ${errors.password_confirmation ? "border-red-400 bg-red-50" : "border-gray-200 hover:border-gray-300"}`}
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                >
                  {show ? <VscEye size={16} /> : <VscEyeClosed size={16} />}
                </button>
              </div>
              {errors.password_confirmation && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <span>⚠</span> {errors.password_confirmation}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl font-semibold text-sm text-white
                bg-[#9B8EC7] hover:bg-[#8A7DB6] active:scale-[0.98]
                transition-all duration-150 shadow-md shadow-[#9B8EC7]/30
                flex items-center justify-center gap-2 mt-2 cursor-pointer"
            >
              Daftar
            </button>
          </form>

          {/* Login link */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Sudah punya akun?{" "}
            <Link
              to="/auth/login"
              className="text-[#9B8EC7] hover:text-[#6C5FAF] font-semibold cursor-pointer transition-colors"
            >
              Masuk sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;