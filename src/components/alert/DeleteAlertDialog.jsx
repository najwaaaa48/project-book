import * as AlertDialog from "@radix-ui/react-alert-dialog";

const DeleteAlertDialog = ({ judul, onConfirm, trigger }) => {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger asChild>
        {trigger}
      </AlertDialog.Trigger>

      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />

        <AlertDialog.Content className="fixed z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-white rounded-xl border border-[#BDA6CE]/30 shadow-lg p-6 focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">

          <div className="absolute top-0 left-0 right-0 h-1 rounded-t-xl bg-gradient-to-r from-[#BDA6CE] to-[#9c7ab8]" />

          <AlertDialog.Title className="text-[#5c4270] text-base font-semibold mb-2">
            Hapus Data
          </AlertDialog.Title>

          <AlertDialog.Description className="text-[#9c84b0] text-xs leading-relaxed mb-5">
            Apakah kamu yakin ingin menghapus{" "}
            <span className="font-medium text-[#7c5c9a]">"{judul}"</span>?
            Tindakan ini tidak dapat dibatalkan.
          </AlertDialog.Description>

          <div className="flex gap-2">
            <AlertDialog.Cancel className="flex-1 h-9 text-xs font-medium rounded-lg bg-[#f3eef8] text-[#7c5c9a] border border-[#BDA6CE]/30 hover:bg-[#ede3f5] transition-colors cursor-pointer">
              Batal
            </AlertDialog.Cancel>
            <AlertDialog.Action
              onClick={onConfirm}
              className="flex-1 h-9 text-xs font-medium rounded-lg bg-red-400 text-white hover:bg-red-500 transition-colors cursor-pointer"
            >
              Ya, Hapus
            </AlertDialog.Action>
          </div>

        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
};

export default DeleteAlertDialog;