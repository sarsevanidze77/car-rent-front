
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

function Login() {
  const { language } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const translations = {
    ka: {
      title: "კეთილი იყოს შენი დაბრუნება!",
      subtitle: "შედით თქვენს Car Rent ანგარიშში",
      email: "ელფოსტა",
      password: "პაროლი",
      login: "შესვლა",
      loading: "შესვლა...",
      fill: "შეავსე ყველა ველი",
      failed: "შესვლა ვერ მოხერხდა",
      missing: "სერვერმა ავტორიზაციის მონაცემები ვერ დააბრუნა",
      adminSuccess: "ადმინად შეხვედით!",
      success: "წარმატებით შეხვედით!",
      connection: "Backend-თან დაკავშირება ვერ მოხერხდა",
    },
    en: {
      title: "Welcome Back!",
      subtitle: "Login to your Car Rent account",
      email: "Email",
      password: "Password",
      login: "Login",
      loading: "Logging in...",
      fill: "Please fill in all fields",
      failed: "Login failed",
      missing: "Server did not return authentication data",
      adminSuccess: "Logged in as Admin!",
      success: "Successfully logged in!",
      connection: "Could not connect to Backend",
    },
    ru: {
      title: "С возвращением!",
      subtitle: "Войдите в свой аккаунт Car Rent",
      email: "Электронная почта",
      password: "Пароль",
      login: "Войти",
      loading: "Выполняется вход...",
      fill: "Заполните все поля",
      failed: "Не удалось войти",
      missing: "Сервер не вернул данные авторизации",
      adminSuccess: "Вы вошли как администратор!",
      success: "Вы успешно вошли!",
      connection: "Не удалось подключиться к Backend",
    },
  };

  const t = translations[language] || translations.ka;

  const loginUser = async () => {
    if (!email.trim() || !password) {
      alert(t.fill);
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || t.failed);
        return;
      }

      if (!data.token || !data.user) {
        alert(t.missing);
        return;
      }

      const role = String(data.user.role || "user").toLowerCase();

      localStorage.removeItem("user");
      localStorage.removeItem("role");
      localStorage.removeItem("avatar");
      localStorage.removeItem("token");

      localStorage.setItem("user", data.user.email);
      localStorage.setItem("role", role);
      localStorage.setItem("token", data.token);

      if (data.user.avatar) {
        localStorage.setItem("avatar", data.user.avatar);
      }

      alert(role === "admin" ? t.adminSuccess : t.success);

      window.location.href = role === "admin" ? "/admin" : "/";
    } catch (error) {
      console.error("LOGIN ERROR:", error);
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
          onKeyDown={(e) => {
            if (e.key === "Enter" && !loading) loginUser();
          }}
        />

        <button
          style={{
            ...styles.button,
            opacity: loading ? 0.6 : 1,
          }}
          onClick={loginUser}
          disabled={loading}
        >
          {loading ? t.loading : t.login}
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

export default Login;
