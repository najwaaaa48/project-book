import { VscEye, VscEyeClosed } from "react-icons/vsc";
import { Link } from "react-router-dom";
import { useLogin } from "../hooks/useLogin";
import Background from "../components/Background";

const Login = () => {
  const {
    formLogin,
    errors,
    message,
    show,
    setShow,
    isLoading,
    handleChange,
    handleSubmit,
  } = useLogin();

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
                <path
                  d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="font-semibold text-gray-800 text-lg">
              BookShelf
            </span>
          </div>
        </div>

        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Masuk</h2>
            <p className="text-gray-500 text-sm mt-1">
              Masukkan detail akun Anda untuk melanjutkan.
            </p>
          </div>

          {message && (
            <div
              className={`mb-5 px-4 py-3 rounded-xl text-sm font-medium
              ${
                message.includes("berhasil")
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Email
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <input
                  name="email"
                  type="email"
                  value={formLogin.email}
                  onChange={handleChange}
                  disabled={isLoading}
                  placeholder="nama@email.com"
                  className={`w-full pl-9 pr-3.5 py-2 text-sm rounded-xl border transition-all outline-none
        bg-white text-gray-900 placeholder:text-gray-400
        disabled:bg-gray-50 disabled:cursor-not-allowed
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
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  name="password"
                  type={show ? "text" : "password"}
                  value={formLogin.password}
                  onChange={handleChange}
                  disabled={isLoading}
                  placeholder="Masukkan password"
                  className={`w-full pl-9 pr-11 py-2 text-sm rounded-xl border transition-all outline-none
        bg-white text-gray-900 placeholder:text-gray-400
        disabled:bg-gray-50 disabled:cursor-not-allowed
        focus:ring-2 focus:ring-[#9B8EC7]/30 focus:border-[#9B8EC7]
        ${errors.password ? "border-red-400 bg-red-50" : "border-gray-200 hover:border-gray-300"}`}
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  disabled={isLoading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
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

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-xl font-semibold text-sm text-white
                bg-[#9B8EC7] hover:bg-[#8A7DB6] active:scale-[0.98]
                transition-all duration-150 shadow-md shadow-[#9B8EC7]/30
                disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100
                flex items-center justify-center gap-2 mt-2 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Sedang masuk...
                </>
              ) : (
                "Masuk"
              )}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Belum punya akun?{" "}
            <Link
              to="/auth/register"
              className="text-[#9B8EC7] hover:text-[#6C5FAF] font-semibold cursor-pointer transition-colors"
            >
              Daftar sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
