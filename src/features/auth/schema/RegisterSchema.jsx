import z from "zod";

export const registerSchema = z
  .object({
    name: z
        .string()
        .min(1, "Username belum diisi")
        .min(2, "Username minimal 2 karakter"),
      email: z
        .string()
        .min(1, "Email belum diisi")
        .email("Format email tidak sesuai"),
      password: z
        .string()
        .min(1, "Password belum diisi")
        .min(8, "Password minimal 8 karakter"),
    password_confirmation: z
      .string()
      .min(8, "Confirm Password minimal 8 karakter"),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Confirm Password tidak sesuai dengan Password",
    path: ["confirmPassword"],
  });