import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuthorApi } from "../api/authorApi";
import { AuthorSchema } from "../../../validations/authorSchema";
import SuccessAlert from "../../../components/alert/SuccessAlert";

export function useAuthorController() {
  const apiAuthor = useAuthorApi();
  const navigate = useNavigate();
  const { id } = useParams();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const [author, setAuthor] = useState([]);
  const [formAuthor, setFormAuthor] = useState({
    id: "",
    nama: "",
    bio: "",
  });

  const handleCancle = () => {
    navigate("/author");
  };

  const handleChange = (event) => {
    setFormAuthor({
      ...formAuthor,
      [event.target.name]: event.target.value,
    });
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await apiAuthor.list();
      const api = response.data.data || [];
      setAuthor(api);
    } catch (error) {
      console.error(error.message);
      setError(error.message || "Gagal memuat data author");
    } finally {
      setLoading(false);
    }
  };

  const fetchDataById = async (authorId) => {
    setLoading(true);
    try {
      const response = await apiAuthor.show(authorId);
      const data = response.data.data;
      if (data) {
        setFormAuthor({
          id: data.id,
          nama: data.nama,
          bio: data.bio,
        });
      }
    } catch (error) {
      console.error(error.message);
      setError(error.message || "Gagal memuat data author");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiAuthor.remove(id);
      fetchData();
    } catch (error) {
      console.error(error.message);
      setError(error.message || "Gagal menghapus author");
    }
  };

  const handleTambah = async (event) => {
    event.preventDefault();

    try {
      AuthorSchema.parse({ ...formAuthor });

      const formData = new FormData();
      formData.append("nama", formAuthor.nama);
      formData.append("bio", formAuthor.bio);

      await apiAuthor.create(formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      await fetchData();
      setShowSuccess(true);      
    } catch (error) {
      if (error.errors) {
        console.error("Validasi gagal:", error.errors);
      } else {
        console.error(
          "Gagal menambahkan author:",
          error.response?.data || error,
        );
        setError(error.message || "Gagal menambahkan author");
      }
    }
  };

  const handleEdit = async (event) => {
    event.preventDefault();

    try {
      await apiAuthor.update(
        formAuthor.id,
        {
          nama: formAuthor.nama,
          bio: formAuthor.bio,
          method: "PUT",
        },
        { withCredentials: false },
      );
      setShowSuccess(true);
    } catch (error) {
      console.error(error.message);
      setError(error.message || "Gagal mengedit author");
    }
  };

  useEffect(() => {
    if (id) {
      fetchDataById(id);
    } else {
      fetchData();
    }
  }, [id]);

  return {
    author,
    navigate,
    loading,
    error,
    formAuthor,
    showSuccess,
    setShowSuccess,
    handleChange,
    handleCancle,
    handleDelete,
    handleTambah,
    handleEdit,
  };
}
