
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import "./Profile.css";

const API = "http://localhost:3000";

function Profile() {
  const { language } = useLanguage();

  const user = localStorage.getItem("user") || "User";

  const [avatar, setAvatar] = useState(
    localStorage.getItem("avatar") || ""
  );

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const translations = {
    ka: {
      title: "ჩემი პროფილი",
      email: "ელფოსტის მისამართი",
      changePhoto: "პროფილის ფოტოს შეცვლა",
      uploading: "იტვირთება...",
      invalid: "აირჩიე სურათის ფაილი.",
      uploadError: "ფოტოს ატვირთვა ვერ მოხერხდა",
      uploadSuccess: "ფოტო წარმატებით განახლდა!",
      connection: "სერვერთან დაკავშირება ვერ მოხერხდა",
    },
    en: {
      title: "My Profile",
      email: "Email Address",
      changePhoto: "Change Profile Photo",
      uploading: "Uploading...",
      invalid: "Please select an image file.",
      uploadError: "Could not upload photo",
      uploadSuccess: "Photo successfully updated!",
      connection: "Could not connect to the server",
    },
    ru: {
      title: "Мой профиль",
      email: "Адрес электронной почты",
      changePhoto: "Изменить фото профиля",
      uploading: "Загрузка...",
      invalid: "Выберите файл изображения.",
      uploadError: "Не удалось загрузить фото",
      uploadSuccess: "Фото успешно обновлено!",
      connection: "Не удалось подключиться к серверу",
    },
  };

  const t = translations[language] || translations.ka;

  const getAvatar = () => {
    if (!avatar || avatar === "/images/default-avatar.png") {
      return `https://ui-avatars.com/api/?name=${encodeURIComponent(
        user
      )}&background=e5e7eb&color=374151&size=200`;
    }

    return avatar.startsWith("http")
      ? avatar
      : `${API}${avatar.startsWith("/") ? "" : "/"}${avatar}`;
  };

  const uploadImage = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setSuccess(false);
      setMessage(t.invalid);
      e.target.value = "";
      return;
    }

    const formData = new FormData();
    formData.append("avatar", file);
    formData.append("email", user);

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(`${API}/upload-avatar`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.avatar) {
        throw new Error(data.message || t.uploadError);
      }

      setAvatar(data.avatar);
      localStorage.setItem("avatar", data.avatar);

      setSuccess(true);
      setMessage(t.uploadSuccess);

      window.dispatchEvent(new Event("avatarUpdated"));
    } catch (error) {
      console.error("AVATAR UPLOAD ERROR:", error);
      setSuccess(false);
      setMessage(error.message || t.connection);
    } finally {
      setLoading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-card">
          <h1>{t.title}</h1>

          <img
            src={getAvatar()}
            alt="Profile"
            className="profile-avatar"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src =
                "https://ui-avatars.com/api/?name=User&background=e5e7eb&color=374151&size=200";
            }}
          />

          <h2>{user}</h2>

          <div className="profile-info">
            <p className="profile-label">{t.email}</p>
            <p className="profile-email">{user}</p>
          </div>

          <label
            className="upload-label"
            style={{
              opacity: loading ? 0.6 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? t.uploading : t.changePhoto}

            <input
              type="file"
              accept="image/*"
              onChange={uploadImage}
              disabled={loading}
              hidden
            />
          </label>

          {message && (
            <p
              className="profile-message"
              style={{
                color: success ? "#16a34a" : "#ef4444",
              }}
            >
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
