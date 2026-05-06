import { useEffect, useState } from "react";
import { useAuthorApi } from "../../author/api/authorApi";
import { useBookApi } from "../../book/api/bookApi";

export function useBeranda() {
  const bookApi = useBookApi();
  const authorApi = useAuthorApi();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [stats, setStats] = useState({
    totalBuku: 0,
    totalPengguna: 0,
    totalPenulis: 0,
    totalProduk: 0,
  });
  const [genre, setGenre] = useState([]);
  const [bukuTerbaru, setBukuTerbaru] = useState([]);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      setError(null);
      try {
        const [bookRes, authorRes] = await Promise.all([
          bookApi.list(),
          authorApi.list(),
        ]);

        const books = bookRes?.data?.data?.data || [];
        const authors = authorRes?.data?.data || [];

        // Hitung stats
        setStats({
          totalBuku: books.length,
          totalPenulis: authors.length,
          totalPengguna: 0,
          totalProduk: books.length,
        });

        const sorted = [...books].sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at)
        );
        setBukuTerbaru(sorted.slice(0, 4));

        // Hitung distribusi genre
        const genreCount = {};
        books.forEach((b) => {
          const genres = Array.isArray(b.genre) ? b.genre : [b.genre];
          genres.forEach((g) => {
            if (g) genreCount[g] = (genreCount[g] || 0) + 1;
          });
        });

        const total = Object.values(genreCount).reduce((a, b) => a + b, 0);
        const genreList = Object.entries(genreCount)
          .map(([name, count]) => ({
            name,
            count,
            pct: total > 0 ? Math.round((count / total) * 100) : 0,
          }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 6);

        setGenre(genreList);
      } catch (err) {
        console.error("Gagal mengambil data beranda:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  return { loading, error, stats, genre, bukuTerbaru };
}