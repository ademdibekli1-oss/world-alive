# WORLD ALIVE

Tarayıcı ve mobil uyumlu, kalıcı oyuncu hesabı ve çok oyunculu altyapı hedefleyen yaşam simülasyonu.

## Bu sürümde
- Kullanıcı kaydı ve giriş (bcrypt parola özeti + JWT oturumu)
- PostgreSQL üzerinde kalıcı oyuncu, bakiye, mesai ve işlem kayıtları
- 5 meslek, mesai başlatma/tamamlama ve sunucu tarafında maaş kontrolü
- Socket.IO canlı bağlantısı, oyuncu sıralaması ve mobil uyumlu arayüz
- Docker ve Railway dağıtım dosyaları

## Yerelde çalıştırma
1. Node.js 20+ ve PostgreSQL kur.
2. `npm install` çalıştır.
3. `.env.example` dosyasını `.env` olarak kopyala; `DATABASE_URL` ve güçlü, rastgele `JWT_SECRET` değerlerini doldur.
4. `npm start` çalıştır ve `http://localhost:3000` adresini aç.

## Railway
PostgreSQL servisini uygulama servisine bağla. Uygulamada `DATABASE_URL` değişkenini PostgreSQL bağlantısına, `JWT_SECRET` değişkenini güçlü rastgele bir değere ayarla. Depoyu Railway'e bağlayıp Dockerfile ile dağıt; sağlık kontrolü `/api/health` yolundadır.

## Kapsam ve güvenlik
Bu erken prototipte gerçek zamanlı harita, şehir/konut, envanter, araçlar, ilişkiler, NPC yapay zekâsı ve gelişmiş anti-hile sistemi henüz yoktur. Herkese açık kullanımdan önce hız sınırlama, e-posta doğrulama/şifre sıfırlama, güvenlik başlıkları, yedekleme, gözlemlenebilirlik ve yük testleri eklenmelidir. Mesai süresi test amacıyla 30 saniyedir.
