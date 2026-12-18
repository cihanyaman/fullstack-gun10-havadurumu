# 🌤️ Canlı Hava Durumu Uygulaması (10. Gün Projesi)

🔗 **Canlı Demo:** [Uygulamayı Tarayıcıda Aç](https://cihanyaman.github.io/fullstack-gun10-havadurumu/)

Open-Meteo API kullanarak girilen şehrin anlık sıcaklık, rüzgar hızı ve hava durumu açıklamasını gösteren modern bir web uygulaması. Full-Stack JavaScript öğrenme sürecimin ilk uçtan uca portfolyo projesidir.

## ✨ Özellikler

- **İki Aşamalı API Entegrasyonu:** Önce Open-Meteo Geocoding API ile şehir adından koordinat (`latitude` / `longitude`) alınır, ardından Forecast API ile anlık hava durumu verileri çekilir.
- **Hata Yönetimi:** `try / catch` blokları ve `if (!cevap.ok)` kontrolleriyle bağlantı kopmaları, sunucu hataları ve bulunamayan şehir aramaları kullanıcıya anlaşılır mesajlarla bildirilir.
- **Hava Durumu Emojileri:** API'den gelen `weathercode` değerleri yardımcı fonksiyonla okunaklı metinlere ve emojilere (`☀️`, `⛅`, `🌧️`, `❄️`, `⛈️`) çevrilir.
- **Kalıcı Hafıza (`localStorage`):** Başarıyla aranan son şehir tarayıcı hafızasında tutulur ve sayfa yenilendiğinde otomatik olarak tekrar getirilir.
- **Kullanıcı Deneyimi (UX):** Klavyeden `Enter` tuşu ile arama, arama sonrası input alanının otomatik temizlenmesi ve imlecin kutuda tutulması (`focus()`).
- **Modern Arayüz:** CSS ile hazırlanmış _glassmorphism_ (buzlu cam) efektli duyarlı kart tasarımı.

## 🛠️ Kullanılan Teknolojiler

- HTML5
- CSS3
- JavaScript (ES6+: `async / await`, `fetch`, `try / catch`, Arrow Functions, Template Literals, `localStorage`)
- [Open-Meteo Geocoding & Weather API](https://open-meteo.com/)

## 🚀 Nasıl Çalıştırılır?

1. Bu repoyu bilgisayarınıza klonlayın:
   ```bash
   git clone [https://github.com/cihanyaman//fullstack-gun10-havadurumu.git](https://github.com/cihanyaman/fullstack-gun10-havadurumu.git)
   ```
