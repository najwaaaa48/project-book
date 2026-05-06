import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useBookApi } from "../api/bookApi";
import { useAuthorApi } from "../../author/api/authorApi";
import { BookSchema } from "../../../validations/bookSchema";
import { GenreOptions } from "../../../helpers/genreOptions";


export function useBookController() {
  const bookApi = useBookApi();
  const authorApi = useAuthorApi();
  const navigate = useNavigate();
  const {id} = useParams();

  const [buku, setBuku] = useState([]);
  const [daftarAuthor, setDaftarAuthor] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const [formBuku, setFormBuku] = useState({
    judul: "",
    author_id: "",
    genre: [],
    tahun_rilis: "",
    isbn: "",
    rating: "",
    cover_image: "",
  });

  const [formEditBuku, setFormEditBuku] = useState({
    id: "",
    judul: "",
    author_id: "",
    genre: [],
    tahun_rilis: "",
    isbn: "",
    rating: "",
    cover_image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormBuku((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setFormEditBuku((prev) => ({ ...prev, [name]: value }));
  };

  const handleChangeGenre = (e) => {
    const { checked, value } = e.target;
    setFormBuku((prev) => ({
      ...prev,
      genre: checked
        ? [...prev.genre, value]
        : prev.genre.filter((g) => g !== value),
    }));
  };

  const handleChangeGenreEdit = (e) => {
    const { checked, value } = e.target;
    setFormEditBuku((prev) => ({
      ...prev,
      genre: checked
        ? [...prev.genre, value]
        : prev.genre.filter((g) => g !== value),
    }));
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await bookApi.list();
      const apiData = response?.data?.data?.data || [];
      setBuku(apiData);
    } catch (error) {
      console.error("Gagal mengambil data buku:", error);
      setError("Gagal mengambil data buku");
    } finally {
      setLoading(false);
    }
  };

  const fetchBookById = async (bookId) => {
    setLoading(true);
    try {
      const response = await bookApi.show(bookId);
      const data = response?.data?.data || null;
      if (data) {
        setFormEditBuku({
          id: data.id,
          judul: data.judul,
          author_id: data.author_id,
          genre: Array.isArray(data.genre) ? data.genre : [data.genre],
          tahun_rilis: data.tahun_rilis,
          isbn: data.isbn,
          rating: data.rating,
          cover_image: data.cover_image || "",
        });
      }
    } catch (error) {
      console.error("Gagal mengambil data buku:", error);
      setError("Gagal mengambil data buku");
    } finally {
      setLoading(false);
    }
  };

  const fetchAuthors = async () => {
    try {
      const response = await authorApi.list();
      const apiData = response?.data?.data || [];
      setDaftarAuthor(apiData);
    } catch (error) {
      console.error("Gagal mengambil data author:", error);
      setError("Gagal mengambil data author");
    }
  };

  const handleDelete = async (id) => {
    const konfirmasi = window.confirm("Apakah kamu yakin ingin menghapus buku ini?");
    if (!konfirmasi) return;
 
    try {
      await bookApi.remove(id);
      fetchData();
    } catch (error) {
      console.error("Gagal menghapus buku:", error.message);
      setError("Gagal menghapus buku");
    }
  };

  const handleTambah = async (event) => {
    event.preventDefault();

    try {
      // Validasi form
      BookSchema.parse({
        ...formBuku,
        author_id: Number(formBuku.author_id),
        tahun_rilis: Number(formBuku.tahun_rilis),
        rating: Number(formBuku.rating),
      });

      const formData = new FormData();
      formData.append("judul", formBuku.judul);
      formData.append("author_id", formBuku.author_id);
      formBuku.genre.forEach((g) => formData.append("genre[]", g));
      formData.append("isbn", formBuku.isbn);
      formData.append("tahun_rilis", formBuku.tahun_rilis);
      formData.append("rating", formBuku.rating);
      if (formBuku.cover_image) {
        formData.append("cover_image", formBuku.cover_image);
      }

      await bookApi.create(formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      await fetchData();
      setShowSuccess(true);
    } catch (error) {
      if (error.errors) {
        console.error("Validasi gagal:", error.errors);
      } else {
        console.error("Gagal menambahkan buku:", error.response?.data || error);
        setError("Gagal menambahkan buku");
      }
    }
  };

  const handleEditBuku = async (event) => {
    event.preventDefault();

    try {
      await bookApi.update(
        formEditBuku.id,
        {
          judul: formEditBuku.judul,
          author_id: formEditBuku.author_id,
          isbn: formEditBuku.isbn,
          genre: formEditBuku.genre,
          tahun_rilis: formEditBuku.tahun_rilis,
          rating: formEditBuku.rating,
          cover_image: formEditBuku.cover_image,
          method: "PUT",
        },
        { withCredentials: false }
      );

      setShowSuccess(true);
    } catch (error) {
      console.error("Gagal mengedit buku:", error.message); 
      setError("Gagal mengedit buku");
    }
  };

  useEffect(() => {
    fetchAuthors();
    if (id) {
      fetchBookById(id);
    } else {
      fetchData();
    }
  }, [id]);

  return {
    buku,
    navigate,
    showSuccess,
    setShowSuccess,
    daftarAuthor,
    loading,
    error,
    formBuku,
    formEditBuku,
    handleChange,
    handleEditChange,
    handleChangeGenre,
    handleChangeGenreEdit,
    handleTambah,
    handleEditBuku,
    handleDelete,
    setFormEditBuku,
    GenreOptions: GenreOptions || [],
  };
}
