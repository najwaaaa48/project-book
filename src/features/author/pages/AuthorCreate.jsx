import SuccessAlert from "../../../components/alert/SuccessAlert";
import CancelButton from "../../../components/common/CancelButton";
import SubmitButton from "../../../components/common/SubmitButton";
import { useAuthorController } from "../controller/useAuthorController";
import { Link } from "react-router-dom";

const AuthorCreate = () => {
  const {
    navigate,
    loading,
    formAuthor,
    handleChange,
    handleTambah,
    showSuccess,
    setShowSuccess,
  } = useAuthorController();

  return (
    <div className="sm:ml-56 min-h-screen bg-[#f7f4fa] p-5 font-sans flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-medium text-[#5c4270]">Tambah Author</h2>
          <p className="text-[11px] text-[#9c84b0] mt-0.5">
            Isi form untuk menambahkan author baru
          </p>
        </div>
      </div>

      <div className="bg-white border border-[#BDA6CE]/20 rounded-xl overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#BDA6CE] to-[#9c7ab8]" />

        <div className="p-6 flex flex-col gap-5">
          {/* Nama */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-[#7c5c9a]">
              Nama Author
            </label>
            <input
              type="text"
              value={formAuthor.nama}
              onChange={handleChange}
              name="nama"
              placeholder="Masukkan nama author"
              className="w-full h-10 px-3 rounded-lg bg-[#f3eef8] border border-[#BDA6CE]/30 text-sm text-[#5c4270] placeholder-[#c4afd8] focus:outline-none focus:border-[#BDA6CE] focus:ring-1 focus:ring-[#BDA6CE]/40 transition-all"
            />
          </div>
          {/* Bio */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-[#7c5c9a]">
              Bio Author
            </label>
            <textarea
              value={formAuthor.bio}
              onChange={handleChange}
              name="bio"
              placeholder="Masukkan bio author"
              rows={4}
              className="w-full px-3 py-2.5 rounded-lg bg-[#f3eef8] border border-[#BDA6CE]/30 text-sm text-[#5c4270] placeholder-[#c4afd8] focus:outline-none focus:border-[#BDA6CE] focus:ring-1 focus:ring-[#BDA6CE]/40 transition-all resize-none"
            />
          </div>
          <div className="h-px bg-[#BDA6CE]/15" />
          {/* Buttons */}
          <div className="flex gap-2 pt-1">
            <SubmitButton variant="create" loading={loading} onClick={handleTambah} />
            <CancelButton to="/author" />
          </div>
          {/* Success Alert */}
          <SuccessAlert
            variant="create"
            judul={formAuthor.nama}
            open={showSuccess}
            onClose={() => {
              setShowSuccess(false);
              navigate("/author");
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default AuthorCreate;
