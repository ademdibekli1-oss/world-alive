# WORLD ALIVE

**Tek oyunculu ülke yönetimi ve dünya stratejisi.** Sen kendi devletinin liderisin; diğer ülkeleri oyun içi yapay zekâ yönetir.

## Oynamak için kurulum gerekmiyor

1. [index.html dosyasını indir](https://github.com/ademdibekli1-oss/world-alive/blob/main/index.html).
2. Dosyayı Android telefonunda veya bilgisayarında bir tarayıcıyla aç.
3. Oyuna başla. İnternet bağlantısı oyun sırasında gerekli değildir.

**Kayıt:** Oyun desteklenen tarayıcı ortamlarda otomatik kaydeder. Ayrıca **Yedek İndir** ile JSON kayıt dosyası alabilir, **Yedek Yükle** ile daha sonra devam edebilirsin. Tarayıcıdan doğrudan `file://` ile açıldığında yerel depolama davranışı tarayıcıya göre değişebilir; bu durumda yedek dosyası kullan. Gizli sekme veya tarayıcı verilerini temizlemek de yerel kayıtları silebilir.

## Oyunda bulunan sistemler

- Ülke yönetimi: hazine, nüfus, mutluluk, askerî güç ve itibar
- Temsili dünya haritası, bölgeler ve şehirler
- Şehir kurma ve geliştirme
- Tarım, sanayi, altyapı ve ticaret ekonomisi
- Ordu, eğitim, savunma ve seferberlik
- Diplomasi, ticaret ortaklıkları ve savunma iş birliği
- Tur bazlı savaş ve ateşkes
- Seçimler, halk desteği, vergi ve sosyal reformlar
- Ülke adı belirleme
- Her tur ekonomi, askerî ve halk politikası kararları alan yapay zekâ ülkeleri
- Araştırma, teknoloji, nüfus ve dünya gündemi
- Telefon ve bilgisayara uyumlu arayüz

AI ülkeleri harici bir yapay zekâ servisine bağlanmaz; kararları oyun içi kurallar ve rastlantısal olaylarla üretir. Harita şu anda temsili/kurgusaldır.

## Projenin çalışma şekli

Şu anki ana oyun `index.html` içinde çalışan bağımsız bir tarayıcı oyunudur. Node.js, NestJS ve PostgreSQL klasörleri ileride istenirse kullanılabilecek deneysel sunucu taslağıdır; **tek oyunculu oyunu çalıştırmak için bunlara gerek yoktur.** Şimdilik hesap, üyelik, gerçek oyuncu, çevrimiçi sunucu veya çok oyunculu özellik bulunmaz ve geliştirme odağımız bunlar değildir.

## Geliştirme hedefleri

1. AI ülkelerinin daha derin ekonomi, diplomasi ve savaş kararları
2. Daha kapsamlı şehir, nüfus, üretim ve kaynak zinciri
3. Teknoloji ağacı ve uzmanlaşmış askerî birlikler
4. Harita bölgelerinin sahipliği, kaynakları ve stratejik önemi
5. Kayıt yedeği alıp geri yükleme
6. Olaylar, görevler, başarımlar ve dengeli oyun zorluğu

---

*WORLD ALIVE — tek oyunculu prototip.*
