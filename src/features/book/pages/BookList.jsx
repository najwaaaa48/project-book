import { CiStar } from "react-icons/ci";
import { Link } from "react-router-dom";
import LoadingSpinner from "../../../components/loading/LoadingSpinner";
import { useBookController } from "../controller/useBookController";
import EmptyState from "../../../components/empty/EmptyState";
import DeleteAlertDialog from "../../../components/alert/DeleteAlertDialog";
import EditButton from "../../../components/common/EditButton";
import AddButton from "../../../components/common/AddButton";

const BookList = () => {
  const { buku, handleDelete, daftarAuthor, error, loading } =
    useBookController();

  const getNamaAuthor = (author_id) => {
    const author = daftarAuthor.find((a) => a.id === author_id);
    return author ? author.nama : "—";
  };

  return (
    <div className="sm:ml-56 min-h-screen bg-[#f7f4fa] p-5 font-sans flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-medium text-[#5c4270]">List Buku</h2>
          <p className="text-[11px] text-[#9c84b0] mt-0.5">
            {buku.length} buku tersedia
          </p>
        </div>
        <AddButton to="/tambah-buku" label="+ Tambah Buku" />
      </div>

      {/* Content */}
      {loading ? (
        <LoadingSpinner text="Memuat data buku" fullHeight={false} />
      ) : error ? (
        <EmptyState variant="error" onAction={() => window.location.reload()} />
      ) : buku.length === 0 ? (
        <EmptyState
          variant="empty"
          desc="Belum ada buku terdaftar. Tambahkan buku pertama."
          onAction={() => {}}
          actionLabel="+ Tambah Buku"
        />
      ) : (
        <div className="flex flex-col gap-2">
          {buku.map((item, index) => (
            <div
              key={item.id}
              className="bg-white border border-[#BDA6CE]/20 rounded-xl px-5 py-4 hover:shadow-sm hover:border-[#BDA6CE]/40 transition-all duration-200 flex items-center gap-4"
            >
              <span className="text-xs font-semibold text-[#c4afd8] w-5 shrink-0 text-center">
                {index + 1}
              </span>

              <div className="flex-1 min-w-0">
                <h2 className="text-sm font-medium text-[#5c4270] truncate mb-1">
                  {item.judul}
                </h2>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#ede3f5] text-[#7c5c9a]">
                    {item.genre}
                  </span>
                  <span className="text-[10px] text-[#9c84b0]">
                    {getNamaAuthor(item.author_id)}
                  </span>
                </div>
              </div>

              <div className="hidden sm:flex flex-col items-end gap-1 shrink-0">
                <span className="text-[11px] text-[#9c84b0]">
                  {item.tahun_rilis}
                </span>
                <span className="text-[11px] text-[#9c84b0] flex items-center gap-0.5">
                  <CiStar className="text-[#BDA6CE]" />
                  {item.rating}
                </span>
              </div>

              <div className="flex gap-2 shrink-0">
                <EditButton to={`/edit-buku/${item.id}`} />
                <DeleteAlertDialog
                  judul={item.judul}
                  onConfirm={() => handleDelete(item.id)}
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

export default BookList;
