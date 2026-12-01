
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./Admin.css";

const API = "http://localhost:3000";

const translations = {
  ka: {
    loading: "Admin Panel იტვირთება...",
    dashboard: "ადმინ პანელი",
    subtitle: "მართე მანქანები, ჯავშნები და მომხმარებლები",
    refresh: "↻ განახლება",
    cars: "მანქანები",
    bookings: "ჯავშნები",
    users: "მომხმარებლები",
    pending: "მოლოდინში",
    bookingCar: "მანქანა",
    customer: "მომხმარებელი",
    phone: "ტელეფონი",
    pickup: "აღების თარიღი",
    return: "დაბრუნების თარიღი",
    payment: "გადახდა",
    status: "სტატუსი",
    action: "მოქმედება",
    noBookings: "ჯავშნები ჯერ არ არის.",
    noCars: "მანქანები არ მოიძებნა.",
    noUsers: "მომხმარებლები არ მოიძებნა.",
    noPayment: "ინფორმაცია არ არის",
    approve: "დადასტურება",
    reject: "უარყოფა",
    complete: "დასრულება",
    price: "ფასი",
    year: "წელი",
    fuel: "საწვავი",
    gear: "გადაცემათა კოლოფი",
    edit: "რედაქტირება",
    delete: "წაშლა",
    email: "ელფოსტა",
    role: "როლი",
    registered: "რეგისტრაციის თარიღი",
    protected: "დაცულია",
    deleting: "იშლება...",
    pendingStatus: "მოლოდინში",
    approved: "დადასტურებულია",
    rejected: "უარყოფილია",
    completed: "დასრულებულია",
    unknownCar: "უცნობი მანქანა",
    loadError: "მონაცემების ჩატვირთვა ვერ მოხერხდა.",
    tokenMissing: "ავტორიზაციის Token ვერ მოიძებნა. თავიდან შედი ანგარიშში.",
    authError: "ავტორიზაცია ვერ მოხერხდა. გამოდი ანგარიშიდან და თავიდან შედი.",
    carsError: "მანქანების მიღება ვერ მოხერხდა.",
    bookingsError: "ჯავშნების მიღება ვერ მოხერხდა.",
    usersError: "მომხმარებლების მიღება ვერ მოხერხდა.",
    serverError: "სერვერთან დაკავშირება ვერ მოხერხდა.",
    jsonError: "სერვერმა JSON-ის ნაცვლად სხვა პასუხი დააბრუნა.",
    statusError: "სტატუსის შეცვლა ვერ მოხერხდა.",
    deleteCarConfirm: "ნამდვილად გსურს ამ მანქანის წაშლა?",
    carDeleted: "მანქანა წარმატებით წაიშალა.",
    carDeleteError: "მანქანის წაშლა ვერ მოხერხდა.",
    newCarName: "შეიყვანე მანქანის ახალი სახელი:",
    newPrice: "შეიყვანე ახალი დღიური ფასი:",
    invalidPrice: "შეიყვანე სწორი ფასი.",
    carUpdated: "მანქანა წარმატებით განახლდა.",
    carUpdateError: "მანქანის შეცვლა ვერ მოხერხდა.",
    adminDeleteError: "Admin ანგარიშის წაშლა შეუძლებელია.",
    ownDeleteError: "საკუთარი ანგარიშის წაშლა შეუძლებელია.",
    deleteUserConfirm: "ნამდვილად გსურს მომხმარებლის წაშლა?",
    userDeleted: "მომხმარებელი წარმატებით წაიშალა.",
    userDeleteError: "მომხმარებლის წაშლა ვერ მოხერხდა.",
    updateStatus: "სტატუსის შეცვლა",
  },
  en: {
    loading: "Loading Admin Panel...",
    dashboard: "Admin Dashboard",
    subtitle: "Manage cars, bookings and users",
    refresh: "↻ Refresh",
    cars: "Cars",
    bookings: "Bookings",
    users: "Users",
    pending: "Pending",
    bookingCar: "Car",
    customer: "Customer",
    phone: "Phone",
    pickup: "Pickup Date",
    return: "Return Date",
    payment: "Payment",
    status: "Status",
    action: "Action",
    noBookings: "No bookings yet.",
    noCars: "No cars found.",
    noUsers: "No users found.",
    noPayment: "No information",
    approve: "Approve",
    reject: "Reject",
    complete: "Complete",
    price: "Price",
    year: "Year",
    fuel: "Fuel",
    gear: "Transmission",
    edit: "Edit",
    delete: "Delete",
    email: "Email",
    role: "Role",
    registered: "Registration Date",
    protected: "Protected",
    deleting: "Deleting...",
    pendingStatus: "Pending",
    approved: "Approved",
    rejected: "Rejected",
    completed: "Completed",
    unknownCar: "Unknown car",
    loadError: "Failed to load data.",
    tokenMissing: "Authorization token not found. Please log in again.",
    authError: "Authorization failed. Log out and log in again.",
    carsError: "Failed to load cars.",
    bookingsError: "Failed to load bookings.",
    usersError: "Failed to load users.",
    serverError: "Could not connect to server.",
    jsonError: "Server returned a non-JSON response.",
    statusError: "Failed to update status.",
    deleteCarConfirm: "Are you sure you want to delete this car?",
    carDeleted: "Car deleted successfully.",
    carDeleteError: "Failed to delete car.",
    newCarName: "Enter the new car name:",
    newPrice: "Enter the new daily price:",
    invalidPrice: "Enter a valid price.",
    carUpdated: "Car updated successfully.",
    carUpdateError: "Failed to update car.",
    adminDeleteError: "Admin accounts cannot be deleted.",
    ownDeleteError: "You cannot delete your own account.",
    deleteUserConfirm: "Are you sure you want to delete this user?",
    userDeleted: "User deleted successfully.",
    userDeleteError: "Failed to delete user.",
    updateStatus: "Update status",
  },
  ru: {
    loading: "Загрузка панели администратора...",
    dashboard: "Панель администратора",
    subtitle: "Управление автомобилями, бронированиями и пользователями",
    refresh: "↻ Обновить",
    cars: "Автомобили",
    bookings: "Бронирования",
    users: "Пользователи",
    pending: "Ожидают",
    bookingCar: "Автомобиль",
    customer: "Клиент",
    phone: "Телефон",
    pickup: "Дата получения",
    return: "Дата возврата",
    payment: "Оплата",
    status: "Статус",
    action: "Действие",
    noBookings: "Бронирований пока нет.",
    noCars: "Автомобили не найдены.",
    noUsers: "Пользователи не найдены.",
    noPayment: "Нет информации",
    approve: "Подтвердить",
    reject: "Отклонить",
    complete: "Завершить",
    price: "Цена",
    year: "Год",
    fuel: "Топливо",
    gear: "Коробка передач",
    edit: "Изменить",
    delete: "Удалить",
    email: "Эл. почта",
    role: "Роль",
    registered: "Дата регистрации",
    protected: "Защищено",
    deleting: "Удаление...",
    pendingStatus: "Ожидает",
    approved: "Подтверждено",
    rejected: "Отклонено",
    completed: "Завершено",
    unknownCar: "Неизвестный автомобиль",
    loadError: "Не удалось загрузить данные.",
    tokenMissing: "Токен авторизации не найден. Войдите снова.",
    authError: "Ошибка авторизации. Выйдите и войдите снова.",
    carsError: "Не удалось загрузить автомобили.",
    bookingsError: "Не удалось загрузить бронирования.",
    usersError: "Не удалось загрузить пользователей.",
    serverError: "Не удалось подключиться к серверу.",
    jsonError: "Сервер вернул ответ не в формате JSON.",
    statusError: "Не удалось изменить статус.",
    deleteCarConfirm: "Вы действительно хотите удалить этот автомобиль?",
    carDeleted: "Автомобиль успешно удалён.",
    carDeleteError: "Не удалось удалить автомобиль.",
    newCarName: "Введите новое название автомобиля:",
    newPrice: "Введите новую цену за день:",
    invalidPrice: "Введите правильную цену.",
    carUpdated: "Автомобиль успешно обновлён.",
    carUpdateError: "Не удалось изменить автомобиль.",
    adminDeleteError: "Нельзя удалить аккаунт администратора.",
    ownDeleteError: "Нельзя удалить собственный аккаунт.",
    deleteUserConfirm: "Вы действительно хотите удалить пользователя?",
    userDeleted: "Пользователь успешно удалён.",
    userDeleteError: "Не удалось удалить пользователя.",
    updateStatus: "Изменить статус",
  },
};

