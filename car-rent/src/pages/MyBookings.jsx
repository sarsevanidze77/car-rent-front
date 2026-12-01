
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./MyBookings.css";

const API = "http://localhost:3000";

const translations = {
  ka: {
    title: "ჩემი ჯავშნები",
    subtitle: "მართე და აკონტროლე შენი მანქანის ჯავშნები",
    loading: "ჯავშნები იტვირთება...",
    login: "ჯავშნების სანახავად გთხოვთ გაიაროთ ავტორიზაცია.",
    noBookings: "ჯავშნები ჯერ არ გაქვს",
    noBookingsText: "შენი მანქანის ჯავშნები აქ გამოჩნდება.",
    explore: "მანქანების ნახვა",
    fullName: "სრული სახელი",
    email: "ელფოსტა",
    phone: "ტელეფონი",
    pickupDate: "აყვანის თარიღი",
    returnDate: "დაბრუნების თარიღი",
    location: "აყვანის ადგილი",
    message: "შეტყობინება",
    bookingId: "ჯავშნის ID",
    pending: "მოლოდინში",
    approved: "დადასტურებულია",
    rejected: "უარყოფილია",
    cancelled: "გაუქმებულია",
    failed: "ჯავშნების ჩატვირთვა ვერ მოხერხდა",
    invalidResponse: "სერვერმა JSON-ის ნაცვლად HTML დააბრუნა.",
  },
  en: {
    title: "My Bookings",
    subtitle: "Manage and track your car reservations",
    loading: "Loading bookings...",
    login: "Please login to see your bookings.",
    noBookings: "No bookings yet",
    noBookingsText: "Your car reservations will appear here.",
    explore: "Explore Cars",
    fullName: "Full name",
    email: "Email",
    phone: "Phone",
    pickupDate: "Pickup date",
    returnDate: "Return date",
    location: "Pickup location",
    message: "Message",
    bookingId: "Booking ID",
    pending: "Pending",
    approved: "Approved",
    rejected: "Rejected",
    cancelled: "Cancelled",
    failed: "Failed to load bookings",
    invalidResponse: "Backend returned HTML instead of JSON.",
  },
  ru: {
    title: "Мои бронирования",
    subtitle: "Управляйте своими бронированиями автомобилей",
    loading: "Загрузка бронирований...",
    login: "Войдите, чтобы увидеть свои бронирования.",
    noBookings: "Бронирований пока нет",
    noBookingsText: "Ваши бронирования автомобилей появятся здесь.",
    explore: "Посмотреть автомобили",
    fullName: "Полное имя",
    email: "Электронная почта",
    phone: "Телефон",
    pickupDate: "Дата получения",
    returnDate: "Дата возврата",
    location: "Место получения",
    message: "Сообщение",
    bookingId: "ID бронирования",
    pending: "Ожидает",
    approved: "Подтверждено",
    rejected: "Отклонено",
    cancelled: "Отменено",
    failed: "Не удалось загрузить бронирования",
    invalidResponse: "Сервер вернул HTML вместо JSON.",
  },
};

function MyBookings() {
  const { language } = useLanguage();
  const t = (key) => translations[language]?.[key] || translations.en[key] || key;

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = (localStorage.getItem("user") || "")
    .trim()
    .toLowerCase();

  useEffect(() => {
    const loadBookings = async () => {
      if (!user) {
        setError(t("login"));
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API}/bookings/${encodeURIComponent(user)}`
        );

        const text = await response.text();
        let data;

        try {
          data = JSON.parse(text);
        } catch {
          throw new Error(t("invalidResponse"));
        }

        if (!response.ok) {
          throw new Error(data.message || t("failed"));
        }

        const list = Array.isArray(data)
          ? data
          : Array.isArray(data.bookings)
            ? data.bookings
            : [];

        const myBookings = list.filter(
          (booking) =>
            (booking.userEmail || "").trim().toLowerCase() === user
        );

        setBookings(myBookings);
      } catch (err) {
        console.error("My bookings error:", err);
        setError(err.message || t("failed"));
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, [user, language]);

  const getStatus = (status) => {
    const normalized = (status || "Pending").toLowerCase();

    const statuses = {
      pending: "pending",
      approved: "approved",
      rejected: "rejected",
      cancelled: "cancelled",
    };

    const key = statuses[normalized];

    if (!key) return status || "Pending";

    return t(key);
  };

  if (loading) {
    return <div className="bookings-page">{t("loading")}</div>;
  }

  if (error) {
    return <div className="bookings-page">{error}</div>;
  }

  return (
    <div className="bookings-page">
      <div className="bookings-header">
        <h1>{t("title")}</h1>
        <p>{t("subtitle")}</p>
      </div>

      {bookings.length === 0 ? (
        <div className="empty-bookings">
          <h2>{t("noBookings")}</h2>
          <p>{t("noBookingsText")}</p>
          <Link to="/">{t("explore")}</Link>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <div className="booking-card" key={booking._id}>
              <div className="booking-top">
                <h2>{booking.carName}</h2>

                <span
                  className={`booking-status ${(booking.status || "Pending").toLowerCase()}`}
                >
                  {getStatus(booking.status)}
                </span>
              </div>

              <div className="booking-details">
                <p>
                  <strong>{t("fullName")}:</strong> {booking.fullName}
                </p>
                <p>
                  <strong>{t("email")}:</strong> {booking.userEmail}
                </p>
                <p>
                  <strong>{t("phone")}:</strong> {booking.phone}
                </p>
                <p>
                  <strong>{t("pickupDate")}:</strong> {booking.pickupDate}
                </p>
                <p>
                  <strong>{t("returnDate")}:</strong> {booking.returnDate}
                </p>
                <p>
                  <strong>{t("location")}:</strong> {booking.pickupLocation}
                </p>

                {booking.message && (
                  <p>
                    <strong>{t("message")}:</strong> {booking.message}
                  </p>
                )}
              </div>

              <div className="booking-footer">
                {t("bookingId")}: {booking._id}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;
