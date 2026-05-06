import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginSchema } from "../schema/LoginSchema";
import { useApiAuth } from "../../../auth/apiAuth";

export const useLogin = () => {
  const navigate = useNavigate();
  const api = useApiAuth();
  const [formLogin, setFormLogin] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [show, setShow] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormLogin({ ...formLogin, [e.target.name]: e.target.value });

    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setMessage("");
    setIsLoading(true);

    const validation = loginSchema.safeParse(formLogin);
    if (!validation.success) {
      const formErrors = {};
      const issues = validation.error?.issues || [];

      if (Array.isArray(issues)) {
        for (const issue of issues) {
          if (issue.path && issue.path[0]) {
            formErrors[issue.path[0]] = issue.message;
          }
        }
      }
      setErrors(formErrors);
      setIsLoading(false);
      return;
    }

    if (
      !formLogin.email.trim() ||
      !formLogin.password.trim()
    ) {
      setMessage("Semua field wajib diisi");
      setIsLoading(false);
      return;
    }

    try {
      const response = await api.login(formLogin);

      const { user, token } = response.data.data;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      setMessage("Login berhasil");
        navigate("/dashboard");
    } catch (error) {
      if (error?.code === "ERR_CANCELED") return;
      console.error("Terjadi kesalahan ketika login", error.message);
      setMessage("Login gagal, periksa kembali nama, email dan password anda.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    formLogin,
    errors,
    message,
    show,
    setShow,
    isLoading,
    handleChange,
    handleSubmit,
  };
};
