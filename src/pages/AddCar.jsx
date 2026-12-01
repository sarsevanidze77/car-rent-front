
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./AddCar.css";

const API = "http://localhost:3000";

const translations = {
  ka: {
    title: "დაამატე შენი მანქანა 🚗",
    subtitle: "გააქირავე შენი მანქანა მარტივად",
    brand: "მანქანის ბრენდი",
    model: "მანქანის მოდელი",
    year: "გამოშვების წელი",
    price: "ფასი დღეში",
    fuel: "საწვავის მოცულობა (მაგ: 70L)",
    selectGear: "აირჩიე გადაცემათა კოლოფი",
    automatic: "ავტომატიკა",
    manual: "მექანიკა",
    people: "მგზავრების რაოდენობა",
    description: "აღწერა",
    image: "აირჩიე მანქანის ფოტო",
    adding: "ემატება...",
    add: "მანქანის დამატება",
    login: "ჯერ გაიარე ავტორიზაცია",
    chooseImage: "აირჩიე მანქანის ფოტო",
    imageOnly: "აირჩიე სურათის ფაილი",
    imageSize: "ფოტო უნდა იყოს მაქსიმუმ 5MB",
    invalid: "შეამოწმე მანქანის მონაცემები",
    success: "მანქანა წარმატებით დაემატა 🚗",
    failed: "მანქანის დამატება ვერ მოხერხდა",
    preview: "ფოტოს წინასწარი ნახვა",
  },
  en: {
    title: "Add Your Car 🚗",
    subtitle: "Rent your car easily",
    brand: "Car Brand",
    model: "Car Model",
    year: "Year",
    price: "Price per day",
    fuel: "Fuel capacity (example: 70L)",
    selectGear: "Select Gear",
    automatic: "Automatic",
    manual: "Manual",
    people: "Passengers",
    description: "Description",
    image: "Choose car photo",
    adding: "Adding...",
    add: "Add Car",
    login: "Please login first",
    chooseImage: "Choose a car photo",
    imageOnly: "Please choose an image file",
    imageSize: "Photo must be maximum 5MB",
    invalid: "Please check the car details",
    success: "Car added successfully 🚗",
    failed: "Car could not be added",
    preview: "Image preview",
  },
  ru: {
    title: "Добавьте свой автомобиль 🚗",
    subtitle: "Сдавайте автомобиль в аренду легко",
    brand: "Марка автомобиля",
    model: "Модель автомобиля",
    year: "Год выпуска",
    price: "Цена за день",
    fuel: "Объем топлива (например: 70L)",
    selectGear: "Выберите коробку передач",
    automatic: "Автоматическая",
    manual: "Механическая",
    people: "Количество пассажиров",
    description: "Описание",
    image: "Выберите фото автомобиля",
    adding: "Добавление...",
    add: "Добавить автомобиль",
    login: "Сначала войдите в аккаунт",
    chooseImage: "Выберите фото автомобиля",
    imageOnly: "Выберите файл изображения",
    imageSize: "Размер фото должен быть не более 5MB",
    invalid: "Проверьте данные автомобиля",
    success: "Автомобиль успешно добавлен 🚗",
    failed: "Не удалось добавить автомобиль",
    preview: "Предпросмотр фото",
  },
};

function AddCar() {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const t = (key) =>
    translations[language]?.[key] || translations.en[key] || key;

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [fuel, setFuel] = useState("");
  const [gear, setGear] = useState("");
  const [people, setPeople] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  const user = localStorage.getItem("user");

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const imageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert(t("imageOnly"));
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert(t("imageSize"));
      e.target.value = "";
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const addCar = async (e) => {
    e.preventDefault();

    if (!user) {
      alert(t("login"));
      navigate("/login");
      return;
    }

    if (!image) {
      alert(t("chooseImage"));
      return;
    }

    if (
      !brand.trim() ||
      !model.trim() ||
      !year ||
      !price ||
      !fuel.trim() ||
      !gear ||
      !people ||
      Number(year) < 1900 ||
      Number(year) > new Date().getFullYear() + 1 ||
      Number(price) <= 0 ||
      Number(people) < 1
    ) {
      alert(t("invalid"));
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("brand", brand.trim());
      formData.append("model", model.trim());
      formData.append("year", year);
      formData.append("price", price);
      formData.append("description", description);
      formData.append("fuel", fuel);
      formData.append("gear", gear);
      formData.append("people", people);
      formData.append("image", image);
      formData.append("owner", user);

      const res = await fetch(`${API}/add-car`, {
        method: "POST",
        body: formData,
      });

      const text = await res.text();
      let data;

      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Backend-მა JSON-ის ნაცვლად HTML დააბრუნა.");
      }

      if (!res.ok || !data.success) {
        throw new Error(data.message || t("failed"));
      }

      alert(t("success"));

      setBrand("");
      setModel("");
      setYear("");
      setPrice("");
      setDescription("");
      setFuel("");
      setGear("");
      setPeople("");
      setImage(null);
      setPreview("");

      e.target.reset();
    } catch (err) {
      console.error("Add car error:", err);
      alert(err.message || t("failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="addcar-container">
      <form className="addcar-form" onSubmit={addCar}>
        <h2>{t("title")}</h2>
        <p>{t("subtitle")}</p>

        <input
          type="text"
          placeholder={t("brand")}
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder={t("model")}
          value={model}
          onChange={(e) => setModel(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder={t("year")}
          min="1900"
          max={new Date().getFullYear() + 1}
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder={t("price")}
          min="1"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder={t("fuel")}
          value={fuel}
          onChange={(e) => setFuel(e.target.value)}
          required
        />

        <select
          value={gear}
          onChange={(e) => setGear(e.target.value)}
          required
        >
          <option value="">{t("selectGear")}</option>
          <option value="Automatic">{t("automatic")}</option>
          <option value="Manual">{t("manual")}</option>
        </select>

        <input
          type="number"
          placeholder={t("people")}
          min="1"
          value={people}
          onChange={(e) => setPeople(e.target.value)}
          required
        />

        <textarea
          placeholder={t("description")}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label className="addcar-image-label">
          {t("image")}
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={imageChange}
          required
        />

        {preview && (
          <img
            className="preview"
            src={preview}
            alt={t("preview")}
          />
        )}

        <button type="submit" disabled={loading}>
          {loading ? t("adding") : t("add")}
        </button>
      </form>
    </div>
  );
}

export default AddCar;
