# WORLD ALIVE

**Dünya senin kararlarınla yaşıyor.** WORLD ALIVE; ülke yönetimi, şehirleşme, ekonomi, askerî yapılanma, diplomasi ve yapay zekâ kontrollü devletler üzerine geliştirilen özgün bir strateji oyunu projesidir.

## Hemen oyna — kurulum gerektirmez

1. Depodan `index.html` dosyasını indir.
2. Bilgisayarında veya Android cihazında bir tarayıcıyla aç.
3. Oyun doğrudan çalışır; ilerleme bu tarayıcının yerel depolamasına kaydedilir.

GitHub Pages etkinleştirildiğinde web üzerinden de yayınlanabilir: `https://ademdibekli1-oss.github.io/world-alive/`.

## Oynanabilir prototipte bulunan sistemler

- Yönetim paneli, hazine, nüfus, mutluluk, askerî güç ve itibar
- Temsili dünya haritası ve bölge seçimi
- Şehir geliştirme, liman ve yeni yerleşim kurma
- Tarım, sanayi, ulaşım ve kamu yatırımları
- Birlik kurma, askerî eğitim, savunma ve seferberlik
- Diplomatik ilişkiler, ticaret ortaklıkları ve savunma iş birliği
- Tur bazlı savaş/ateşkes simülasyonu
- Seçimler, halk desteği, vergi kararları ve sosyal reformlar
- Ülke kurma ve prototipte AI ülkelerine katılma
- Kurallara dayalı otonom AI devlet kararları ve dünya gündemi
- Araştırma, teknoloji, gelir-gider ve nüfus simülasyonu
- Tarayıcıda kayıt ve sıfırlama

> Bu özellikler tek oyunculu prototip simülasyonudur. AI devletleri harici bir yapay zekâ servisi kullanmaz; oyun içi kurallarla karar verir. Harita temsili/kurgusaldır.

## Sunucu altyapısı

Depoda çok oyunculu sürüme geçiş için NestJS + Node.js API temeli ve PostgreSQL bağlantı taslağı bulunur:

- `src/`: NestJS API, sağlık kontrolü ve dünya/ülke uç noktaları
- `database/schema.sql`: PostgreSQL ülke tablosu şeması
- `Dockerfile`: konteyner derlemesi
- `railway.toml`: Railway dağıtım ayarları
- `.env.example`: gerekli ortam değişkenleri

### API uç noktaları

| Metot | Yol | İşlev |
|---|---|---|
| GET | `/api/health` | Servis ve veritabanı durumu |
| GET | `/api/world/snapshot` | Tur ve dünya özeti |
| GET | `/api/world/nations` | Ülkeleri listele |
| GET | `/api/world/nations/:id` | Ülke ayrıntısı |
| POST | `/api/world/nations` | Yeni ülke oluştur |
| POST | `/api/world/turn` | Sunucu simülasyon turunu ilerlet |

### Yerel sunucu geliştirme

Node.js 20.19+ ve PostgreSQL gerekir. Ardından:

```bash
npm install
cp .env.example .env
# .env içindeki DATABASE_URL değerini kendi PostgreSQL bağlantınla değiştir
npm run start:dev
```

API varsayılan olarak `http://localhost:3000/api` adresinde açılır. Veritabanı bağlantısı tanımlanmadığında sağlık kontrolü veritabanını `not-configured` olarak bildirir.

## Gerçek çok oyunculu için sıradaki işler

Bu depo henüz tamamlanmış çevrimiçi oyun değildir. Gerçek oyuncu hesapları ve aynı dünyada eşzamanlı oyun için sıradaki zorunlu geliştirmeler:

1. Kullanıcı kaydı/girişi, parola hashleme, JWT ve yetkilendirme
2. PostgreSQL üzerinden kalıcı oyuncu, ülke, şehir ve kaynak kayıtları
3. Sunucu taraflı doğrulanan ekonomi ve tur motoru
4. WebSocket ile canlı dünya olayları ve oyuncu bildirimleri
5. İttifak, savaş, seçim, ticaret ve diplomasi işlemlerinin veritabanı işlemleriyle güvenli yürütülmesi
6. Gerçek harita/coğrafi veri ve bölge sahipliği
7. AI devletleri için zamanlanmış karar motoru, denge testleri ve denetim kayıtları

## Mimari karar

NestJS uygulaması modül/controller/service ayrımına göre hazırlanmıştır. PostgreSQL bağlantısı `DATABASE_URL` üzerinden yapılandırılır. Canlı çok oyunculuya geçerken oyun kurallarının tek doğruluk kaynağı sunucu olmalıdır. NestJS modüler yapı ve veritabanı entegrasyonu için resmi rehber: https://docs.nestjs.com/ .

---

*WORLD ALIVE — geliştirilmekte olan erken erişim prototipi.*
