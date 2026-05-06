const VARIANTS = {
  create: {
    idle: "Tambah Data",
    loading: "Menyimpan...",
  },
  update: {
    idle: "Simpan Perubahan",
    loading: "Menyimpan...",
  },
};

const SubmitButton = ({ variant = "create", loading = false, onClick, className = "" }) => {
  const v = VARIANTS[variant] ?? VARIANTS.create;

  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-medium rounded-lg bg-[#BDA6CE] text-white hover:bg-[#9c7ab8] transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer ${className}`}
    >
      {loading ? (
        <>
          <svg
            className="animate-spin w-3.5 h-3.5 text-white flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12" cy="12" r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
          {v.loading}
        </>
      ) : (
        v.idle
      )}
    </button>
  );
};

export default SubmitButton;