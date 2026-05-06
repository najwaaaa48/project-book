import { useNavigate } from "react-router-dom";
import { registerSchema } from "../schema/RegisterSchema";
import { useState } from "react";
import { useApiAuth } from "../../../auth/apiAuth";

export const useRegister = () => {
  const navigate = useNavigate("");
  const api = useApiAuth();
  const [formRegister, setFormRegister] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);

  const handleChange = (event) => {
    setFormRegister({
      ...formRegister,
      [event.target.name]: event.target.value,
    });
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    setMessage("");
    setErrors({});

    const validation = registerSchema.safeParse(formRegister);
    if (!validation.success) {
      const formErrors = {};

      if (validation.error && validation.error.issues) {
        for (let i = 0; i < validation.error.issues.length; i++) {
          const err = validation.error.issues[i];
          if (err.path && err.path[0]) {
            formErrors[err.path[0]] = err.message;
          }
        }
      }

      setErrors(formErrors);
      return;
    }

    try {
      const response = await api.register(formRegister);
      const { token } = response.data;
      localStorage.setItem("token", token);

      setMessage(
        "Anda berhasil melakukan register, silahkan login untuk masuk ke halaman beranda",
      );
      navigate("/auth/login");
    } catch (error) {
      setMessage(
        "Periksa kembali data yang anda masukkan, pastikan data yang anda masukkan sudah benar",
      );
      console.error(error.message);
    }
  };

  return {
    formRegister,
    message,
    errors,
    show,
    setShow,
    handleChange,
    handleRegister,
  };
};
