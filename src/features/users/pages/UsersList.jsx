import LoadingSpinner from "../../../components/loading/LoadingSpinner";
import { useUserController } from "../controller/useUsersController";
import DeleteAlertDialog from "../../../components/alert/DeleteAlertDialog";

const RoleBadge = ({ role }) => {
  const isAdmin = role === "admin";
  return (
    <span
      className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${
        isAdmin
          ? "bg-[#ede3f5] text-[#7c5c9a] border-[#BDA6CE]/30"
          : "bg-purple-50 text-[#9c84b0] border-[#BDA6CE]/20"
      }`}
    >
      {role}
    </span>
  );
};

const UserList = () => {
  const { users, loading, error, handleDelete } = useUserController();

  return (
    <div className="sm:ml-56 min-h-screen bg-[#f7f4fa] p-5 font-sans flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-medium text-[#5c4270]">List User</h2>
          <p className="text-[11px] text-[#9c84b0] mt-0.5">
            {users.length} user terdaftar
          </p>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <LoadingSpinner text="Memuat data user" fullHeight={false} />
      ) : error ? (
        <EmptyState variant="error" onAction={() => window.location.reload()} />
      ) : users.length === 0 ? (
        <EmptyState
          variant="empty"
          desc="Belum ada user terdaftar. Tambahkan user pertama."
          onAction={() => {}}
          actionLabel="+ Tambah User"
        />
      ) : (
        <div className="flex flex-col gap-2">
          {users.map((user, index) => (
            <div
              key={user.id}
              className="bg-white border border-[#BDA6CE]/20 rounded-xl px-5 py-4 hover:shadow-sm hover:border-[#BDA6CE]/40 transition-all duration-200 flex items-center gap-4"
            >
              <span className="text-xs font-semibold text-[#c4afd8] w-5 shrink-0 text-center">
                {index + 1}
              </span>

              <div className="w-8 h-8 rounded-full bg-[#ede3f5] flex items-center justify-center shrink-0">
                <span className="text-xs font-semibold text-[#7c5c9a]">
                  {user.name?.charAt(0).toUpperCase()}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-medium text-[#5c4270] truncate">
                    {user.name}
                  </h2>
                  {/* Status aktif */}
                  <span
                    className={`shrink-0 w-1.5 h-1.5 rounded-full ${
                      user.is_active ? "bg-green-400" : "bg-gray-300"
                    }`}
                    title={user.is_active ? "Aktif" : "Tidak aktif"}
                  />
                </div>
                <p className="text-[11px] text-[#9c84b0] truncate mt-0.5">
                  {user.email}
                </p>
                <p className="text-[10px] text-[#c4afd8] mt-0.5 sm:hidden">
                  {user.created_at}
                </p>
              </div>

              <div className="hidden sm:flex flex-col items-end gap-1.5 shrink-0">
                <div className="flex gap-1 flex-wrap justify-end">
                  {user.roles?.map((role) => (
                    <RoleBadge key={role} role={role} />
                  ))}
                </div>
                <p className="text-[10px] text-[#c4afd8]">{user.created_at}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-2 shrink-0">
                <DeleteAlertDialog
                  judul={user.name}
                  onConfirm={() => handleDelete(user.id)}
                  trigger={
                    <button className="px-3 py-1.5 text-[11px] font-medium rounded-lg bg-red-50 text-red-400 hover:bg-red-100 cursor-pointer transition-colors">
                      Hapus
                    </button>
                  }
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserList;
