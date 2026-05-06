import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUsersApi } from "../api/usersApi";

export function useUserController() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const usersApi = useUsersApi();

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await usersApi.list();
      const raw = response.data?.data?.data || [];
      setUsers(raw.flat());
    } catch (error) {
      console.error("Gagal mengambil data user:", error.message);
      setError("Gagal mengambil data user");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await usersApi.delete(id);
      fetchData();
    } catch (error) {
      console.error("Gagal menghapus user:", error.message);
      setError("Gagal menghapus user");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    users,
    loading,
    error,
    navigate,
    handleDelete,
  };
}
