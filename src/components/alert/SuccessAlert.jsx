import * as AlertDialog from "@radix-ui/react-alert-dialog";

const VARIANTS = {
  create: {
    accent: "from-[#BDA6CE] to-[#9c7ab8]",
    iconBg: "bg-[#f3eef8]",
    iconColor: "#9c7ab8",
    label: "Berhasil Ditambahkan",
    desc: (judul) => (
      <>
        <span className="font-medium text-[#7c5c9a]">"{judul}"</span> berhasil
        ditambahkan ke dalam data.
      </>
    ),
    icon: (color) => (
      <svg fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={1.8} width={26} height={26}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>
    ),
  },
  update: {
    accent: "from-[#84c9a0] to-[#5aaa80]",
    iconBg: "bg-[#edf7f2]",
    iconColor: "#5aaa80",
    label: "Berhasil Diperbarui",
    desc: (judul) => (
      <>
        <span className="font-medium text-[#3a8a60]">"{judul}"</span> berhasil
        diperbarui.
      </>
    ),
    icon: (color) => (
      <svg fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={1.8} width={26} height={26}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
      </svg>
    ),
  },
};

const SuccessAlert = ({ variant = "create", judul = "", open, onClose }) => {
  const v = VARIANTS[variant] ?? VARIANTS.create;

  return (
    <AlertDialog.Root open={open} onOpenChange={(val) => !val && onClose?.()}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />

        <AlertDialog.Content className="fixed z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-white rounded-xl border border-[#BDA6CE]/30 shadow-lg p-6 focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">

          <div className={`absolute top-0 left-0 right-0 h-1 rounded-t-xl bg-gradient-to-r ${v.accent}`} />

          <div className="flex items-center gap-3 mb-3">
            <div className={`w-10 h-10 rounded-full ${v.iconBg} flex items-center justify-center flex-shrink-0`}>
              {v.icon(v.iconColor)}
            </div>
            <AlertDialog.Title className="text-[#5c4270] text-base font-semibold">
              {v.label}
            </AlertDialog.Title>
          </div>

          <AlertDialog.Description className="text-[#9c84b0] text-xs leading-relaxed mb-5 pl-[52px]">
            {v.desc(judul)}
          </AlertDialog.Description>

          <div className="flex justify-end">
            <AlertDialog.Action
              onClick={onClose}
              className={`px-5 h-9 text-xs font-medium rounded-lg text-white transition-colors cursor-pointer bg-gradient-to-r ${v.accent} hover:opacity-90`}
            >
              Oke
            </AlertDialog.Action>
          </div>

        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
};

export default SuccessAlert;