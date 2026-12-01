
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./details.css";

const API_URL = "http://localhost:3000";

const translations = {
  ka: {
    loading: "იტვირთება...",
    notFound: "მანქანა ვერ მოიძებნა",
    loadError: "მანქანების ჩატვირთვა ვერ მოხერხდა",
    sportsTitle: "სპორტული მანქანა საუკეთესო დიზაინით",
    sportsDescription: "უსაფრთხოება და კომფორტი თანამედროვე და ელეგანტურ ავტომობილთან ერთად.",
    imageMissing: "მანქანის ფოტო მიუწვდომელია",
    fuel: "საწვავი",
    gear: "გადაცემათა კოლოფი",
    passengers: "მგზავრები",
    available: "ხელმისაწვდომია",
    rented: "ამჟამად გაქირავებულია",
    rentNow: "ახლავე დაჯავშნა",
    bookTitle: "დაჯავშნე ეს მანქანა 🚗",
    fullName: "სრული სახელი",
    phone: "ტელეფონის ნომერი",
    pickupDate: "აყვანის თარიღი",
    returnDate: "დაბრუნების თარიღი",
    pickupLocation: "აყვანის ადგილი",
    message: "შეტყობინება (არასავალდებულო)",
    demo: "ეს არის სატესტო ჯავშანი. თანხა არ ჩამოგეჭრება.",
    sending: "იგზავნება...",
    confirm: "ჯავშნის დადასტურება",
    cancel: "გაუქმება",
    login: "ჯერ გაიარე ავტორიზაცია",
    missingCar: "მანქანის ინფორმაცია ვერ მოიძებნა",
    fillFields: "გთხოვ, შეავსე ყველა აუცილებელი ველი",
    dateError: "დაბრუნების თარიღი უნდა იყოს აყვანის თარიღის შემდეგ",
    bookingSuccess: "ჯავშანი წარმატებით შეიქმნა!",
    bookingFailed: "ჯავშნის შექმნა ვერ მოხერხდა",
    backendError: "სერვერმა არასწორი პასუხი დააბრუნა.",
    chat: "მხარდაჭერა",
    writeMessage: "დაწერე შეტყობინება...",
    send: "გაგზავნა",
    botWelcome: "გამარჯობა 👋 რით შემიძლია დაგეხმარო?",
    botUnknown: "სამწუხაროდ, ვერ გავიგე. სცადე კითხვა ფასზე, საწვავზე ან დაჯავშნაზე.",
    botPrice: "ამ მანქანის ფასი დღეში",
    botFuel: "საწვავი",
    botGear: "გადაცემათა კოლოფი",
    botRent: "დააჭირე დაჯავშნის ღილაკს მანქანის დასაჯავშნად.",
    botUnavailable: "სამწუხაროდ, ეს მანქანა ამჟამად ხელმისაწვდომი არ არის.",
    botHello: "გამარჯობა! რით შემიძლია დაგეხმარო?",
    botPeople: "ამ მანქანაში მგზავრების ადგილების რაოდენობაა",
    car: "მანქანა",
    petrol: "ბენზინი",
    automatic: "ავტომატიკა",
    day: "დღე",
  },

  en: {
    loading: "Loading...",
    notFound: "Car not found",
    loadError: "Could not load cars",
    sportsTitle: "Sports car with the best design",
    sportsDescription: "Safety and comfort while driving a futuristic and elegant car.",
    imageMissing: "Car image not available",
    fuel: "Fuel",
    gear: "Transmission",
    passengers: "Passengers",
    available: "Available",
    rented: "Currently Rented",
    rentNow: "Rent Now",
    bookTitle: "Book This Car 🚗",
    fullName: "Full Name",
    phone: "Phone Number",
    pickupDate: "Pickup Date",
    returnDate: "Return Date",
    pickupLocation: "Pickup Location",
    message: "Message (optional)",
    demo: "This is a demo booking. No payment will be collected.",
    sending: "Sending...",
    confirm: "Confirm Booking",
    cancel: "Cancel",
    login: "Please login first",
    missingCar: "Car information is missing",
    fillFields: "Please fill all required information",
    dateError: "Return date must be after pickup date",
    bookingSuccess: "Booking successful!",
    bookingFailed: "Booking failed",
    backendError: "The server returned an invalid response.",
    chat: "Chat Support",
    writeMessage: "Write message...",
    send: "Send",
    botWelcome: "Hello 👋 How can I help you?",
    botUnknown: "Sorry, I don't understand. Try asking about price, fuel or booking.",
    botPrice: "This car costs per day",
    botFuel: "Fuel",
    botGear: "Transmission",
    botRent: "Click Rent Now to book this car.",
    botUnavailable: "Sorry, this car is currently unavailable.",
    botHello: "Hello! How can I help you?",
    botPeople: "This car has passenger seats",
    car: "Car",
    petrol: "Petrol",
    automatic: "Automatic",
    day: "day",
  },

  ru: {
    loading: "Загрузка...",
    notFound: "Автомобиль не найден",
    loadError: "Не удалось загрузить автомобили",
    sportsTitle: "Спортивный автомобиль с лучшим дизайном",
    sportsDescription: "Безопасность и комфорт в современном и элегантном автомобиле.",
    imageMissing: "Фото автомобиля недоступно",
    fuel: "Топливо",
    gear: "Коробка передач",
    passengers: "Пассажиры",
    available: "Доступен",
    rented: "Сейчас арендован",
    rentNow: "Арендовать",
    bookTitle: "Забронировать автомобиль 🚗",
    fullName: "Полное имя",
    phone: "Номер телефона",
    pickupDate: "Дата получения",
    returnDate: "Дата возврата",
    pickupLocation: "Место получения",
    message: "Сообщение (необязательно)",
    demo: "Это тестовое бронирование. Оплата не взимается.",
    sending: "Отправка...",
    confirm: "Подтвердить бронирование",
    cancel: "Отмена",
    login: "Сначала войдите в аккаунт",
    missingCar: "Информация об автомобиле отсутствует",
    fillFields: "Пожалуйста, заполните все обязательные поля",
    dateError: "Дата возврата должна быть позже даты получения",
    bookingSuccess: "Бронирование успешно создано!",
    bookingFailed: "Не удалось создать бронирование",
    backendError: "Сервер вернул некорректный ответ.",
    chat: "Поддержка",
    writeMessage: "Напишите сообщение...",
    send: "Отправить",
    botWelcome: "Здравствуйте 👋 Чем могу помочь?",
    botUnknown: "К сожалению, я не понял. Спросите о цене, топливе или бронировании.",
    botPrice: "Стоимость этого автомобиля в день",
    botFuel: "Топливо",
    botGear: "Коробка передач",
    botRent: "Нажмите «Арендовать», чтобы забронировать автомобиль.",
    botUnavailable: "К сожалению, этот автомобиль сейчас недоступен.",
    botHello: "Здравствуйте! Чем могу помочь?",
    botPeople: "Количество пассажирских мест",
    car: "Автомобиль",
    petrol: "Бензин",
    automatic: "Автоматическая",
    day: "день",
  },
};

