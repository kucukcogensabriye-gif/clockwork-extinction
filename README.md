# ⚙️ Clockwork Extinction

Bir Reddit gönderisinin içinde çalışan, steampunk temalı bir aksiyon-platform oyunu. [Devvit](https://developers.reddit.com/) ile yapıldı.

Buhar silahınla saatli testere-droneları, zombileri, mekanik dinozorları ve meteorları vur; dişlileri topla, sektör geçitlerini aş ve skorunu Reddit'te paylaş.

## Oyun

- **Günün Kazanı:** Her gün herkes aynı tohum (seed) ve aynı günlük kuralla oynar. 3. Sektör Geçidi'ni geçerek serini uzat.
- **Vana Şifresi:** Havada süzülen 3 sembollü şifreyi doğru sırayla topla, +150 puan ve can kazan.
- **Günlük kurallar:** Dişli Mıknatısı, Saatli Kuşatma, Buhar Jetpaketi, Sisli Fener Nöbeti gibi her gün değişen kurallar.
- **Klasik Macera (Arcade):** Günlük kuraldan bağımsız serbest oyun.
- **Bonuslar:** Yaşam İksiri (+1 can), Buhar Kalkanı (3 darbe), Aşırı Yük (18 sn çift atış), Zaman Çarkı (15 sn yavaşlatma).
- **Hava ve engeller:** Sis, yağmur ve kar; ileriki sektörlerde çivili barikatlar, buhar vanaları ve testere direkleri.
- **Paylaşım:** Sonucunu Reddit skor kartı olarak kopyalayabilirsin.
- **Diller:** Oyun Türkçe ve İngilizce; oyun rehberi ayrıca Almanca, Fransızca ve İspanyolca.

### Kontroller

| İşlem    | Klavye                   | Mobil              |
| -------- | ------------------------ | ------------------ |
| Hareket  | A / D veya yön tuşları   | Ekrandaki joystick |
| Zıpla    | W, Yukarı ok veya Boşluk | ZIPLA düğmesi      |
| Ateş     | F                        | ATEŞ düğmesi       |
| Duraklat | P veya Esc               | —                  |

Skorlar ve seriler oyuncunun kendi tarayıcısında saklanır.

## Kurulum

Gerekenler: [Node.js](https://nodejs.org/) 24 veya üstü, bir Reddit hesabı.

```powershell
git clone https://github.com/kucukcogensabriye-gif/clockwork-extinction.git
cd clockwork-extinction
npm install
npx devvit login
npm run playtest
```

`npm run playtest` oyunu bir test topluluğunda çalıştırır ve kod değiştikçe yeniden derler. Çıktıdaki Reddit bağlantısını açınca oyun gönderisini görürsün.

## Komutlar

| Komut              | Ne yapar                                                  |
| ------------------ | --------------------------------------------------------- |
| `npm run playtest` | Oyunu test topluluğunda çalıştırır                        |
| `npm run build`    | İstemciyi `public/`, sunucuyu `dist/server/` içine derler |
| `npm run test`     | Tip kontrolü, lint, birim testler ve derleme              |
| `npm run format`   | Kodu Biome ile biçimlendirir                              |
| `npm run clean`    | Derleme çıktılarını siler                                 |
| `npm run publish`  | Uygulamayı Reddit'e yayınlar                              |

## Klasör yapısı

```
devvit.json                 Devvit ayarları: giriş noktaları, menü, tetikleyiciler
public/
  splash.html               Gönderide görünen açılış ekranı
  game.html                 Oyun ekranı
src/client/
  clockwork-game.js         Oyunun tamamı
  game.ts                   Oyun ekranının giriş dosyası
  splash.ts                 "Oyna" düğmesi: oyunu büyük ekranda açar
src/server/
  index.ts                  Oyun gönderisini oluşturan sunucu
scripts/                    Temizlik ve izleme betikleri
```

Moderatörler, topluluk menüsündeki **"Clockwork Extinction gönderisi oluştur"** seçeneğiyle yeni bir oyun gönderisi açabilir. Uygulama bir topluluğa ilk kurulduğunda bir gönderi kendiliğinden oluşturulur.
