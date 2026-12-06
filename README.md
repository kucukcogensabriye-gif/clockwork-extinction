# ⚙️ Clockwork Extinction

A steampunk action-platformer that runs right inside a Reddit post. Built with [Devvit](https://developers.reddit.com/).

Blast clockwork saw-drones, zombies, mechanical dinosaurs and meteors with your steam gun, collect gears, clear the sector gates and share your score on Reddit.

> 🇹🇷 Türkçe açıklama aşağıda: [Türkçe](#türkçe)

## Gameplay

- **Daily Boiler Challenge:** every day, every player gets the same seed and the same daily rule. Clear the Sector 3 Gate to extend your streak.
- **Valve Cipher:** collect the floating 3-symbol cipher in the right order for +150 points and an extra life.
- **Daily rules (mutators):** Gear Magnet Rush, Clockwork Siege, Steam Jetpack, Lantern in the Mist and more, changing every day.
- **Classic Arcade:** free play, independent of the daily rule.
- **Power-ups:** Life Elixir (+1 HP), Steam Shield (blocks 3 hits), Overdrive Core (18 s twin shots), Chrono Watch (15 s slow motion).
- **Weather and obstacles:** fog, rain and snow; later sectors add spike barricades, steam vents and saw poles.
- **Sharing:** copy your result as a Reddit-ready score card.
- **Languages:** the game is in Turkish and English; the in-game guide is also available in German, French and Spanish.

### Controls

| Action | Keyboard             | Mobile             |
| ------ | -------------------- | ------------------ |
| Move   | A / D or arrow keys  | On-screen joystick |
| Jump   | W, Up arrow or Space | JUMP button        |
| Shoot  | F                    | SHOOT button       |
| Pause  | P or Esc             | —                  |

Scores and streaks are saved in the player's own browser.

## Setup

Requirements: [Node.js](https://nodejs.org/) 24 or newer and a Reddit account.

```powershell
git clone https://github.com/kucukcogensabriye-gif/clockwork-extinction.git
cd clockwork-extinction
npm install
npx devvit login
npm run playtest
```

`npm run playtest` runs the game in a test subreddit and rebuilds whenever the code changes. Open the Reddit link it prints to see the game post.

## Commands

| Command            | What it does                                                        |
| ------------------ | ------------------------------------------------------------------- |
| `npm run playtest` | Runs the game in a test subreddit                                   |
| `npm run build`    | Builds the client into `public/` and the server into `dist/server/` |
| `npm run test`     | Type check, lint, unit tests and build                              |
| `npm run format`   | Formats the code with Biome                                         |
| `npm run clean`    | Deletes build output                                                |
| `npm run publish`  | Publishes the app to Reddit                                         |

## Project structure

```
devvit.json                 Devvit config: entrypoints, menu, triggers
public/
  splash.html               Splash screen shown in the post
  game.html                 Game screen
src/client/
  clockwork-game.js         The whole game
  game.ts                   Entry file for the game screen
  splash.ts                 "Play" button: opens the game in expanded mode
src/server/
  index.ts                  Server that creates game posts
scripts/                    Clean and watch scripts
```

Moderators can open a new game post from the subreddit menu with **"Clockwork Extinction gönderisi oluştur"** (Create a Clockwork Extinction post). A post is also created automatically when the app is first installed in a subreddit.

---

## Türkçe

Bir Reddit gönderisinin içinde çalışan, steampunk temalı bir aksiyon-platform oyunu. [Devvit](https://developers.reddit.com/) ile yapıldı.

Buhar silahınla saatli testere-droneları, zombileri, mekanik dinozorları ve meteorları vur; dişlileri topla, sektör geçitlerini aş ve skorunu Reddit'te paylaş.

### Oyun

- **Günün Kazanı:** Her gün herkes aynı tohum (seed) ve aynı günlük kuralla oynar. 3. Sektör Geçidi'ni geçerek serini uzat.
- **Vana Şifresi:** Havada süzülen 3 sembollü şifreyi doğru sırayla topla, +150 puan ve can kazan.
- **Günlük kurallar:** Dişli Mıknatısı, Saatli Kuşatma, Buhar Jetpaketi, Sisli Fener Nöbeti gibi her gün değişen kurallar.
- **Klasik Macera (Arcade):** Günlük kuraldan bağımsız serbest oyun.
- **Bonuslar:** Yaşam İksiri (+1 can), Buhar Kalkanı (3 darbe), Aşırı Yük (18 sn çift atış), Zaman Çarkı (15 sn yavaşlatma).
- **Hava ve engeller:** Sis, yağmur ve kar; ileriki sektörlerde çivili barikatlar, buhar vanaları ve testere direkleri.
- **Paylaşım:** Sonucunu Reddit skor kartı olarak kopyalayabilirsin.
- **Diller:** Oyun Türkçe ve İngilizce; oyun rehberi ayrıca Almanca, Fransızca ve İspanyolca.

#### Kontroller

| İşlem    | Klavye                   | Mobil              |
| -------- | ------------------------ | ------------------ |
| Hareket  | A / D veya yön tuşları   | Ekrandaki joystick |
| Zıpla    | W, Yukarı ok veya Boşluk | ZIPLA düğmesi      |
| Ateş     | F                        | ATEŞ düğmesi       |
| Duraklat | P veya Esc               | —                  |

Skorlar ve seriler oyuncunun kendi tarayıcısında saklanır.

### Kurulum

Gerekenler: [Node.js](https://nodejs.org/) 24 veya üstü, bir Reddit hesabı.

```powershell
git clone https://github.com/kucukcogensabriye-gif/clockwork-extinction.git
cd clockwork-extinction
npm install
npx devvit login
npm run playtest
```

`npm run playtest` oyunu bir test topluluğunda çalıştırır ve kod değiştikçe yeniden derler. Çıktıdaki Reddit bağlantısını açınca oyun gönderisini görürsün.

### Komutlar

| Komut              | Ne yapar                                                  |
| ------------------ | --------------------------------------------------------- |
| `npm run playtest` | Oyunu test topluluğunda çalıştırır                        |
| `npm run build`    | İstemciyi `public/`, sunucuyu `dist/server/` içine derler |
| `npm run test`     | Tip kontrolü, lint, birim testler ve derleme              |
| `npm run format`   | Kodu Biome ile biçimlendirir                              |
| `npm run clean`    | Derleme çıktılarını siler                                 |
| `npm run publish`  | Uygulamayı Reddit'e yayınlar                              |

### Klasör yapısı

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
