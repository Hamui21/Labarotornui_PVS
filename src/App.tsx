import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup
    .string()
    .required("Имя обязательно")
    .min(8, "Минимум 8 символа"),

  email: yup
    .string()
    .required("Email обязателен")
    .email("Некорректный email"),

  password: yup
    .string()
    .required("Пароль обязателен")
    .min(6, "Минимум 6 символов"),

  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Пароли должны совпадать")
    .required("Подтвердите пароль"),
});

export default function App() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    console.log("Данные формы:", data);
    alert("Форма отправлена!");
  };

  const styles = {
    form: {
      maxWidth: "350px",
      margin: "20px auto",
      padding: "20px",
      border: "1px solid #ccc",
      borderRadius: "10px"
    },
    field: { marginBottom: "15px" },
    error: { color: "red", fontSize: "14px" },
    btn: {
      padding: "10px",
      width: "100%",
      marginTop: "10px",
      cursor: "pointer"
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>
      <h2>Регистрация</h2>

      <div style={styles.field}>
        <label>Имя:</label>
        <input {...register("name")} />
        <p style={styles.error}>{errors.name?.message}</p>
      </div>

      <div style={styles.field}>
        <label>Email:</label>
        <input {...register("email")} />
        <p style={styles.error}>{errors.email?.message}</p>
      </div>

      <div style={styles.field}>
        <label>Пароль:</label>
        <input type="password" {...register("password")} />
        <p style={styles.error}>{errors.password?.message}</p>
      </div>

      <div style={styles.field}>
        <label>Подтвердите пароль:</label>
        <input type="password" {...register("confirmPassword")} />
        <p style={styles.error}>{errors.confirmPassword?.message}</p>
      </div>

      <button type="submit" style={styles.btn}>Зарегистрироваться</button>
    </form>
  );
}
