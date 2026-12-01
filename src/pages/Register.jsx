
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

function Register() {
  const { language } = useLanguage();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const translations = {
    ka: {
      title: "შექმენი ანგარიში",
      subtitle: "დარეგისტრირდი და დაიწყე Car Rent-ის გამოყენება",
      name: "სრული სახელი",
      email: "ელფოსტა",
      password: "პაროლი",
      confirmPassword: "გაიმეორე პაროლი",
      signup: "რეგისტრაცია",
      loading: "იქმნება ანგარიში...",
      fill: "გთხოვ, ყველა ველი შეავსე",
      mismatch: "პაროლები ერთმანეთს არ ემთხვევა",
      shortPassword: "პაროლი მინიმუმ 6 სიმბოლოს უნდა შეიცავდეს",
      failed: "რეგისტრაცია ვერ მოხერხდა",
      success: "რეგისტრაცია წარმატებულია!",
      connection: "Backend-თან დაკავშირება ვერ მოხერხდა",
      missing: "სერვერმა მომხმარებლის მონაცემები ვერ დააბრუნა",
    },
    en: {
      title: "Create Account",
      subtitle: "Sign up to start using Car Rent",
      name: "Full Name",
      email: "Email",
      password: "Password",
      confirmPassword: "Confirm Password",
      signup: "Sign Up",
      loading: "Creating Account...",
      fill: "Please fill in all fields",
      mismatch: "Passwords do not match",
      shortPassword: "Password must contain at least 6 characters",
      failed: "Registration failed",
      success: "Registration successful!",
      connection: "Could not connect to Backend",
      missing: "Server did not return user data",
    },
    ru: {
      title: "Создать аккаунт",
      subtitle: "Зарегистрируйтесь, чтобы пользоваться Car Rent",
      name: "Полное имя",
      email: "Электронная почта",
      password: "Пароль",
      confirmPassword: "Повторите пароль",
      signup: "Зарегистрироваться",
      loading: "Создание аккаунта...",
      fill: "Пожалуйста, заполните все поля",
      mismatch: "Пароли не совпадают",
      shortPassword: "Пароль должен содержать минимум 6 символов",
      failed: "Не удалось зарегистрироваться",
      success: "Регистрация прошла успешно!",
      connection: "Не удалось подключиться к Backend",
      missing: "Сервер не вернул данные пользователя",
    },
  };

  const t = translations[language] || translations.ka;

  const registerUser = async () => {
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      alert(t.fill);
      return;
    }

    if (password !== confirmPassword) {
      alert(t.mismatch);
      return;
    }

    if (password.length < 6) {
      alert(t.shortPassword);
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || t.failed);
        return;
      }

      if (!data.user || !data.user.email) {
        alert(t.missing);
        return;
      }

      // ძველი მომხმარებლის მონაცემების გასუფთავება
      localStorage.removeItem("user");
      localStorage.removeItem("role");
      localStorage.removeItem("avatar");
      localStorage.removeItem("token");

      // ახალი მომხმარებლის მონაცემების შენახვა
      localStorage.setItem("user", data.user.email);
      localStorage.setItem("role", data.user.role || "user");

      if (data.user.avatar) {
        localStorage.setItem("avatar", data.user.avatar);
      }

      // ავტომატური შესვლა
      alert(t.success);
      window.location.href = "/";
    } catch (error) {
      console.error("REGISTER ERROR:", error);
      alert(t.connection);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>{t.title}</h2>

        <p style={styles.subtitle}>{t.subtitle}</p>

        <input
          style={styles.input}
          type="text"
          placeholder={t.name}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={styles.input}
          type="email"
          placeholder={t.email}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder={t.password}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder={t.confirmPassword}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !loading) registerUser();
          }}
        />

        <button
          style={{
            ...styles.button,
            opacity: loading ? 0.6 : 1,
          }}
          onClick={registerUser}
          disabled={loading}
        >
          {loading ? t.loading : t.signup}
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a",
    fontFamily: "Arial",
    padding: "20px",
    boxSizing: "border-box",
  },

  card: {
    width: "340px",
    maxWidth: "100%",
    padding: "30px",
    borderRadius: "16px",
    background: "#111827",
    boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
    textAlign: "center",
  },

  title: {
    color: "white",
    marginBottom: "6px",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: "13px",
    marginBottom: "20px",
  },

  input: {
    width: "100%",
    padding: "12px",
    margin: "8px 0",
    borderRadius: "10px",
    border: "1px solid #334155",
    background: "#0b1220",
    color: "white",
    outline: "none",
    boxSizing: "border-box",
  },

  button: {
    width: "100%",
    padding: "12px",
    marginTop: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#3b82f6",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Register;
