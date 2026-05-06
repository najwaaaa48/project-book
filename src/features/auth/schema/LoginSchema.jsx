import z from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email belum diisi")
    .email("Format email tidak sesuai"),
  password: z
    .string()
    .min(1, "Password belum diisi")
    .min(8, "Password minimal 8 karakter"),
});