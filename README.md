# WORLD ALIVE

**Dünya senin kararlarınla yaşıyor.** WORLD ALIVE; ülke yönetimi, şehirleşme, ekonomi, askerî yapılanma, diplomasi ve araştırma sistemleri üzerine geliştirilen özgün bir strateji oyunu projesidir.

## Hemen çalıştır

İlk oynanabilir prototip kurulum gerektirmez:

1. Depodaki `index.html` dosyasını indir.
2. Bilgisayarında veya Android cihazında Chrome, Edge ya da Firefox ile aç.
3. Oyunu oynamaya başla. İlerlemen tarayıcının yerel depolamasına kaydedilir.

**Canlı önizleme:** GitHub Pages etkinleştirildiğinde `https://ademdibekli1-oss.github.io/world-alive/` adresinden oynanabilir.

## Bu sürümde neler var?

- Genel bakış paneli ve ülke göstergeleri
- Temsili dünya haritası ve bölge seçimi
- Şehir geliştirme ve yeni yerleşim kurma
- Tarım, sanayi ve ulaşım yatırımları
- Askerî birlik, eğitim ve savunma altyapısı
- Diplomatik görüşmeler ve ticaret anlaşmaları
- Teknoloji araştırmaları
- Tur sistemi, gelir-gider hesabı ve nüfus artışı
- Tarayıcıda kayıt, yükleme ve yeni oyun

## Proje yol haritası

Bu depo şu anda **tek dosyalı, yerel oynanabilir ön prototipi** içerir. Bu sürüm çevrimiçi çok oyunculu değildir; kayıtlar cihazın tarayıcısında tutulur.

Planlanan geliştirme aşamaları:

1. Oyun arayüzü, ekonomi ve şehir simülasyonunu modülerleştirmek.
2. Gerçek dünya haritası, bölgeler, kaynaklar ve şehir verilerini eklemek.
3. Node.js + NestJS sunucu API'si ve PostgreSQL veri tabanı kurmak.
4. Hesaplar, ülke oluşturma/katılma, oyuncu kayıtları ve sunucu taraflı tur sistemi.
5. İttifaklar, seçimler, ticaret, savaşlar ve gerçek çok oyunculu etkileşim.
6. Dengeli NPC/AI devletleri, olay sistemi ve otomatik dünya simülasyonu.

## Teknik notlar

- İlk prototip: HTML5, CSS ve saf JavaScript.
- Harici kütüphane veya kurulum gerektirmez.
- Kayıt anahtarı: tarayıcı localStorage alanındaki `worldAliveSave`.
- Çok oyunculu sürümde oyun durumu istemciye güvenilerek tutulmayacak; sunucu doğrulaması esas alınacaktır.

## Geliştirme

Önce `index.html` dosyasını doğrudan açarak prototipi deneyebilirsin. Kod büyüdükçe arayüz, oyun kuralları, veri modelleri ve sunucu birbirinden ayrılacaktır.

---

*WORLD ALIVE — Erken prototip. Özellikler geliştirme sürecinde değişebilir.*
