
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./Navbar.css";

const API = "http://localhost:3000";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const { language, changeLanguage, t } = useLanguage();

  const user = localStorage.getItem("user");
  const avatar = localStorage.getItem("avatar");
  const role = localStorage.getItem("role");

  const getAvatar = () => {
    if (!avatar || avatar === "/images/default-avatar.png") {
      return "https://ui-avatars.com/api/?name=User&background=e5e7eb&color=374151";
    }

    return avatar.startsWith("http")
      ? avatar
      : `${API}${avatar.startsWith("/") ? "" : "/"}${avatar}`;
  };

  const isActive = (path) => location.pathname === path;

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("avatar");
    localStorage.removeItem("role");
    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">
        🚗 Car Rent
      </Link>

      <nav className="navbar-links">
        <Link
          to="/"
          className={isActive("/") ? "active-link" : ""}
        >
          {t("home")}
        </Link>

        {user ? (
          <>
            {role === "admin" ? (
              <Link
                to="/admin"
                className={`admin-link ${
                  isActive("/admin") ? "active-link" : ""
                }`}
              >
                {t("admin")}
              </Link>
            ) : (
              <>
                <Link
                  to="/my-bookings"
                  className={isActive("/my-bookings") ? "active-link" : ""}
                >
                  {t("myBookings")}
                </Link>

                <Link
                  to="/add-car"
                  className={isActive("/add-car") ? "active-link" : ""}
                >
                  {t("addCar")}
                </Link>
              </>
            )}

            <Link
              to="/profile"
              className={`profile-link ${
                isActive("/profile") ? "active-link" : ""
              }`}
            >
              <img
                src={getAvatar()}
                alt="Profile"
                className="navbar-avatar"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://ui-avatars.com/api/?name=User&background=e5e7eb&color=374151";
                }}
              />

              {t("profile")}
            </Link>

            <button className="logout-btn" onClick={logout}>
              {t("logout")}
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className={isActive("/login") ? "active-link" : ""}
            >
              {t("login")}
            </Link>

            <Link
              to="/register"
              className={isActive("/register") ? "active-link" : ""}
            >
              {t("register")}
            </Link>
          </>
        )}

        <div className="language-selector">
          <span>🌐</span>

          <select
            value={language}
            onChange={(e) => changeLanguage(e.target.value)}
            aria-label={t("language")}
          >
            <option value="ka">🇬🇪 ქართული</option>
            <option value="en">🇬🇧 English</option>
            <option value="ru">🇷🇺 Русский</option>
          </select>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