function getImageCandidates(image) {
  if (!image) return [];

  const cleanImage = image.trim().replace(/\\/g, "/");

  if (
    cleanImage.startsWith("http://") ||
    cleanImage.startsWith("https://")
  ) {
    const candidates = [cleanImage];

    try {
      const url = new URL(cleanImage);

      if (url.pathname.startsWith("/images/")) {
        candidates.push(url.pathname);
      }
    } catch {
      // Keep original URL.
    }

    return [...new Set(candidates)];
  }

  if (cleanImage.startsWith("/uploads/")) {
    return [`${API_URL}${encodeURI(cleanImage)}`];
  }

  if (cleanImage.startsWith("/images/")) {
    return [
      `${API_URL}${encodeURI(cleanImage)}`,
      encodeURI(cleanImage),
    ];
  }

  if (cleanImage.startsWith("uploads/")) {
    return [`${API_URL}/${encodeURI(cleanImage)}`];
  }

  if (cleanImage.startsWith("images/")) {
    return [
      `${API_URL}/${encodeURI(cleanImage)}`,
      `/${encodeURI(cleanImage)}`,
    ];
  }

  return [
    `${API_URL}/images/${encodeURIComponent(cleanImage)}`,
    `/images/${encodeURIComponent(cleanImage)}`,
  ];
}

function getLocalDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();

  const t = (key) =>
    translations[language]?.[key] || translations.en[key] || key;

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  const [imageCandidates, setImageCandidates] = useState([]);
  const [imageIndex, setImageIndex] = useState(0);

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const [showBooking, setShowBooking] = useState(false);
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);

  const [bookingData, setBookingData] = useState({
    fullName: "",
    phone: "",
    pickupDate: "",
    returnDate: "",
    pickupLocation: "",
    message: "",
  });

  const translateValue = (value) => {
    if (!value) return "";

    const normalized = String(value).toLowerCase().trim();

    const dictionary = {
      ka: {
        petrol: "ბენზინი",
        gasoline: "ბენზინი",
        diesel: "დიზელი",
        automatic: "ავტომატიკა",
        manual: "მექანიკა",
        electric: "ელექტრო",
        hybrid: "ჰიბრიდი",
        suv: "ჯიპი",
        sedan: "სედანი",
        sports: "სპორტული",
      },
      en: {
        petrol: "Petrol",
        gasoline: "Petrol",
        diesel: "Diesel",
        automatic: "Automatic",
        manual: "Manual",
        electric: "Electric",
        hybrid: "Hybrid",
        suv: "SUV",
        sedan: "Sedan",
        sports: "Sports",
      },
      ru: {
        petrol: "Бензин",
        gasoline: "Бензин",
        diesel: "Дизель",
        automatic: "Автомат",
        manual: "Механика",
        electric: "Электро",
        hybrid: "Гибрид",
        suv: "Внедорожник",
        sedan: "Седан",
        sports: "Спортивный",
      },
    };

    return dictionary[language]?.[normalized] || value;
  };

  useEffect(() => {
    setMessages([
      {
        sender: "Bot",
        text: t("botWelcome"),
      },
    ]);
  }, [language]);

  useEffect(() => {
    const loadCar = async () => {
      try {
        setLoading(true);

        const res = await fetch(`${API_URL}/cars`);

        if (!res.ok) {
          throw new Error(t("loadError"));
        }

        const data = await res.json();
        const cars = Array.isArray(data) ? data : data.cars || [];

        const selectedCar = cars.find(
          (c) => c._id === id || String(c.id) === id
        );

        setCar(selectedCar || null);
      } catch (err) {
        console.error("Load car error:", err);
        setCar(null);
      } finally {
        setLoading(false);
      }
    };

    loadCar();
  }, [id]);

  useEffect(() => {
    if (car?.image) {
      setImageCandidates(getImageCandidates(car.image));
      setImageIndex(0);
    } else {
      setImageCandidates([]);
      setImageIndex(0);
    }
  }, [car?.image]);

  const handleImageError = () => {
    if (imageIndex < imageCandidates.length - 1) {
      setImageIndex((previous) => previous + 1);
    } else {
      console.error("Could not load car image:", car?.image);
    }
  };

  const updateBookingField = (field, value) => {
    setBookingData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const submitBooking = async (e) => {
    e.preventDefault();

    const userEmail = localStorage.getItem("user");

    if (!userEmail) {
      alert(t("login"));
      navigate("/login");
      return;
    }

    if (!car?._id) {
      alert(t("missingCar"));
      return;
    }

    const {
      fullName,
      phone,
      pickupDate,
      returnDate,
      pickupLocation,
      message,
    } = bookingData;

    if (
      !fullName.trim() ||
      !phone.trim() ||
      !pickupDate ||
      !returnDate ||
      !pickupLocation.trim()
    ) {
      alert(t("fillFields"));
      return;
    }

    if (returnDate <= pickupDate) {
      alert(t("dateError"));
      return;
    }

    try {
      setBookingLoading(true);
      setBookingMessage("");

      const res = await fetch(`${API_URL}/book-car`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          carId: car._id,
          carName: car.name || `${car.brand} ${car.model}`,
          userEmail,
          fullName,
          phone,
          pickupDate,
          returnDate,
          pickupLocation,
          message,
        }),
      });

      const responseText = await res.text();

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(t("backendError"));
      }

      if (!res.ok || !data.success) {
        throw new Error(data.message || t("bookingFailed"));
      }

      setBookingMessage(`✅ ${t("bookingSuccess")}`);

      setCar((previous) => ({
        ...previous,
        available: false,
      }));

      setBookingData({
        fullName: "",
        phone: "",
        pickupDate: "",
        returnDate: "",
        pickupLocation: "",
        message: "",
      });

      setShowBooking(false);
      alert(t("bookingSuccess"));
    } catch (err) {
      console.error("Booking error:", err);
      setBookingMessage(`❌ ${err.message}`);
    } finally {
      setBookingLoading(false);
    }
  };

  const sendMessage = () => {
    if (!message.trim() || !car) return;

    const userMessage = message.trim();
    const text = userMessage.toLowerCase();

    let botReply = t("botUnknown");

    const priceWords = ["price", "cost", "ფასი", "რა ღირს", "цена", "стоимость"];
    const fuelWords = ["fuel", "petrol", "gasoline", "საწვავი", "ბენზინი", "дизель", "топливо", "бензин"];
    const gearWords = ["gear", "transmission", "automatic", "manual", "კოლოფი", "გადაცემათა", "скорость", "передач", "автомат", "механика"];
    const rentWords = ["rent", "book", "booking", "დაჯავშ", "ქირავ", "аренд", "брон"];
    const helloWords = ["hello", "hi", "გამარჯობა", "სალამი", "привет", "здравствуйте"];
    const peopleWords = ["people", "passenger", "seats", "მგზავრ", "ადგილი", "пассажир", "мест"];

    if (priceWords.some((word) => text.includes(word))) {
      botReply = `${t("botPrice")} $${car.pricePerDay || car.price || 0}`;
    } else if (fuelWords.some((word) => text.includes(word))) {
      botReply = `${t("botFuel")}: ${translateValue(car.fuel || t("petrol"))}`;
    } else if (gearWords.some((word) => text.includes(word))) {
      botReply = `${t("botGear")}: ${translateValue(car.gear || t("automatic"))}`;
    } else if (rentWords.some((word) => text.includes(word))) {
      botReply = car.available !== false ? t("botRent") : t("botUnavailable");
    } else if (helloWords.some((word) => text.includes(word))) {
      botReply = t("botHello");
    } else if (peopleWords.some((word) => text.includes(word))) {
      botReply = `${t("botPeople")}: ${car.people || 5}`;
    }

    setMessages((previous) => [
      ...previous,
      { sender: "You", text: userMessage },
      { sender: "Bot", text: botReply },
    ]);

    setMessage("");
  };

  if (loading) {
    return (
      <div className="car-details-page">
        <h1 className="loading">{t("loading")}</h1>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="car-details-page">
        <h1 className="loading">{t("notFound")}</h1>
      </div>
    );
  }

  const available = car.available !== false;

  return (
    <div className="car-details-page">
      <div className="page">
        <div className="details">
          <div className="left">
            <div className="blue-card">
              <h1>{t("sportsTitle")}</h1>
              <p>{t("sportsDescription")}</p>

              {imageCandidates.length > 0 ? (
                <img
                  src={imageCandidates[imageIndex]}
                  alt={car.name || `${car.brand} ${car.model}`}
                  onError={handleImageError}
                />
              ) : (
                <div className="image-placeholder">
                  {t("imageMissing")}
                </div>
              )}
            </div>
          </div>

          <div className="right">
            <p className="type">
              {translateValue(car.type || t("car"))}
            </p>

            <h1>{car.name || `${car.brand} ${car.model}`}</h1>

            <p>{car.description || t("sportsDescription")}</p>

            <div className="specs">
              <p>
                ⛽ {t("fuel")}: {translateValue(car.fuel || t("petrol"))}
              </p>

              <p>
                ⚙️ {t("gear")}: {translateValue(car.gear || t("automatic"))}
              </p>

              <p>
                👥 {t("passengers")}: {car.people || 5}
              </p>
            </div>

            <h2>
              ${car.pricePerDay || car.price || 0}/{t("day")}
            </h2>

            {available ? (
              <>
                <p className="available">🟢 {t("available")}</p>

                <button
                  className="rent-btn"
                  onClick={() => {
                    setBookingMessage("");
                    setShowBooking(true);
                  }}
                >
                  {t("rentNow")}
                </button>
              </>
            ) : (
              <p className="not-available">🔴 {t("rented")}</p>
            )}

            {showBooking && (
              <form className="booking-box" onSubmit={submitBooking}>
                <h2>{t("bookTitle")}</h2>

                <input
                  type="text"
                  placeholder={t("fullName")}
                  value={bookingData.fullName}
                  onChange={(e) => updateBookingField("fullName", e.target.value)}
                  required
                />

                <input
                  type="tel"
                  placeholder={t("phone")}
                  value={bookingData.phone}
                  onChange={(e) => updateBookingField("phone", e.target.value)}
                  required
                />

                <label>{t("pickupDate")}</label>
                <input
                  type="date"
                  min={getLocalDate()}
                  value={bookingData.pickupDate}
                  onChange={(e) => updateBookingField("pickupDate", e.target.value)}
                  required
                />

                <label>{t("returnDate")}</label>
                <input
                  type="date"
                  min={bookingData.pickupDate || getLocalDate()}
                  value={bookingData.returnDate}
                  onChange={(e) => updateBookingField("returnDate", e.target.value)}
                  required
                />

                <input
                  type="text"
                  placeholder={t("pickupLocation")}
                  value={bookingData.pickupLocation}
                  onChange={(e) => updateBookingField("pickupLocation", e.target.value)}
                  required
                />

                <textarea
                  placeholder={t("message")}
                  value={bookingData.message}
                  onChange={(e) => updateBookingField("message", e.target.value)}
                />

                <p>{t("demo")}</p>

                <button type="submit" disabled={bookingLoading}>
                  {bookingLoading ? t("sending") : t("confirm")}
                </button>

                <button
                  type="button"
                  onClick={() => setShowBooking(false)}
                >
                  {t("cancel")}
                </button>

                {bookingMessage && <p>{bookingMessage}</p>}
              </form>
            )}
          </div>
        </div>

        <div className="chatbot">
          <h2>{t("chat")}</h2>

          <div className="chat-box">
            {messages.map((msg, index) => (
              <p key={index}>
                <b>
                  {msg.sender === "You"
                    ? language === "ka"
                      ? "შენ"
                      : language === "ru"
                        ? "Вы"
                        : "You"
                    : "Bot"}:
                </b>{" "}
                {msg.text}
              </p>
            ))}
          </div>

          <input
            type="text"
            placeholder={t("writeMessage")}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                sendMessage();
              }
            }}
          />

          <button onClick={sendMessage}>{t("send")}</button>
        </div>
      </div>
    </div>
  );
}

export default CarDetails;
