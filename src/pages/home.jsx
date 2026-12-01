
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./home.css";

const API_URL = "http://localhost:3000";

function Home() {
  const { language } = useLanguage();

  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const translations = {
    ka: {
      search: "მოძებნე მანქანა...",
      title: "სპორტული მანქანა საუკეთესო დიზაინით",
      description:
        "უსაფრთხოება და კომფორტი ფუტურისტული და ელეგანტური მანქანით გადაადგილებისას",
      rentCar: "მანქანის დაქირავება",
      noCars: "მანქანები ვერ მოიძებნა 🚗",
      loading: "მანქანები იტვირთება...",
      car: "მანქანა",
      petrol: "ბენზინი",
      automatic: "ავტომატიკა",
      rentNow: "დაჯავშნა",
      perDay: "დღე",
      cars: "მანქანა",
      allCars: "ყველა მანქანა",
      clear: "გასუფთავება",
    },

    en: {
      search: "Search car...",
      title: "Sports car with the best design",
      description:
        "Safety and comfort while driving a futuristic and elegant sports car",
      rentCar: "Rent a Car",
      noCars: "No cars found 🚗",
      loading: "Loading cars...",
      car: "Car",
      petrol: "Petrol",
      automatic: "Automatic",
      rentNow: "Rent Now",
      perDay: "day",
      cars: "cars",
      allCars: "All Cars",
      clear: "Clear",
    },

    ru: {
      search: "Поиск автомобиля...",
      title: "Спортивный автомобиль с лучшим дизайном",
      description:
        "Безопасность и комфорт при вождении футуристичного и элегантного автомобиля",
      rentCar: "Арендовать автомобиль",
      noCars: "Автомобили не найдены 🚗",
      loading: "Загрузка автомобилей...",
      car: "Автомобиль",
      petrol: "Бензин",
      automatic: "Автомат",
      rentNow: "Арендовать",
      perDay: "день",
      cars: "автомобилей",
      allCars: "Все автомобили",
      clear: "Очистить",
    },
  };

  const t = translations[language] || translations.ka;

  // მანქანების ჩატვირთვა
  useEffect(() => {
    const loadCars = async () => {
      try {
        const response = await fetch(`${API_URL}/cars`);

        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        setCars(
          Array.isArray(data)
            ? data
            : Array.isArray(data.cars)
              ? data.cars
              : []
        );
      } catch (error) {
        console.error("Cars loading error:", error);
        setCars([]);
      } finally {
        setLoading(false);
      }
    };

    loadCars();
  }, []);

  // ფოტოს სწორი მისამართი
  const getImage = (image) => {
    if (!image) return "";

    const cleanImage = String(image)
      .trim()
      .replace(/\\/g, "/");

    if (
      cleanImage.startsWith("http://") ||
      cleanImage.startsWith("https://")
    ) {
      return cleanImage;
    }

    // ძველი ჩაშენებული ფოტოები
    if (cleanImage.startsWith("/images/")) {
      return cleanImage;
    }

    if (cleanImage.startsWith("images/")) {
      return `/${cleanImage}`;
    }

    // ატვირთული ფოტოები
    if (cleanImage.startsWith("/uploads/")) {
      return `${API_URL}${cleanImage}`;
    }

    if (cleanImage.startsWith("uploads/")) {
      return `${API_URL}/${cleanImage}`;
    }

    // თუ ბაზაში მხოლოდ ფაილის სახელია
    return `/images/${encodeURIComponent(cleanImage)}`;
  };

  // ფოტოს შეცდომის დაფიქსირება
  const handleImageError = (event) => {
    console.error(
      "Image could not load:",
      event.currentTarget.src
    );
  };

  // საწვავისა და გადაცემათა კოლოფის თარგმნა
  const translateValue = (value) => {
    if (!value) return "";

    const normalized = String(value).toLowerCase().trim();

    const values = {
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

    return values[language]?.[normalized] || value;
  };

  // ძებნა სახელით, ბრენდით და მოდელით
  const filteredCars = cars.filter((car) => {
    const name = [
      car.name || "",
      car.brand || "",
      car.model || "",
    ]
      .join(" ")
      .toLowerCase();

    return name.includes(search.toLowerCase().trim());
  });

  return (
    <div className="home-page">

      {/* SEARCH BAR */}

      <div className="home-topbar">
        <h1 className="logo">MORENT</h1>

        <div className="home-search">
          <input
            type="text"
            placeholder={t.search}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {search && (
            <button
              type="button"
              className="search-clear"
              title={t.clear}
              onClick={() => setSearch("")}
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* HERO */}

      <div className="hero">
        <div className="hero-text">
          <h1>{t.title}</h1>

          <p>{t.description}</p>

          <button
            type="button"
            onClick={() => {
              document
                .querySelector(".cars-container")
                ?.scrollIntoView({
                  behavior: "smooth",
                });
            }}
          >
            {t.rentCar}
          </button>
        </div>

        {filteredCars.length > 0 && filteredCars[0].image && (
          <img
            src={getImage(filteredCars[0].image)}
            alt="Hero car"
            onError={handleImageError}
          />
        )}
      </div>

      {/* CARS LIST */}

      <div className="cars-container">

        <div className="cars-heading">
          <h2>{t.allCars}</h2>

          <span>
            {filteredCars.length} {t.cars}
          </span>
        </div>

        {loading ? (
          <h2>{t.loading}</h2>
        ) : filteredCars.length === 0 ? (
          <h2>{t.noCars}</h2>
        ) : (
          filteredCars.map((car) => (
            <div
              className="card"
              key={car._id || car.id}
            >
              <h2>
                {car.name ||
                  `${car.brand || ""} ${car.model || ""}`}
              </h2>

              <p className="type">
                {translateValue(car.type || t.car)}
              </p>

              {car.image && (
                <img
                  src={getImage(car.image)}
                  alt={car.name || car.model || t.car}
                  onError={handleImageError}
                />
              )}

              <div className="info">
                <span>
                  ⛽ {translateValue(car.fuel || t.petrol)}
                </span>

                <span>
                  ⚙️ {translateValue(car.gear || t.automatic)}
                </span>

                <span>
                  👥 {car.people || 5}
                </span>
              </div>

              <div className="bottom">
                <h3>
                  ${car.pricePerDay || car.price || 0}/{t.perDay}
                </h3>

                <Link to={`/car/${car._id || car.id}`}>
                  <button type="button">
                    {t.rentNow}
                  </button>
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Home;
