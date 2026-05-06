import SuccessAlert from "../../../components/alert/SuccessAlert";
import CancelButton from "../../../components/common/CancelButton";
import SubmitButton from "../../../components/common/SubmitButton";
import { useBookController } from "../controller/useBookController";
import { Link } from "react-router-dom";

const BookCreate = () => {
  const {
    formBuku,
    navigate,
    loading,
    showSuccess,
    setShowSuccess,
    daftarAuthor,
    handleChange,
    handleChangeGenre,
    handleTambah,
    GenreOptions,
  } = useBookController();

  return (
    <div className="sm:ml-56 min-h-screen bg-[#f7f4fa] p-5 font-sans flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-medium text-[#5c4270]">Tambah Buku</h2>
          <p className="text-[11px] text-[#9c84b0] mt-0.5">
            Isi form untuk menambahkan buku baru
          </p>
        </div>
      </div>

      <div className="bg-white border border-[#BDA6CE]/20 rounded-xl overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#BDA6CE] to-[#9c7ab8]" />

        <div className="p-6 flex flex-col gap-5">
          {/* Judul */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-[#7c5c9a]">
              Judul Buku
            </label>
            <input
              type="text"
              value={formBuku.judul}
              onChange={handleChange}
              name="judul"
              placeholder="Masukkan judul buku"
              className="w-full h-10 px-3 rounded-lg bg-[#f3eef8] border border-[#BDA6CE]/30 text-sm text-[#5c4270] placeholder-[#c4afd8] focus:outline-none focus:border-[#BDA6CE] focus:ring-1 focus:ring-[#BDA6CE]/40 transition-all"
            />
          </div>
          {/* Penulis */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-[#7c5c9a]">
              Penulis
            </label>
            <select
              value={formBuku.author_id}
              onChange={handleChange}
              name="author_id"
              className="w-full h-10 px-3 rounded-lg bg-[#f3eef8] border border-[#BDA6CE]/30 text-sm text-[#5c4270] focus:outline-none focus:border-[#BDA6CE] focus:ring-1 focus:ring-[#BDA6CE]/40 transition-all appearance-none cursor-pointer"
            >
              <option value="">Pilih penulis</option>
              {daftarAuthor.map((author) => (
                <option key={author.id} value={author.id}>
                  {author.nama}
                </option>
              ))}
            </select>
          </div>
          {/* Genre */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-[#7c5c9a]">Genre</label>
            <div className="flex flex-wrap gap-2 pt-0.5">
              {GenreOptions.map((g) => (
                <label
                  key={g.value}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium cursor-pointer transition-colors select-none
                    ${
                      formBuku.genre.includes(g.value)
                        ? "bg-[#BDA6CE] text-white"
                        : "bg-[#ede3f5] text-[#7c5c9a] hover:bg-[#e0d4ed]"
                    }`}
                >
                  <input
                    type="checkbox"
                    value={g.value}
                    onChange={handleChangeGenre}
                    checked={formBuku.genre.includes(g.value)}
                    className="hidden"
                  />
                  {g.label}
                </label>
              ))}
            </div>
          </div>
          <div className="h-px bg-[#BDA6CE]/15" />
          {/* ISBN & Tahun Rilis */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#7c5c9a]">ISBN</label>
              <input
                type="number"
                value={formBuku.isbn}
                onChange={handleChange}
                name="isbn"
                placeholder="Nomor ISBN"
                className="w-full h-10 px-3 rounded-lg bg-[#f3eef8] border border-[#BDA6CE]/30 text-sm text-[#5c4270] placeholder-[#c4afd8] focus:outline-none focus:border-[#BDA6CE] focus:ring-1 focus:ring-[#BDA6CE]/40 transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#7c5c9a]">
                Tahun Rilis
              </label>
              <input
                type="number"
                value={formBuku.tahun_rilis}
                onChange={handleChange}
                name="tahun_rilis"
                placeholder="cth: 2024"
                className="w-full h-10 px-3 rounded-lg bg-[#f3eef8] border border-[#BDA6CE]/30 text-sm text-[#5c4270] placeholder-[#c4afd8] focus:outline-none focus:border-[#BDA6CE] focus:ring-1 focus:ring-[#BDA6CE]/40 transition-all"
              />
            </div>
          </div>
          {/* Rating */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-[#7c5c9a]">Rating</label>
            <input
              type="number"
              value={formBuku.rating}
              onChange={handleChange}
              name="rating"
              placeholder="1 – 10"
              min="1"
              max="10"
              className="w-full h-10 px-3 rounded-lg bg-[#f3eef8] border border-[#BDA6CE]/30 text-sm text-[#5c4270] placeholder-[#c4afd8] focus:outline-none focus:border-[#BDA6CE] focus:ring-1 focus:ring-[#BDA6CE]/40 transition-all"
            />
          </div>
          <div className="h-px bg-[#BDA6CE]/15" />
          {/* Buttons */}
          <div className="flex gap-2 pt-1">
            <SubmitButton variant="create" loading={loading} onClick={handleTambah} />
            <CancelButton to="/buku" />
          </div>
          {/* Success Alert */}
          <SuccessAlert
            variant="create"
            judul={formBuku.judul}
            open={showSuccess}
            onClose={() => {
              setShowSuccess(false);
              navigate("/buku");
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default BookCreate;