function Admin() {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const t = (key) =>
    translations[language]?.[key] || translations.en[key] || key;

  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const [deletingUserId, setDeletingUserId] = useState("");

  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");
  const currentEmail = (localStorage.getItem("user") || "").toLowerCase();

  const readResponse = async (response) => {
    const text = await response.text();

    try {
      return text ? JSON.parse(text) : {};
    } catch {
      throw new Error(
        `${t("jsonError")} Status: ${response.status}`
      );
    }
  };

  const getArray = (data, key) => {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.[key])) return data[key];
    return [];
  };

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      if (!token) {
        throw new Error(t("tokenMissing"));
      }

      const [carsRes, bookingsRes, usersRes] = await Promise.all([
        fetch(`${API}/cars`, { cache: "no-store" }),
        fetch(`${API}/bookings`, { cache: "no-store" }),
        fetch(`${API}/users`, {
          cache: "no-store",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
      ]);

      const [carsData, bookingsData, usersData] = await Promise.all([
        readResponse(carsRes),
        readResponse(bookingsRes),
        readResponse(usersRes),
      ]);

      if (!carsRes.ok) {
        throw new Error(carsData.message || t("carsError"));
      }

      if (!bookingsRes.ok) {
        throw new Error(bookingsData.message || t("bookingsError"));
      }

      if (!usersRes.ok) {
        if (usersRes.status === 401 || usersRes.status === 403) {
          throw new Error(t("authError"));
        }

        throw new Error(usersData.message || t("usersError"));
      }

      setCars(getArray(carsData, "cars"));
      setBookings(getArray(bookingsData, "bookings"));
      setUsers(getArray(usersData, "users"));
    } catch (err) {
      console.error("ADMIN LOADING ERROR:", err);
      setError(err.message || t("serverError"));
    } finally {
      setLoading(false);
    }
  }, [token, language]);

  useEffect(() => {
    if (role !== "admin") {
      navigate("/login");
      return;
    }

    loadData();
  }, [role, navigate, loadData]);

  const changeStatus = async (id, status) => {
    try {
      setUpdatingId(id);

      const response = await fetch(`${API}/bookings/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const data = await readResponse(response);

      if (!response.ok || data.success === false) {
        throw new Error(data.message || t("statusError"));
      }

      setBookings((previous) =>
        previous.map((booking) =>
          booking._id === id ? { ...booking, status } : booking
        )
      );
    } catch (err) {
      console.error("STATUS UPDATE ERROR:", err);
      alert(err.message || t("statusError"));
    } finally {
      setUpdatingId("");
    }
  };

  const deleteCar = async (id) => {
    if (!window.confirm(t("deleteCarConfirm"))) return;

    try {
      const response = await fetch(`${API}/cars/${id}`, {
        method: "DELETE",
      });

      const data = await readResponse(response);

      if (!response.ok || data.success === false) {
        throw new Error(data.message || t("carDeleteError"));
      }

      setCars((previous) => previous.filter((car) => car._id !== id));
      alert(t("carDeleted"));
    } catch (err) {
      console.error("DELETE CAR ERROR:", err);
      alert(err.message || t("carDeleteError"));
    }
  };

  const editCar = async (car) => {
    const currentName =
      car.name || `${car.brand || ""} ${car.model || ""}`.trim();

    const newName = window.prompt(t("newCarName"), currentName);

    if (newName === null || !newName.trim()) return;

    const newPrice = window.prompt(
      t("newPrice"),
      car.pricePerDay || car.price || ""
    );

    if (newPrice === null || !newPrice.trim()) return;

    const price = Number(newPrice);

    if (!Number.isFinite(price) || price <= 0) {
      alert(t("invalidPrice"));
      return;
    }

    try {
      const response = await fetch(`${API}/cars/${car._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...car,
          name: newName.trim(),
          pricePerDay: price,
        }),
      });

      const data = await readResponse(response);

      if (!response.ok || data.success === false) {
        throw new Error(data.message || t("carUpdateError"));
      }

      setCars((previous) =>
        previous.map((item) =>
          item._id === car._id
            ? {
                ...item,
                name: newName.trim(),
                pricePerDay: price,
              }
            : item
        )
      );

      alert(t("carUpdated"));
    } catch (err) {
      console.error("EDIT CAR ERROR:", err);
      alert(err.message || t("carUpdateError"));
    }
  };

  const deleteUser = async (user) => {
    if (!user?._id) return;

    const userRole = String(user.role || "user").toLowerCase();

    if (userRole === "admin") {
      alert(t("adminDeleteError"));
      return;
    }

    if (String(user.email || "").toLowerCase() === currentEmail) {
      alert(t("ownDeleteError"));
      return;
    }

    const confirmed = window.confirm(
      `${t("deleteUserConfirm")}\n\n${user.email}`
    );

    if (!confirmed) return;

    try {
      setDeletingUserId(user._id);

      const response = await fetch(`${API}/users/${user._id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await readResponse(response);

      if (!response.ok || data.success === false) {
        throw new Error(data.message || t("userDeleteError"));
      }

      setUsers((previous) =>
        previous.filter((item) => item._id !== user._id)
      );

      alert(t("userDeleted"));
    } catch (err) {
      console.error("DELETE USER ERROR:", err);
      alert(err.message || t("userDeleteError"));
    } finally {
      setDeletingUserId("");
    }
  };

  const getCarName = (car) => {
    if (!car) return t("unknownCar");

    return (
      car.name ||
      `${car.brand || ""} ${car.model || ""}`.trim() ||
      t("unknownCar")
    );
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Approved":
        return "approved";
      case "Rejected":
        return "rejected";
      case "Completed":
        return "completed";
      default:
        return "pending";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "Approved":
        return t("approved");
      case "Rejected":
        return t("rejected");
      case "Completed":
        return t("completed");
      default:
        return t("pendingStatus");
    }
  };

  if (role !== "admin") return null;

  if (loading) {
    return (
      <div className="admin-container">
        <h2>{t("loading")}</h2>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <div>
          <h1>{t("dashboard")}</h1>
          <p>{t("subtitle")}</p>
        </div>

        <button
          type="button"
          className="refresh-btn"
          onClick={loadData}
        >
          {t("refresh")}
        </button>
      </div>

      {error && <div className="admin-error">{error}</div>}

      <div className="admin-stats">
        <div className="stat-card">
          <h3>{t("cars")}</h3>
          <h2>{cars.length}</h2>
        </div>

        <div className="stat-card">
          <h3>{t("bookings")}</h3>
          <h2>{bookings.length}</h2>
        </div>

        <div className="stat-card">
          <h3>{t("users")}</h3>
          <h2>{users.length}</h2>
        </div>

        <div className="stat-card">
          <h3>{t("pending")}</h3>
          <h2>
            {bookings.filter(
              (booking) => booking.status === "Pending"
            ).length}
          </h2>
        </div>
      </div>

      <section className="admin-section">
        <h2>{t("bookings")}</h2>

        <div className="table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>{t("bookingCar")}</th>
                <th>{t("customer")}</th>
                <th>{t("phone")}</th>
                <th>{t("pickup")}</th>
                <th>{t("return")}</th>
                <th>{t("payment")}</th>
                <th>{t("status")}</th>
                <th>{t("action")}</th>
              </tr>
            </thead>

            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan="8">{t("noBookings")}</td>
                </tr>
              ) : (
                bookings.map((booking) => (
                  <tr key={booking._id}>
                    <td>
                      <strong>{booking.carName}</strong>
                    </td>

                    <td>
                      <div>{booking.fullName}</div>
                      <small>{booking.userEmail}</small>
                    </td>

                    <td>{booking.phone}</td>
                    <td>{booking.pickupDate}</td>
                    <td>{booking.returnDate}</td>

                    <td>
                      {booking.payment ? (
                        <div>
                          <div>{booking.payment.cardHolder}</div>
                          <small>**** {booking.payment.last4}</small>
                          <small>{booking.payment.expiry}</small>
                        </div>
                      ) : (
                        <span>{t("noPayment")}</span>
                      )}
                    </td>

                    <td>
                      <span
                        className={`booking-badge ${getStatusClass(
                          booking.status
                        )}`}
                      >
                        {getStatusText(booking.status)}
                      </span>
                    </td>

                    <td>
                      <div className="booking-actions">
                        <button
                          type="button"
                          className="approve-btn"
                          disabled={updatingId === booking._id}
                          onClick={() =>
                            changeStatus(booking._id, "Approved")
                          }
                        >
                          {t("approve")}
                        </button>

                        <button
                          type="button"
                          className="reject-btn"
                          disabled={updatingId === booking._id}
                          onClick={() =>
                            changeStatus(booking._id, "Rejected")
                          }
                        >
                          {t("reject")}
                        </button>

                        <button
                          type="button"
                          className="complete-btn"
                          disabled={updatingId === booking._id}
                          onClick={() =>
                            changeStatus(booking._id, "Completed")
                          }
                        >
                          {t("complete")}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="admin-section">
        <h2>{t("cars")}</h2>

        <div className="admin-cars-grid">
          {cars.length === 0 ? (
            <p>{t("noCars")}</p>
          ) : (
            cars.map((car) => (
              <div className="admin-car-card" key={car._id}>
                <div className="admin-car-info">
                  <h3>{getCarName(car)}</h3>

                  <p>
                    {t("price")}: $
                    {car.pricePerDay || car.price || 0} / day
                  </p>

                  <p>{t("year")}: {car.year || "—"}</p>
                  <p>{t("fuel")}: {car.fuel || "—"}</p>
                  <p>{t("gear")}: {car.gear || "—"}</p>
                </div>

                <div className="admin-car-actions">
                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => editCar(car)}
                  >
                    {t("edit")}
                  </button>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => deleteCar(car._id)}
                  >
                    {t("delete")}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="admin-section">
        <h2>{t("users")}</h2>

        <div className="table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>{t("email")}</th>
                <th>{t("role")}</th>
                <th>{t("registered")}</th>
                <th>{t("action")}</th>
              </tr>
            </thead>

            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan="4">{t("noUsers")}</td>
                </tr>
              ) : (
                users.map((user) => {
                  const isAdmin =
                    String(user.role || "user").toLowerCase() === "admin";

                  const isCurrentUser =
                    String(user.email || "").toLowerCase() === currentEmail;

                  return (
                    <tr key={user._id}>
                      <td>{user.email}</td>

                      <td>
                        <span
                          className={
                            isAdmin ? "admin-role" : "user-role"
                          }
                        >
                          {user.role || "user"}
                        </span>
                      </td>

                      <td>
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString(
                              language === "ka"
                                ? "ka-GE"
                                : language === "ru"
                                  ? "ru-RU"
                                  : "en-US"
                            )
                          : "—"}
                      </td>

                      <td>
                        {isAdmin || isCurrentUser ? (
                          <span>{t("protected")}</span>
                        ) : (
                          <button
                            type="button"
                            className="delete-btn"
                            disabled={deletingUserId === user._id}
                            onClick={() => deleteUser(user)}
                          >
                            {deletingUserId === user._id
                              ? t("deleting")
                              : t("delete")}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Admin;
