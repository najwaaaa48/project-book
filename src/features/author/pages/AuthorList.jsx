import { Link } from "react-router-dom";
import { useAuthorController } from "../controller/useAuthorController";
import EmptyState from "../../../components/empty/EmptyState";
import LoadingSpinner from "../../../components/loading/LoadingSpinner";
import DeleteAlertDialog from "../../../components/alert/DeleteAlertDialog";
import AddButton from "../../../components/common/AddButton";
import EditButton from "../../../components/common/EditButton";

const AuthorList = () => {
  const { author, handleDelete, loading, error } = useAuthorController();

  return (
    <div className="sm:ml-56 min-h-screen bg-[#f7f4fa] p-5 font-sans flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-medium text-[#5c4270]">List Author</h2>
          <p className="text-[11px] text-[#9c84b0] mt-0.5">
            {author.length} author terdaftar
          </p>
        </div>
        <AddButton to="/tambah-author" label="+ Tambah Author" />
      </div>

      {/* Table */}
      <div className="bg-white border border-[#BDA6CE]/20 rounded-xl overflow-hidden">
        {loading ? (
          <LoadingSpinner text="Memuat data author" fullHeight={false} />
        ) : error ? (
          <EmptyState
            variant="error"
            onAction={() => window.location.reload()}
          />
        ) : author.length === 0 ? (
          <EmptyState
            variant="empty"
            desc="Belum ada author terdaftar. Tambahkan author pertama."
            onAction={() => {}}
            actionLabel="+ Tambah Author"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-[#BDA6CE]/20 bg-[#f9f6fc]">
                  <th className="px-4 py-3 text-left text-[11px] font-medium text-[#9c84b0] uppercase tracking-wide">
                    ID
                  </th>
                  <th className="px-4 py-3 text-left text-[11px] font-medium text-[#9c84b0] uppercase tracking-wide">
                    Nama
                  </th>
                  <th className="px-4 py-3 text-left text-[11px] font-medium text-[#9c84b0] uppercase tracking-wide">
                    Bio
                  </th>
                  <th className="px-4 py-3 text-right text-[11px] font-medium text-[#9c84b0] uppercase tracking-wide">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#BDA6CE]/10">
                {author.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-[#f7f4fa] transition-colors"
                  >
                    {/* ID */}
                    <td className="px-4 py-3">
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#ede3f5] text-[#7c5c9a]">
                        #{item.id}
                      </span>
                    </td>

                    {/* Nama */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-[#BDA6CE] flex items-center justify-center flex-shrink-0">
                          <span className="text-[10px] text-white font-medium">
                            {item.nama?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-[#5c4270]">
                          {item.nama}
                        </span>
                      </div>
                    </td>

                    {/* Bio */}
                    <td className="px-4 py-3 max-w-xs">
                      <p className="text-xs text-[#9c84b0] truncate">
                        {item.bio}
                      </p>
                    </td>

                    {/* Aksi */}
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <EditButton
                          to={`/edit-author/${item.id}`} />
                        <DeleteAlertDialog
                          judul={item.nama}
                          onConfirm={() => handleDelete(item.id)}
                          trigger={
                            <button className="px-3 py-1.5 text-[11px] font-medium rounded-lg bg-red-50 text-red-400 hover:bg-red-100 cursor-pointer transition-colors">
                              Hapus
                            </button>
                          }
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthorList;
