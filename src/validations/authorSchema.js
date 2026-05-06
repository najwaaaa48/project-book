import z from "zod";

export const AuthorSchema = z.object({
    nama: z.string().min(1, "Nama wajib diisi"),
    bio: z.string().min(3, "Bio wajib diisi"),
});