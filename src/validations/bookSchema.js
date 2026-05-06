import z from "zod";

export const BookSchema = z.object({
  judul: z.string().min(1, "Judul wajib diisi"),
  author_id: z.number().min(1, "Author ID wajib diisi"),
  genre: z.array(z.string()).min(1, "Genre wajib diisi"),
  tahun_rilis: z
    .number()
    .min(1000, "Tahun rilis tidak valid")
    .max(new Date().getFullYear(), "Tahun rilis tidak valid"),
  isbn: z
    .string()
    .min(10, "ISBN minimal 10 karakter")
    .max(13, "ISBN maksimal 13 karakter"),
  rating: z.number().min(1, "Rating minimal 1").max(5, "Rating maksimal 5"),
  cover_image: z.string().optional(),
});
