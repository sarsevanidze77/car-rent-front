
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const LanguageContext = createContext(null);

const translations = {
  ka: {
    home: "მთავარი",
    myBookings: "ჩემი ჯავშნები",
    addCar: "მანქანის დამატება",
    admin: "ადმინ პანელი",
    profile: "პროფილი",
    logout: "გასვლა",
    login: "შესვლა",
    register: "რეგისტრაცია",
    language: "ენა",
  },

  en: {
    home: "Home",
    myBookings: "My Bookings",
    addCar: "Add Car",
    admin: "Admin Panel",
    profile: "Profile",
    logout: "Logout",
    login: "Login",
    register: "Register",
    language: "Language",
  },

  ru: {
    home: "Главная",
    myBookings: "Мои бронирования",
    addCar: "Добавить автомобиль",
    admin: "Панель администратора",
    profile: "Профиль",
    logout: "Выйти",
    login: "Войти",
    register: "Регистрация",
    language: "Язык",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem("language");

    return translations[savedLanguage] ? savedLanguage : "ka";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (newLanguage) => {
    if (!translations[newLanguage]) return;

    setLanguage(newLanguage);
  };

  const t = (key) => {
    return translations[language]?.[key] ?? translations.ka[key] ?? key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        changeLanguage,
        t,
        translations,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage უნდა გამოიყენო LanguageProvider-ის შიგნით."
    );
  }

  return context;
}
