const sehirInput = document.getElementById("sehir-input");
const sehirAraBtn = document.getElementById("sehir-ara-btn");
const durumBilgi = document.getElementById("durum-bilgi");
const sonucAlani = document.getElementById("sonuc-alani");
const sehirAdi = document.getElementById("sehir-adi");
const sicaklik = document.getElementById("sicaklik");
const ruzgar = document.getElementById("ruzgar");
const havaDurumuMetni = document.getElementById("hava-durumu-metni");

const havaKoduCevir = (kod) => {
  if (kod === 0) return "☀️ Açık ve Güneşli";
  if (kod >= 1 && kod <= 3) return "⛅ Parçalı Bulutlu";
  if (kod >= 45 && kod <= 48) return "🌫️ Sisli";
  if (kod >= 51 && kod <= 67) return "🌧️ Yağmurlu";
  if (kod >= 71 && kod <= 77) return "❄️ Karlı";
  if (kod >= 80 && kod <= 82) return "🌦️ Sağanak Yağışlı";
  if (kod >= 95) return "⛈️ Gök Gürültülü Fırtına";
  return "🌡️ Hava Durumu Bilgisi";
};

const havaDurumuGetir = async (sehir) => {
  const temizSehir = sehir.trim();
  if (temizSehir === "") {
    durumBilgi.textContent = "Lütfen bir şehir adı giriniz!";
    return;
  }
  durumBilgi.textContent = "Aranıyor..." + sehir;

  try {
    const konumCevap = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${temizSehir}&count=1&language=tr&format=json`,
    );
    if (!konumCevap.ok) {
      throw new Error("Şehir bilgisi alınamadı!");
    }
    const konumVerisi = await konumCevap.json();
    console.log(konumVerisi);

    if (!konumVerisi.results || konumVerisi.results.length === 0) {
      durumBilgi.textContent = "Şehir bulunamadı.Farkli bir isim deneyin!";
      return;
    }

    // ilk bulunan sehri al.
    const ilkSonuc = konumVerisi.results[0];
    const enlem = ilkSonuc.latitude;
    const boylam = ilkSonuc.longitude;

    const havaCevap = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${enlem}&longitude=${boylam}&current_weather=true`,
    );

    if (!havaCevap.ok) {
      throw new Error("Hava durumu verisi alınamadı!");
    }

    const havaVerisi = await havaCevap.json();
    const guncel = havaVerisi.current_weather;

    sehirAdi.textContent = `${ilkSonuc.name}, ${ilkSonuc.country}`;
    sicaklik.textContent = `${guncel.temperature} °C`;
    ruzgar.textContent = `Rüzgar: ${guncel.windspeed} km/s`;
    havaDurumuMetni.textContent = havaKoduCevir(guncel.weathercode);
    durumBilgi.textContent = `Güncel veriler gösteriliyor`;

    localStorage.setItem("sonSehir", ilkSonuc.name);
    sehirInput.value = "";
    sehirInput.focus();
  } catch (hata) {
    durumBilgi.textContent = "Bağlantı hatası oluştu!";
    console.error("hata: ", hata);
  }
};

sehirAraBtn.addEventListener("click", () => {
  havaDurumuGetir(sehirInput.value);
});

sehirInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    havaDurumuGetir(sehirInput.value);
  }
});

// Sayfa ilk yüklendiğinde hafızada kayıtlı şehir var mı diye kontrol et
const kayitliSehir = localStorage.getItem("sonSehir");

if (kayitliSehir) {
  sehirInput.value = kayitliSehir;
  havaDurumuGetir(kayitliSehir);
}
