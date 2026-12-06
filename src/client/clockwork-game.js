// Clockwork Extinction — oyun kodu.
// Bu dosya src/client/game.ts tarafından içe aktarılır; esbuild onu public/game.js olarak derler.
    (function () {
      const gameFrame = document.getElementById("gameFrame");
      const canvas = document.getElementById("gameCanvas");
      const ctx = canvas.getContext("2d");

      const lblLevel = document.getElementById("lblLevel");
      const lblScore = document.getElementById("lblScore");
      const lblLives = document.getElementById("lblLives");
      const lblSteam = document.getElementById("lblSteam");
      const lblGate = document.getElementById("lblGate");

      const dailyHudPill = document.getElementById("dailyHudPill");
      const levelEl = document.getElementById("levelEl");
      const scoreEl = document.getElementById("scoreEl");
      const hpBarFill = document.getElementById("hpBarFill");
      const steamBarFill = document.getElementById("steamBarFill");
      const gateBarFill = document.getElementById("gateBarFill");
      const gateProgressText = document.getElementById("gateProgressText");

      const shieldBadge = document.getElementById("shieldBadge");
      const overdriveBadge = document.getElementById("overdriveBadge");
      const chronoBadge = document.getElementById("chronoBadge");

      const fullscreenBtn = document.getElementById("fullscreenBtn");
      const touchToggleBtn = document.getElementById("touchToggleBtn");
      const langBtn = document.getElementById("langBtn");
      const pauseBtn = document.getElementById("pauseBtn");
      const audioBtn = document.getElementById("audioBtn");
      const restartBtn = document.getElementById("restartBtn");

      const introOverlay = document.getElementById("introOverlay");
      const pauseOverlay = document.getElementById("pauseOverlay");
      const dailyVictoryOverlay = document.getElementById("dailyVictoryOverlay");
      const gameoverOverlay = document.getElementById("gameoverOverlay");

      const introTitle = document.getElementById("introTitle");
      const introSubtitle = document.getElementById("introSubtitle");
      const dailyBadgeTag = document.getElementById("dailyBadgeTag");
      const dailyBoilerTitle = document.getElementById("dailyBoilerTitle");
      const dailyStreakPill = document.getElementById("dailyStreakPill");
      const lblDailyMod = document.getElementById("lblDailyMod");
      const dailyModName = document.getElementById("dailyModName");
      const dailyModDesc = document.getElementById("dailyModDesc");
      const lblDailyPuzzle = document.getElementById("lblDailyPuzzle");
      const dailyPuzzleSeq = document.getElementById("dailyPuzzleSeq");
      const dailyPuzzleHint = document.getElementById("dailyPuzzleHint");
      const dailyBestLabel = document.getElementById("dailyBestLabel");
      const dailyHistoryStrip = document.getElementById("dailyHistoryStrip");
      const dailyCountdown = document.getElementById("dailyCountdown");
      const startDailyBtn = document.getElementById("startDailyBtn");
      const copyIntroShareBtn = document.getElementById("copyIntroShareBtn");
      const toggleGuideBtn = document.getElementById("toggleGuideBtn");
      const guideLangSwitch = document.getElementById("guideLangSwitch");
      const guideLangButtons = Array.from(document.querySelectorAll(".guide-lang-btn"));
      const guideList = document.getElementById("guideList");
      const guideMoveText = document.getElementById("guideMoveText");
      const guideShootText = document.getElementById("guideShootText");
      const guideDailyText = document.getElementById("guideDailyText");
      const guideBonusText = document.getElementById("guideBonusText");
      const guideWeatherText = document.getElementById("guideWeatherText");
      const guideSpriteLabels = Array.from(document.querySelectorAll("[data-sprite-label]"));
      const guideSpriteCanvases = Array.from(document.querySelectorAll(".guide-sprite-canvas"));
      const startArcadeBtn = document.getElementById("startArcadeBtn");

      const pauseTitle = document.getElementById("pauseTitle");
      const pauseSubtitle = document.getElementById("pauseSubtitle");
      const resumeGameBtn = document.getElementById("resumeGameBtn");
      const pauseMenuBtn = document.getElementById("pauseMenuBtn");

      const dailyVictoryTitle = document.getElementById("dailyVictoryTitle");
      const dailyVictorySub = document.getElementById("dailyVictorySub");
      const dvLblScore = document.getElementById("dvLblScore");
      const dvScoreVal = document.getElementById("dvScoreVal");
      const dvLblStreak = document.getElementById("dvLblStreak");
      const dvStreakVal = document.getElementById("dvStreakVal");
      const dvLblPuzzle = document.getElementById("dvLblPuzzle");
      const dvPuzzleVal = document.getElementById("dvPuzzleVal");
      const dvSharePreview = document.getElementById("dvSharePreview");
      const dvCopyToast = document.getElementById("dvCopyToast");
      const dvCopyBtn = document.getElementById("dvCopyBtn");
      const dvOvertimeBtn = document.getElementById("dvOvertimeBtn");
      const dvMenuBtn = document.getElementById("dvMenuBtn");

      const goTitle = document.getElementById("goTitle");
      const goSubtitle = document.getElementById("goSubtitle");
      const goLblLevel = document.getElementById("goLblLevel");
      const goLevelVal = document.getElementById("goLevelVal");
      const goLblScore = document.getElementById("goLblScore");
      const goScoreVal = document.getElementById("goScoreVal");
      const goLblExtra = document.getElementById("goLblExtra");
      const goExtraVal = document.getElementById("goExtraVal");
      const goSharePreview = document.getElementById("goSharePreview");
      const goCopyToast = document.getElementById("goCopyToast");
      const goCopyBtn = document.getElementById("goCopyBtn");
      const goRetryBtn = document.getElementById("goRetryBtn");
      const goMenuBtn = document.getElementById("goMenuBtn");
      const goRankMsg = document.getElementById("goRankMsg");
      const goNameLabel = document.getElementById("goNameLabel");
      const goNameInput = document.getElementById("goNameInput");
      const boardTabDaily = document.getElementById("boardTabDaily");
      const boardTabArcade = document.getElementById("boardTabArcade");
      const thName = document.getElementById("thName");
      const thScore = document.getElementById("thScore");
      const thSector = document.getElementById("thSector");
      const thExtra = document.getElementById("thExtra");
      const goBoardBody = document.getElementById("goBoardBody");

      const controlsHint = document.getElementById("controlsHint");
      const touchControls = document.getElementById("touchControls");
      const joystickZone = document.getElementById("joystickZone");
      const joystickStick = document.getElementById("joystickStick");
      const btnJump = document.getElementById("btnJump");
      const btnShoot = document.getElementById("btnShoot");

      const STORAGE_KEY = "steampunk_daily_boiler_v1";
      const DAILY_TARGET_SECTOR = 3;

      const PUZZLE_SYMBOLS = {
        gear: { id: "gear", emoji: "⚙️", color: "#ffd24c", bg: "#4a3310", tr: "Altın Dişli", en: "Gold Gear" },
        flame: { id: "flame", emoji: "🔥", color: "#ff7b3b", bg: "#4d1e0e", tr: "Bakır Alev", en: "Copper Flame" },
        bolt: { id: "bolt", emoji: "⚡", color: "#5ce6ff", bg: "#123b4d", tr: "Safir Bobin", en: "Sapphire Coil" },
        chrono: { id: "chrono", emoji: "⏳", color: "#d08cff", bg: "#321947", tr: "Zaman Kumu", en: "Chrono Sand" }
      };

      const DAILY_MUTATORS = [
        {
          id: "lowGravity",
          icon: "🎈",
          trName: "Alçak Yerçekimi Kazanı",
          trDesc: "Yerçekimi %35 hafif! Yüksek zıplamalar, ekstra hava dronu.",
          enName: "Low-Gravity Boiler",
          enDesc: "35% lighter gravity! High leaps, extra aerial drones."
        },
        {
          id: "twinBarrel",
          icon: "🔫",
          trName: "Çift Namlu Protokolü",
          trDesc: "Kalıcı çift buhar atışı! Dayanıklı düşmanlar, +%20 puan.",
          enName: "Twin-Barrel Protocol",
          enDesc: "Permanent twin shots! Tougher enemies, +20% score."
        },
        {
          id: "gearMagnet",
          icon: "🧲",
          trName: "Dişli Mıknatısı",
          trDesc: "Dişliler sana çekilir ve 2x Geçit verir; düşmanlar %20 hızlı!",
          enName: "Gear Magnet Rush",
          enDesc: "Gears pull toward you for 2x Gate progress; enemies 20% faster!"
        },
        {
          id: "clockworkSiege",
          icon: "🛡️",
          trName: "Saatli Kuşatma",
          trDesc: "Zırhlı dalgalar (+1 düşman canı), sık Kalkan/Zaman kapsülü, +%35 puan!",
          enName: "Clockwork Siege",
          enDesc: "Armored waves (+1 enemy HP), extra Shield/Chrono drops, +35% score!"
        },
        {
          id: "steamJetpack",
          icon: "🚀",
          trName: "Buhar Jetpaketi",
          trDesc: "Havada Zıpla tuşunu basılı tutarak buhar iticisiyle süzül!",
          enName: "Steam Jetpack",
          enDesc: "Hold Jump mid-air to hover & boost with steam thrusters!"
        },
        {
          id: "lanternMist",
          icon: "🏮",
          trName: "Sisli Fener Nöbeti",
          trDesc: "Yoğun atölye sisi! Fenerin önünü aydınlatır, +%35 puan.",
          enName: "Lantern in the Mist",
          enDesc: "Dense workshop fog! Brass headlamp lights ahead, +35% score."
        }
      ];

      const BOILER_ADJ_TR = ["Kızıl", "Bakır", "Saatli", "Demir", "Pirinç", "Buharlı", "Fırtına", "Zümrüt"];
      const BOILER_NOUN_TR = ["Vana", "Türbin", "Çark", "Kazan", "Piston", "Pusula", "Sarkaç", "Zırh"];
      const BOILER_ADJ_EN = ["Crimson", "Copper", "Clockwork", "Iron", "Brass", "Steam", "Storm", "Emerald"];
      const BOILER_NOUN_EN = ["Valve", "Turbine", "Gear", "Boiler", "Piston", "Compass", "Pendulum", "Aegis"];

      const i18n = {
        tr: {
          pageTitle: "Clockwork Extinction",
          langBtn: "Dil: TR",
          fullscreenEnter: "Tam Ekran",
          fullscreenExit: "Ekrandan Çık",
          touchOn: "Dokunmatik: Açık",
          touchOff: "Dokunmatik: Kapalı",
          level: "Sektör",
          score: "Puan",
          lives: "Can",
          steam: "Buhar",
          gate: "Geçit",
          shieldBadge: (hits) => `Kalkan x${hits}`,
          overdriveBadge: (s) => `Aşırı Yük ${s}s`,
          chronoBadge: (s) => `Zaman ${s}s`,
          pause: "Duraklat",
          resume: "Devam Et",
          soundOn: "Ses: Açık",
          soundOff: "Ses: Kapalı",
          restart: "Yeniden",
          introTitle: "Clockwork Extinction",
          introSubtitle: "Her gün yenilenen Günün Kazanı mücadelesine katıl, saatli vana bulmacasını çöz ve Reddit skor kartını paylaş!",
          dailyBadgeTag: "GÜNÜN OYUNU",
          dailyBoilerName: (num, adj, noun) => `Günün Kazanı #${num}: ${adj} ${noun}`,
          dailyHudTag: (num) => `🔥 Günlük #${num}`,
          streakText: (n) => `🔥 ${n} Gün Seri`,
          lblDailyMod: "GÜNÜN MODU",
          lblDailyPuzzle: "GÜNÜN BULMACASI (VANA ŞİFRESİ)",
          puzzleSolvedTag: "✅ Bugünkü şifre çözüldü! (+150 Bonus)",
          puzzlePendingTag: "Oyunda parlayan sembollere sırayla dokun!",
          dailyBest: (s, done) => `Bugünkü En İyi: ${s}${done ? " ✅" : ""}`,
          countdownLabel: (hms) => `Sonraki: ${hms}`,
          playDailyBtn: (done) => done ? "🔥 Günlük Rekoru Geliştir" : "🔥 Günün Kazanını Oyna",
          copyShortBtn: "📋 Paylaş",
          toggleGuideBtn: "Nasıl Oynanır? (Kılavuzu Göster / Gizle)",
          playArcadeBtn: "⚙️ Klasik Macera (Arcade)",
          guideMove: "<strong>Hareket &amp; Zıpla:</strong> Mobil joystick veya <strong>A/D / Yön Tuşları</strong> ile ilerle; <strong>ZIPLA</strong> veya <strong>W / Yukarı Ok / Boşluk</strong> ile zıpla. Yara aldıkça zıplama gücün azalır!",
          guideShoot: "<strong>Buhar Atışı:</strong> <strong>ATEŞ</strong> veya <strong>F</strong> ile buhar mermisi göndererek ateşli testere-droneları, zombileri, dinazorları, yaratıkları ve meteorları vur.",
          guideDaily: "<strong>Günün Kazanı &amp; Bulmacası:</strong> Günlük modda herkes aynı tarih tohumu (seed) ve aynı günlük modla oynar. 3. Sektör Geçidi'ni geçerek serini (streak) uzat; ayrıca havada süzülen <strong>3 sembollü Vana Şifresini</strong> sırayla toplayıp +150 bonus ve Can kazan!",
          guideBonus: "<strong>Uzun Süreli Bonuslar:</strong> Kanatlı <strong>Yaşam İksiri</strong> (+1 Can), <strong>Buhar Kalkanı</strong> (3 darbe korur), <strong>Aşırı Yük</strong> (18 sn çift güçlü atış) ve <strong>Zaman Çarkı</strong> (15 sn düşmanları yavaşlatır) topla!",
          guideWeather: "<strong>Hava, Sis &amp; Engeller:</strong> Sürüklenen <strong>Sis</strong> katmanları ve <strong>Yağmur/Kar</strong> değişir; ileriki seviyelerde <strong>Çivili Barikatlar, Buhar Vanaları, Testere Direkleri</strong>, <strong>Zombiler</strong> ve <strong>Dinazorlar</strong> çıkar!",
          pauseTitle: "Oyun Duraklatıldı",
          pauseSubtitle: "Kaldığın yerden devam etmek için aşağıdaki butona bas veya <strong>P / Esc</strong> tuşuna tıkla.",
          mainMenuBtn: "Ana Menü",
          dailyVictoryTitle: "👑 GÜNÜN KAZANI TAMAMLANDI!",
          dailyVictorySub: "3. Sektör Geçidi aşıldı ve günlük serin kaydedildi! Sonucunu Reddit yorumları için kopyala veya Uzatmalarda rekor kır.",
          dvOvertimeBtn: "🚀 Uzatmalara Geç (Sektör 4+)",
          copyRedditBtn: "📋 Reddit İçin Kopyala",
          copiedToast: "✅ Reddit skor kartı panoya kopyalandı!",
          copyFailedToast: "Yukarıdaki metni seçip kopyalayabilirsin.",
          retryBtn: "Tekrar Oyna",
          goTitle: "OYUN BİTTİ",
          goDailySub: (num, won) => won
            ? `Günün Kazanı #${num} Uzatma turu tamamlandı!`
            : `Günün Kazanı #${num} — 3. Sektör hedefine ulaşamadın, tekrar deneyebilirsin!`,
          goArcadeSub: "Atölye göklerindeki klasik maceran sona erdi.",
          lblBest: "En İyi",
          lblStreak: "Seri",
          lblPuzzle: "Bulmaca",
          boardTabDaily: (num) => `🔥 Günlük #${num} (Bugün)`,
          boardTabArcade: "⚙️ Klasik (Tüm Zamanlar)",
          colName: "İsim",
          colScore: "Puan",
          colSector: "Sektör",
          colDate: "Tarih",
          colPuzzle: "Bulmaca",
          nameLabel: "İsmin:",
          namePlaceholder: "İsmini yaz",
          defaultName: "Oyuncu",
          newRecord: "🏆 YENİ REKOR! Tablonun zirvesindesin!",
          rankMsg: (r) => `🏅 Skor tablosunda ${r}. sıradasın!`,
          notRanked: "İlk 10'a giremedin — bir daha dene!",
          emptyBoard: "Henüz skor yok. İlk rekoru sen kır!",
          shootBtn: "ATEŞ",
          jumpBtn: "ZIPLA",
          controlsHint: "<strong>Klavye:</strong> A/D (Hareket) &bull; W/Boşluk (Zıpla) &bull; F (Ateş) &bull; P/Esc (Duraklat) &bull; Tam Ekran Butonu",
          gateLabel: "GEÇİT KAPI",
          gateOpenBanner: "Geçit Kapısı Açıldı! Yeni sektör için sağdaki kapıdan geç.",
          levelBanner: (lvl, name, weather) => `SEKTÖR ${lvl} — ${name} (${weather})`,
          bonusLife: "+1 Ekstra Can ve +30 Geçiş Bonusu!",
          healPickupBanner: "+1 CAN İKSİRİ!",
          shieldPickupBanner: "BUHAR KALKANI AKTİF (3 DARBE KORUR)!",
          overdrivePickupBanner: "AŞIRI YÜK: 18 SN ÇİFT GÜÇLÜ ATIŞ!",
          chronoPickupBanner: "ZAMAN ÇARKI: 15 SN DÜŞMANLAR YAVAŞLADI!",
          puzzleStepBanner: (step) => `VANA ŞİFRESİ ${step}/3 KİLİTLENDİ!`,
          puzzleSolvedBanner: "🧩 KAZAN BULMACASI ÇÖZÜLDÜ! +150 PUAN & ÖDÜL!",
          puzzleWrongBanner: "YANLIŞ RÖLE! ŞİFRE SIFIRLANDI!",
          floatPuzzleStep: (s) => `ŞİFRE ${s}/3!`,
          floatPuzzleWin: "🧩 +150 ÇÖZÜLDÜ!",
          floatPuzzleWrong: "YANLIŞ!",
          shieldSavedBanner: (left) => left > 0 ? `KALKAN DARBEYİ EMDİ! (${left} hak kaldı)` : "KALKAN SON DARBEYİ EMİP SENİ KORUDU!",
          floatHeal: "+1 CAN",
          floatMaxHeal: "+35 PUAN",
          floatShield: "KALKAN!",
          floatOverdrive: "AŞIRI YÜK!",
          floatChrono: "ZAMAN YAVAŞ!",
          floatJumpWeak: "ZIPLAMA ZAYIFLADI!",
          puzzleCanvasLabel: "ŞİFRE",
          puzzleCanvasSolved: "ÇÖZÜLDÜ",
          overtimeTag: "UZATMA",
          weathers: { Yağmur: "Yağmur", Kar: "Kar", Sis: "Sis" },
          zones: {
            "Fırtınalı Liman": "Fırtınalı Liman",
            "Kışlık Saat Kulesi": "Kışlık Saat Kulesi",
            "Puslu Kazan Vadisi": "Puslu Kazan Vadisi"
          }
        },
        en: {
          pageTitle: "Clockwork Extinction",
          langBtn: "Lang: EN",
          fullscreenEnter: "Fullscreen",
          fullscreenExit: "Exit Full",
          touchOn: "Touch: On",
          touchOff: "Touch: Off",
          level: "Sector",
          score: "Score",
          lives: "HP",
          steam: "Steam",
          gate: "Gate",
          shieldBadge: (hits) => `Shield x${hits}`,
          overdriveBadge: (s) => `Overdrive ${s}s`,
          chronoBadge: (s) => `Chrono ${s}s`,
          pause: "Pause",
          resume: "Resume",
          soundOn: "Sound: On",
          soundOff: "Sound: Off",
          restart: "Restart",
          introTitle: "Clockwork Extinction",
          introSubtitle: "Play the daily shifting Boiler Challenge, crack the clockwork valve puzzle, build your streak, and share your Reddit card!",
          dailyBadgeTag: "GAME OF THE DAY",
          dailyBoilerName: (num, adj, noun) => `Daily Boiler #${num}: ${adj} ${noun}`,
          dailyHudTag: (num) => `🔥 Daily #${num}`,
          streakText: (n) => `🔥 ${n}d Streak`,
          lblDailyMod: "DAILY MODE",
          lblDailyPuzzle: "DAILY PUZZLE (VALVE CIPHER)",
          puzzleSolvedTag: "✅ Today's cipher cracked! (+150 Bonus)",
          puzzlePendingTag: "Touch the glowing symbols in order during the run!",
          dailyBest: (s, done) => `Today's Best: ${s}${done ? " ✅" : ""}`,
          countdownLabel: (hms) => `Next: ${hms}`,
          playDailyBtn: (done) => done ? "🔥 Beat Daily High Score" : "🔥 Play Daily Boiler",
          copyShortBtn: "📋 Share",
          toggleGuideBtn: "How to Play (Show / Hide Guide)",
          playArcadeBtn: "⚙️ Classic Adventure (Arcade)",
          guideMove: "<strong>Move &amp; Jump:</strong> Move with the on-screen joystick or <strong>A/D / Arrow Keys</strong>; jump with <strong>JUMP</strong> or <strong>W / Up Arrow / Space</strong>. Taking damage weakens your jump!",
          guideShoot: "<strong>Steam Blast:</strong> Press <strong>SHOOT</strong> or <strong>F</strong> to fire steam shots at clockwork saw-drones, zombies, dinosaurs, creatures, and meteors.",
          guideDaily: "<strong>Daily Boiler &amp; Puzzle:</strong> Everyone plays the exact same daily seed & mutator! Clear Sector 3 Gate to extend your streak, and collect the floating <strong>3-symbol Valve Cipher</strong> in order for +150 bonus & HP!",
          guideBonus: "<strong>Longer Bonuses:</strong> Catch winged <strong>Life Elixirs</strong> (+1 HP), <strong>Steam Shields</strong> (3 hits), <strong>Overdrive Cores</strong> (18s twin shots), and <strong>Chrono Watches</strong> (15s slow-mo)!",
          guideWeather: "<strong>Weather, Fog &amp; Obstacles:</strong> Drifting <strong>Fog</strong>, <strong>Rain</strong>, and <strong>Snow</strong> shift across zones; later sectors add barricades, steam vents, and mechanical dinosaurs!",
          pauseTitle: "Game Paused",
          pauseSubtitle: "Click below to continue or press <strong>P / Esc</strong>.",
          mainMenuBtn: "Main Menu",
          dailyVictoryTitle: "👑 DAILY BOILER COMPLETED!",
          dailyVictorySub: "Sector 3 Gate cleared and your daily streak is saved! Copy your card for Reddit or push into Overtime for a record score.",
          dvOvertimeBtn: "🚀 Enter Overtime (Sector 4+)",
          copyRedditBtn: "📋 Copy for Reddit",
          copiedToast: "✅ Reddit score card copied to clipboard!",
          copyFailedToast: "Select and copy the card text above.",
          retryBtn: "Play Again",
          goTitle: "GAME OVER",
          goDailySub: (num, won) => won
            ? `Daily Boiler #${num} Overtime run finished!`
            : `Daily Boiler #${num} — Didn't reach Sector 3 Gate yet, try again!`,
          goArcadeSub: "Your classic workshop skies run has ended.",
          lblBest: "Best",
          lblStreak: "Streak",
          lblPuzzle: "Puzzle",
          boardTabDaily: (num) => `🔥 Daily #${num} (Today)`,
          boardTabArcade: "⚙️ Classic (All-Time)",
          colName: "Name",
          colScore: "Score",
          colSector: "Sector",
          colDate: "Date",
          colPuzzle: "Puzzle",
          nameLabel: "Your name:",
          namePlaceholder: "Type your name",
          defaultName: "Player",
          newRecord: "🏆 NEW HIGH SCORE! You're on top!",
          rankMsg: (r) => `🏅 You placed #${r} on the leaderboard!`,
          notRanked: "Didn't make the top 10 — try again!",
          emptyBoard: "No scores yet. Set the first record!",
          shootBtn: "SHOOT",
          jumpBtn: "JUMP",
          controlsHint: "<strong>Keyboard:</strong> A/D (Move) &bull; W/Space (Jump) &bull; F (Shoot) &bull; P/Esc (Pause) &bull; Fullscreen Button",
          gateLabel: "GATE",
          gateOpenBanner: "Gate Opened! Pass through the gate on the right for the next sector.",
          levelBanner: (lvl, name, weather) => `SECTOR ${lvl} — ${name} (${weather})`,
          bonusLife: "+1 Extra Life & +30 Gate Bonus!",
          healPickupBanner: "+1 LIFE ELIXIR!",
          shieldPickupBanner: "STEAM SHIELD ACTIVE (3 HITS)!",
          overdrivePickupBanner: "OVERDRIVE: 18s TWIN POWER SHOTS!",
          chronoPickupBanner: "CHRONO WATCH: 15s ENEMIES SLOWED!",
          puzzleStepBanner: (step) => `VALVE CIPHER ${step}/3 LOCKED!`,
          puzzleSolvedBanner: "🧩 DAILY PUZZLE CRACKED! +150 PTS & REWARD!",
          puzzleWrongBanner: "WRONG RELAY! CIPHER RESET!",
          floatPuzzleStep: (s) => `CIPHER ${s}/3!`,
          floatPuzzleWin: "🧩 +150 CRACKED!",
          floatPuzzleWrong: "WRONG!",
          shieldSavedBanner: (left) => left > 0 ? `SHIELD ABSORBED HIT! (${left} left)` : "SHIELD ABSORBED THE FINAL HIT!",
          floatHeal: "+1 HP",
          floatMaxHeal: "+35 PTS",
          floatShield: "SHIELD!",
          floatOverdrive: "OVERDRIVE!",
          floatChrono: "SLOW-MO!",
          floatJumpWeak: "JUMP WEAKENED!",
          puzzleCanvasLabel: "CIPHER",
          puzzleCanvasSolved: "CRACKED",
          overtimeTag: "OVERTIME",
          weathers: { Yağmur: "Rain", Kar: "Snow", Sis: "Fog" },
          zones: {
            "Fırtınalı Liman": "Stormy Harbor",
            "Kışlık Saat Kulesi": "Winter Clocktower",
            "Puslu Kazan Vadisi": "Misty Boiler Valley"
          }
        }
      };

      let currentLang = "tr";
      function t() {
        return i18n[currentLang];
      }

      const GUIDE_I18N = {
        tr: {
          ariaLabel: "Kılavuz Dili",
          toggleGuideBtn: i18n.tr.toggleGuideBtn,
          guideMove: i18n.tr.guideMove,
          guideShoot: i18n.tr.guideShoot,
          guideDaily: i18n.tr.guideDaily,
          guideBonus: i18n.tr.guideBonus,
          guideWeather: i18n.tr.guideWeather,
          sprites: {
            hero: "Buhar Askeri (Sen)",
            drone: "Testere-Drone",
            zombie: "Zombi",
            rex: "Mekanik T-Rex",
            ptero: "Uçan Ptero",
            creature: "Buhar Yaratığı",
            meteor: "Meteor",
            gearCollect: "Altın Dişli (Geçit)",
            relayGear: "Altın Dişli Rölesi",
            relayFlame: "Bakır Alev Rölesi",
            relayBolt: "Safir Bobin Rölesi",
            relayChrono: "Zaman Kumu Rölesi",
            heal: "Yaşam İksiri (+1 Can)",
            shield: "Buhar Kalkanı (3 Darbe)",
            overdrive: "Aşırı Yük (Çift Atış)",
            chrono: "Zaman Çarkı (Yavaşlat)",
            spikeBarricade: "Çivili Barikat (Kır/Zıpla)",
            steamVent: "Buhar Vanası (Kaç)",
            sawPost: "Testere Direği (Zıpla)",
            teslaArc: "Tesla Arkı (Altından Geç)"
          }
        },
        en: {
          ariaLabel: "Guide Language",
          toggleGuideBtn: i18n.en.toggleGuideBtn,
          guideMove: i18n.en.guideMove,
          guideShoot: i18n.en.guideShoot,
          guideDaily: i18n.en.guideDaily,
          guideBonus: i18n.en.guideBonus,
          guideWeather: i18n.en.guideWeather,
          sprites: {
            hero: "Steam Soldier (You)",
            drone: "Saw-Drone",
            zombie: "Zombie",
            rex: "Mecha T-Rex",
            ptero: "Sky Ptero",
            creature: "Steam Beast",
            meteor: "Meteor",
            gearCollect: "Gold Gear (Gate)",
            relayGear: "Gold Gear Relay",
            relayFlame: "Copper Flame Relay",
            relayBolt: "Sapphire Coil Relay",
            relayChrono: "Chrono Sand Relay",
            heal: "Life Elixir (+1 HP)",
            shield: "Steam Shield (3 Hits)",
            overdrive: "Overdrive (Twin Shot)",
            chrono: "Chrono Watch (Slow-Mo)",
            spikeBarricade: "Spike Barricade",
            steamVent: "Steam Vent (Avoid)",
            sawPost: "Saw Post (Jump)",
            teslaArc: "Tesla Arc (Duck/Pass)"
          }
        },
        de: {
          ariaLabel: "Anleitungssprache",
          toggleGuideBtn: "Spielanleitung (Anzeigen / Ausblenden)",
          guideMove: "<strong>Bewegen &amp; Springen:</strong> Steuere mit dem Joystick oder <strong>A/D / Pfeiltasten</strong>; springe mit <strong>SPRINGEN</strong> oder <strong>W / Pfeil hoch / Leertaste</strong>. Schaden schwächt deine Sprungkraft!",
          guideShoot: "<strong>Dampfschuss:</strong> Drücke <strong>FEUER</strong> oder <strong>F</strong>, um Dampfgeschosse auf Sägedrohnen, Zombies, Dinosaurier, Kreaturen und Meteore abzufeuern.",
          guideDaily: "<strong>Tageskessel &amp; Rätsel:</strong> Im Tagesmodus spielen alle denselben Seed &amp; Modifikator! Erreiche Sektor-3-Tor für deine Serie und sammle die <strong>3-Symbol-Ventilchiffre</strong> in der richtigen Reihenfolge für +150 Bonus &amp; Leben!",
          guideBonus: "<strong>Langzeit-Boni:</strong> Schnapp dir geflügelte <strong>Lebenselixiere</strong> (+1 Leben), <strong>Dampfschilde</strong> (3 Treffer), <strong>Überladung</strong> (18 Sek. Doppelschuss) und <strong>Chrono-Zahnräder</strong> (15 Sek. Zeitlupe)!",
          guideWeather: "<strong>Wetter, Nebel &amp; Hindernisse:</strong> Ziehender <strong>Nebel</strong>, <strong>Regen</strong> und <strong>Schnee</strong> wechseln; spätere Sektoren bringen Barrikaden, Dampfventile und mechanische Dinosaurier!",
          sprites: {
            hero: "Dampfsoldat (Du)",
            drone: "Sägedrohne",
            zombie: "Zombie",
            rex: "Mecha-T-Rex",
            ptero: "Flug-Ptero",
            creature: "Dampfbestie",
            meteor: "Meteor",
            gearCollect: "Goldzahnrad (Tor)",
            relayGear: "Goldzahnrad-Relais",
            relayFlame: "Kupferflamme-Relais",
            relayBolt: "Saphirspule-Relais",
            relayChrono: "Chronosand-Relais",
            heal: "Lebenselixier (+1 LP)",
            shield: "Dampfschild (3 Treffer)",
            overdrive: "Überladung (Doppelschuss)",
            chrono: "Chrono-Uhr (Zeitlupe)",
            spikeBarricade: "Stachelbarrikade",
            steamVent: "Dampfventil (Meiden)",
            sawPost: "Sägepfosten (Springen)",
            teslaArc: "Tesla-Bogen"
          }
        },
        fr: {
          ariaLabel: "Langue du guide",
          toggleGuideBtn: "Comment jouer (Afficher / Masquer le guide)",
          guideMove: "<strong>Déplacement &amp; Saut :</strong> Avancez avec le joystick ou <strong>A/D / Flèches</strong> ; sautez avec <strong>SAUTER</strong> ou <strong>W / Flèche haut / Espace</strong>. Subir des dégâts réduit votre hauteur de saut !",
          guideShoot: "<strong>Tir de vapeur :</strong> Appuyez sur <strong>TIR</strong> ou <strong>F</strong> pour tirer sur les drones-scies, zombies, dinosaures, créatures et météores.",
          guideDaily: "<strong>Chaudière du Jour &amp; Énigme :</strong> Tout le monde joue la même graine et le même modificateur quotidien ! Passez le Portail du Secteur 3 pour prolonger votre série et collectez le <strong>Code Valve à 3 symboles</strong> dans l'ordre pour +150 pts &amp; 1 Vie !",
          guideBonus: "<strong>Bonus durables :</strong> Attrapez les <strong>Élixirs de vie</strong> (+1 Vie), <strong>Boucliers vapeur</strong> (3 coups), <strong>Surcharge</strong> (18 s tir double) et <strong>Rouages Chrono</strong> (15 s ralenti) !",
          guideWeather: "<strong>Météo, Brouillard &amp; Obstacles :</strong> <strong>Brouillard</strong>, <strong>Pluie</strong> et <strong>Neige</strong> évoluent selon les zones ; les secteurs avancés ajoutent barricades, valves de vapeur et dinosaures mécaniques !",
          sprites: {
            hero: "Soldat vapeur (Toi)",
            drone: "Drone-scie",
            zombie: "Zombie",
            rex: "T-Rex méca",
            ptero: "Ptéro volant",
            creature: "Bête vapeur",
            meteor: "Météore",
            gearCollect: "Rouage d'or (Portail)",
            relayGear: "Relais Rouage d'or",
            relayFlame: "Relais Flamme cuivre",
            relayBolt: "Relais Bobine saphir",
            relayChrono: "Relais Sable Chrono",
            heal: "Élixir de vie (+1 Vie)",
            shield: "Bouclier vapeur (3 coups)",
            overdrive: "Surcharge (Tir double)",
            chrono: "Montre Chrono (Ralenti)",
            spikeBarricade: "Barricade à pointes",
            steamVent: "Valve vapeur (Éviter)",
            sawPost: "Poteau scie (Sauter)",
            teslaArc: "Arc Tesla"
          }
        },
        es: {
          ariaLabel: "Idioma de la guía",
          toggleGuideBtn: "¿Cómo jugar? (Mostrar / Ocultar guía)",
          guideMove: "<strong>Moverse y Saltar:</strong> Muévete con el joystick o <strong>A/D / Flechas</strong>; salta con <strong>SALTAR</strong> o <strong>W / Flecha arriba / Espacio</strong>. ¡Recibir daño debilita tu salto!",
          guideShoot: "<strong>Disparo de vapor:</strong> Pulsa <strong>DISPARAR</strong> o <strong>F</strong> para lanzar proyectiles de vapor contra drones sierra, zombis, dinosaurios, criaturas y meteoros.",
          guideDaily: "<strong>Caldera Diaria y Acertijo:</strong> ¡Todos juegan la misma semilla y modificador del día! Supera la Puerta del Sector 3 para ampliar tu racha y recoge en orden el <strong>Código de Válvula de 3 símbolos</strong> para ganar +150 pts y 1 Vida.",
          guideBonus: "<strong>Bonos duraderos:</strong> Atrapa <strong>Elixires de vida</strong> (+1 Vida), <strong>Escudos de vapor</strong> (3 golpes), <strong>Sobrecarga</strong> (18 s disparo doble) y <strong>Relojes Chrono</strong> (15 s cámara lenta).",
          guideWeather: "<strong>Clima, Niebla y Obstáculos:</strong> La <strong>Niebla</strong>, <strong>Lluvia</strong> y <strong>Nieve</strong> cambian por zona; ¡en sectores avanzados aparecen barricadas, válvulas de vapor y dinosaurios mecánicos!",
          sprites: {
            hero: "Soldado de vapor (Tú)",
            drone: "Dron sierra",
            zombie: "Zombi",
            rex: "T-Rex meca",
            ptero: "Ptero aéreo",
            creature: "Bestia vapor",
            meteor: "Meteoro",
            gearCollect: "Engranaje (Puerta)",
            relayGear: "Relé Engranaje oro",
            relayFlame: "Relé Llama cobre",
            relayBolt: "Relé Bobina zafiro",
            relayChrono: "Relé Arena Chrono",
            heal: "Elixir vida (+1 Vida)",
            shield: "Escudo vapor (3 golpes)",
            overdrive: "Sobrecarga (Doble tiro)",
            chrono: "Reloj Chrono (Lento)",
            spikeBarricade: "Barricada con pinchos",
            steamVent: "Válvula vapor (Evitar)",
            sawPost: "Poste sierra (Saltar)",
            teslaArc: "Arco Tesla"
          }
        }
      };

      let guideLang = "tr";

      // === DAILY SEED, PERSISTENCE & CONFIG ===
      function getLocalDateKey(dateObj = new Date()) {
        const y = dateObj.getFullYear();
        const m = String(dateObj.getMonth() + 1).padStart(2, "0");
        const d = String(dateObj.getDate()).padStart(2, "0");
        return `${y}-${m}-${d}`;
      }

      function shiftDateKey(dateKey, deltaDays) {
        const [y, m, d] = dateKey.split("-").map(Number);
        const dt = new Date(y, m - 1, d + deltaDays);
        return getLocalDateKey(dt);
      }

      function getDailyNumber(dateKey) {
        const [y, m, d] = dateKey.split("-").map(Number);
        const utcDay = Date.UTC(y, m - 1, d);
        const epoch = Date.UTC(2026, 9, 1); // 2026-10-01
        return Math.max(1, Math.floor((utcDay - epoch) / 86400000) + 1);
      }

      function hashString(str) {
        let h = 2166136261 >>> 0;
        for (let i = 0; i < str.length; i++) {
          h ^= str.charCodeAt(i);
          h = Math.imul(h, 16777619);
        }
        return h >>> 0;
      }

      function mulberry32(seed) {
        let a = seed >>> 0;
        return function () {
          a = (a + 0x6D2B79F5) >>> 0;
          let z = Math.imul(a ^ (a >>> 15), 1 | a);
          z = (z + Math.imul(z ^ (z >>> 7), 61 | z)) ^ z;
          return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
        };
      }

      function getDailyConfig(dateKey) {
        const rng = mulberry32(hashString("steampunk-boiler-" + dateKey));
        const mutator = DAILY_MUTATORS[Math.floor(rng() * DAILY_MUTATORS.length)];
        const pool = ["gear", "flame", "bolt", "chrono"];
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(rng() * (i + 1));
          const tmp = pool[i];
          pool[i] = pool[j];
          pool[j] = tmp;
        }
        const puzzleSequence = pool.slice(0, 3);
        const adjIdx = Math.floor(rng() * BOILER_ADJ_TR.length);
        const nounIdx = Math.floor(rng() * BOILER_NOUN_TR.length);
        const startZoneOffset = mutator.id === "lanternMist" ? 2 : Math.floor(rng() * 3);
        return {
          dateKey,
          number: getDailyNumber(dateKey),
          seed: hashString("run-" + dateKey),
          mutator,
          puzzleSequence,
          adjIdx,
          nounIdx,
          startZoneOffset
        };
      }

      function loadDailyStore() {
        const empty = {
          streak: 0,
          bestStreak: 0,
          totalDailyWins: 0,
          lastWonDate: null,
          arcadeBestScore: 0,
          history: {}
        };
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return empty;
          const parsed = JSON.parse(raw);
          return Object.assign(empty, parsed, {
            history: parsed && typeof parsed.history === "object" && parsed.history ? parsed.history : {}
          });
        } catch (err) {
          return empty;
        }
      }

      function saveDailyStore(store) {
        try {
          const keysList = Object.keys(store.history).sort();
          if (keysList.length > 35) {
            for (let i = 0; i < keysList.length - 35; i++) {
              delete store.history[keysList[i]];
            }
          }
          if (store.leaderboard && store.leaderboard.daily) {
            const boardKeys = Object.keys(store.leaderboard.daily).sort();
            for (let i = 0; i < boardKeys.length - 14; i++) {
              delete store.leaderboard.daily[boardKeys[i]];
            }
          }
          localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
        } catch (err) {
          // Ignore storage restrictions
        }
      }

      function getActiveStreak(store, todayKey) {
        if (!store.lastWonDate) return 0;
        const yesterdayKey = shiftDateKey(todayKey, -1);
        if (store.lastWonDate === todayKey || store.lastWonDate === yesterdayKey) {
          return store.streak || 0;
        }
        return 0;
      }

      let todayKey = getLocalDateKey();
      let dailyConfig = getDailyConfig(todayKey);
      function ensureLeaderboard(store) {
        if (!store.leaderboard || typeof store.leaderboard !== "object") store.leaderboard = {};
        if (!Array.isArray(store.leaderboard.arcade)) store.leaderboard.arcade = [];
        if (!store.leaderboard.daily || typeof store.leaderboard.daily !== "object") store.leaderboard.daily = {};
        if (typeof store.playerName !== "string") store.playerName = "";
        return store;
      }

      let dailyStore = ensureLeaderboard(loadDailyStore());
      let gameplayRng = Math.random;

      function rand() {
        return state.mode === "daily" ? gameplayRng() : Math.random();
      }

      // Dinamik Tam Ekran Çözünürlük Yönetimi
      let viewW = 960;
      let viewH = 540;
      let groundY = viewH - 64;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      const MAX_LIVES = 5;
      const keys = {};
      let joystickXDir = 0;
      let shootHeld = false;
      let jumpHeld = false;
      let isCssPortraitRotated = false;

      const isTouchDevice =
        (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        window.innerWidth <= 920;
      let showTouchControls = isTouchDevice;

      function tryLockLandscape() {
        if (!isTouchDevice) return;
        if (window.screen && window.screen.orientation && window.screen.orientation.lock) {
          window.screen.orientation.lock("landscape").catch(() => {});
        }
      }

      function updateTouchControlsVisibility() {
        touchControls.classList.toggle("hidden-controls", !showTouchControls);
        touchToggleBtn.textContent = showTouchControls ? t().touchOn : t().touchOff;
      }

      touchToggleBtn.addEventListener("click", () => {
        showTouchControls = !showTouchControls;
        updateTouchControlsVisibility();
      });

      function isFullscreenActive() {
        return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      }

      // Reddit gönderisinin içinde (iframe) tarayıcı tam ekranı kullanılamaz; düğmeyi gizle
      let isEmbedded = false;
      try {
        isEmbedded = window.self !== window.top;
      } catch (err) {
        isEmbedded = true;
      }
      if (isEmbedded) {
        fullscreenBtn.style.display = "none";
      }

      function updateFullscreenButton() {
        fullscreenBtn.textContent = isFullscreenActive() ? t().fullscreenExit : t().fullscreenEnter;
      }

      fullscreenBtn.addEventListener("click", () => {
        ensureAudio();
        if (!isFullscreenActive()) {
          const el = document.documentElement;
          const req = el.requestFullscreen || el.webkitRequestFullscreen;
          if (req) {
            Promise.resolve(req.call(el)).then(() => {
              tryLockLandscape();
            }).catch(() => {});
          }
        } else {
          const exit = document.exitFullscreen || document.webkitExitFullscreen;
          if (exit) {
            Promise.resolve(exit.call(document)).catch(() => {});
          }
        }
      });

      document.addEventListener("fullscreenchange", updateFullscreenButton);
      document.addEventListener("webkitfullscreenchange", updateFullscreenButton);

      // Ses Sentezleyici & Coşkulu Dinamik Müzik Motoru
      let audioCtx = null;
      let soundEnabled = true;
      let bgTimer = null;
      let noiseBuffer = null;

      function ensureAudio() {
        if (!audioCtx) {
          const AudioContextClass = window.AudioContext || window.webkitAudioContext;
          if (AudioContextClass) {
            audioCtx = new AudioContextClass();
          }
        }
        if (audioCtx && audioCtx.state === "suspended") {
          audioCtx.resume();
        }
        if (audioCtx && !noiseBuffer) {
          const len = Math.floor(audioCtx.sampleRate * 0.14);
          noiseBuffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
          const data = noiseBuffer.getChannelData(0);
          for (let i = 0; i < len; i++) {
            data[i] = Math.random() * 2 - 1;
          }
        }
      }

      function playTone(freq, duration, type = "sawtooth", gainVal = 0.06, slideTo = null) {
        if (!soundEnabled || !audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (slideTo) {
          osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
        }
        gain.gain.setValueAtTime(gainVal, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + duration);
      }

      function playKick(gainVal = 0.085) {
        if (!soundEnabled || !audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(135, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.13);
        gain.gain.setValueAtTime(gainVal, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.14);
      }

      function playNoisePerc(duration = 0.06, filterFreq = 2600, gainVal = 0.03) {
        if (!soundEnabled || !audioCtx || !noiseBuffer) return;
        const now = audioCtx.currentTime;
        const src = audioCtx.createBufferSource();
        src.buffer = noiseBuffer;
        const filter = audioCtx.createBiquadFilter();
        filter.type = "highpass";
        filter.frequency.setValueAtTime(filterFreq, now);
        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(gainVal, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        src.start(now);
        src.stop(now + duration);
      }

      function playHealSound() {
        playTone(440, 0.11, "sine", 0.06, 587.33);
        setTimeout(() => playTone(587.33, 0.16, "sine", 0.065, 783.99), 100);
      }

      function playBonusSound(kind) {
        if (kind === "heal") {
          playHealSound();
        } else if (kind === "shield") {
          playTone(392, 0.12, "triangle", 0.06, 660);
          setTimeout(() => playTone(660, 0.18, "sine", 0.06, 988), 90);
        } else if (kind === "overdrive") {
          playTone(260, 0.12, "sawtooth", 0.055, 520);
          setTimeout(() => playTone(520, 0.2, "sawtooth", 0.055, 880), 90);
        } else if (kind === "chrono") {
          playTone(720, 0.15, "sine", 0.06, 360);
          setTimeout(() => playTone(480, 0.22, "triangle", 0.055, 240), 110);
        }
      }

      function playPuzzleChime(step) {
        const notes = [523.25, 659.25, 783.99];
        const f = notes[Math.min(notes.length - 1, step - 1)] || 523.25;
        playTone(f, 0.14, "triangle", 0.065, f * 1.18);
        if (step >= 3) {
          setTimeout(() => playTone(783.99, 0.16, "sine", 0.07, 1046.5), 100);
          setTimeout(() => playTone(1046.5, 0.24, "triangle", 0.07, 1318.5), 200);
        }
      }

      function playLevelUpSound() {
        playTone(330, 0.12, "triangle", 0.06, 440);
        setTimeout(() => playTone(440, 0.12, "triangle", 0.06, 554.37), 110);
        setTimeout(() => playTone(554.37, 0.22, "triangle", 0.07, 659.25), 220);
      }

      function startBackgroundLoop() {
        stopBackgroundLoop();
        const calmBass = [110, 110, 146.83, 130.81, 98, 110, 146.83, 164.81];
        const epicBass = [110, 130.81, 146.83, 164.81, 196, 164.81, 146.83, 130.81];
        const epicLead = [440, 523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25];
        let step = 0;

        function scheduleStep() {
          if (!soundEnabled || state.status !== "playing") {
            bgTimer = null;
            return;
          }

          const enemyCount =
            state.drones.length +
            state.zombies.length +
            state.dinosaurs.length +
            state.creatures.length +
            state.meteors.length +
            state.obstacles.length;

          const lowHp = state.lives <= 2;
          const criticalHp = state.lives <= 1;
          const intensity =
            (lowHp ? 1 : 0) +
            (criticalHp ? 1 : 0) +
            (enemyCount >= 3 ? 1 : 0) +
            (enemyCount >= 5 ? 1 : 0) +
            (state.overdriveTimer > 0 ? 1 : 0);

          const slowFactor = state.chronoTimer > 0 ? 0.78 : 1;
          const pitchLift = Math.min(1.32, (1 + (state.level - 1) * 0.04) * slowFactor);

          const activeBass = intensity >= 1 ? epicBass : calmBass;
          const note = activeBass[step % activeBass.length] * pitchLift;

          playTone(note, 0.14, intensity >= 2 ? "sawtooth" : "triangle", intensity >= 1 ? 0.036 : 0.028);

          if (intensity >= 1) {
            if (step % 4 === 0 || (intensity >= 2 && step % 2 === 0)) {
              playKick(criticalHp ? 0.11 : 0.085);
            }
            if (step % 4 === 2) {
              playNoisePerc(0.08, 1200, 0.035);
            } else if (step % 2 === 1) {
              playNoisePerc(0.035, 3600, 0.018);
            }
          } else if (step % 4 === 0) {
            playKick(0.055);
          }

          if (intensity >= 1 || state.level >= 3) {
            const leadNote = epicLead[step % epicLead.length] * pitchLift;
            if (intensity >= 2 || step % 2 === 0) {
              playTone(leadNote, 0.11, "square", intensity >= 2 ? 0.022 : 0.014);
            }
            if (criticalHp && step % 2 === 0) {
              playTone(leadNote * 1.5, 0.07, "triangle", 0.015);
            }
          } else if (step % 2 === 0) {
            playTone(note * 2, 0.07, "square", 0.012);
          }

          step += 1;
          let stepMs = 250;
          if (intensity === 1) stepMs = 205;
          else if (intensity === 2) stepMs = 170;
          else if (intensity >= 3) stepMs = 148;
          if (state.chronoTimer > 0) stepMs = Math.round(stepMs * 1.25);

          bgTimer = setTimeout(scheduleStep, stepMs);
        }

        scheduleStep();
      }

      function stopBackgroundLoop() {
        if (bgTimer) {
          clearTimeout(bgTimer);
          bgTimer = null;
        }
      }

      audioBtn.addEventListener("click", () => {
        ensureAudio();
        soundEnabled = !soundEnabled;
        applyLanguageUI();
        if (soundEnabled && state.status === "playing") {
          startBackgroundLoop();
        } else {
          stopBackgroundLoop();
        }
      });

      const levelPalettes = [
        { top: "#14202b", mid: "#223647", bottom: "#355163", name: "Fırtınalı Liman", weather: "Yağmur", lampColor: "rgba(255, 196, 102, 0.20)" },
        { top: "#172236", mid: "#283b57", bottom: "#3f587a", name: "Kışlık Saat Kulesi", weather: "Kar", lampColor: "rgba(185, 226, 255, 0.18)" },
        { top: "#222422", mid: "#393c38", bottom: "#52564f", name: "Puslu Kazan Vadisi", weather: "Sis", lampColor: "rgba(255, 188, 92, 0.17)" }
      ];

      function createWeatherParticles() {
        const rain = [];
        for (let i = 0; i < 110; i++) {
          rain.push({
            x: Math.random() * 1800,
            y: Math.random() * 700,
            len: 11 + Math.random() * 12,
            vx: -2.2 - Math.random() * 1.2,
            vy: 8.5 + Math.random() * 4
          });
        }

        const snow = [];
        for (let i = 0; i < 95; i++) {
          snow.push({
            x: Math.random() * 1800,
            y: Math.random() * 700,
            r: 2 + Math.random() * 3,
            vx: -0.6 + Math.random() * 1.2,
            vy: 1.4 + Math.random() * 1.6,
            phase: Math.random() * Math.PI * 2
          });
        }

        const fogBanks = [];
        for (let i = 0; i < 16; i++) {
          fogBanks.push({
            x: Math.random() * 1800,
            yRatio: 0.38 + Math.random() * 0.60,
            rx: 95 + Math.random() * 145,
            ry: 24 + Math.random() * 34,
            speed: 0.35 + Math.random() * 0.75,
            alpha: 0.12 + Math.random() * 0.14
          });
        }

        return { rain, snow, fogBanks };
      }

      const weatherParticles = createWeatherParticles();

      function getLevelGoal(level) {
        if (state.mode === "daily") {
          return Math.min(820, 160 + (level - 1) * 90);
        }
        return Math.min(900, 180 + (level - 1) * 100);
      }

      // status: "intro" | "playing" | "paused" | "dailyvictory" | "gameover"
      const state = {
        mode: "daily", // "daily" | "arcade"
        status: "intro",
        level: 1,
        score: 0,
        levelProgress: 0,
        lives: 4,
        steam: 100,
        tick: 0,
        enemyClock: 0,
        bgScroll: 0,
        levelBannerTimer: 0,
        bonusLifeNotice: false,
        noticeBannerTimer: 0,
        noticeBannerText: "",
        noticeBannerColor: "#9effb8",
        shieldHits: 0,
        overdriveTimer: 0,
        chronoTimer: 0,
        shootCooldown: 0,
        muzzleFlashTimer: 0,
        boilerVentTimer: 0,
        jetpackThrust: false,
        capePhase: 0,
        capeSpeed: 0,
        capeWhip: 0,
        capeLastFacing: 1,
        goggleAlert: 0,
        goggleFlash: 0,
        goggleHasTarget: false,
        goggleTargetX: 0,
        goggleTargetY: 0,
        wearingBeanie: false,
        lastBoardResult: null,
        dailyMutatorId: null,
        dailyPuzzleStep: 0,
        dailyPuzzleSolved: false,
        dailyVictoryReached: false,
        dailyOvertime: false,
        journeyEmojis: [],
        puzzleRelays: [],
        gate: {
          active: false,
          x: 786,
          y: groundY - 224,
          w: 148,
          h: 224,
          pulse: 0
        },
        player: {
          x: 115,
          y: groundY - 54,
          w: 40,
          h: 54,
          vx: 0,
          vy: 0,
          onGround: true,
          facing: 1,
          invuln: 0
        },
        projectiles: [],
        drones: [],
        zombies: [],
        dinosaurs: [],
        creatures: [],
        obstacles: [],
        enemyShots: [],
        meteors: [],
        gears: [],
        bonuses: [],
        puffs: [],
        floatingTexts: [],
        bgGears: [
          { rx: 0.16, y: 135, r: 64, teeth: 12, speed: 0.006, color: "rgba(255, 198, 120, 0.11)" },
          { rx: 0.28, y: 185, r: 38, teeth: 9, speed: -0.009, color: "rgba(255, 198, 120, 0.14)" },
          { rx: 0.80, y: 124, r: 76, teeth: 14, speed: -0.005, color: "rgba(255, 198, 120, 0.10)" },
          { rx: 0.68, y: 180, r: 42, teeth: 10, speed: 0.008, color: "rgba(255, 198, 120, 0.13)" }
        ]
      };

      function isMutator(id) {
        return state.mode === "daily" && state.dailyMutatorId === id;
      }

      function getScoreMultiplier() {
        if (state.mode !== "daily") return 1;
        if (state.dailyMutatorId === "twinBarrel") return 1.2;
        if (state.dailyMutatorId === "clockworkSiege" || state.dailyMutatorId === "lanternMist") return 1.35;
        return 1;
      }

      function pushJourneyEmoji(emoji) {
        if (state.journeyEmojis.length >= 10) return;
        state.journeyEmojis.push(emoji);
      }

      function refreshDailyClock() {
        const now = new Date();
        const key = getLocalDateKey(now);
        if (key !== todayKey) {
          todayKey = key;
          dailyConfig = getDailyConfig(todayKey);
          if (state.status === "intro") {
            renderIntroDailyCard();
          }
        }
        const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
        const diffSec = Math.max(0, Math.floor((tomorrow - now) / 1000));
        const hh = String(Math.floor(diffSec / 3600)).padStart(2, "0");
        const mm = String(Math.floor((diffSec % 3600) / 60)).padStart(2, "0");
        const ss = String(diffSec % 60).padStart(2, "0");
        dailyCountdown.textContent = t().countdownLabel(`${hh}:${mm}:${ss}`);
      }

      setInterval(refreshDailyClock, 1000);

      function renderIntroDailyCard() {
        const loc = t();
        const cfg = dailyConfig;
        const mut = cfg.mutator;
        const adj = currentLang === "tr" ? BOILER_ADJ_TR[cfg.adjIdx] : BOILER_ADJ_EN[cfg.adjIdx];
        const noun = currentLang === "tr" ? BOILER_NOUN_TR[cfg.nounIdx] : BOILER_NOUN_EN[cfg.nounIdx];
        const todayRecord = dailyStore.history[cfg.dateKey];
        const activeStreak = getActiveStreak(dailyStore, cfg.dateKey);

        dailyBadgeTag.textContent = loc.dailyBadgeTag;
        dailyBoilerTitle.textContent = loc.dailyBoilerName(cfg.number, adj, noun);
        dailyStreakPill.textContent = loc.streakText(activeStreak);

        lblDailyMod.textContent = loc.lblDailyMod;
        dailyModName.textContent = `${mut.icon} ${currentLang === "tr" ? mut.trName : mut.enName}`;
        dailyModDesc.textContent = currentLang === "tr" ? mut.trDesc : mut.enDesc;

        lblDailyPuzzle.textContent = loc.lblDailyPuzzle;
        dailyPuzzleSeq.textContent = cfg.puzzleSequence.map((id) => PUZZLE_SYMBOLS[id].emoji).join(" → ");
        dailyPuzzleHint.textContent = todayRecord && todayRecord.puzzleSolved
          ? loc.puzzleSolvedTag
          : loc.puzzlePendingTag;

        const bestToday = todayRecord ? todayRecord.bestScore : 0;
        const doneToday = Boolean(todayRecord && todayRecord.completed);
        dailyBestLabel.textContent = loc.dailyBest(bestToday, doneToday);
        startDailyBtn.textContent = loc.playDailyBtn(doneToday);
        copyIntroShareBtn.textContent = loc.copyShortBtn;
        copyIntroShareBtn.classList.toggle("hidden", !todayRecord);

        // 7-day history strip
        dailyHistoryStrip.innerHTML = "";
        for (let offset = -6; offset <= 0; offset++) {
          const dk = shiftDateKey(cfg.dateKey, offset);
          const rec = dailyStore.history[dk];
          const dot = document.createElement("span");
          dot.className = "hist-dot";
          if (offset === 0) dot.classList.add("today");
          if (rec && rec.completed) {
            dot.classList.add("won");
            dot.textContent = "✓";
          } else if (rec) {
            dot.classList.add("tried");
            dot.textContent = "⚙";
          } else {
            dot.textContent = "·";
          }
          dot.title = dk;
          dailyHistoryStrip.appendChild(dot);
        }

        refreshDailyClock();
      }

      function buildRedditShareText(overrideStats = null) {
        const cfg = dailyConfig;
        const mut = cfg.mutator;
        const mutName = currentLang === "tr" ? mut.trName : mut.enName;
        const rec = dailyStore.history[cfg.dateKey] || {};
        const scoreVal = overrideStats ? overrideStats.score : (rec.bestScore || state.score || 0);
        const sectorVal = overrideStats ? overrideStats.sector : (rec.maxSector || state.level || 1);
        const wonVal = overrideStats ? overrideStats.completed : Boolean(rec.completed || state.dailyVictoryReached);
        const puzzleVal = overrideStats ? overrideStats.puzzleSolved : Boolean(rec.puzzleSolved || state.dailyPuzzleSolved);
        const timeline = (overrideStats && overrideStats.timeline && overrideStats.timeline.length)
          ? overrideStats.timeline.join("")
          : ((rec.timeline && rec.timeline.length) ? rec.timeline.join("") : "⚙️");
        const activeStreak = getActiveStreak(dailyStore, cfg.dateKey);

        if (currentLang === "tr") {
          const statusTxt = wonVal ? "Zafer!" : "Deneme";
          const puzzleTxt = puzzleVal ? "✅ Çözüldü" : "❌ Çözülmedi";
          return [
            `⚙️ Clockwork Extinction — Günlük Kazan #${cfg.number} (${cfg.dateKey})`,
            `🧪 Günün Modu: ${mut.icon} ${mutName}`,
            `🧩 Vana Şifresi: ${puzzleTxt} | 🔥 Seri: ${activeStreak} Gün`,
            `🏆 Skor: ${scoreVal} | 🚪 Sektör: ${sectorVal} (${statusTxt})`,
            `📜 Yolculuk: ${timeline}`
          ].join("\n");
        }
        const statusTxt = wonVal ? "Victory!" : "Attempt";
        const puzzleTxt = puzzleVal ? "✅ Cracked" : "❌ Missed";
        return [
          `⚙️ Clockwork Extinction — Daily Boiler #${cfg.number} (${cfg.dateKey})`,
          `🧪 Daily Mode: ${mut.icon} ${mutName}`,
          `🧩 Valve Cipher: ${puzzleTxt} | 🔥 Streak: ${activeStreak}d`,
          `🏆 Score: ${scoreVal} | 🚪 Sector: ${sectorVal} (${statusTxt})`,
          `📜 Journey: ${timeline}`
        ].join("\n");
      }

      function copyTextToClipboard(text, toastEl) {
        const done = () => {
          if (toastEl) toastEl.textContent = t().copiedToast;
        };
        const fail = () => {
          if (toastEl) toastEl.textContent = t().copyFailedToast;
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(() => {
            fallbackCopy(text) ? done() : fail();
          });
        } else {
          fallbackCopy(text) ? done() : fail();
        }
      }

      function fallbackCopy(text) {
        try {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          const ok = document.execCommand("copy");
          document.body.removeChild(ta);
          return ok;
        } catch (err) {
          return false;
        }
      }

      function recordDailyProgress(isVictory = false) {
        if (state.mode !== "daily") return;
        const key = dailyConfig.dateKey;
        const prev = dailyStore.history[key] || {
          bestScore: 0,
          completed: false,
          puzzleSolved: false,
          maxSector: 1,
          mutatorId: dailyConfig.mutator.id,
          timeline: []
        };

        const alreadyWonToday = dailyStore.lastWonDate === key;
        if (isVictory && !alreadyWonToday) {
          const yesterdayKey = shiftDateKey(key, -1);
          dailyStore.streak = dailyStore.lastWonDate === yesterdayKey ? (dailyStore.streak || 0) + 1 : 1;
          dailyStore.bestStreak = Math.max(dailyStore.bestStreak || 0, dailyStore.streak);
          dailyStore.lastWonDate = key;
          dailyStore.totalDailyWins = (dailyStore.totalDailyWins || 0) + 1;
        }

        const isNewBest = state.score >= prev.bestScore;
        prev.bestScore = Math.max(prev.bestScore, state.score);
        prev.completed = prev.completed || isVictory || state.dailyVictoryReached;
        prev.puzzleSolved = prev.puzzleSolved || state.dailyPuzzleSolved;
        prev.maxSector = Math.max(prev.maxSector, state.level);
        if (isNewBest || !prev.timeline || prev.timeline.length === 0) {
          prev.timeline = state.journeyEmojis.slice();
        }
        dailyStore.history[key] = prev;
        saveDailyStore(dailyStore);
      }

      function resizeCanvas() {
        const portraitPhone = isTouchDevice && window.innerHeight > window.innerWidth;
        isCssPortraitRotated = portraitPhone;
        gameFrame.classList.toggle("portrait-landscape", portraitPhone);

        const w = Math.max(320, portraitPhone ? window.innerHeight : window.innerWidth);
        const h = Math.max(240, portraitPhone ? window.innerWidth : window.innerHeight);
        gameFrame.classList.toggle("compact-ui", h <= 540 && w >= 600);
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        const aspect = w / h;
        if (isTouchDevice || h <= 540) {
          viewH = 440;
          viewW = Math.max(680, Math.round(viewH * aspect));
          groundY = viewH - 72;
        } else {
          viewH = 540;
          viewW = Math.max(760, Math.round(viewH * aspect));
          groundY = viewH - 64;
        }

        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);

        state.gate.w = isTouchDevice ? 136 : 152;
        state.gate.h = Math.min(228, Math.max(168, Math.round(groundY * 0.52)));
        state.gate.x = viewW - state.gate.w - 22;
        state.gate.y = groundY - state.gate.h;

        state.player.x = Math.max(12, Math.min(viewW - state.player.w - 12, state.player.x));
        if (state.player.onGround || state.player.y + state.player.h > groundY) {
          state.player.y = groundY - state.player.h;
          state.player.onGround = true;
        }
      }

      window.addEventListener("resize", resizeCanvas);
      window.addEventListener("orientationchange", () => {
        setTimeout(resizeCanvas, 120);
      });

      function updateHpBar() {
        const pct = Math.max(0, Math.min(100, (state.lives / MAX_LIVES) * 100));
        hpBarFill.style.width = pct + "%";
        if (state.lives <= 1) {
          hpBarFill.style.background = "linear-gradient(90deg, #ff4b3e, #ff7b54)";
        } else if (state.lives === 2) {
          hpBarFill.style.background = "linear-gradient(90deg, #ff9f2e, #ffd15c)";
        } else {
          hpBarFill.style.background = "linear-gradient(90deg, #4cd97b, #a8e05f)";
        }
      }

      function applyLanguageUI() {
        const loc = t();
        document.documentElement.lang = currentLang;
        document.title = loc.pageTitle;
        langBtn.textContent = loc.langBtn;

        lblLevel.textContent = loc.level;
        lblScore.textContent = loc.score;
        lblLives.textContent = loc.lives;
        lblSteam.textContent = loc.steam;
        lblGate.textContent = loc.gate;

        pauseBtn.textContent = state.status === "paused" ? loc.resume : loc.pause;
        audioBtn.textContent = soundEnabled ? loc.soundOn : loc.soundOff;
        restartBtn.textContent = loc.restart;

        introTitle.textContent = loc.introTitle;
        introSubtitle.textContent = loc.introSubtitle;
        startArcadeBtn.textContent = loc.playArcadeBtn;

        pauseTitle.textContent = loc.pauseTitle;
        pauseSubtitle.innerHTML = loc.pauseSubtitle;
        resumeGameBtn.textContent = loc.resume;
        pauseMenuBtn.textContent = loc.mainMenuBtn;

        dailyVictoryTitle.textContent = loc.dailyVictoryTitle;
        dailyVictorySub.textContent = loc.dailyVictorySub;
        dvLblScore.textContent = loc.score;
        dvLblStreak.textContent = loc.lblStreak;
        dvLblPuzzle.textContent = loc.lblPuzzle;
        dvCopyBtn.textContent = loc.copyRedditBtn;
        dvOvertimeBtn.textContent = loc.dvOvertimeBtn;
        dvMenuBtn.textContent = loc.mainMenuBtn;

        goTitle.textContent = loc.goTitle;
        goLblLevel.textContent = loc.level;
        goLblScore.textContent = loc.score;
        goCopyBtn.textContent = loc.copyRedditBtn;
        goRetryBtn.textContent = loc.retryBtn;
        goMenuBtn.textContent = loc.mainMenuBtn;

        btnShoot.textContent = loc.shootBtn;
        btnJump.textContent = loc.jumpBtn;
        controlsHint.innerHTML = isEmbedded
          ? loc.controlsHint.replace(/ &bull; (Tam Ekran Butonu|Fullscreen Button)$/, "")
          : loc.controlsHint;

        renderIntroDailyCard();
        updateFullscreenButton();
        updateTouchControlsVisibility();
        updateHud();
        if (state.status === "dailyvictory") populateDailyVictoryModal();
        if (state.status === "gameover") populateGameOverModal();
      }

      function applyGuideLanguageUI() {
        const g = GUIDE_I18N[guideLang] || GUIDE_I18N.tr;
        guideLangSwitch.setAttribute("aria-label", g.ariaLabel);
        toggleGuideBtn.textContent = g.toggleGuideBtn;
        guideMoveText.innerHTML = g.guideMove;
        guideShootText.innerHTML = g.guideShoot;
        guideDailyText.innerHTML = g.guideDaily;
        guideBonusText.innerHTML = g.guideBonus;
        guideWeatherText.innerHTML = g.guideWeather;

        if (g.sprites) {
          guideSpriteLabels.forEach((el) => {
            const key = el.dataset.spriteLabel;
            if (key && g.sprites[key]) {
              el.textContent = g.sprites[key];
            }
          });
        }

        guideLangButtons.forEach((btn) => {
          const active = btn.dataset.guideLang === guideLang;
          btn.classList.toggle("active", active);
          btn.setAttribute("aria-pressed", active ? "true" : "false");
        });
      }

      langBtn.addEventListener("click", () => {
        ensureAudio();
        currentLang = currentLang === "tr" ? "en" : "tr";
        applyLanguageUI();
      });

      toggleGuideBtn.addEventListener("click", () => {
        guideList.classList.toggle("hidden");
        toggleGuideBtn.setAttribute("aria-expanded", guideList.classList.contains("hidden") ? "false" : "true");
      });

      guideLangButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextLang = btn.dataset.guideLang;
          if (!nextLang || !GUIDE_I18N[nextLang]) return;
          guideLang = nextLang;
          applyGuideLanguageUI();
          if (guideList.classList.contains("hidden")) {
            guideList.classList.remove("hidden");
            toggleGuideBtn.setAttribute("aria-expanded", "true");
          }
        });
      });

      function syncOverlaysAndButtons() {
        const loc = t();
        introOverlay.classList.toggle("hidden", state.status !== "intro");
        pauseOverlay.classList.toggle("hidden", state.status !== "paused");
        dailyVictoryOverlay.classList.toggle("hidden", state.status !== "dailyvictory");
        gameoverOverlay.classList.toggle("hidden", state.status !== "gameover");

        pauseBtn.disabled = state.status === "intro" || state.status === "gameover" || state.status === "dailyvictory";
        pauseBtn.textContent = state.status === "paused" ? loc.resume : loc.pause;
      }

      function enterFullscreenIfMobile() {
        if (!isTouchDevice) return;
        if (!isFullscreenActive()) {
          const el = document.documentElement;
          const req = el.requestFullscreen || el.webkitRequestFullscreen;
          if (req) {
            Promise.resolve(req.call(el)).then(() => {
              tryLockLandscape();
              setTimeout(resizeCanvas, 100);
            }).catch(() => {
              tryLockLandscape();
            });
          }
        } else {
          tryLockLandscape();
        }
      }

      function startRun(mode) {
        ensureAudio();
        todayKey = getLocalDateKey();
        dailyConfig = getDailyConfig(todayKey);
        state.mode = mode;
        enterFullscreenIfMobile();
        resetGame();
      }

      function returnToMenu() {
        stopBackgroundLoop();
        state.status = "intro";
        renderIntroDailyCard();
        syncOverlaysAndButtons();
      }

      function togglePauseGame() {
        if (state.status === "playing") {
          state.status = "paused";
          stopBackgroundLoop();
          syncOverlaysAndButtons();
        } else if (state.status === "paused") {
          ensureAudio();
          state.status = "playing";
          syncOverlaysAndButtons();
          if (soundEnabled) {
            startBackgroundLoop();
          }
        }
      }

      startDailyBtn.addEventListener("click", () => startRun("daily"));
      startArcadeBtn.addEventListener("click", () => startRun("arcade"));
      copyIntroShareBtn.addEventListener("click", () => {
        const text = buildRedditShareText();
        copyTextToClipboard(text, null);
        copyIntroShareBtn.textContent = "✓";
        setTimeout(() => {
          copyIntroShareBtn.textContent = t().copyShortBtn;
        }, 1200);
      });

      resumeGameBtn.addEventListener("click", togglePauseGame);
      pauseBtn.addEventListener("click", togglePauseGame);
      pauseMenuBtn.addEventListener("click", returnToMenu);

      dvCopyBtn.addEventListener("click", () => {
        copyTextToClipboard(dvSharePreview.textContent, dvCopyToast);
      });
      dvOvertimeBtn.addEventListener("click", () => {
        ensureAudio();
        state.dailyOvertime = true;
        advanceIntoNextSector();
        state.status = "playing";
        syncOverlaysAndButtons();
        if (soundEnabled) startBackgroundLoop();
      });
      dvMenuBtn.addEventListener("click", returnToMenu);

      goCopyBtn.addEventListener("click", () => {
        copyTextToClipboard(goSharePreview.textContent, goCopyToast);
      });
      goRetryBtn.addEventListener("click", () => startRun(state.mode));
      goMenuBtn.addEventListener("click", returnToMenu);

      function getSpeedMultiplier() {
        const base = Math.min(2.15, 0.78 + (state.level - 1) * 0.14);
        return isMutator("gearMagnet") ? base * 1.2 : base;
      }

      function getCurrentPalette() {
        const offset = state.mode === "daily" ? dailyConfig.startZoneOffset : 0;
        return levelPalettes[(state.level - 1 + offset) % levelPalettes.length];
      }

      function resetGame() {
        ensureAudio();
        if (state.mode === "daily") {
          gameplayRng = mulberry32(dailyConfig.seed);
          state.dailyMutatorId = dailyConfig.mutator.id;
        } else {
          gameplayRng = Math.random;
          state.dailyMutatorId = null;
        }

        state.status = "playing";
        state.level = 1;
        state.score = 0;
        state.levelProgress = 0;
        state.lives = 4;
        state.steam = 100;
        state.tick = 0;
        state.enemyClock = 0;
        state.bgScroll = 0;
        state.levelBannerTimer = 115;
        state.bonusLifeNotice = false;
        state.noticeBannerTimer = 0;
        state.shieldHits = 0;
        state.overdriveTimer = 0;
        state.chronoTimer = 0;
        state.shootCooldown = 0;
        state.muzzleFlashTimer = 0;
        state.boilerVentTimer = 0;
        state.jetpackThrust = false;
        state.capeSpeed = 0;
        state.capeWhip = 0;
        state.capeLastFacing = 1;
        state.goggleAlert = 0;
        state.goggleFlash = 0;
        state.goggleHasTarget = false;
        state.wearingBeanie = getCurrentPalette().weather === "Kar";
        state.lastBoardResult = null;
        state.dailyPuzzleStep = 0;
        state.dailyPuzzleSolved = false;
        state.dailyVictoryReached = false;
        state.dailyOvertime = false;
        state.journeyEmojis = [];
        state.puzzleRelays = [];
        state.gate.active = false;
        state.gate.x = viewW - state.gate.w - 22;
        state.gate.y = groundY - state.gate.h;
        state.player.x = 115;
        state.player.y = groundY - state.player.h;
        state.player.vx = 0;
        state.player.vy = 0;
        state.player.onGround = true;
        state.player.facing = 1;
        state.player.invuln = 0;
        state.projectiles = [];
        state.drones = [];
        state.zombies = [];
        state.dinosaurs = [];
        state.creatures = [];
        state.obstacles = [];
        state.enemyShots = [];
        state.meteors = [];
        state.gears = [];
        state.bonuses = [];
        state.puffs = [];
        state.floatingTexts = [];
        syncOverlaysAndButtons();
        updateHud();
        if (soundEnabled) {
          startBackgroundLoop();
        }
      }

      restartBtn.addEventListener("click", () => {
        if (state.status === "intro") {
          startRun("daily");
        } else {
          resetGame();
        }
      });

      function addProgressAndScore(gatePoints, bonusScore = 0) {
        const mult = getScoreMultiplier();
        const gainedScore = Math.round((gatePoints + bonusScore) * mult);
        state.score += gainedScore;
        if (!state.gate.active) {
          const goal = getLevelGoal(state.level);
          state.levelProgress = Math.min(goal, state.levelProgress + gatePoints);
          if (state.levelProgress >= goal) {
            state.gate.active = true;
            state.gate.x = viewW - state.gate.w - 22;
            state.gate.y = groundY - state.gate.h;
            state.gate.pulse = 0;
            playTone(392, 0.14, "triangle", 0.06, 587.33);
          }
        }
      }

      function spawnFloatingText(x, y, text, color = "#ffd27d") {
        state.floatingTexts.push({
          x,
          y,
          text,
          color,
          vy: -1.1,
          life: 52,
          maxLife: 52
        });
      }

      function showNoticeBanner(text, color = "#9effb8", duration = 85) {
        state.noticeBannerText = text;
        state.noticeBannerColor = color;
        state.noticeBannerTimer = duration;
      }

      function populateDailyVictoryModal() {
        const loc = t();
        const activeStreak = getActiveStreak(dailyStore, dailyConfig.dateKey);
        dvScoreVal.textContent = String(state.score);
        dvStreakVal.textContent = `🔥 ${activeStreak}`;
        dvPuzzleVal.textContent = state.dailyPuzzleSolved ? "✅" : "❌";
        dvCopyToast.textContent = "";
        dvSharePreview.textContent = buildRedditShareText({
          score: state.score,
          sector: state.level,
          completed: true,
          puzzleSolved: state.dailyPuzzleSolved,
          timeline: state.journeyEmojis
        });
      }

      // === SKOR TABLOSU (cihazda saklanır: Klasik tüm zamanlar + her günün Günlük Kazanı) ===
      const LEADERBOARD_SIZE = 10;
      let boardView = "arcade";

      function sanitizePlayerName(raw) {
        return String(raw || "")
          .replace(/[\u0000-\u001f\u007f]/g, "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 14);
      }

      function getPlayerName() {
        return sanitizePlayerName(dailyStore.playerName) || t().defaultName;
      }

      function getBoardList(view, dateKey, create) {
        const lb = dailyStore.leaderboard;
        if (view === "daily") {
          if (!Array.isArray(lb.daily[dateKey])) {
            if (!create) return [];
            lb.daily[dateKey] = [];
          }
          return lb.daily[dateKey];
        }
        return lb.arcade;
      }

      function submitLeaderboardScore() {
        const view = state.mode === "daily" ? "daily" : "arcade";
        const dateKey = view === "daily" ? dailyConfig.dateKey : getLocalDateKey();
        const result = { view, dateKey, id: null, rank: 0, isRecord: false };
        if (state.score <= 0) return result;

        const entry = {
          id: `${Date.now()}-${Math.floor(Math.random() * 1e6)}`,
          name: getPlayerName(),
          score: state.score,
          sector: state.level,
          date: getLocalDateKey(),
          puzzle: view === "daily" ? Boolean(state.dailyPuzzleSolved) : false,
          victory: view === "daily" ? Boolean(state.dailyVictoryReached) : false
        };
        const list = getBoardList(view, dateKey, true);
        const prevTop = list.length ? list[0].score : 0;
        list.push(entry);
        list.sort((a, b) => b.score - a.score);
        if (list.length > LEADERBOARD_SIZE) list.length = LEADERBOARD_SIZE;
        const idx = list.findIndex((e) => e.id === entry.id);
        saveDailyStore(dailyStore);

        result.id = entry.id;
        result.rank = idx + 1;
        result.isRecord = idx === 0 && entry.score > prevTop;
        return result;
      }

      function formatBoardDate(dateKey) {
        const parts = String(dateKey || "").split("-");
        return parts.length === 3 ? `${parts[2]}.${parts[1]}.${parts[0].slice(2)}` : "-";
      }

      function renderLeaderboard() {
        const loc = t();
        const res = state.lastBoardResult;
        const dailyKey = res && res.view === "daily" ? res.dateKey : dailyConfig.dateKey;

        boardTabDaily.textContent = loc.boardTabDaily(getDailyNumber(dailyKey));
        boardTabArcade.textContent = loc.boardTabArcade;
        boardTabDaily.classList.toggle("active", boardView === "daily");
        boardTabArcade.classList.toggle("active", boardView === "arcade");
        boardTabDaily.setAttribute("aria-selected", boardView === "daily" ? "true" : "false");
        boardTabArcade.setAttribute("aria-selected", boardView === "arcade" ? "true" : "false");

        thName.textContent = loc.colName;
        thScore.textContent = loc.colScore;
        thSector.textContent = loc.colSector;
        thExtra.textContent = boardView === "daily" ? loc.colPuzzle : loc.colDate;

        const list = getBoardList(boardView, dailyKey, false);
        goBoardBody.textContent = "";

        if (!list.length) {
          const tr = document.createElement("tr");
          const td = document.createElement("td");
          td.colSpan = 5;
          td.className = "empty";
          td.textContent = loc.emptyBoard;
          tr.appendChild(td);
          goBoardBody.appendChild(tr);
          return;
        }

        list.forEach((e, i) => {
          const tr = document.createElement("tr");
          if (res && res.id && e.id === res.id) tr.classList.add("me");
          const cells = [
            { text: i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : String(i + 1), cls: "rank-cell" },
            { text: e.name || loc.defaultName, cls: "name-cell" },
            { text: String(e.score), cls: "num" },
            { text: `${e.sector}${e.victory ? " 👑" : ""}`, cls: "num" },
            { text: boardView === "daily" ? (e.puzzle ? "✅" : "❌") : formatBoardDate(e.date), cls: "" }
          ];
          for (const c of cells) {
            const td = document.createElement("td");
            if (c.cls) td.className = c.cls;
            td.textContent = c.text;
            tr.appendChild(td);
          }
          goBoardBody.appendChild(tr);
        });

        const meRow = goBoardBody.querySelector("tr.me");
        if (meRow) meRow.scrollIntoView({ block: "nearest" });
      }

      function populateLeaderboardSection() {
        const loc = t();
        const res = state.lastBoardResult;
        goNameLabel.textContent = loc.nameLabel;
        goNameInput.placeholder = loc.namePlaceholder;
        if (document.activeElement !== goNameInput) {
          goNameInput.value = sanitizePlayerName(dailyStore.playerName);
        }

        goRankMsg.classList.remove("record", "missed");
        if (!res) {
          goRankMsg.textContent = "";
        } else if (res.rank === 0) {
          goRankMsg.textContent = loc.notRanked;
          goRankMsg.classList.add("missed");
        } else if (res.isRecord) {
          goRankMsg.textContent = loc.newRecord;
          goRankMsg.classList.add("record");
        } else {
          goRankMsg.textContent = loc.rankMsg(res.rank);
        }
        renderLeaderboard();
      }

      goNameInput.addEventListener("input", () => {
        const clean = sanitizePlayerName(goNameInput.value);
        dailyStore.playerName = clean;
        const res = state.lastBoardResult;
        if (res && res.id) {
          const entry = getBoardList(res.view, res.dateKey, false).find((e) => e.id === res.id);
          if (entry) entry.name = clean || t().defaultName;
        }
        saveDailyStore(dailyStore);
        renderLeaderboard();
      });
      goNameInput.addEventListener("keydown", (e) => {
        e.stopPropagation();
        if (e.key === "Enter" || e.key === "Escape") goNameInput.blur();
      });
      goNameInput.addEventListener("keyup", (e) => e.stopPropagation());

      boardTabDaily.addEventListener("click", () => {
        boardView = "daily";
        renderLeaderboard();
      });
      boardTabArcade.addEventListener("click", () => {
        boardView = "arcade";
        renderLeaderboard();
      });

      function populateGameOverModal() {
        const loc = t();
        goLevelVal.textContent = String(state.level);
        goScoreVal.textContent = String(state.score);
        goCopyToast.textContent = "";

        if (state.mode === "daily") {
          const rec = dailyStore.history[dailyConfig.dateKey];
          goSubtitle.textContent = loc.goDailySub(dailyConfig.number, state.dailyVictoryReached);
          goLblExtra.textContent = loc.lblBest;
          goExtraVal.textContent = String(rec ? rec.bestScore : state.score);
          goSharePreview.textContent = buildRedditShareText({
            score: state.score,
            sector: state.level,
            completed: state.dailyVictoryReached,
            puzzleSolved: state.dailyPuzzleSolved,
            timeline: state.journeyEmojis
          });
          goSharePreview.classList.remove("hidden");
          goCopyBtn.classList.remove("hidden");
        } else {
          goSubtitle.textContent = loc.goArcadeSub;
          goLblExtra.textContent = loc.lblBest;
          goExtraVal.textContent = String(dailyStore.arcadeBestScore || state.score);
          goSharePreview.classList.add("hidden");
          goCopyBtn.classList.add("hidden");
        }
        populateLeaderboardSection();
      }

      function advanceIntoNextSector() {
        state.gate.active = false;
        state.levelProgress = 0;
        state.meteors = [];
        state.enemyShots = [];
        state.obstacles = [];
        state.level += 1;
        state.score += 30;
        state.levelBannerTimer = 135;
        state.steam = Math.min(100, state.steam + 35);
        state.player.x = 115;

        if (state.level % 3 === 0 && state.lives < MAX_LIVES) {
          state.lives += 1;
          state.bonusLifeNotice = true;
        } else {
          state.bonusLifeNotice = false;
        }

        spawnCreativeBonus(viewW * 0.62, 110, chooseBonusKind());
        playLevelUpSound();
        for (let i = 0; i < 20; i++) {
          spawnSteamPuff(
            state.player.x + state.player.w / 2,
            state.player.y + state.player.h / 2,
            (Math.random() - 0.5) * 6.5,
            (Math.random() - 0.5) * 6.5,
            8 + Math.random() * 6,
            0.85
          );
        }
        updateHud();
      }

      function enterNextLevel() {
        if (state.mode === "daily" && state.level === DAILY_TARGET_SECTOR && !state.dailyVictoryReached) {
          state.dailyVictoryReached = true;
          state.score += 100;
          pushJourneyEmoji("👑");
          recordDailyProgress(true);
          playLevelUpSound();
          state.status = "dailyvictory";
          stopBackgroundLoop();
          populateDailyVictoryModal();
          syncOverlaysAndButtons();
          updateHud();
          return;
        }

        if (state.mode === "daily") {
          pushJourneyEmoji(state.level >= DAILY_TARGET_SECTOR ? "🔥" : "🟦");
          recordDailyProgress(state.dailyVictoryReached);
        }
        advanceIntoNextSector();
      }

      function updateHud() {
        const loc = t();
        const goal = getLevelGoal(state.level);
        levelEl.textContent = String(state.level);
        scoreEl.textContent = String(state.score);
        updateHpBar();

        if (state.mode === "daily" && state.status !== "intro") {
          dailyHudPill.textContent = loc.dailyHudTag(dailyConfig.number);
          dailyHudPill.classList.remove("hidden");
        } else {
          dailyHudPill.classList.add("hidden");
        }

        steamBarFill.style.width = Math.max(0, Math.min(100, state.steam)) + "%";
        const gatePct = state.gate.active ? 100 : Math.min(100, (state.levelProgress / goal) * 100);
        gateBarFill.style.width = gatePct + "%";
        gateProgressText.textContent = `${Math.floor(state.levelProgress)}/${goal}`;

        if (state.shieldHits > 0) {
          shieldBadge.textContent = loc.shieldBadge(state.shieldHits);
          shieldBadge.classList.remove("hidden");
        } else {
          shieldBadge.classList.add("hidden");
        }

        if (state.overdriveTimer > 0) {
          overdriveBadge.textContent = loc.overdriveBadge(Math.ceil(state.overdriveTimer / 60));
          overdriveBadge.classList.remove("hidden");
        } else {
          overdriveBadge.classList.add("hidden");
        }

        if (state.chronoTimer > 0) {
          chronoBadge.textContent = loc.chronoBadge(Math.ceil(state.chronoTimer / 60));
          chronoBadge.classList.remove("hidden");
        } else {
          chronoBadge.classList.add("hidden");
        }
      }

      function spawnSteamPuff(x, y, vx, vy, r, alpha = 0.65, color = null) {
        state.puffs.push({ x, y, vx, vy, r, alpha, color });
      }

      // Sırt kazanı bacalarından renkli buhar (ateş, Aşırı Yük ve bonus anında)
      const BOILER_SHOT_COLORS = [
        "rgba(150, 236, 255, ALPHA)",
        "rgba(255, 176, 92, ALPHA)",
        "rgba(255, 130, 190, ALPHA)"
      ];

      function emitBoilerSteam(count, mode = "shot") {
        const p = state.player;
        const f = p.facing;
        const cx = p.x + p.w / 2;
        const cy = p.y + p.h / 2;
        // Yerel baca ağızları: büyük baca (-24.5, -31), küçük baca (-17.5, -27)
        const vents = [
          { x: cx + f * -24.5, y: cy - 31 },
          { x: cx + f * -17.5, y: cy - 27 }
        ];
        const burst = mode === "burst";
        for (let i = 0; i < count; i++) {
          const v = vents[(i + state.tick) % vents.length];
          let color;
          if (mode === "shot") {
            color = BOILER_SHOT_COLORS[(i + state.tick) % BOILER_SHOT_COLORS.length];
          } else {
            const hue = (state.tick * 7 + i * 47) % 360;
            color = `hsla(${hue}, 100%, 66%, ALPHA)`;
          }
          spawnSteamPuff(
            v.x + (Math.random() - 0.5) * 3,
            v.y,
            -f * (0.8 + Math.random() * (burst ? 3.4 : 1.8)) + (burst ? (Math.random() - 0.5) * 2.4 : 0),
            -(1.3 + Math.random() * (burst ? 3.2 : 1.6)),
            burst ? 6 + Math.random() * 4 : 3.8 + Math.random() * 2.6,
            mode === "shot" ? 0.62 : 0.75,
            color
          );
        }
      }

      function shootSteam() {
        if (state.status !== "playing") return;
        if (state.shootCooldown > 0) return;

        const twinMutator = isMutator("twinBarrel");
        const isOverdrive = state.overdriveTimer > 0;
        const hasSteam = state.steam >= 6;
        ensureAudio();

        if (isOverdrive) {
          state.shootCooldown = 10;
        } else if (hasSteam) {
          state.steam = Math.max(0, state.steam - 6);
          state.shootCooldown = 14;
        } else {
          state.shootCooldown = 22;
        }

        state.muzzleFlashTimer = 4;

        const dir = state.player.facing;
        const px = state.player.x + (dir === 1 ? state.player.w + 18 : -18);
        const py = state.player.y + state.player.h * 0.44;

        if (isOverdrive && twinMutator) {
          for (const vy of [-1.1, 0, 1.1]) {
            state.projectiles.push({
              x: px,
              y: py + vy * 5,
              vx: dir * 13.4,
              vy,
              r: 9.5,
              power: 1,
              overdrive: true
            });
          }
          playTone(580, 0.11, "sawtooth", 0.05, 270);
        } else if (isOverdrive || twinMutator) {
          state.projectiles.push({
            x: px,
            y: py - 7,
            vx: dir * 13.0,
            vy: -0.35,
            r: 9.2,
            power: 1,
            overdrive: isOverdrive
          });
          state.projectiles.push({
            x: px,
            y: py + 7,
            vx: dir * 13.0,
            vy: 0.35,
            r: 9.2,
            power: 1,
            overdrive: isOverdrive
          });
          playTone(540, 0.11, "sawtooth", 0.05, 250);
        } else {
          state.projectiles.push({
            x: px,
            y: py,
            vx: dir * (hasSteam ? 12.0 : 10.6),
            vy: (Math.random() - 0.5) * 0.35,
            r: hasSteam ? 8.8 : 7.5,
            power: 1,
            overdrive: false
          });
          playTone(420, 0.1, "sawtooth", 0.045, 190);
        }

        for (let i = 0; i < 4; i++) {
          spawnSteamPuff(
            px,
            py,
            dir * (2.2 + Math.random() * 2),
            (Math.random() - 0.5) * 1.8,
            5 + Math.random() * 4,
            0.65,
            isOverdrive ? "rgba(255, 214, 102, ALPHA)" : "rgba(180, 240, 255, ALPHA)"
          );
        }

        // Sırt kazanından renkli buhar tahliyesi
        state.boilerVentTimer = 12;
        emitBoilerSteam(isOverdrive ? 5 : 3, isOverdrive ? "overdrive" : "shot");
      }

      function getPlayerJumpVelocity() {
        const effectiveLives = Math.min(4, Math.max(1, state.lives));
        const power = 10.5 + (effectiveLives - 1) * 1.2;
        return isMutator("lowGravity") ? -(power * 0.92) : -power;
      }

      // Gözlük alarmı: ekranda canavar (zombi, buhar yaratığı) veya dinozor varsa mercekler alev alır
      function updateGoggleAlert() {
        const p = state.player;
        const px = p.x + p.w / 2;
        const py = p.y + p.h / 2 - 17.6;
        let best = null;
        let bestDist = Infinity;
        const scan = (list) => {
          for (const e of list) {
            if (e.x + e.w < 0 || e.x > viewW) continue;
            const ex = e.x + e.w / 2;
            const ey = e.y + e.h / 2;
            const d = Math.hypot(ex - px, ey - py);
            if (d < bestDist) {
              bestDist = d;
              best = { x: ex, y: ey };
            }
          }
        };
        scan(state.zombies);
        scan(state.creatures);
        scan(state.dinosaurs);

        let target = 0;
        state.goggleHasTarget = Boolean(best);
        if (best) {
          const facingIt = (best.x - px) * p.facing >= 0;
          const near = Math.max(0, Math.min(1, 1 - (bestDist - 140) / 620));
          target = (0.55 + 0.45 * near) * (facingIt ? 1 : 0.7);
          state.goggleTargetX = best.x;
          state.goggleTargetY = best.y;
        }

        const prev = state.goggleAlert;
        state.goggleAlert += (target - state.goggleAlert) * (target > state.goggleAlert ? 0.2 : 0.06);
        if (state.goggleAlert < 0.01 && !best) state.goggleAlert = 0;

        if (prev < 0.2 && state.goggleAlert >= 0.2) {
          state.goggleFlash = 1;
          playTone(740, 0.1, "triangle", 0.03, 1110);
          for (let k = 0; k < 6; k++) {
            spawnSteamPuff(
              px + p.facing * 6,
              py,
              p.facing * (1 + Math.random() * 2),
              (Math.random() - 0.5) * 2,
              2.5 + Math.random() * 2,
              0.85,
              "rgba(255, 130, 50, ALPHA)"
            );
          }
        }
        state.goggleFlash *= 0.9;
      }

      function jumpPlayer() {
        if (state.status !== "playing") return;
        ensureAudio();
        if (state.player.onGround) {
          state.player.vy = getPlayerJumpVelocity();
          state.player.onGround = false;
          playTone(190, 0.16, "square", 0.05, 480);
          for (let i = 0; i < 6; i++) {
            spawnSteamPuff(
              state.player.x + state.player.w / 2,
              groundY,
              (Math.random() - 0.5) * 3,
              -1 - Math.random() * 2,
              7 + Math.random() * 5
            );
          }
        }
      }

      function isTypingTarget(el) {
        return Boolean(el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable));
      }

      window.addEventListener("keydown", (e) => {
        if (isTypingTarget(e.target)) return;
        keys[e.code] = true;
        if (e.code === "KeyP" || e.code === "Escape") {
          e.preventDefault();
          togglePauseGame();
          return;
        }
        if (state.status === "intro" && (e.code === "Space" || e.code === "Enter")) {
          if (document.activeElement && document.activeElement.tagName === "BUTTON") {
            return;
          }
          e.preventDefault();
          startRun("daily");
          return;
        }
        if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
          e.preventDefault();
          jumpHeld = true;
          jumpPlayer();
        }
        if (e.code === "KeyF") {
          shootSteam();
        }
      });

      window.addEventListener("keyup", (e) => {
        if (isTypingTarget(e.target)) return;
        keys[e.code] = false;
        if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
          jumpHeld = Boolean(keys["Space"] || keys["ArrowUp"] || keys["KeyW"]);
        }
      });

      let joystickTouchId = null;
      const maxRadius = 34;

      function handleJoystickMove(clientX, clientY) {
        const rect = joystickZone.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const rawDx = clientX - centerX;
        const rawDy = clientY - centerY;
        let dx = isCssPortraitRotated ? rawDy : rawDx;
        let dy = isCssPortraitRotated ? -rawDx : rawDy;
        const dist = Math.hypot(dx, dy);

        if (dist > maxRadius) {
          dx = (dx / dist) * maxRadius;
          dy = (dy / dist) * maxRadius;
        }

        joystickStick.style.transform = `translate(${dx}px, ${dy}px)`;

        if (dx > 8) joystickXDir = 1;
        else if (dx < -8) joystickXDir = -1;
        else joystickXDir = 0;
      }

      function resetJoystick() {
        joystickStick.style.transform = `translate(0px, 0px)`;
        joystickXDir = 0;
        joystickTouchId = null;
      }

      joystickZone.addEventListener("touchstart", (e) => {
        e.preventDefault();
        ensureAudio();
        showTouchControls = true;
        updateTouchControlsVisibility();
        const touch = e.changedTouches[0];
        joystickTouchId = touch.identifier;
        handleJoystickMove(touch.clientX, touch.clientY);
      }, { passive: false });

      window.addEventListener("touchmove", (e) => {
        if (joystickTouchId === null) return;
        for (let i = 0; i < e.changedTouches.length; i++) {
          if (e.changedTouches[i].identifier === joystickTouchId) {
            handleJoystickMove(e.changedTouches[i].clientX, e.changedTouches[i].clientY);
            break;
          }
        }
      }, { passive: false });

      window.addEventListener("touchend", (e) => {
        if (joystickTouchId === null) return;
        for (let i = 0; i < e.changedTouches.length; i++) {
          if (e.changedTouches[i].identifier === joystickTouchId) {
            resetJoystick();
            break;
          }
        }
      });

      btnJump.addEventListener("touchstart", (e) => {
        e.preventDefault();
        jumpHeld = true;
        btnJump.classList.add("is-pressed");
        jumpPlayer();
      }, { passive: false });
      btnJump.addEventListener("touchend", (e) => {
        if (e.targetTouches.length === 0) {
          jumpHeld = false;
          btnJump.classList.remove("is-pressed");
        }
      });
      btnJump.addEventListener("touchcancel", () => {
        jumpHeld = false;
        btnJump.classList.remove("is-pressed");
      });

      btnShoot.addEventListener("touchstart", (e) => {
        e.preventDefault();
        shootHeld = true;
        btnShoot.classList.add("is-pressed");
        shootSteam();
      }, { passive: false });

      btnShoot.addEventListener("touchend", (e) => {
        if (e.targetTouches.length === 0) {
          shootHeld = false;
          btnShoot.classList.remove("is-pressed");
        }
      });
      btnShoot.addEventListener("touchcancel", () => {
        shootHeld = false;
        btnShoot.classList.remove("is-pressed");
      });

      btnJump.addEventListener("mousedown", () => {
        jumpHeld = true;
        btnJump.classList.add("is-pressed");
        jumpPlayer();
      });
      btnShoot.addEventListener("mousedown", () => {
        shootHeld = true;
        btnShoot.classList.add("is-pressed");
        shootSteam();
      });
      window.addEventListener("mouseup", () => {
        shootHeld = false;
        jumpHeld = false;
        btnShoot.classList.remove("is-pressed");
        btnJump.classList.remove("is-pressed");
      });

      canvas.addEventListener("mousedown", (e) => {
        if (state.status !== "playing") return;
        const rect = canvas.getBoundingClientRect();
        const ratioX = isCssPortraitRotated
          ? (e.clientY - rect.top) / rect.height
          : (e.clientX - rect.left) / rect.width;
        const clickX = ratioX * viewW;
        if (clickX < state.player.x) {
          state.player.facing = -1;
        } else {
          state.player.facing = 1;
        }
        shootSteam();
      });

      function chooseBonusKind() {
        if (isMutator("clockworkSiege")) {
          if (state.lives <= 2 && rand() < 0.45) return "heal";
          return rand() < 0.55 ? "shield" : "chrono";
        }
        if (state.lives <= 2 && rand() < 0.6) {
          return "heal";
        }
        const pool = [];
        if (state.lives < MAX_LIVES) pool.push("heal");
        if (state.shieldHits < 3) pool.push("shield", "shield");
        pool.push("overdrive", "chrono");
        if (pool.length === 0) pool.push("overdrive", "chrono", "heal");
        return pool[Math.floor(rand() * pool.length)];
      }

      function spawnCreativeBonus(x, y, kind = null) {
        const chosenKind = kind || chooseBonusKind();
        state.bonuses.push({
          x,
          y,
          baseY: y,
          r: 18,
          vx: -1.65 * Math.min(1.25, getSpeedMultiplier()),
          phase: rand() * Math.PI * 2,
          kind: chosenKind
        });
      }

      function applyCreativeBonus(bonus) {
        const loc = t();
        if (bonus.kind === "heal") {
          if (state.lives < MAX_LIVES) {
            state.lives += 1;
            showNoticeBanner(loc.healPickupBanner, "#9effb8");
            spawnFloatingText(bonus.x, bonus.y - 12, loc.floatHeal, "#8affad");
          } else {
            addProgressAndScore(20, 15);
            state.steam = 100;
            showNoticeBanner(loc.healPickupBanner, "#9effb8");
            spawnFloatingText(bonus.x, bonus.y - 12, loc.floatMaxHeal, "#ffe082");
          }
        } else if (bonus.kind === "shield") {
          state.shieldHits = 3;
          addProgressAndScore(10);
          pushJourneyEmoji("🛡️");
          showNoticeBanner(loc.shieldPickupBanner, "#8cebff", 105);
          spawnFloatingText(bonus.x, bonus.y - 12, loc.floatShield, "#7ce8ff");
        } else if (bonus.kind === "overdrive") {
          state.overdriveTimer = 1080;
          state.boilerVentTimer = 24;
          emitBoilerSteam(18, "burst");
          state.steam = 100;
          addProgressAndScore(10);
          pushJourneyEmoji("⚡");
          showNoticeBanner(loc.overdrivePickupBanner, "#ffd270", 105);
          spawnFloatingText(bonus.x, bonus.y - 12, loc.floatOverdrive, "#ffd270");
        } else if (bonus.kind === "chrono") {
          state.chronoTimer = 900;
          addProgressAndScore(10);
          pushJourneyEmoji("⏳");
          showNoticeBanner(loc.chronoPickupBanner, "#dfb8ff", 105);
          spawnFloatingText(bonus.x, bonus.y - 12, loc.floatChrono, "#dfb8ff");
        }

        playBonusSound(bonus.kind);
        for (let k = 0; k < 12; k++) {
          spawnSteamPuff(
            bonus.x,
            bonus.y,
            (Math.random() - 0.5) * 5,
            (Math.random() - 0.5) * 5,
            7,
            0.85
          );
        }
      }

      function spawnPuzzleRelay() {
        if (state.mode !== "daily" || state.dailyPuzzleSolved) return;
        const seq = dailyConfig.puzzleSequence;
        const needed = seq[state.dailyPuzzleStep];
        const allIds = Object.keys(PUZZLE_SYMBOLS);
        // %60 şansla sıradaki gereken sembol, %40 şansla şaşırtmaca sembol
        let symId = needed;
        if (rand() >= 0.6) {
          const decoys = allIds.filter((id) => id !== needed);
          symId = decoys[Math.floor(rand() * decoys.length)];
        }
        const yPos = groundY - 58 - rand() * 105;
        state.puzzleRelays.push({
          symId,
          x: viewW + 32,
          y: yPos,
          baseY: yPos,
          r: 19,
          vx: -1.95,
          phase: rand() * Math.PI * 2
        });
      }

      function spawnEntities() {
        const speedMult = getSpeedMultiplier();
        const enemyTimeScale = state.chronoTimer > 0 ? 0.45 : 1;
        const extraHp = (isMutator("twinBarrel") || isMutator("clockworkSiege")) ? 1 : 0;

        state.tick += 1;
        state.enemyClock += enemyTimeScale;
        state.bgScroll += 1.2 * speedMult * (0.65 + 0.35 * enemyTimeScale);
        state.steam = Math.min(100, state.steam + (state.overdriveTimer > 0 ? 1.8 : 0.42));

        if (state.shootCooldown > 0) state.shootCooldown -= 1;
        if (state.muzzleFlashTimer > 0) state.muzzleFlashTimer -= 1;
        if (state.boilerVentTimer > 0) state.boilerVentTimer -= 1;
        if (state.overdriveTimer > 0) state.overdriveTimer -= 1;
        if (state.chronoTimer > 0) state.chronoTimer -= 1;
        if (state.levelBannerTimer > 0) state.levelBannerTimer -= 1;
        if (state.noticeBannerTimer > 0) state.noticeBannerTimer -= 1;

        const prevClock = Math.floor(state.enemyClock - enemyTimeScale);
        const currClock = Math.floor(state.enemyClock);
        const crossed = (interval) => interval > 0 && Math.floor(currClock / interval) > Math.floor(prevClock / interval);

        // Günlük Vana Şifresi Röleleri
        if (state.mode === "daily" && !state.dailyPuzzleSolved && state.tick % 165 === 75 && state.puzzleRelays.length < 2) {
          spawnPuzzleRelay();
        }

        // Saatli Testere-Dronelar
        let droneInterval = state.level === 1 ? 142 : Math.max(54, Math.round(108 / Math.sqrt(speedMult)));
        if (isMutator("lowGravity")) droneInterval = Math.max(46, Math.round(droneInterval * 0.78));
        if (crossed(droneInterval)) {
          const flyHeight = groundY - 64 - rand() * 145;
          const armoredChance = Math.min(0.6, Math.max(0, (state.level - 2) * 0.15));
          const hpByLevel = (state.level >= 3 && rand() < armoredChance ? 2 : 1) + extraHp;
          state.drones.push({
            x: viewW + 36,
            y: flyHeight,
            baseY: flyHeight,
            w: hpByLevel >= 2 ? 56 : 48,
            h: hpByLevel >= 2 ? 40 : 34,
            vx: -(2.15 + rand() * 0.95) * speedMult,
            phase: rand() * Math.PI * 2,
            wingPhase: rand() * Math.PI * 2,
            sawAngle: 0,
            hp: hpByLevel,
            maxHp: hpByLevel,
            hunter: state.level >= 4 && rand() < 0.35
          });
        }

        // Zombiler
        const zombieInterval = Math.max(105, Math.round(190 / Math.sqrt(speedMult)));
        const maxZombies = state.level >= 4 ? 4 : 3;
        if (state.level >= 2 && crossed(zombieInterval) && state.zombies.length < maxZombies) {
          const armoredZombie = (state.level >= 4 && rand() < 0.45) || isMutator("clockworkSiege");
          const zH = armoredZombie ? 66 : 62;
          const zHp = (armoredZombie ? (state.level >= 6 ? 3 : 2) : 1) + extraHp;
          state.zombies.push({
            x: viewW + 32,
            y: groundY - zH,
            w: armoredZombie ? 52 : 48,
            h: zH,
            vx: -(1.5 + rand() * 0.65 + (armoredZombie ? 0.35 : 0)) * Math.min(1.65, speedMult),
            walkPhase: rand() * Math.PI * 2,
            hp: zHp,
            maxHp: zHp,
            armored: armoredZombie
          });
        }

        // Mekanik Dinazorlar
        const dinoInterval = Math.max(150, Math.round(270 / Math.sqrt(speedMult)));
        const maxDinos = state.level >= 5 ? 3 : 2;
        if (state.level >= 3 && crossed(dinoInterval) && state.dinosaurs.length < maxDinos) {
          const isPtero = state.level >= 4 && rand() < 0.42;
          if (isPtero) {
            const pteroY = groundY - 125 - rand() * 115;
            const hp = (state.level >= 6 ? 3 : 2) + extraHp;
            state.dinosaurs.push({
              type: "ptero",
              x: viewW + 44,
              y: pteroY,
              baseY: pteroY,
              w: 66,
              h: 42,
              vx: -(2.65 + rand() * 0.75) * Math.min(1.55, speedMult),
              anim: rand() * Math.PI * 2,
              hp,
              maxHp: hp,
              roarTimer: 0
            });
          } else {
            const rexH = 68;
            const hp = (state.level >= 5 ? 4 : 3) + extraHp;
            state.dinosaurs.push({
              type: "rex",
              x: viewW + 52,
              y: groundY - rexH,
              baseY: groundY - rexH,
              w: 78,
              h: rexH,
              vx: -(1.65 + rand() * 0.5) * Math.min(1.5, speedMult),
              anim: rand() * Math.PI * 2,
              hp,
              maxHp: hp,
              roarTimer: 95 + Math.floor(rand() * 55),
              dashTimer: 0
            });
          }
        }

        // Yaratıklar
        const creatureInterval = Math.max(175, Math.round(290 / Math.sqrt(speedMult)));
        if (state.level >= 3 && crossed(creatureInterval) && state.creatures.length < 2) {
          const targetX = viewW - 175 - rand() * 120;
          const cHp = (state.level >= 5 ? 3 : 2) + extraHp;
          state.creatures.push({
            x: viewW + 38,
            targetX,
            y: groundY - 60,
            w: 52,
            h: 60,
            vx: -2.1 * Math.min(1.45, speedMult),
            hp: cHp,
            maxHp: cHp,
            spitCooldown: 60,
            breathAnim: 0
          });
        }

        // Meteorlar
        let meteorInterval = Math.max(125, Math.round(230 / Math.sqrt(speedMult)));
        if (isMutator("lowGravity")) meteorInterval = Math.round(meteorInterval * 0.8);
        if (state.level >= 2 && crossed(meteorInterval) && state.tick > 70) {
          const r = 14 + rand() * 6;
          state.meteors.push({
            x: 130 + rand() * (viewW - 240),
            y: -26,
            r,
            vx: -(1.35 + rand() * 1.1) * Math.min(1.45, speedMult),
            vy: (2.9 + rand() * 1.2) * Math.min(1.5, speedMult),
            angle: rand() * Math.PI * 2,
            rotSpeed: (rand() - 0.5) * 0.16
          });
        }

        // Engeller
        const obstacleInterval = Math.max(150, Math.round(270 / Math.sqrt(speedMult)));
        const lastObs = state.obstacles[state.obstacles.length - 1];
        const hasRoomForObs = !lastObs || lastObs.x < viewW - 250;
        if (state.level >= 2 && crossed(obstacleInterval) && hasRoomForObs && state.obstacles.length < 3) {
          const pool = ["spikeBarricade"];
          if (state.level >= 3) pool.push("steamVent");
          if (state.level >= 4) pool.push("sawPost");
          if (state.level >= 5) pool.push("teslaArc");
          const kind = pool[Math.floor(rand() * pool.length)];

          if (kind === "spikeBarricade") {
            state.obstacles.push({
              kind,
              x: viewW + 40,
              y: groundY - 42,
              w: 46,
              h: 42,
              hp: 3,
              maxHp: 3,
              vx: -2.05 * speedMult
            });
          } else if (kind === "steamVent") {
            state.obstacles.push({
              kind,
              x: viewW + 40,
              y: groundY - 22,
              w: 40,
              h: 22,
              cycle: Math.floor(rand() * 60),
              vx: -2.05 * speedMult
            });
          } else if (kind === "sawPost") {
            state.obstacles.push({
              kind,
              x: viewW + 40,
              y: groundY - 64,
              w: 36,
              h: 64,
              sawAngle: 0,
              vx: -2.05 * speedMult
            });
          } else {
            state.obstacles.push({
              kind: "teslaArc",
              x: viewW + 40,
              y: groundY - 134,
              w: 58,
              h: 34,
              vx: -2.15 * speedMult
            });
          }
        }

        // Yaratıcı Bonus Kapsülleri
        const bonusInterval = isMutator("clockworkSiege") ? 175 : 240;
        if (state.tick % bonusInterval === 0 && state.bonuses.length < 2) {
          const floatY = groundY - 64 - rand() * 130;
          spawnCreativeBonus(viewW + 28, floatY);
        }

        // Puan ve buhar dişlileri
        const gearInterval = isMutator("gearMagnet") ? 72 : 110;
        if (state.tick % gearInterval === 0) {
          state.gears.push({
            x: viewW + 24,
            y: groundY - 38 - rand() * 145,
            r: 16,
            vx: -2.25 * Math.max(0.9, speedMult),
            angle: 0
          });
        }

        if (state.tick % 45 === 0) {
          const pipeX = ((185 - state.bgScroll * 0.35) % (viewW + 260) + (viewW + 260)) % (viewW + 260) - 80;
          spawnSteamPuff(pipeX, 152, -0.5, -1.3 - Math.random() * 0.8, 5.5, 0.25);
        }
      }

      function updateWeather() {
        const palette = getCurrentPalette();
        const speedMult = getSpeedMultiplier() * (state.chronoTimer > 0 ? 0.5 : 1);

        for (const fb of weatherParticles.fogBanks) {
          fb.x -= (fb.speed + 0.35 * speedMult);
          if (fb.x + fb.rx < -40) {
            fb.x = viewW + fb.rx + Math.random() * 120;
          }
        }

        if (palette.weather === "Yağmur") {
          for (const drop of weatherParticles.rain) {
            drop.x += drop.vx * speedMult;
            drop.y += drop.vy * speedMult;
            if (drop.y > groundY || drop.x < 0) {
              drop.x = Math.random() * (viewW + 80);
              drop.y = -15;
            }
          }
        } else if (palette.weather === "Kar") {
          for (const flake of weatherParticles.snow) {
            flake.phase += 0.04;
            flake.x += (flake.vx + Math.sin(flake.phase) * 0.5) * Math.min(1.5, speedMult);
            flake.y += flake.vy * Math.min(1.5, speedMult);
            if (flake.y > groundY) {
              flake.x = Math.random() * viewW;
              flake.y = -10;
            }
            if (flake.x < 0) flake.x = viewW;
            if (flake.x > viewW) flake.x = 0;
          }
        }
      }

      function rectsOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
        return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
      }

      function damagePlayer() {
        if (state.player.invuln > 0) return;

        if (state.shieldHits > 0) {
          state.shieldHits -= 1;
          state.player.invuln = 85;
          showNoticeBanner(t().shieldSavedBanner(state.shieldHits), "#8cebff", 85);
          playTone(620, 0.14, "sine", 0.07, 280);
          for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            spawnSteamPuff(
              state.player.x + state.player.w / 2,
              state.player.y + state.player.h / 2,
              Math.cos(ang) * 5.2,
              Math.sin(ang) * 5.2,
              7.5,
              0.85,
              "rgba(120, 232, 255, ALPHA)"
            );
          }
          return;
        }

        state.lives -= 1;
        state.player.invuln = 75;
        playTone(150, 0.28, "sawtooth", 0.08, 65);
        if (state.lives > 0 && state.lives < 4) {
          spawnFloatingText(
            state.player.x + state.player.w / 2,
            state.player.y - 12,
            t().floatJumpWeak,
            "#ff9b70"
          );
        }
        for (let i = 0; i < 10; i++) {
          spawnSteamPuff(
            state.player.x + state.player.w / 2,
            state.player.y + state.player.h / 2,
            (Math.random() - 0.5) * 5,
            (Math.random() - 0.5) * 5,
            9 + Math.random() * 6
          );
        }
        if (state.lives <= 0) {
          state.lives = 0;
          state.status = "gameover";
          stopBackgroundLoop();
          if (state.mode === "daily") {
            pushJourneyEmoji("💥");
            recordDailyProgress(state.dailyVictoryReached);
          } else {
            dailyStore.arcadeBestScore = Math.max(dailyStore.arcadeBestScore || 0, state.score);
            saveDailyStore(dailyStore);
          }
          state.lastBoardResult = submitLeaderboardScore();
          boardView = state.lastBoardResult.view;
          populateGameOverModal();
          syncOverlaysAndButtons();
        }
      }

      function update() {
        if (state.status === "paused" || state.status === "dailyvictory") {
          return;
        }

        const enemyTimeScale = state.chronoTimer > 0 ? 0.45 : 1;
        const speedMult = getSpeedMultiplier();

        for (const g of state.bgGears) {
          g.angle += g.speed * speedMult * (0.5 + 0.5 * enemyTimeScale);
        }

        updateWeather();

        if (state.status !== "playing") {
          updateHud();
          return;
        }

        spawnEntities();

        const p = state.player;
        const moveLeft = keys["ArrowLeft"] || keys["KeyA"] || joystickXDir === -1;
        const moveRight = keys["ArrowRight"] || keys["KeyD"] || joystickXDir === 1;
        const moveSpeed = (5.7 * Math.min(1.35, 1 + (state.level - 1) * 0.05)) * (state.overdriveTimer > 0 ? 1.15 : 1);

        p.vx = 0;
        if (moveLeft) {
          p.vx = -moveSpeed;
          p.facing = -1;
        }
        if (moveRight) {
          p.vx = moveSpeed;
          p.facing = 1;
        }

        p.x += p.vx;
        p.x = Math.max(12, Math.min(viewW - p.w - 12, p.x));

        const gravity = isMutator("lowGravity") ? 0.42 : 0.64;
        p.vy += gravity;

        // Steam Jetpack Mutator: Havada zıplama tuşu basılı tutulursa buhar iticisi çalışır
        state.jetpackThrust = false;
        if (isMutator("steamJetpack") && !p.onGround && jumpHeld && p.vy > -3.5 && state.steam >= 1.5) {
          state.jetpackThrust = true;
          p.vy = Math.max(-4.8, p.vy - 0.92);
          state.steam = Math.max(0, state.steam - 0.9);
          if (state.tick % 2 === 0) {
            spawnSteamPuff(
              p.x + p.w / 2 + p.facing * -19.5 + (Math.random() - 0.5) * 3,
              p.y + p.h / 2 + 18,
              -p.facing * 0.6 + (Math.random() - 0.5) * 1.4,
              2.6 + Math.random() * 1.4,
              5.5,
              0.68,
              "rgba(145, 238, 255, ALPHA)"
            );
          }
        }

        p.y += p.vy;

        if (p.y + p.h >= groundY) {
          p.y = groundY - p.h;
          p.vy = 0;
          p.onGround = true;
        }

        if (p.invuln > 0) {
          p.invuln -= 1;
        }

        // Aşırı Yük aktifken sırt kazanı sürekli renkli buhar püskürtür
        if (state.overdriveTimer > 0 && state.tick % 3 === 0) {
          emitBoilerSteam(state.tick % 6 === 0 ? 2 : 1, "overdrive");
        }

        // Pelerin fiziği: yumuşatılmış hız, dalga fazı, dönüşte kırbaç etkisi
        state.capeSpeed += (Math.abs(p.vx) - state.capeSpeed) * 0.14;
        state.capePhase += 0.17 + state.capeSpeed * 0.045 + (p.onGround ? 0 : 0.06);
        if (p.facing !== state.capeLastFacing) {
          state.capeWhip = 1;
          state.capeLastFacing = p.facing;
        }
        state.capeWhip *= 0.9;

        // Kar yağan sektöre girince bere takılır, çıkınca şapkaya dönülür
        const beanieNow = getCurrentPalette().weather === "Kar";
        if (beanieNow !== state.wearingBeanie) {
          state.wearingBeanie = beanieNow;
          const hx = p.x + p.w / 2;
          const hy = p.y + p.h / 2 - 31;
          for (let i = 0; i < 14; i++) {
            const ang = (i / 14) * Math.PI * 2;
            spawnSteamPuff(
              hx + Math.cos(ang) * 8,
              hy + Math.sin(ang) * 6,
              Math.cos(ang) * 2.4,
              Math.sin(ang) * 2.4 - 0.6,
              5 + Math.random() * 3,
              0.8,
              beanieNow ? "rgba(235, 246, 255, ALPHA)" : "rgba(255, 214, 150, ALPHA)"
            );
          }
          playTone(beanieNow ? 880 : 520, 0.12, "triangle", 0.04, beanieNow ? 1175 : 700);
        }

        updateGoggleAlert();

        if (keys["KeyF"] || shootHeld) {
          shootSteam();
        }

        if (state.gate.active) {
          state.gate.pulse += 0.08;
          if (rectsOverlap(p.x, p.y, p.w, p.h, state.gate.x, state.gate.y, state.gate.w, state.gate.h)) {
            enterNextLevel();
            return;
          }
        }

        // Günlük Vana Şifresi Röleleri
        for (let i = state.puzzleRelays.length - 1; i >= 0; i--) {
          const pr = state.puzzleRelays[i];
          pr.x += pr.vx;
          pr.phase += 0.07;
          pr.y = pr.baseY + Math.sin(pr.phase) * 9;

          if (rectsOverlap(p.x, p.y, p.w, p.h, pr.x - pr.r, pr.y - pr.r, pr.r * 2, pr.r * 2)) {
            const loc = t();
            const expected = dailyConfig.puzzleSequence[state.dailyPuzzleStep];
            if (!state.dailyPuzzleSolved && pr.symId === expected) {
              state.dailyPuzzleStep += 1;
              playPuzzleChime(state.dailyPuzzleStep);
              if (state.dailyPuzzleStep >= dailyConfig.puzzleSequence.length) {
                state.dailyPuzzleSolved = true;
                addProgressAndScore(45, 105);
                pushJourneyEmoji("🧩");
                showNoticeBanner(loc.puzzleSolvedBanner, "#9effb8", 120);
                spawnFloatingText(pr.x, pr.y - 12, loc.floatPuzzleWin, "#8affad");
                state.enemyShots = [];
                state.meteors = [];
                if (state.lives < MAX_LIVES) {
                  state.lives += 1;
                } else {
                  state.shieldHits = Math.max(state.shieldHits, 2);
                }
                recordDailyProgress(state.dailyVictoryReached);
              } else {
                addProgressAndScore(15, 20);
                showNoticeBanner(loc.puzzleStepBanner(state.dailyPuzzleStep), "#ffe082", 75);
                spawnFloatingText(pr.x, pr.y - 12, loc.floatPuzzleStep(state.dailyPuzzleStep), "#ffe082");
              }
            } else if (!state.dailyPuzzleSolved) {
              if (state.dailyPuzzleStep > 0) {
                state.dailyPuzzleStep = 0;
                showNoticeBanner(loc.puzzleWrongBanner, "#ff8b6b", 75);
              }
              spawnFloatingText(pr.x, pr.y - 12, loc.floatPuzzleWrong, "#ff8b6b");
              playTone(170, 0.16, "square", 0.045, 110);
            }
            for (let k = 0; k < 10; k++) {
              spawnSteamPuff(pr.x, pr.y, (Math.random() - 0.5) * 4.5, (Math.random() - 0.5) * 4.5, 6, 0.8);
            }
            state.puzzleRelays.splice(i, 1);
            continue;
          }

          if (pr.x + pr.r < -40) {
            state.puzzleRelays.splice(i, 1);
          }
        }

        // Yaratıcı Bonus Kapsülleri
        for (let i = state.bonuses.length - 1; i >= 0; i--) {
          const b = state.bonuses[i];
          b.x += b.vx;
          b.phase += 0.08;
          b.y = b.baseY + Math.sin(b.phase) * 10;

          if (rectsOverlap(p.x, p.y, p.w, p.h, b.x - b.r, b.y - b.r, b.r * 2, b.r * 2)) {
            applyCreativeBonus(b);
            state.bonuses.splice(i, 1);
            continue;
          }

          if (b.x + b.r < -40) {
            state.bonuses.splice(i, 1);
          }
        }

        // Oyuncu buhar mermileri
        for (let i = state.projectiles.length - 1; i >= 0; i--) {
          const proj = state.projectiles[i];
          proj.x += proj.vx;
          proj.y += proj.vy;
          proj.r += 0.12;
          if (state.tick % 2 === 0) {
            spawnSteamPuff(
              proj.x,
              proj.y,
              -proj.vx * 0.15,
              (Math.random() - 0.5) * 0.8,
              proj.r * 0.65,
              0.45,
              proj.overdrive ? "rgba(255, 224, 122, ALPHA)" : null
            );
          }
          if (proj.x < -30 || proj.x > viewW + 30) {
            state.projectiles.splice(i, 1);
          }
        }

        // Engeller
        for (let i = state.obstacles.length - 1; i >= 0; i--) {
          const ob = state.obstacles[i];
          ob.x += ob.vx * enemyTimeScale;

          if (ob.kind === "steamVent") {
            ob.cycle = (ob.cycle + enemyTimeScale) % 150;
            if (ob.cycle >= 75 && ob.cycle < 105 && state.tick % 6 === 0) {
              spawnSteamPuff(ob.x + ob.w / 2, ob.y, (Math.random() - 0.5) * 1.4, -2.1, 4.5, 0.5, "rgba(255, 190, 95, ALPHA)");
            } else if (ob.cycle >= 105 && state.tick % 2 === 0) {
              spawnSteamPuff(ob.x + ob.w / 2, ob.y - 10, (Math.random() - 0.5) * 1.6, -5.5, 6.5, 0.72, "rgba(230, 248, 255, ALPHA)");
            }
          } else if (ob.kind === "sawPost") {
            ob.sawAngle += 0.25 * enemyTimeScale;
          }

          if (ob.kind === "spikeBarricade") {
            let shattered = false;
            for (let j = state.projectiles.length - 1; j >= 0; j--) {
              const proj = state.projectiles[j];
              if (rectsOverlap(proj.x - proj.r, proj.y - proj.r, proj.r * 2, proj.r * 2, ob.x, ob.y, ob.w, ob.h)) {
                state.projectiles.splice(j, 1);
                ob.hp -= proj.power || 1;
                playTone(210, 0.08, "square", 0.04, 120);
                if (ob.hp <= 0) {
                  shattered = true;
                  addProgressAndScore(14);
                  spawnFloatingText(ob.x + ob.w / 2, ob.y, "+14", "#ffd27d");
                  for (let k = 0; k < 8; k++) {
                    spawnSteamPuff(ob.x + ob.w / 2, ob.y + ob.h / 2, (Math.random() - 0.5) * 4.5, -1 - Math.random() * 3, 7, 0.75);
                  }
                }
                break;
              }
            }
            if (shattered) {
              state.obstacles.splice(i, 1);
              continue;
            }
          }

          let hitObstacle = false;
          if (ob.kind === "steamVent") {
            if (ob.cycle >= 105) {
              hitObstacle = rectsOverlap(p.x + 6, p.y + 6, p.w - 12, p.h - 10, ob.x + 6, ob.y - 82, ob.w - 12, 82);
            }
          } else {
            hitObstacle = rectsOverlap(p.x + 6, p.y + 6, p.w - 12, p.h - 10, ob.x + 5, ob.y + 5, ob.w - 10, ob.h - 8);
          }

          if (hitObstacle) {
            damagePlayer();
          }

          if (ob.x + ob.w < -70) {
            state.obstacles.splice(i, 1);
          }
        }

        // Zombiler
        for (let i = state.zombies.length - 1; i >= 0; i--) {
          const z = state.zombies[i];
          z.x += z.vx * enemyTimeScale;
          z.walkPhase += 0.14 * speedMult * enemyTimeScale;

          let hit = false;
          for (let j = state.projectiles.length - 1; j >= 0; j--) {
            const proj = state.projectiles[j];
            if (rectsOverlap(proj.x - proj.r, proj.y - proj.r, proj.r * 2, proj.r * 2, z.x, z.y, z.w, z.h)) {
              state.projectiles.splice(j, 1);
              z.hp -= proj.power || 1;
              hit = true;
              playTone(300, 0.1, "sawtooth", 0.05, 140);
              for (let k = 0; k < 7; k++) {
                spawnSteamPuff(z.x + z.w / 2, z.y + z.h / 2, (Math.random() - 0.5) * 4.5, (Math.random() - 0.5) * 4.5, 8, 0.7);
              }
              break;
            }
          }

          if (hit && z.hp <= 0) {
            const pts = z.armored ? 26 : 20;
            addProgressAndScore(pts, (state.level - 1) * 3);
            spawnFloatingText(z.x + z.w / 2, z.y, `+${pts}`, "#9effb8");
            state.zombies.splice(i, 1);
            continue;
          }

          if (rectsOverlap(p.x + 5, p.y + 5, p.w - 10, p.h - 10, z.x + 5, z.y + 5, z.w - 10, z.h - 7)) {
            damagePlayer();
            state.zombies.splice(i, 1);
            continue;
          }

          if (z.x + z.w < -45) {
            state.zombies.splice(i, 1);
          }
        }

        // Mekanik Dinazorlar
        for (let i = state.dinosaurs.length - 1; i >= 0; i--) {
          const dino = state.dinosaurs[i];
          if (dino.type === "rex") {
            dino.anim += 0.14 * speedMult * enemyTimeScale;
            if (dino.roarTimer > 0) {
              dino.roarTimer -= enemyTimeScale;
              if (dino.roarTimer <= 0) {
                dino.dashTimer = 38;
                dino.roarTimer = 115 + Math.floor(rand() * 45);
                playTone(135, 0.22, "sawtooth", 0.055, 80);
                spawnSteamPuff(dino.x + 12, dino.y + 20, -2.5, -1.5, 9, 0.75);
              }
            }
            const dashBoost = dino.dashTimer > 0 ? 2.1 : 1;
            if (dino.dashTimer > 0) dino.dashTimer -= enemyTimeScale;
            dino.x += dino.vx * dashBoost * enemyTimeScale;
          } else {
            dino.anim += 0.22 * enemyTimeScale;
            dino.x += dino.vx * enemyTimeScale;
            dino.y = dino.baseY + Math.sin(dino.anim * 0.45) * 26;
          }

          let dinoDefeated = false;
          for (let j = state.projectiles.length - 1; j >= 0; j--) {
            const proj = state.projectiles[j];
            if (rectsOverlap(proj.x - proj.r, proj.y - proj.r, proj.r * 2, proj.r * 2, dino.x, dino.y, dino.w, dino.h)) {
              state.projectiles.splice(j, 1);
              dino.hp -= proj.power || 1;
              playTone(240, 0.11, "sawtooth", 0.055, 115);
              for (let k = 0; k < 6; k++) {
                spawnSteamPuff(dino.x + dino.w / 2, dino.y + dino.h / 2, (Math.random() - 0.5) * 4.5, (Math.random() - 0.5) * 4.5, 8, 0.75);
              }
              if (dino.hp <= 0) {
                dinoDefeated = true;
                const pts = dino.type === "rex" ? 35 : 28;
                addProgressAndScore(pts, (state.level - 1) * 4);
                spawnFloatingText(dino.x + dino.w / 2, dino.y, `+${pts}`, "#ffd27d");
                playTone(520, 0.16, "triangle", 0.06, 200);
                if (rand() < 0.4 && state.bonuses.length < 2) {
                  spawnCreativeBonus(dino.x + dino.w / 2, dino.y + 12);
                }
              }
              break;
            }
          }

          if (dinoDefeated) {
            state.dinosaurs.splice(i, 1);
            continue;
          }

          if (rectsOverlap(p.x + 5, p.y + 5, p.w - 10, p.h - 10, dino.x + 6, dino.y + 6, dino.w - 12, dino.h - 8)) {
            damagePlayer();
            state.dinosaurs.splice(i, 1);
            continue;
          }

          if (dino.x + dino.w < -65) {
            state.dinosaurs.splice(i, 1);
          }
        }

        // Yaratıklar
        for (let i = state.creatures.length - 1; i >= 0; i--) {
          const c = state.creatures[i];
          c.breathAnim += 0.12 * enemyTimeScale;
          if (c.x > c.targetX) {
            c.x += c.vx * enemyTimeScale;
          } else {
            c.x += Math.sin(c.breathAnim * 0.4) * 0.5 * enemyTimeScale;
          }

          c.spitCooldown -= enemyTimeScale;
          if (c.spitCooldown <= 0 && c.x < viewW - 20) {
            c.spitCooldown = Math.max(64, Math.round(112 / Math.sqrt(speedMult)));
            const mouthX = c.x + 4;
            const mouthY = c.y + 24;
            const dx = (p.x + p.w / 2) - mouthX;
            const dy = (p.y + p.h * 0.45) - mouthY;
            const dist = Math.max(1, Math.hypot(dx, dy));
            const spitSpeed = 4.3 * Math.min(1.5, 1 + (state.level - 2) * 0.08);
            state.enemyShots.push({
              x: mouthX,
              y: mouthY,
              vx: (dx / dist) * spitSpeed,
              vy: (dy / dist) * spitSpeed * 0.65,
              r: 9,
              spin: 0
            });
            playTone(250, 0.14, "square", 0.045, 520);
          }

          let defeated = false;
          for (let j = state.projectiles.length - 1; j >= 0; j--) {
            const proj = state.projectiles[j];
            if (rectsOverlap(proj.x - proj.r, proj.y - proj.r, proj.r * 2, proj.r * 2, c.x, c.y, c.w, c.h)) {
              state.projectiles.splice(j, 1);
              c.hp -= proj.power || 1;
              playTone(380, 0.1, "triangle", 0.05, 180);
              for (let k = 0; k < 6; k++) {
                spawnSteamPuff(c.x + c.w / 2, c.y + c.h / 2, (Math.random() - 0.5) * 4.5, (Math.random() - 0.5) * 4.5, 8, 0.75);
              }
              if (c.hp <= 0) {
                defeated = true;
                addProgressAndScore(30, (state.level - 1) * 4);
                spawnFloatingText(c.x + c.w / 2, c.y, "+30", "#ffd27d");
                if (rand() < 0.35 && state.bonuses.length < 2) {
                  spawnCreativeBonus(c.x + c.w / 2, c.y + 10);
                }
              }
              break;
            }
          }

          if (defeated) {
            state.creatures.splice(i, 1);
            continue;
          }

          if (rectsOverlap(p.x + 5, p.y + 5, p.w - 10, p.h - 10, c.x + 4, c.y + 4, c.w - 8, c.h - 6)) {
            damagePlayer();
            state.creatures.splice(i, 1);
            continue;
          }

          if (c.x + c.w < -50) {
            state.creatures.splice(i, 1);
          }
        }

        // Yaratık ateşli küreleri
        for (let i = state.enemyShots.length - 1; i >= 0; i--) {
          const es = state.enemyShots[i];
          es.x += es.vx * enemyTimeScale;
          es.y += es.vy * enemyTimeScale;
          es.spin += 0.18 * enemyTimeScale;

          let blocked = false;
          for (let j = state.projectiles.length - 1; j >= 0; j--) {
            const proj = state.projectiles[j];
            if (rectsOverlap(proj.x - proj.r, proj.y - proj.r, proj.r * 2, proj.r * 2, es.x - es.r, es.y - es.r, es.r * 2, es.r * 2)) {
              state.projectiles.splice(j, 1);
              blocked = true;
              addProgressAndScore(5);
              playTone(560, 0.09, "sine", 0.05, 780);
              for (let k = 0; k < 5; k++) {
                spawnSteamPuff(es.x, es.y, (Math.random() - 0.5) * 3.5, (Math.random() - 0.5) * 3.5, 6, 0.7, "rgba(255, 160, 72, ALPHA)");
              }
              break;
            }
          }

          if (blocked) {
            state.enemyShots.splice(i, 1);
            continue;
          }

          if (rectsOverlap(p.x + 5, p.y + 5, p.w - 10, p.h - 10, es.x - es.r * 0.8, es.y - es.r * 0.8, es.r * 1.6, es.r * 1.6)) {
            damagePlayer();
            state.enemyShots.splice(i, 1);
            continue;
          }

          if (es.x < -30 || es.x > viewW + 30 || es.y > groundY) {
            state.enemyShots.splice(i, 1);
          }
        }

        // Meteorlar
        for (let i = state.meteors.length - 1; i >= 0; i--) {
          const m = state.meteors[i];
          m.x += m.vx * enemyTimeScale;
          m.y += m.vy * enemyTimeScale;
          m.angle += m.rotSpeed * enemyTimeScale;

          if (state.tick % 2 === 0) {
            spawnSteamPuff(
              m.x - m.vx * 1.4,
              m.y - m.vy * 1.4,
              -m.vx * 0.25,
              -m.vy * 0.25,
              m.r * 0.55,
              0.55,
              "rgba(255, 140, 52, ALPHA)"
            );
          }

          let hitByShot = false;
          for (let j = state.projectiles.length - 1; j >= 0; j--) {
            const proj = state.projectiles[j];
            if (rectsOverlap(proj.x - proj.r, proj.y - proj.r, proj.r * 2, proj.r * 2, m.x - m.r, m.y - m.r, m.r * 2, m.r * 2)) {
              state.projectiles.splice(j, 1);
              hitByShot = true;
              addProgressAndScore(12);
              spawnFloatingText(m.x, m.y, "+12", "#ffb86c");
              playTone(520, 0.12, "triangle", 0.06, 220);
              for (let k = 0; k < 8; k++) {
                spawnSteamPuff(m.x, m.y, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5, 8, 0.8, "rgba(255, 150, 64, ALPHA)");
              }
              break;
            }
          }

          if (hitByShot) {
            state.meteors.splice(i, 1);
            continue;
          }

          if (rectsOverlap(p.x + 5, p.y + 5, p.w - 10, p.h - 10, m.x - m.r * 0.8, m.y - m.r * 0.8, m.r * 1.6, m.r * 1.6)) {
            damagePlayer();
            state.meteors.splice(i, 1);
            continue;
          }

          if (m.y + m.r >= groundY) {
            for (let k = 0; k < 6; k++) {
              spawnSteamPuff(m.x, groundY - 4, (Math.random() - 0.5) * 4.5, -1 - Math.random() * 2.5, 7, 0.65, "rgba(255, 145, 58, ALPHA)");
            }
            state.meteors.splice(i, 1);
          }
        }

        // Saatli Testere-Dronelar
        for (let i = state.drones.length - 1; i >= 0; i--) {
          const d = state.drones[i];
          d.x += d.vx * enemyTimeScale;
          d.phase += 0.07 * speedMult * enemyTimeScale;
          d.wingPhase += 0.45 * enemyTimeScale;
          d.sawAngle += 0.24 * enemyTimeScale;

          if (d.hunter) {
            const targetY = Math.min(groundY - 42, Math.max(85, p.y + 8));
            d.baseY += (targetY - d.baseY) * 0.014 * enemyTimeScale;
          }
          d.y = d.baseY + Math.sin(d.phase) * 16;

          if (state.tick % 4 === 0) {
            spawnSteamPuff(
              d.x + d.w - 4,
              d.y + d.h * 0.45,
              1.4,
              (Math.random() - 0.5) * 0.8,
              4.2,
              0.55,
              "rgba(255, 138, 48, ALPHA)"
            );
          }

          let destroyed = false;
          for (let j = state.projectiles.length - 1; j >= 0; j--) {
            const proj = state.projectiles[j];
            if (rectsOverlap(proj.x - proj.r, proj.y - proj.r, proj.r * 2, proj.r * 2, d.x, d.y, d.w, d.h)) {
              state.projectiles.splice(j, 1);
              d.hp -= proj.power || 1;
              if (d.hp <= 0) {
                destroyed = true;
                const pts = d.maxHp >= 2 ? 22 : 15;
                addProgressAndScore(pts, (state.level - 1) * 2);
                spawnFloatingText(d.x + d.w / 2, d.y, `+${pts}`, "#ffd27d");
                playTone(620, 0.14, "triangle", 0.06, 920);
                for (let k = 0; k < 10; k++) {
                  spawnSteamPuff(
                    d.x + d.w / 2,
                    d.y + d.h / 2,
                    (Math.random() - 0.5) * 5,
                    (Math.random() - 0.5) * 5,
                    8,
                    0.8,
                    k % 2 === 0 ? "rgba(255, 138, 44, ALPHA)" : null
                  );
                }
                if (d.maxHp >= 2 && rand() < 0.25 && state.bonuses.length < 2) {
                  spawnCreativeBonus(d.x + d.w / 2, d.y + d.h / 2);
                }
              } else {
                playTone(340, 0.08, "square", 0.04, 240);
                for (let k = 0; k < 4; k++) {
                  spawnSteamPuff(d.x + d.w / 2, d.y + d.h / 2, (Math.random() - 0.5) * 3.5, (Math.random() - 0.5) * 3.5, 6, 0.7, "rgba(255, 185, 70, ALPHA)");
                }
              }
              break;
            }
          }

          if (destroyed) {
            state.drones.splice(i, 1);
            continue;
          }

          if (rectsOverlap(p.x + 5, p.y + 5, p.w - 10, p.h - 10, d.x + 5, d.y + 5, d.w - 10, d.h - 10)) {
            damagePlayer();
            state.drones.splice(i, 1);
            continue;
          }

          if (d.x + d.w < -45) {
            state.drones.splice(i, 1);
          }
        }

        // Dişliler (Gear Magnet Mutator desteği dahil)
        for (let i = state.gears.length - 1; i >= 0; i--) {
          const g = state.gears[i];
          g.x += g.vx;
          g.angle += 0.08 * speedMult;

          if (isMutator("gearMagnet")) {
            const dx = (p.x + p.w / 2) - g.x;
            const dy = (p.y + p.h / 2) - g.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 220 && dist > 1) {
              g.x += (dx / dist) * 4.5;
              g.y += (dy / dist) * 4.5;
            }
          }

          if (rectsOverlap(p.x, p.y, p.w, p.h, g.x - g.r, g.y - g.r, g.r * 2, g.r * 2)) {
            const gatePts = isMutator("gearMagnet") ? 18 : 10;
            addProgressAndScore(gatePts, state.level - 1);
            state.steam = Math.min(100, state.steam + 22);
            spawnFloatingText(g.x, g.y - 8, `+${gatePts}`, "#ffdf78");
            playTone(540, 0.12, "sine", 0.06, 880);
            state.gears.splice(i, 1);
            continue;
          }

          if (g.x + g.r < -30) {
            state.gears.splice(i, 1);
          }
        }

        for (let i = state.puffs.length - 1; i >= 0; i--) {
          const sf = state.puffs[i];
          sf.x += sf.vx;
          sf.y += sf.vy;
          sf.r += 0.24;
          sf.alpha -= 0.023;
          if (sf.alpha <= 0) {
            state.puffs.splice(i, 1);
          }
        }

        for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
          const ft = state.floatingTexts[i];
          ft.y += ft.vy;
          ft.life -= 1;
          if (ft.life <= 0) {
            state.floatingTexts.splice(i, 1);
          }
        }

        updateHud();
      }

      // === PUZZLE SYMBOL VECTOR ICON DRAWER ===
      function drawPuzzleSymbolIconTo(tCtx, symId, cx, cy, r, spinAngle = 0) {
        const meta = PUZZLE_SYMBOLS[symId];
        tCtx.save();
        tCtx.translate(cx, cy);
        if (symId === "gear") {
          drawGearTo(tCtx, 0, 0, r * 0.72, 6, spinAngle, meta.color, "#fff4c2");
        } else if (symId === "flame") {
          tCtx.fillStyle = meta.color;
          tCtx.strokeStyle = "#ffe0a3";
          tCtx.lineWidth = 1.4;
          tCtx.beginPath();
          tCtx.moveTo(0, -r * 0.72);
          tCtx.quadraticCurveTo(r * 0.65, -r * 0.05, r * 0.42, r * 0.58);
          tCtx.quadraticCurveTo(0, r * 0.85, -r * 0.42, r * 0.58);
          tCtx.quadraticCurveTo(-r * 0.65, -r * 0.05, 0, -r * 0.72);
          tCtx.fill();
          tCtx.stroke();
          tCtx.fillStyle = "#fff1a8";
          tCtx.beginPath();
          tCtx.arc(0, r * 0.2, r * 0.22, 0, Math.PI * 2);
          tCtx.fill();
        } else if (symId === "bolt") {
          tCtx.fillStyle = meta.color;
          tCtx.strokeStyle = "#e8fcff";
          tCtx.lineWidth = 1.3;
          tCtx.beginPath();
          tCtx.moveTo(r * 0.15, -r * 0.72);
          tCtx.lineTo(-r * 0.46, r * 0.05);
          tCtx.lineTo(-r * 0.04, r * 0.05);
          tCtx.lineTo(-r * 0.18, r * 0.72);
          tCtx.lineTo(r * 0.46, -r * 0.08);
          tCtx.lineTo(r * 0.04, -r * 0.08);
          tCtx.closePath();
          tCtx.fill();
          tCtx.stroke();
        } else if (symId === "chrono") {
          tCtx.strokeStyle = "#f2dbff";
          tCtx.fillStyle = meta.color;
          tCtx.lineWidth = 1.6;
          tCtx.beginPath();
          tCtx.moveTo(-r * 0.45, -r * 0.62);
          tCtx.lineTo(r * 0.45, -r * 0.62);
          tCtx.lineTo(0, 0);
          tCtx.lineTo(r * 0.45, r * 0.62);
          tCtx.lineTo(-r * 0.45, r * 0.62);
          tCtx.lineTo(0, 0);
          tCtx.closePath();
          tCtx.fill();
          tCtx.stroke();
        }
        tCtx.restore();
      }

      function drawPuzzleSymbolIcon(symId, cx, cy, r) {
        drawPuzzleSymbolIconTo(ctx, symId, cx, cy, r, state.tick * 0.04);
      }

      function drawPuzzleRelays() {
        if (state.mode !== "daily") return;
        for (const pr of state.puzzleRelays) {
          const meta = PUZZLE_SYMBOLS[pr.symId];
          const isTarget = !state.dailyPuzzleSolved && dailyConfig.puzzleSequence[state.dailyPuzzleStep] === pr.symId;
          ctx.save();
          ctx.translate(pr.x, pr.y);
          ctx.shadowColor = meta.color;
          ctx.shadowBlur = isTarget ? 18 : 9;

          // Dış sekizgen pirinç çerçeve
          ctx.fillStyle = meta.bg;
          ctx.strokeStyle = isTarget ? "#ffffff" : meta.color;
          ctx.lineWidth = isTarget ? 2.6 : 2;
          ctx.beginPath();
          for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + pr.phase * 0.35;
            const px = Math.cos(a) * pr.r;
            const py = Math.sin(a) * pr.r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.shadowBlur = 0;

          drawPuzzleSymbolIcon(pr.symId, 0, 0, pr.r * 0.72);
          ctx.restore();
        }
      }

      function drawDailyCanvasBanner() {
        if (state.mode !== "daily" || state.status !== "playing") return;
        const loc = t();
        const mut = dailyConfig.mutator;
        const mutTitle = currentLang === "tr" ? mut.trName : mut.enName;
        const seq = dailyConfig.puzzleSequence;

        const barW = Math.min(viewW - 24, 490);
        const barX = viewW / 2 - barW / 2;
        const barY = viewH <= 460 ? 44 : 52;
        const barH = 30;

        ctx.save();
        ctx.fillStyle = "rgba(16, 12, 9, 0.80)";
        ctx.strokeStyle = state.dailyPuzzleSolved ? "#6df29c" : "rgba(107, 200, 224, 0.65)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(barX, barY, barW, barH, 8);
        ctx.fill();
        ctx.stroke();

        // Sol: Günün Modu & Sektör Durumu
        ctx.fillStyle = "#ffe5a8";
        ctx.font = "bold 11.5px sans-serif";
        ctx.textAlign = "left";
        const sectorTag = state.dailyVictoryReached
          ? `${loc.overtimeTag} ${state.level}`
          : `${state.level}/${DAILY_TARGET_SECTOR}`;
        ctx.fillText(`${mut.icon} ${mutTitle} (${sectorTag})`, barX + 10, barY + 19);

        // Sağ: 3 Sembollü Vana Şifresi Slotları
        const slotsRight = barX + barW - 10;
        const slotGap = 28;
        const startSlotX = slotsRight - slotGap * 2 - 12;

        ctx.fillStyle = state.dailyPuzzleSolved ? "#8affad" : "#9adfff";
        ctx.font = "bold 10.5px sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(
          state.dailyPuzzleSolved ? `${loc.puzzleCanvasSolved} ✓` : `${loc.puzzleCanvasLabel}:`,
          startSlotX - 18,
          barY + 19
        );

        for (let i = 0; i < seq.length; i++) {
          const sx = startSlotX + i * slotGap;
          const sy = barY + barH / 2;
          const symId = seq[i];
          const done = state.dailyPuzzleSolved || i < state.dailyPuzzleStep;
          const active = !state.dailyPuzzleSolved && i === state.dailyPuzzleStep;

          ctx.beginPath();
          ctx.arc(sx, sy, 11, 0, Math.PI * 2);
          ctx.fillStyle = done ? "rgba(42, 128, 72, 0.85)" : active ? "rgba(85, 62, 20, 0.9)" : "rgba(22, 16, 12, 0.85)";
          ctx.fill();
          ctx.strokeStyle = done ? "#7cf29c" : active ? "#ffd24c" : "rgba(212, 155, 75, 0.45)";
          ctx.lineWidth = active ? 2 : 1.2;
          ctx.stroke();

          ctx.globalAlpha = done || active ? 1 : 0.45;
          drawPuzzleSymbolIcon(symId, sx, sy, 9.5);
          ctx.globalAlpha = 1;
        }
        ctx.restore();
      }

      function drawCreativeBonuses() {
        for (const b of state.bonuses) {
          ctx.save();
          ctx.translate(b.x, b.y);

          const pulse = 1 + Math.sin(b.phase * 1.4) * 0.08;
          ctx.scale(pulse, pulse);

          const wingFlap = Math.sin(b.phase * 3.2) * 0.38;
          for (const side of [-1, 1]) {
            ctx.save();
            ctx.translate(side * 16, -4);
            ctx.scale(side, 1);
            ctx.rotate(wingFlap);
            ctx.fillStyle = "rgba(255, 224, 150, 0.78)";
            ctx.strokeStyle = "#b87a2e";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.quadraticCurveTo(14, -14, 20, -4);
            ctx.quadraticCurveTo(12, 4, 0, 5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }

          if (b.kind === "heal") {
            ctx.shadowColor = "rgba(92, 242, 148, 0.85)";
            ctx.shadowBlur = 16;

            ctx.fillStyle = "#19482c";
            ctx.strokeStyle = "#88ffad";
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.arc(0, 2, 15, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.shadowBlur = 0;
            ctx.fillStyle = "#d49b4b";
            ctx.fillRect(-5, -17, 10, 5);
            ctx.fillStyle = "#8f5422";
            ctx.fillRect(-4, -21, 8, 4);

            ctx.fillStyle = "#8cffb3";
            ctx.beginPath();
            ctx.moveTo(0, 9);
            ctx.bezierCurveTo(-9, 2, -9, -5, -4, -5);
            ctx.bezierCurveTo(-1, -5, 0, -2, 0, -2);
            ctx.bezierCurveTo(0, -2, 1, -5, 4, -5);
            ctx.bezierCurveTo(9, -5, 9, 2, 0, 9);
            ctx.fill();
          } else if (b.kind === "shield") {
            ctx.shadowColor = "rgba(92, 228, 255, 0.85)";
            ctx.shadowBlur = 16;

            ctx.save();
            ctx.rotate(b.phase * 0.9);
            drawGear(0, 0, 17, 8, 0, "#1c4d66", "#7be8ff");
            ctx.restore();

            ctx.shadowBlur = 0;
            ctx.beginPath();
            ctx.arc(0, 0, 8, 0, Math.PI * 2);
            ctx.fillStyle = "#9cf2ff";
            ctx.fill();
          } else if (b.kind === "overdrive") {
            ctx.shadowColor = "rgba(255, 176, 60, 0.9)";
            ctx.shadowBlur = 18;

            ctx.fillStyle = "#4d1f0c";
            ctx.strokeStyle = "#ffc254";
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.arc(0, 0, 15, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.shadowBlur = 0;
            ctx.fillStyle = "#ffe680";
            ctx.beginPath();
            ctx.moveTo(2, -10);
            ctx.lineTo(-7, 1);
            ctx.lineTo(-1, 1);
            ctx.lineTo(-3, 10);
            ctx.lineTo(7, -1);
            ctx.lineTo(1, -1);
            ctx.closePath();
            ctx.fill();
          } else if (b.kind === "chrono") {
            ctx.shadowColor = "rgba(195, 145, 255, 0.85)";
            ctx.shadowBlur = 16;

            ctx.fillStyle = "#2b1b42";
            ctx.strokeStyle = "#d2a8ff";
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.arc(0, 0, 15, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.shadowBlur = 0;
            ctx.fillStyle = "#e6b56c";
            ctx.fillRect(-3, -19, 6, 4);

            ctx.strokeStyle = "#f4dcff";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -8);
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(b.phase * 2) * 7, Math.sin(b.phase * 2) * 7);
            ctx.stroke();
          }

          const orbX = Math.cos(b.phase * 2.1) * 21;
          const orbY = Math.sin(b.phase * 2.1) * 14;
          ctx.beginPath();
          ctx.arc(orbX, orbY, 2.6, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.fill();

          ctx.restore();
        }
      }

      function drawCreativeOrangeDrones() {
        for (const d of state.drones) {
          ctx.save();
          ctx.translate(d.x + d.w / 2, d.y + d.h / 2);

          const isArmored = d.maxHp >= 2;

          if (isArmored) {
            ctx.save();
            ctx.rotate(d.sawAngle);
            drawGear(0, 0, d.w * 0.54, 10, 0, "rgba(255, 118, 36, 0.32)", "#ff8a34");
            ctx.restore();
          } else {
            ctx.save();
            ctx.translate(-2, d.h * 0.38);
            ctx.rotate(d.sawAngle * 1.4);
            drawGear(0, 0, 10, 7, 0, "#d95b16", "#ffc36e");
            ctx.restore();
          }

          const flap = Math.sin(d.wingPhase) * 0.48;
          ctx.save();
          ctx.translate(2, -d.h * 0.36);
          ctx.rotate(-0.4 + flap);
          ctx.fillStyle = "rgba(255, 210, 140, 0.55)";
          ctx.strokeStyle = "#e69a3e";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(8, -8, 15, 5.5, -0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();

          ctx.fillStyle = "#592b14";
          ctx.fillRect(d.w * 0.34, -5, 10, 10);
          const flameFlicker = 6 + Math.sin(state.tick * 0.6 + d.phase) * 4;
          ctx.fillStyle = "#ff9124";
          ctx.beginPath();
          ctx.moveTo(d.w * 0.34 + 10, -4);
          ctx.lineTo(d.w * 0.34 + 10 + flameFlicker, 0);
          ctx.lineTo(d.w * 0.34 + 10, 4);
          ctx.closePath();
          ctx.fill();

          ctx.shadowColor = d.hunter ? "rgba(255, 68, 28, 0.65)" : "rgba(255, 136, 40, 0.55)";
          ctx.shadowBlur = 12;

          const bodyGrad = ctx.createRadialGradient(-4, -3, 3, 0, 0, d.w * 0.55);
          if (isArmored) {
            bodyGrad.addColorStop(0, "#ffae3b");
            bodyGrad.addColorStop(0.55, "#cf4c1b");
            bodyGrad.addColorStop(1, "#661e0b");
          } else {
            bodyGrad.addColorStop(0, "#ffc04d");
            bodyGrad.addColorStop(0.6, "#e3681e");
            bodyGrad.addColorStop(1, "#7d2e0b");
          }

          ctx.fillStyle = bodyGrad;
          ctx.strokeStyle = isArmored ? "#ffe18c" : "#ffb75e";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.ellipse(0, 0, d.w * 0.45, d.h * 0.44, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.shadowBlur = 0;

          ctx.strokeStyle = "rgba(42, 18, 8, 0.65)";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(3, -d.h * 0.4);
          ctx.lineTo(3, d.h * 0.4);
          ctx.stroke();

          const jawSnap = Math.sin(d.wingPhase * 0.5) * 3;
          ctx.fillStyle = "#e8b36b";
          ctx.beginPath();
          ctx.moveTo(-d.w * 0.38, -5);
          ctx.lineTo(-d.w * 0.56, -9 + jawSnap);
          ctx.lineTo(-d.w * 0.44, -1);
          ctx.closePath();
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(-d.w * 0.38, 5);
          ctx.lineTo(-d.w * 0.56, 9 - jawSnap);
          ctx.lineTo(-d.w * 0.44, 1);
          ctx.closePath();
          ctx.fill();

          ctx.beginPath();
          ctx.arc(-d.w * 0.16, -2, isArmored ? 7.5 : 6.2, 0, Math.PI * 2);
          ctx.fillStyle = "#2b0d06";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(-d.w * 0.17, -2, isArmored ? 4.8 : 4, 0, Math.PI * 2);
          ctx.fillStyle = d.hunter ? "#ff2e1f" : "#ffea70";
          ctx.fill();

          if (isArmored && d.hp === 1) {
            ctx.strokeStyle = "#fff1a8";
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(-2, -12);
            ctx.lineTo(4, -3);
            ctx.lineTo(-1, 5);
            ctx.lineTo(6, 12);
            ctx.stroke();
          }

          ctx.restore();
          drawEnemyHpBar(d.x + d.w / 2, d.y - 10, 38, d.hp, d.maxHp);
        }
      }

      function drawGearTo(tCtx, cx, cy, outerR, teeth, angle, fillStyle, strokeStyle) {
        tCtx.save();
        tCtx.translate(cx, cy);
        tCtx.rotate(angle);
        const innerR = outerR * 0.76;
        const holeR = outerR * 0.32;

        tCtx.beginPath();
        for (let i = 0; i < teeth; i++) {
          const a0 = (i / teeth) * Math.PI * 2;
          const a1 = a0 + (Math.PI / teeth) * 0.45;
          const a2 = a0 + (Math.PI / teeth) * 0.55;
          const a3 = a0 + (Math.PI / teeth) * 0.95;

          const p0x = Math.cos(a0) * innerR;
          const p0y = Math.sin(a0) * innerR;
          if (i === 0) tCtx.moveTo(p0x, p0y);
          else tCtx.lineTo(p0x, p0y);

          tCtx.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
          tCtx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
          tCtx.lineTo(Math.cos(a3) * innerR, Math.sin(a3) * innerR);
        }
        tCtx.closePath();
        tCtx.fillStyle = fillStyle;
        tCtx.fill();
        if (strokeStyle) {
          tCtx.strokeStyle = strokeStyle;
          tCtx.lineWidth = 2;
          tCtx.stroke();
        }

        tCtx.beginPath();
        tCtx.arc(0, 0, holeR, 0, Math.PI * 2);
        tCtx.fillStyle = "#1b120c";
        tCtx.fill();
        tCtx.restore();
      }

      function drawGear(cx, cy, outerR, teeth, angle, fillStyle, strokeStyle) {
        drawGearTo(ctx, cx, cy, outerR, teeth, angle, fillStyle, strokeStyle);
      }

      function drawEnemyHpBar(cx, topY, width, hp, maxHp) {
        if (!maxHp || maxHp <= 1) return;
        const pct = Math.max(0, Math.min(1, hp / maxHp));
        const bx = cx - width / 2;
        ctx.save();
        ctx.fillStyle = "rgba(14, 8, 5, 0.82)";
        ctx.fillRect(bx, topY, width, 6);
        ctx.fillStyle = pct > 0.5 ? "#78f08f" : pct > 0.25 ? "#ffbe44" : "#ff5238";
        ctx.fillRect(bx + 1, topY + 1, (width - 2) * pct, 4);
        ctx.strokeStyle = "rgba(255, 224, 150, 0.55)";
        ctx.lineWidth = 1;
        ctx.strokeRect(bx, topY, width, 6);
        ctx.restore();
      }

      function drawSteampunkBackground(palette) {
        const span = 340;
        const farShift = -(state.bgScroll * 0.22) % span;
        const midShift = -(state.bgScroll * 0.45) % span;

        ctx.save();
        const orbX = viewW * 0.78;
        const orbY = 104;
        const halo = ctx.createRadialGradient(orbX, orbY, 12, orbX, orbY, 115);
        halo.addColorStop(0, "rgba(255, 225, 160, 0.42)");
        halo.addColorStop(0.45, "rgba(235, 160, 75, 0.14)");
        halo.addColorStop(1, "rgba(235, 160, 75, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(orbX, orbY, 115, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(255, 234, 184, 0.58)";
        ctx.beginPath();
        ctx.arc(orbX, orbY, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.save();
        const zep1X = ((viewW + 220) - ((state.bgScroll * 0.18 + 80) % (viewW + 320)));
        const zepY = 92 + Math.sin(state.tick * 0.018) * 6;
        ctx.translate(zep1X, zepY);
        ctx.fillStyle = "rgba(38, 24, 15, 0.58)";
        ctx.strokeStyle = "rgba(230, 175, 95, 0.32)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 44, 15, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillRect(-14, 15, 28, 8);
        ctx.fillStyle = "rgba(255, 198, 102, 0.55)";
        ctx.fillRect(-10, 17, 5, 4);
        ctx.fillRect(-1, 17, 5, 4);
        ctx.fillRect(8, 17, 5, 4);
        ctx.restore();

        ctx.save();
        for (let bx = farShift - span; bx < viewW + span; bx += span) {
          ctx.fillStyle = "rgba(12, 9, 8, 0.45)";
          ctx.fillRect(bx + 26, groundY - 228, 78, 228);
          ctx.fillRect(bx + 46, groundY - 294, 20, 68);
          ctx.fillRect(bx + 76, groundY - 274, 14, 48);

          ctx.fillStyle = "rgba(255, 194, 92, 0.28)";
          for (let wy = groundY - 208; wy < groundY - 40; wy += 28) {
            ctx.fillRect(bx + 38, wy, 12, 16);
            ctx.fillRect(bx + 62, wy, 12, 16);
          }

          ctx.fillStyle = "rgba(14, 10, 8, 0.40)";
          ctx.fillRect(bx + 152, groundY - 196, 114, 196);
          ctx.beginPath();
          ctx.moveTo(bx + 146, groundY - 196);
          ctx.lineTo(bx + 209, groundY - 240);
          ctx.lineTo(bx + 272, groundY - 196);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        ctx.save();
        for (let mx = midShift - span; mx < viewW + span; mx += span) {
          const archY = Math.max(96, groundY - 235);
          ctx.fillStyle = "rgba(255, 198, 108, 0.08)";
          ctx.strokeStyle = "rgba(212, 155, 75, 0.28)";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.roundRect(mx + 84, archY, 74, 124, [37, 37, 4, 4]);
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = "rgba(212, 155, 75, 0.18)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(mx + 121, archY);
          ctx.lineTo(mx + 121, archY + 124);
          ctx.moveTo(mx + 84, archY + 62);
          ctx.lineTo(mx + 158, archY + 62);
          ctx.stroke();

          ctx.fillStyle = "rgba(140, 76, 32, 0.34)";
          ctx.strokeStyle = "rgba(235, 180, 96, 0.30)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(mx + 14, groundY - 106, 46, 106, [18, 18, 0, 0]);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "rgba(86, 224, 255, 0.28)";
          ctx.fillRect(mx + 31, groundY - 82, 12, 54);

          ctx.fillStyle = "rgba(176, 122, 54, 0.30)";
          ctx.fillRect(mx, archY + 14, span, 11);
          ctx.strokeStyle = "rgba(245, 196, 118, 0.24)";
          ctx.lineWidth = 1.2;
          ctx.strokeRect(mx, archY + 14, span, 11);

          ctx.fillStyle = "rgba(154, 104, 44, 0.32)";
          ctx.fillRect(mx + 238, archY + 14, 12, groundY - (archY + 14));
          drawGear(mx + 244, archY + 52, 14, 6, state.tick * 0.03, "rgba(235, 178, 92, 0.34)", null);

          const gaugeY = archY - 4;
          ctx.beginPath();
          ctx.arc(mx + 292, gaugeY, 17, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(28, 18, 11, 0.72)";
          ctx.fill();
          ctx.strokeStyle = "rgba(230, 181, 108, 0.52)";
          ctx.lineWidth = 2;
          ctx.stroke();

          const needleAngle = -Math.PI * 0.75 + Math.sin(state.tick * 0.04 + mx) * 0.55;
          ctx.beginPath();
          ctx.moveTo(mx + 292, gaugeY);
          ctx.lineTo(mx + 292 + Math.cos(needleAngle) * 11, gaugeY + Math.sin(needleAngle) * 11);
          ctx.strokeStyle = "#ff6b4a";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.restore();

        for (const g of state.bgGears) {
          drawGear(g.rx * viewW, g.y, g.r, g.teeth, g.angle, g.color, null);
        }

        const lampCount = Math.max(3, Math.round(viewW / 290));
        for (let i = 0; i < lampCount; i++) {
          const lx = ((i + 0.5) / lampCount) * viewW;
          ctx.save();
          ctx.strokeStyle = "rgba(205, 150, 74, 0.45)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(lx, 0);
          ctx.lineTo(lx, 62);
          ctx.stroke();

          const coneGrad = ctx.createLinearGradient(lx, 68, lx, groundY);
          coneGrad.addColorStop(0, palette.lampColor);
          coneGrad.addColorStop(1, "rgba(255, 196, 102, 0)");
          ctx.fillStyle = coneGrad;
          ctx.beginPath();
          ctx.moveTo(lx - 15, 68);
          ctx.lineTo(lx + 15, 68);
          ctx.lineTo(lx + 115, groundY);
          ctx.lineTo(lx - 115, groundY);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = "#8c5823";
          ctx.beginPath();
          ctx.moveTo(lx - 16, 68);
          ctx.lineTo(lx + 16, 68);
          ctx.lineTo(lx + 9, 58);
          ctx.lineTo(lx - 9, 58);
          ctx.closePath();
          ctx.fill();

          ctx.beginPath();
          ctx.arc(lx, 70, 5.5, 0, Math.PI * 2);
          ctx.fillStyle = "#ffe299";
          ctx.fill();
          ctx.restore();
        }
      }

      function drawGate() {
        if (!state.gate.active) return;
        const loc = t();
        const g = state.gate;
        const glow = 0.72 + Math.sin(g.pulse) * 0.28;
        const cx = g.x + g.w / 2;
        const cy = g.y + g.h * 0.56;

        ctx.save();
        ctx.shadowColor = "rgba(92, 225, 255, 0.75)";
        ctx.shadowBlur = 24;

        ctx.fillStyle = "rgba(44, 25, 14, 0.92)";
        ctx.strokeStyle = "#e6b56c";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.roundRect(g.x, g.y + 8, g.w, g.h - 8, [g.w * 0.48, g.w * 0.48, 4, 4]);
        ctx.fill();
        ctx.stroke();

        const portalGrad = ctx.createRadialGradient(cx, cy, 8, cx, cy, g.w * 0.65);
        portalGrad.addColorStop(0, `rgba(255, 248, 195, ${0.9 * glow})`);
        portalGrad.addColorStop(0.45, `rgba(74, 228, 255, ${0.72 * glow})`);
        portalGrad.addColorStop(1, `rgba(28, 90, 145, ${0.35 * glow})`);
        ctx.fillStyle = portalGrad;
        ctx.beginPath();
        ctx.roundRect(g.x + 14, g.y + 24, g.w - 28, g.h - 24, [g.w * 0.4, g.w * 0.4, 0, 0]);
        ctx.fill();

        ctx.shadowBlur = 0;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(state.tick * 0.045);
        ctx.strokeStyle = "rgba(255, 232, 160, 0.68)";
        ctx.lineWidth = 2.2;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.arc(0, 0, g.w * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(Math.cos(ang) * (g.w * 0.31), Math.sin(ang) * (g.w * 0.31), 3, 0, Math.PI * 2);
          ctx.fillStyle = "#fff6c9";
          ctx.fill();
        }
        ctx.restore();

        for (const lx of [g.x + 7, g.x + g.w - 7]) {
          ctx.fillStyle = "#5c3518";
          ctx.fillRect(lx - 6, g.y + 52, 12, g.h - 52);
          ctx.beginPath();
          ctx.arc(lx, g.y + 62, 7, 0, Math.PI * 2);
          ctx.fillStyle = "#ffd778";
          ctx.fill();
        }

        drawGear(cx - 18, g.y + 6, 17, 9, state.tick * 0.07, "#e8a838", "#fff0b8");
        drawGear(cx + 18, g.y + 6, 17, 9, -state.tick * 0.07, "#f5b841", "#fff2c2");

        const arrowBob = Math.sin(state.tick * 0.14) * 5;
        ctx.fillStyle = "rgba(24, 14, 8, 0.92)";
        ctx.fillRect(cx - 56, g.y - 44, 112, 24);
        ctx.strokeStyle = "#ffd27d";
        ctx.lineWidth = 1.8;
        ctx.strokeRect(cx - 56, g.y - 44, 112, 24);

        ctx.fillStyle = "#ffe9a6";
        ctx.font = "bold 13px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(loc.gateLabel, cx, g.y - 27);

        ctx.fillStyle = "#7cf2ff";
        ctx.beginPath();
        ctx.moveTo(cx, g.y - 48 + arrowBob);
        ctx.lineTo(cx - 10, g.y - 60 + arrowBob);
        ctx.lineTo(cx + 10, g.y - 60 + arrowBob);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }

      function drawZombies() {
        for (const z of state.zombies) {
          ctx.save();
          ctx.translate(z.x + z.w / 2, z.y + z.h / 2);

          const step = Math.sin(z.walkPhase) * 6.5;
          const slouch = Math.sin(z.walkPhase * 0.5) * 0.08;
          ctx.rotate(slouch);

          ctx.fillStyle = "#293628";
          ctx.fillRect(-12, 11, 9.5, 19 + step);
          ctx.fillRect(2.5, 11, 9.5, 19 - step);

          ctx.fillStyle = "#5c3b20";
          ctx.fillRect(-13, 25 + step, 11, 6);
          ctx.fillRect(2, 25 - step, 11, 6);

          ctx.fillStyle = "#523a29";
          ctx.strokeStyle = "#2b1b11";
          ctx.lineWidth = 1.8;
          ctx.fillRect(-15, -11, 30, 25);
          ctx.strokeRect(-15, -11, 30, 25);

          ctx.fillStyle = "#c48e47";
          ctx.fillRect(-15, 7, 30, 5);

          ctx.fillStyle = "#85ad72";
          ctx.fillRect(-27, -6, 13, 8);
          ctx.fillStyle = "#5d7d4e";
          ctx.fillRect(-31, -5, 5, 6);

          ctx.fillStyle = "#88b374";
          ctx.strokeStyle = "#3c5432";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(0, -21, 13.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = "#e0a552";
          ctx.lineWidth = 2.4;
          ctx.strokeRect(-12, -26, 10.5, 8);
          ctx.fillStyle = z.armored ? "#ffae00" : "#ff4733";
          ctx.fillRect(-9.5, -23.5, 5.5, 3.5);

          if (z.armored) {
            ctx.fillStyle = "#b87b28";
            ctx.strokeStyle = "#ffe099";
            ctx.lineWidth = 1.5;
            ctx.fillRect(-17, -13, 34, 7);
            ctx.strokeRect(-17, -13, 34, 7);
          }

          ctx.restore();
          drawEnemyHpBar(z.x + z.w / 2, z.y - 10, 38, z.hp, z.maxHp);
        }
      }

      function drawDinosaurs() {
        for (const d of state.dinosaurs) {
          ctx.save();
          ctx.translate(d.x + d.w / 2, d.y + d.h / 2);

          if (d.type === "rex") {
            const step = Math.sin(d.anim) * 7;
            const jawOpen = d.dashTimer > 0 ? 6 : Math.abs(Math.sin(d.anim * 0.5)) * 3;

            ctx.fillStyle = "#4d5932";
            ctx.strokeStyle = "#d49b4b";
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(14, 2);
            ctx.lineTo(42, -6 + Math.sin(d.anim) * 4);
            ctx.lineTo(16, 16);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#374223";
            ctx.fillRect(-10, 14, 11, 18 + step * 0.6);
            ctx.fillRect(6, 14, 11, 18 - step * 0.6);
            ctx.fillStyle = "#c48e47";
            ctx.fillRect(-12, 29 + step * 0.6, 13, 5);
            ctx.fillRect(4, 29 - step * 0.6, 13, 5);

            ctx.fillStyle = "#5c6b39";
            ctx.strokeStyle = "#e6b56c";
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.ellipse(2, 4, 24, 18, -0.15, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#7a4c1d";
            ctx.fillRect(6, -20, 8, 12);
            ctx.fillStyle = "#ffd27d";
            ctx.fillRect(4, -22, 12, 3);

            ctx.fillStyle = "#d49237";
            for (let sx = -4; sx <= 16; sx += 9) {
              ctx.beginPath();
              ctx.moveTo(sx, -12);
              ctx.lineTo(sx + 4, -21);
              ctx.lineTo(sx + 8, -10);
              ctx.closePath();
              ctx.fill();
            }

            ctx.fillStyle = "#62733d";
            ctx.strokeStyle = "#ffd27d";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(-36, -26, 28, 16, [8, 8, 2, 2]);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#4d5930";
            ctx.beginPath();
            ctx.roundRect(-34, -10 + jawOpen, 22, 8, 3);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#fff4d6";
            for (let tx = -33; tx <= -17; tx += 5) {
              ctx.beginPath();
              ctx.moveTo(tx, -10);
              ctx.lineTo(tx + 2.5, -5);
              ctx.lineTo(tx + 5, -10);
              ctx.fill();
            }

            ctx.beginPath();
            ctx.arc(-25, -19, 4, 0, Math.PI * 2);
            ctx.fillStyle = d.dashTimer > 0 ? "#ff2a1a" : "#ff9d2e";
            ctx.fill();

            ctx.fillStyle = "#8a5220";
            ctx.fillRect(-16, 4, 10, 5);
          } else {
            const wingY = Math.sin(d.anim) * 16;

            ctx.fillStyle = "rgba(154, 78, 44, 0.85)";
            ctx.strokeStyle = "#f2b872";
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(0, -2);
            ctx.lineTo(14, -22 + wingY * 0.7);
            ctx.lineTo(24, -4);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#7a3b24";
            ctx.strokeStyle = "#ffbe55";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(2, 2, 20, 10, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "rgba(184, 96, 44, 0.92)";
            ctx.beginPath();
            ctx.moveTo(-2, 0);
            ctx.lineTo(8, -24 + wingY);
            ctx.lineTo(20, 2);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#d49237";
            ctx.beginPath();
            ctx.moveTo(-14, -4);
            ctx.lineTo(-34, 2);
            ctx.lineTo(-14, 7);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(-14, -4);
            ctx.lineTo(-2, -16);
            ctx.lineTo(-6, -2);
            ctx.closePath();
            ctx.fill();

            ctx.beginPath();
            ctx.arc(-15, 0, 3.2, 0, Math.PI * 2);
            ctx.fillStyle = "#ff4733";
            ctx.fill();
          }

          ctx.restore();
          drawEnemyHpBar(d.x + d.w / 2, d.y - 12, d.type === "rex" ? 56 : 44, d.hp, d.maxHp);
        }
      }

      function drawCreatures() {
        for (const c of state.creatures) {
          ctx.save();
          ctx.translate(c.x + c.w / 2, c.y + c.h / 2);

          const pulse = Math.sin(c.breathAnim) * 2.5;
          const aboutToSpit = c.spitCooldown < 22;

          const bodyGrad = ctx.createRadialGradient(-4, 0, 4, 0, 4, c.w * 0.52);
          bodyGrad.addColorStop(0, "#8f3454");
          bodyGrad.addColorStop(0.6, "#5c2438");
          bodyGrad.addColorStop(1, "#2f101c");
          ctx.fillStyle = bodyGrad;
          ctx.strokeStyle = "#e08e55";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.ellipse(0, 4, c.w * 0.48 + pulse * 0.3, c.h * 0.42, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#c98a3e";
          ctx.strokeStyle = "#ffe09c";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(-10, -18);
          ctx.lineTo(-5, -30);
          ctx.lineTo(0, -18);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(2, -18);
          ctx.lineTo(8, -32);
          ctx.lineTo(13, -16);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(-10, -6, 6, 0, Math.PI * 2);
          ctx.fillStyle = "#2b0d18";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(-11, -6, 4, 0, Math.PI * 2);
          ctx.fillStyle = aboutToSpit ? "#ff3b1f" : "#ffae34";
          ctx.fill();

          ctx.fillStyle = aboutToSpit ? "#ff6833" : "#2b0d18";
          ctx.beginPath();
          ctx.ellipse(-22, -2, 7, 8 + pulse * 0.4, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#ffd166";
          ctx.lineWidth = 1.8;
          ctx.stroke();

          ctx.fillStyle = "#421827";
          ctx.fillRect(-14, 19, 10, 11);
          ctx.fillRect(4, 19, 10, 11);

          ctx.restore();
          drawEnemyHpBar(c.x + c.w / 2, c.y - 12, 42, c.hp, c.maxHp || 2);
        }
      }

      function drawEnemyShots() {
        for (const es of state.enemyShots) {
          ctx.save();
          ctx.translate(es.x, es.y);

          ctx.beginPath();
          ctx.arc(0, 0, es.r + 5, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 110, 40, 0.25)";
          ctx.fill();

          ctx.save();
          ctx.rotate(es.spin);
          for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(Math.cos(ang) * (es.r + 2), Math.sin(ang) * (es.r + 2), 2.3, 0, Math.PI * 2);
            ctx.fillStyle = "#ffe380";
            ctx.fill();
          }
          ctx.restore();

          ctx.beginPath();
          ctx.arc(0, 0, es.r, 0, Math.PI * 2);
          ctx.fillStyle = "#ff5a2b";
          ctx.fill();
          ctx.strokeStyle = "#ffd166";
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(-2, -2, es.r * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = "#fff3b0";
          ctx.fill();

          ctx.restore();
        }
      }

      function drawMeteors() {
        for (const m of state.meteors) {
          ctx.save();
          ctx.translate(m.x, m.y);

          const tailLen = 32;
          const angleToTail = Math.atan2(-m.vy, -m.vx);
          ctx.save();
          ctx.rotate(angleToTail);
          const tailGrad = ctx.createLinearGradient(0, 0, tailLen, 0);
          tailGrad.addColorStop(0, "rgba(255, 175, 55, 0.88)");
          tailGrad.addColorStop(1, "rgba(255, 70, 20, 0)");
          ctx.fillStyle = tailGrad;
          ctx.beginPath();
          ctx.moveTo(0, -m.r * 0.8);
          ctx.lineTo(tailLen, 0);
          ctx.lineTo(0, m.r * 0.8);
          ctx.closePath();
          ctx.fill();
          ctx.restore();

          ctx.rotate(m.angle);
          ctx.fillStyle = "#593424";
          ctx.strokeStyle = "#ff9d3b";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          const spikes = 7;
          for (let i = 0; i < spikes * 2; i++) {
            const rad = i % 2 === 0 ? m.r : m.r * 0.72;
            const a = (i / (spikes * 2)) * Math.PI * 2;
            const px = Math.cos(a) * rad;
            const py = Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, m.r * 0.36, 0, Math.PI * 2);
          ctx.fillStyle = "#ffd166";
          ctx.fill();

          ctx.restore();
        }
      }

      // === KAHRAMAN: BUHAR ASKERİ ===
      // Kehribar (amber) mercekli pirinç gözlük + büyütülmüş sırt kazanı (Boiler Pack) + dalgalanan pelerin.
      // Tüm çizim yerel koordinatlarda yapılır: (0,0) karakter merkezi, +x baktığı yön.
      function drawAmberLensTo(g, x, y, r, pulse, tick, alert = 0) {
        const a = Math.max(0, Math.min(1, alert));
        const flicker = a > 0 ? 0.88 + Math.sin(tick * 0.9) * 0.12 : 1;
        g.save();
        // Pirinç çerçeve (alarmda kızarır)
        g.fillStyle = "#7a4a1c";
        g.beginPath();
        g.arc(x, y, r + 1.7, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = a > 0.5 ? "#ffb070" : "#ffd27d";
        g.lineWidth = 1;
        g.stroke();

        // Parlayan turuncu/kırmızı kehribar buhar merceği
        g.shadowColor = `rgba(255, ${Math.round(92 - 60 * a)}, ${Math.round(24 - 14 * a)}, ${Math.min(1, 0.7 + pulse * 0.3 + a * 0.3).toFixed(3)})`;
        g.shadowBlur = 7 + pulse * 7 + a * 18 * flicker;
        const lensGrad = g.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
        lensGrad.addColorStop(0, "#fff4b8");
        lensGrad.addColorStop(0.32, "#ffb22e");
        lensGrad.addColorStop(0.72, "#ff5a14");
        lensGrad.addColorStop(1, "#b3180a");
        g.fillStyle = lensGrad;
        g.beginPath();
        g.arc(x, y, r, 0, Math.PI * 2);
        g.fill();

        // Canavar/dinozor görünce: mercek akkor gibi yanar
        if (a > 0.02) {
          g.globalAlpha = a * flicker;
          const hot = g.createRadialGradient(x, y, 0, x, y, r);
          hot.addColorStop(0, "#ffffff");
          hot.addColorStop(0.35, "#fff07a");
          hot.addColorStop(0.7, "#ff4a12");
          hot.addColorStop(1, "#ff1a08");
          g.fillStyle = hot;
          g.beginPath();
          g.arc(x, y, r, 0, Math.PI * 2);
          g.fill();
          g.globalAlpha = 1;
        }
        g.shadowBlur = 0;

        // Mercek içinde dönen buhar halkası (alarmda hızlanır)
        const ringA = tick * (0.09 + a * 0.28);
        g.strokeStyle = "rgba(255, 238, 180, 0.6)";
        g.lineWidth = 0.8;
        g.beginPath();
        g.arc(x, y, r * 0.56, ringA, ringA + Math.PI * 1.25);
        g.stroke();

        // Parıltı
        g.fillStyle = "rgba(255, 255, 255, 0.92)";
        g.beginPath();
        g.arc(x - r * 0.36, y - r * 0.38, Math.max(0.8, r * 0.22), 0, Math.PI * 2);
        g.fill();

        // Alarmda ışık yıldızı (lens flare)
        if (a > 0.15) {
          g.globalCompositeOperation = "lighter";
          const len = r * (1.6 + a * 2.6) * flicker;
          g.strokeStyle = `rgba(255, 190, 110, ${(0.6 * a).toFixed(3)})`;
          g.lineWidth = 1;
          g.beginPath();
          g.moveTo(x - len, y);
          g.lineTo(x + len, y);
          g.moveTo(x, y - len * 0.7);
          g.lineTo(x, y + len * 0.7);
          g.stroke();
        }
        g.restore();
      }

      // Kar yağan sektörlerde: örgü bere + şapkadaki çark rozet olarak berede
      function drawWinterBeanieTo(g, tick, bob) {
        g.save();
        // Örgü kubbe
        g.beginPath();
        g.moveTo(-11.5, -24);
        g.bezierCurveTo(-13, -34, -5, -39.5, 0, -39);
        g.bezierCurveTo(6, -38.5, 12.5, -34, 11.5, -24);
        g.closePath();
        const knit = g.createLinearGradient(0, -39, 0, -24);
        knit.addColorStop(0, "#c8402a");
        knit.addColorStop(1, "#8a2414");
        g.fillStyle = knit;
        g.fill();
        g.strokeStyle = "#5a160c";
        g.lineWidth = 1.1;
        g.stroke();

        // Örgü dokusu + altın şerit (kubbeye kırpılmış)
        g.save();
        g.clip();
        g.strokeStyle = "rgba(60, 10, 4, 0.35)";
        g.lineWidth = 0.8;
        for (let rx = -10; rx <= 10; rx += 3.2) {
          g.beginPath();
          g.moveTo(rx, -24);
          g.quadraticCurveTo(rx * 0.9, -31, rx * 0.4, -39);
          g.stroke();
        }
        g.fillStyle = "#e0a552";
        g.fillRect(-14, -32.5, 28, 2.2);
        g.restore();

        // Kıvrık manşet (ribana)
        g.fillStyle = "#6e1a0e";
        g.strokeStyle = "#e0a552";
        g.lineWidth = 1;
        g.beginPath();
        g.roundRect(-12.8, -27.4, 25.6, 5, 2.5);
        g.fill();
        g.stroke();
        g.strokeStyle = "rgba(255, 210, 150, 0.3)";
        g.lineWidth = 0.8;
        for (let rx = -11; rx <= 11; rx += 2.4) {
          g.beginPath();
          g.moveTo(rx, -27);
          g.lineTo(rx, -22.8);
          g.stroke();
        }

        // Ponpon
        const pomX = -3;
        const pomY = -41.5 + bob;
        g.fillStyle = "#f4ead6";
        for (let i = 0; i < 7; i++) {
          const pa = (i / 7) * Math.PI * 2;
          g.beginPath();
          g.arc(pomX + Math.cos(pa) * 2.6, pomY + Math.sin(pa) * 2.6, 2.4, 0, Math.PI * 2);
          g.fill();
        }
        g.beginPath();
        g.arc(pomX, pomY, 3, 0, Math.PI * 2);
        g.fill();

        // Şapkadaki çark → berenin üzerinde pirinç rozet
        drawGearTo(g, 5.5, -32, 4.5, 6, tick * 0.05, "#ffd27d", null);

        // Bereye konmuş kar taneleri
        g.fillStyle = "rgba(255, 255, 255, 0.92)";
        for (const [sx, sy, sr] of [[-6, -36, 1.1], [1, -38, 0.9], [-9, -29.5, 0.8]]) {
          g.beginPath();
          g.arc(sx, sy, sr, 0, Math.PI * 2);
          g.fill();
        }
        g.restore();
      }

      function drawHeroBodyTo(g, o) {
        const tick = o.tick || 0;
        const speed = Math.abs(o.vx || 0);
        const od = Boolean(o.overdrive);
        const vent = Math.max(0, Math.min(1, (o.vent || 0) / 12));
        const steamPct = Math.max(0, Math.min(1, (o.steam == null ? 100 : o.steam) / 100));
        const lensPulse = od ? 0.75 + Math.sin(tick * 0.3) * 0.25 : 0.5 + Math.sin(tick * 0.12) * 0.5;
        const odHue = (tick * 6) % 360;

        // 1) PELERİN — hıza, zıplamaya ve dönüşe tepki veren belirgin dalgalanma
        const cSpeed = o.capeSpeed != null ? o.capeSpeed : speed;
        const ph = o.capePhase != null ? o.capePhase : tick * 0.2;
        const whip = o.capeWhip || 0;
        const airborne = o.onGround === false;
        // Yükselirken pelerin aşağı, düşerken yukarı savrulur
        const lift = Math.max(-11, Math.min(11, -(o.vy || 0) * 1.5));
        const amp = 3.8 + cSpeed * 0.85 + whip * 7 + (airborne ? 2.5 : 0);
        const w = (k) => Math.sin(ph - k);
        const capeBackX = -35 - Math.min(14, cSpeed * 2) - whip * 7 - (airborne ? 4 : 0);
        const tipY = -3 - cSpeed * 0.9 + w(0.9) * amp + lift * 0.5;
        const hemBackX = capeBackX + 5 + w(1.4) * amp * 0.35;
        const hemBackY = 24 - cSpeed * 1.5 + w(1.6) * amp * 0.8 + lift;
        const hemMidX = (hemBackX - 8) / 2;
        const hemMidY = 21 - cSpeed * 0.7 + w(0.8) * amp * 0.55 + lift * 0.55;
        const topCtrlY = -16 + w(0.3) * amp * 0.45 + lift * 0.2;
        g.save();
        const capeGrad = g.createLinearGradient(-6, -12, capeBackX, hemBackY);
        capeGrad.addColorStop(0, "#c43d1e");
        capeGrad.addColorStop(0.55, "#8f2814");
        capeGrad.addColorStop(1, "#561409");
        g.fillStyle = capeGrad;
        g.strokeStyle = "#e0aa52";
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(-6, -12);
        g.quadraticCurveTo(-20, topCtrlY, capeBackX, tipY);
        g.quadraticCurveTo(
          capeBackX - 4 + w(1.2) * amp * 0.3,
          (tipY + hemBackY) / 2 + w(1.1) * amp * 0.5,
          hemBackX,
          hemBackY
        );
        g.quadraticCurveTo((hemBackX + hemMidX) / 2, hemBackY + 5 + w(2.1) * amp * 0.5, hemMidX, hemMidY);
        g.quadraticCurveTo((hemMidX - 8) / 2, hemMidY + 5 + w(2.6) * amp * 0.4, -8, 17);
        g.closePath();
        g.fill();
        g.stroke();

        // Kumaş kıvrımı (derinlik gölgesi) ve üst kenar parlaması
        g.strokeStyle = "rgba(30, 6, 3, 0.42)";
        g.lineWidth = 2.2;
        g.beginPath();
        g.moveTo(-9, -6);
        g.quadraticCurveTo(
          (capeBackX - 9) / 2,
          (tipY + hemMidY) / 2 + w(1.0) * amp * 0.4,
          hemBackX + 5,
          (tipY + hemBackY) / 2 + w(1.3) * amp * 0.3
        );
        g.stroke();
        g.strokeStyle = "rgba(255, 170, 120, 0.35)";
        g.lineWidth = 1.2;
        g.beginPath();
        g.moveTo(-7, -11);
        g.quadraticCurveTo(-20, topCtrlY + 1.5, capeBackX + 2, tipY + 1.5);
        g.stroke();
        g.restore();

        // 2) SIRT BUHAR KAZANI (BOILER PACK) — büyütülmüş
        const tankX = -29;
        const tankY = -19;
        const tankW = 18;
        const tankH = 32;
        g.save();

        // İki egzoz bacası (ateş / Aşırı Yük anında ağızları parlar)
        const pipes = [
          { x: -27, w: 5, top: -29 },
          { x: -19.5, w: 4, top: -25 }
        ];
        pipes.forEach((pp, idx) => {
          g.fillStyle = "#6b3f17";
          g.strokeStyle = "#e6b56c";
          g.lineWidth = 1.1;
          g.fillRect(pp.x, pp.top, pp.w, tankY - pp.top + 2);
          g.strokeRect(pp.x, pp.top, pp.w, tankY - pp.top + 2);
          g.fillStyle = "#c98a3e";
          g.fillRect(pp.x - 1, pp.top - 2, pp.w + 2, 3);
          if (od || vent > 0) {
            const glowA = od ? 0.85 : 0.75 * vent;
            g.fillStyle = od
              ? `hsla(${(odHue + idx * 120) % 360}, 100%, 65%, ${glowA.toFixed(3)})`
              : `rgba(150, 236, 255, ${glowA.toFixed(3)})`;
            g.beginPath();
            g.ellipse(pp.x + pp.w / 2, pp.top - 2, pp.w * 0.75, 2.4, 0, 0, Math.PI * 2);
            g.fill();
          }
        });

        // Kazan gövdesi
        if (od) {
          g.shadowColor = `hsla(${odHue}, 100%, 60%, 0.9)`;
          g.shadowBlur = 14;
        } else if (vent > 0) {
          g.shadowColor = `rgba(255, 170, 80, ${(0.7 * vent).toFixed(3)})`;
          g.shadowBlur = 10 * vent;
        }
        const tankGrad = g.createLinearGradient(tankX, 0, tankX + tankW, 0);
        tankGrad.addColorStop(0, "#5a300f");
        tankGrad.addColorStop(0.3, "#b8772f");
        tankGrad.addColorStop(0.58, "#f0c07a");
        tankGrad.addColorStop(1, "#7c4c18");
        g.fillStyle = tankGrad;
        g.strokeStyle = "#ffd27d";
        g.lineWidth = 1.6;
        g.beginPath();
        g.roundRect(tankX, tankY, tankW, tankH, 7);
        g.fill();
        g.stroke();
        g.shadowBlur = 0;

        // Perçinli bantlar
        g.fillStyle = "#6e4118";
        g.fillRect(tankX, tankY + 7, tankW, 3);
        g.fillRect(tankX, tankY + 24, tankW, 3);
        g.fillStyle = "#ffe099";
        for (const ry of [tankY + 8.5, tankY + 25.5]) {
          for (const rx of [tankX + 3, tankX + tankW / 2, tankX + tankW - 3]) {
            g.beginPath();
            g.arc(rx, ry, 0.9, 0, Math.PI * 2);
            g.fill();
          }
        }

        // Buhar seviye camı (Buhar barıyla aynı doluluk)
        const tubeX = tankX + 2.5;
        const tubeY = tankY + 10.5;
        const tubeW = 3.2;
        const tubeH = 12.5;
        g.fillStyle = "rgba(14, 22, 28, 0.85)";
        g.fillRect(tubeX, tubeY, tubeW, tubeH);
        const lvlH = tubeH * steamPct;
        g.fillStyle = od ? "#ffd254" : "#56d4ff";
        g.fillRect(tubeX, tubeY + tubeH - lvlH, tubeW, lvlH);
        g.strokeStyle = "#e6b56c";
        g.lineWidth = 0.8;
        g.strokeRect(tubeX, tubeY, tubeW, tubeH);

        // Basınç göstergesi (ibre buhar miktarına göre döner, atışta titrer)
        const gx = tankX + 12;
        const gy = tankY + 16.5;
        g.beginPath();
        g.arc(gx, gy, 4.4, 0, Math.PI * 2);
        g.fillStyle = "#f3e6c8";
        g.fill();
        g.strokeStyle = "#8a5520";
        g.lineWidth = 1.3;
        g.stroke();
        const needleA = Math.PI * 0.75 + steamPct * Math.PI * 1.5 + (vent > 0 ? Math.sin(tick * 1.3) * 0.15 * vent : 0);
        g.strokeStyle = "#d8261a";
        g.lineWidth = 1.1;
        g.beginPath();
        g.moveTo(gx, gy);
        g.lineTo(gx + Math.cos(needleA) * 3.4, gy + Math.sin(needleA) * 3.4);
        g.stroke();
        g.fillStyle = "#3a2414";
        g.beginPath();
        g.arc(gx, gy, 0.9, 0, Math.PI * 2);
        g.fill();

        // Küçük dönen dişli
        drawGearTo(g, tankX + 5, tankY + 29.5, 2.9, 6, tick * (vent > 0 || od ? 0.25 : 0.06), "#e8a838", null);

        // Alt itici nozul (jetpaket)
        const nzL = tankX + 6;
        const nzR = tankX + tankW - 5;
        const nzY = tankY + tankH;
        g.fillStyle = "#5c3518";
        g.strokeStyle = "#e6b56c";
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(nzL + 1, nzY - 1);
        g.lineTo(nzR - 1, nzY - 1);
        g.lineTo(nzR + 1, nzY + 4);
        g.lineTo(nzL - 1, nzY + 4);
        g.closePath();
        g.fill();
        g.stroke();

        if (o.jetpack) {
          const flick = 7 + Math.sin(tick * 0.9) * 3;
          const jetGrad = g.createLinearGradient(0, nzY + 4, 0, nzY + 16 + flick);
          jetGrad.addColorStop(0, "rgba(235, 252, 255, 0.95)");
          jetGrad.addColorStop(0.5, "rgba(120, 230, 255, 0.7)");
          jetGrad.addColorStop(1, "rgba(120, 230, 255, 0)");
          g.fillStyle = jetGrad;
          g.beginPath();
          g.moveTo(nzL - 1, nzY + 4);
          g.lineTo(nzR + 1, nzY + 4);
          g.lineTo((nzL + nzR) / 2, nzY + 12 + flick);
          g.closePath();
          g.fill();
        }
        g.restore();

        // 3) GÖVDE
        const legAnim = o.onGround && o.vx ? Math.sin(tick * 0.38) * 6 : 0;

        const coatGrad = g.createLinearGradient(-10, -10, 10, 14);
        coatGrad.addColorStop(0, "#5e3824");
        coatGrad.addColorStop(1, "#382013");
        g.fillStyle = coatGrad;
        g.strokeStyle = "#c48e47";
        g.lineWidth = 1.5;
        g.beginPath();
        g.roundRect(-10, -10, 20, 24, 3);
        g.fill();
        g.stroke();

        g.fillStyle = "#c98e40";
        g.fillRect(-10, 6, 20, 4);
        g.fillStyle = "#ffd27d";
        g.fillRect(-2, -6, 3, 3);
        g.fillRect(-2, 1, 3, 3);

        // Kazan askısı: çapraz deri kayış + pirinç toka
        g.strokeStyle = "#3a2414";
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(-10, -10);
        g.lineTo(9, 9);
        g.stroke();
        g.fillStyle = "#e6b56c";
        g.fillRect(-7.6, -7.6, 3.6, 3.6);

        g.fillStyle = "#241810";
        g.fillRect(-8, 14, 7, 12 + legAnim);
        g.fillRect(2, 14, 7, 12 - legAnim);

        g.fillStyle = "#9e6024";
        g.fillRect(-8, 22 + legAnim, 10, 6);
        g.fillRect(2, 22 - legAnim, 10, 6);
        g.fillStyle = "#ffd27d";
        g.fillRect(-8, 22 + legAnim, 10, 2);
        g.fillRect(2, 22 - legAnim, 10, 2);

        // 4) KAFA
        g.fillStyle = "#f5cb9e";
        g.beginPath();
        g.arc(0, -16, 11, 0, Math.PI * 2);
        g.fill();

        // Küçük tatlı gülümseme
        g.strokeStyle = "#7a3a22";
        g.lineWidth = 1;
        g.beginPath();
        g.arc(6.4, -10.6, 2, Math.PI * 0.15, Math.PI * 0.85);
        g.stroke();

        // Gözlük kayışı (kafaya sarılı)
        g.save();
        g.beginPath();
        g.arc(0, -16, 11, 0, Math.PI * 2);
        g.clip();
        g.fillStyle = "#3a2414";
        g.fillRect(-12, -19.5, 24, 3.8);
        g.restore();
        g.fillStyle = "#c98a3e";
        g.fillRect(-10, -19.8, 2.6, 4.4);

        // Kehribar mercekli pirinç gözlük (uzak + yakın mercek)
        drawAmberLensTo(g, 10.2, -17.6, 3.1, lensPulse, tick + 7, o.alert || 0);
        g.fillStyle = "#b87b28";
        g.fillRect(7.2, -18.6, 2.4, 2);
        drawAmberLensTo(g, 4.6, -17.6, 4.2, lensPulse, tick, o.alert || 0);

        if (o.beanie) {
          // Kar yağarken: çarklı örgü bere
          const pomBob = o.onGround !== false && speed > 0.5 ? Math.sin(tick * 0.38) * 1.2 : (o.onGround === false ? -1.5 : 0);
          drawWinterBeanieTo(g, tick, pomBob);
        } else {
          // Silindir şapka
          g.fillStyle = "#2c1a10";
          g.fillRect(-15, -27, 30, 4);
          g.fillRect(-10, -42, 20, 15);
          g.fillStyle = "#a82d1c";
          g.fillRect(-10, -30, 20, 3);
          drawGearTo(g, 6, -34, 4.5, 6, tick * 0.05, "#ffd27d", null);
        }

        // 5) SİLAH KOLU
        g.fillStyle = "#5c2e12";
        g.fillRect(-2, -3, 10, 7);
        g.fillStyle = "#c98a3e";
        g.strokeStyle = "#ffe099";
        g.lineWidth = 1.2;
        g.fillRect(6, -5, 16, 8);
        g.strokeRect(6, -5, 16, 8);

        g.fillStyle = od ? "#ffd254" : "#5ee6ff";
        g.fillRect(10, -3, 8, 4);

        g.fillStyle = "#7a4c1d";
        g.fillRect(9, -9, 9, 3);

        g.fillStyle = "#8a5220";
        g.fillRect(21, -4, 15, 5);
        g.fillStyle = "#ffd27d";
        g.fillRect(34, -5, 4, 7);

        g.fillStyle = "#f5cb9e";
        g.fillRect(12, 2, 5, 5);

        if (o.muzzle > 0) {
          g.save();
          g.translate(39, -1.5);
          g.fillStyle = od ? "rgba(255, 224, 96, 0.92)" : "rgba(130, 240, 255, 0.92)";
          g.beginPath();
          g.moveTo(0, -6);
          g.lineTo(14, 0);
          g.lineTo(0, 6);
          g.closePath();
          g.fill();
          g.restore();
        }
      }

      // Gözlük mercekleri sis/yağmur katmanının üstünden de parlasın; canavar/dinozor görünce alev alsın
      function drawHeroLensGlowOverlay(palette) {
        const p = state.player;
        if (p.invuln % 6 >= 4) return;
        const cx = p.x + p.w / 2;
        const cy = p.y + p.h / 2;
        const foggy = palette.weather === "Sis" || isMutator("lanternMist");
        const od = state.overdriveTimer > 0;
        const alert = state.status === "intro" ? 0 : state.goggleAlert;
        const flicker = alert > 0 ? 0.88 + Math.sin(state.tick * 0.9) * 0.12 : 1;
        const pulse = od ? 0.75 + Math.sin(state.tick * 0.3) * 0.25 : 0.5 + Math.sin(state.tick * 0.12) * 0.5;
        const baseA = Math.min(0.95, (foggy ? 0.42 : 0.22) + pulse * 0.12 + alert * 0.5 * flicker);
        const grow = (foggy ? 1.6 : 1) * (1 + alert * 1.3);
        const gMid = Math.round(150 - 50 * alert);

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        for (const lens of [{ dx: 4.6, r: 11 }, { dx: 10.2, r: 8 }]) {
          const lx = cx + p.facing * lens.dx;
          const ly = cy - 17.6;
          const rad = lens.r * grow;
          const glow = ctx.createRadialGradient(lx, ly, 0, lx, ly, rad);
          glow.addColorStop(0, `rgba(255, ${gMid}, 60, ${baseA.toFixed(3)})`);
          glow.addColorStop(0.45, `rgba(255, 80, 20, ${(baseA * 0.45).toFixed(3)})`);
          glow.addColorStop(1, "rgba(255, 60, 10, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(lx, ly, rad, 0, Math.PI * 2);
          ctx.fill();
        }

        // Gözlük ilk yandığında genişleyen kıvılcım halkası
        if (state.goggleFlash > 0.04 && state.status !== "intro") {
          const lx = cx + p.facing * 6;
          const ly = cy - 17.6;
          const ringR = 8 + (1 - state.goggleFlash) * 30;
          ctx.strokeStyle = `rgba(255, 120, 40, ${(state.goggleFlash * 0.8).toFixed(3)})`;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(lx, ly, ringR, 0, Math.PI * 2);
          ctx.stroke();
        }

        // En yakın canavara/dinozora uzanan soluk tarama ışını
        if (alert > 0.25 && state.goggleHasTarget && state.status === "playing") {
          const lx = cx + p.facing * 6;
          const ly = cy - 17.6;
          const tx = state.goggleTargetX;
          const ty = state.goggleTargetY;
          const dx = tx - lx;
          const dy = ty - ly;
          const dist = Math.max(1, Math.hypot(dx, dy));
          const nx = -dy / dist;
          const ny = dx / dist;
          const spread = 6 + dist * 0.05;
          const beam = ctx.createLinearGradient(lx, ly, tx, ty);
          beam.addColorStop(0, `rgba(255, 110, 40, ${(0.2 * alert).toFixed(3)})`);
          beam.addColorStop(1, `rgba(255, 70, 20, ${(0.04 * alert).toFixed(3)})`);
          ctx.fillStyle = beam;
          ctx.beginPath();
          ctx.moveTo(lx + nx * 1.5, ly + ny * 1.5);
          ctx.lineTo(tx + nx * spread, ty + ny * spread);
          ctx.lineTo(tx - nx * spread, ty - ny * spread);
          ctx.lineTo(lx - nx * 1.5, ly - ny * 1.5);
          ctx.closePath();
          ctx.fill();
        }

        if (foggy) {
          const lx = cx + p.facing * 6;
          const ly = cy - 17.6;
          const beamLen = 120;
          const beam = ctx.createLinearGradient(lx, ly, lx + p.facing * beamLen, ly);
          beam.addColorStop(0, "rgba(255, 150, 70, 0.16)");
          beam.addColorStop(1, "rgba(255, 150, 70, 0)");
          ctx.fillStyle = beam;
          ctx.beginPath();
          ctx.moveTo(lx, ly - 3);
          ctx.lineTo(lx + p.facing * beamLen, ly - 26);
          ctx.lineTo(lx + p.facing * beamLen, ly + 30);
          ctx.lineTo(lx, ly + 3);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      function drawDetailedCharacter(p) {
        ctx.save();
        ctx.translate(p.x + p.w / 2, p.y + p.h / 2);

        if (state.shieldHits > 0) {
          ctx.save();
          ctx.rotate(state.tick * 0.04);
          ctx.strokeStyle = state.shieldHits >= 2 ? "rgba(110, 232, 255, 0.85)" : "rgba(110, 232, 255, 0.58)";
          ctx.lineWidth = 2.6;
          ctx.setLineDash([8, 6]);
          ctx.beginPath();
          ctx.arc(0, -4, 34, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          if (state.shieldHits >= 2) {
            ctx.rotate(-state.tick * 0.08);
            ctx.strokeStyle = "rgba(255, 224, 130, 0.55)";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(0, -4, 38, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.fillStyle = `rgba(85, 222, 255, ${0.07 * state.shieldHits})`;
          ctx.beginPath();
          ctx.arc(0, -4, 32, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        if (state.overdriveTimer > 0) {
          ctx.save();
          ctx.strokeStyle = "rgba(255, 196, 68, 0.65)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, -4, 28 + Math.sin(state.tick * 0.35) * 3, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        ctx.scale(p.facing, 1);
        drawHeroBodyTo(ctx, {
          tick: state.tick,
          vx: p.vx,
          onGround: p.onGround,
          overdrive: state.overdriveTimer > 0,
          vent: state.boilerVentTimer,
          steam: state.steam,
          jetpack: state.jetpackThrust,
          muzzle: state.muzzleFlashTimer,
          vy: p.vy,
          capePhase: state.capePhase,
          capeSpeed: state.capeSpeed,
          capeWhip: state.capeWhip,
          alert: state.status === "intro" ? 0 : state.goggleAlert,
          beanie: getCurrentPalette().weather === "Kar"
        });
        ctx.restore();
      }

      function drawObstacles() {
        for (const ob of state.obstacles) {
          ctx.save();
          if (ob.kind === "spikeBarricade") {
            ctx.fillStyle = "#5c361c";
            ctx.strokeStyle = "#d49b4b";
            ctx.lineWidth = 2;
            ctx.fillRect(ob.x, ob.y + 12, ob.w, ob.h - 12);
            ctx.strokeRect(ob.x, ob.y + 12, ob.w, ob.h - 12);

            ctx.strokeStyle = "rgba(30, 16, 8, 0.7)";
            ctx.beginPath();
            ctx.moveTo(ob.x, ob.y + 12);
            ctx.lineTo(ob.x + ob.w, ob.y + ob.h);
            ctx.moveTo(ob.x + ob.w, ob.y + 12);
            ctx.lineTo(ob.x, ob.y + ob.h);
            ctx.stroke();

            ctx.fillStyle = "#d9e2ec";
            ctx.strokeStyle = "#627385";
            ctx.lineWidth = 1.4;
            for (let sx = ob.x + 3; sx <= ob.x + ob.w - 11; sx += 11) {
              ctx.beginPath();
              ctx.moveTo(sx, ob.y + 12);
              ctx.lineTo(sx + 5, ob.y);
              ctx.lineTo(sx + 10, ob.y + 12);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            }
            drawEnemyHpBar(ob.x + ob.w / 2, ob.y - 10, 36, ob.hp, ob.maxHp);
          } else if (ob.kind === "steamVent") {
            ctx.fillStyle = "#7a441e";
            ctx.strokeStyle = "#e6b56c";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(ob.x, ob.y + 6, ob.w, ob.h - 6, 4);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = ob.cycle >= 105 ? "#ff4e2b" : ob.cycle >= 75 ? "#ffae34" : "#4cd97b";
            ctx.beginPath();
            ctx.arc(ob.x + ob.w / 2, ob.y + 14, 4.5, 0, Math.PI * 2);
            ctx.fill();

            if (ob.cycle >= 105) {
              const jetGrad = ctx.createLinearGradient(0, ob.y, 0, ob.y - 84);
              jetGrad.addColorStop(0, "rgba(255, 248, 220, 0.88)");
              jetGrad.addColorStop(0.5, "rgba(180, 238, 255, 0.55)");
              jetGrad.addColorStop(1, "rgba(180, 238, 255, 0)");
              ctx.fillStyle = jetGrad;
              ctx.fillRect(ob.x + 8, ob.y - 84, ob.w - 16, 84);
            }
          } else if (ob.kind === "sawPost") {
            ctx.fillStyle = "#4d2c17";
            ctx.strokeStyle = "#c48e47";
            ctx.lineWidth = 2;
            ctx.fillRect(ob.x + ob.w / 2 - 7, ob.y + 16, 14, ob.h - 16);
            ctx.strokeRect(ob.x + ob.w / 2 - 7, ob.y + 16, 14, ob.h - 16);
            drawGear(ob.x + ob.w / 2, ob.y + 16, 18, 10, ob.sawAngle, "#cfd8e3", "#ff9d3b");
          } else if (ob.kind === "teslaArc") {
            ctx.strokeStyle = "rgba(212, 155, 75, 0.5)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(ob.x + 12, 0);
            ctx.lineTo(ob.x + 12, ob.y);
            ctx.moveTo(ob.x + ob.w - 12, 0);
            ctx.lineTo(ob.x + ob.w - 12, ob.y);
            ctx.stroke();

            ctx.fillStyle = "#362742";
            ctx.strokeStyle = "#8cebff";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(ob.x, ob.y, ob.w, ob.h, 8);
            ctx.fill();
            ctx.stroke();

            ctx.strokeStyle = "#b8f4ff";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(ob.x + 8, ob.y + ob.h / 2);
            ctx.lineTo(ob.x + ob.w * 0.35, ob.y + 8 + Math.sin(state.tick * 0.8) * 6);
            ctx.lineTo(ob.x + ob.w * 0.65, ob.y + ob.h - 8 - Math.cos(state.tick * 0.8) * 6);
            ctx.lineTo(ob.x + ob.w - 8, ob.y + ob.h / 2);
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      function drawWeatherEffects(palette) {
        if (palette.weather === "Yağmur") {
          ctx.save();
          ctx.strokeStyle = "rgba(165, 215, 255, 0.58)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          for (const drop of weatherParticles.rain) {
            ctx.moveTo(drop.x, drop.y);
            ctx.lineTo(drop.x + drop.vx * 1.5, drop.y + drop.len);
          }
          ctx.stroke();
          ctx.restore();
        } else if (palette.weather === "Kar") {
          ctx.save();
          ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
          for (const flake of weatherParticles.snow) {
            ctx.beginPath();
            ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        const isDenseFog = palette.weather === "Sis" || isMutator("lanternMist");
        ctx.save();
        if (isDenseFog) {
          const fogGrad = ctx.createLinearGradient(0, 0, viewW, groundY);
          fogGrad.addColorStop(0, "rgba(218, 224, 222, 0.16)");
          fogGrad.addColorStop(0.5, "rgba(218, 224, 222, 0.30)");
          fogGrad.addColorStop(1, "rgba(218, 224, 222, 0.20)");
          ctx.fillStyle = fogGrad;
          ctx.fillRect(0, 0, viewW, groundY);
        }

        for (const fb of weatherParticles.fogBanks) {
          if (!isDenseFog && fb.yRatio < 0.78) continue;
          const fy = isDenseFog ? fb.yRatio * groundY : groundY - (1 - fb.yRatio) * 165;
          const alpha = isDenseFog ? fb.alpha * 1.25 : fb.alpha * 0.62;
          const bankGrad = ctx.createRadialGradient(fb.x, fy, fb.ry * 0.2, fb.x, fy, fb.rx);
          bankGrad.addColorStop(0, `rgba(226, 232, 230, ${alpha.toFixed(3)})`);
          bankGrad.addColorStop(1, "rgba(226, 232, 230, 0)");
          ctx.fillStyle = bankGrad;
          ctx.beginPath();
          ctx.ellipse(fb.x, fy, fb.rx, fb.ry, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Sisli Fener Nöbeti Mutatörü: Oyuncunun baktığı yöne sıcak fener ışığı ve karanlık sis perdesi
        if (isMutator("lanternMist") && state.status === "playing") {
          const p = state.player;
          const lx = p.x + p.w / 2 + p.facing * 95;
          const ly = p.y + p.h * 0.42;
          ctx.save();
          const mistMask = ctx.createRadialGradient(lx, ly, 85, lx, ly, 360);
          mistMask.addColorStop(0, "rgba(255, 215, 130, 0.08)");
          mistMask.addColorStop(0.45, "rgba(18, 22, 24, 0.25)");
          mistMask.addColorStop(1, "rgba(10, 12, 16, 0.64)");
          ctx.fillStyle = mistMask;
          ctx.fillRect(0, 0, viewW, viewH);
          ctx.restore();
        }
      }

      function draw() {
        const loc = t();
        const palette = getCurrentPalette();
        const localizedWeather = loc.weathers[palette.weather] || palette.weather;
        const localizedZone = loc.zones[palette.name] || palette.name;

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const scaleX = canvas.width / viewW;
        const scaleY = canvas.height / viewH;
        ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);

        const skyGrad = ctx.createLinearGradient(0, 0, 0, groundY);
        skyGrad.addColorStop(0, palette.top);
        skyGrad.addColorStop(0.65, palette.mid);
        skyGrad.addColorStop(1, palette.bottom);
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, viewW, groundY);

        drawSteampunkBackground(palette);

        if (state.chronoTimer > 0) {
          ctx.fillStyle = "rgba(116, 62, 184, 0.16)";
          ctx.fillRect(0, 0, viewW, groundY);
        }

        const groundGrad = ctx.createLinearGradient(0, groundY, 0, viewH);
        groundGrad.addColorStop(0, "#4a2c18");
        groundGrad.addColorStop(0.25, "#2e1b0f");
        groundGrad.addColorStop(1, "#160c07");
        ctx.fillStyle = groundGrad;
        ctx.fillRect(0, groundY, viewW, viewH - groundY);

        ctx.fillStyle = palette.weather === "Kar" ? "#dce8f5" : "#d99b43";
        ctx.fillRect(0, groundY, viewW, 6);
        ctx.fillStyle = "rgba(255, 224, 148, 0.35)";
        ctx.fillRect(0, groundY, viewW, 2);

        const plateW = 92;
        const plateShift = -(state.bgScroll * 0.85) % plateW;
        for (let px = plateShift - plateW; px < viewW + plateW; px += plateW) {
          ctx.strokeStyle = "rgba(18, 10, 6, 0.65)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(px, groundY + 6);
          ctx.lineTo(px, viewH);
          ctx.stroke();

          ctx.fillStyle = "rgba(255, 130, 45, 0.14)";
          ctx.fillRect(px + 26, groundY + 14, 40, 14);

          ctx.beginPath();
          ctx.arc(px + 11, groundY + 20, 3.4, 0, Math.PI * 2);
          ctx.arc(px + plateW - 11, groundY + 20, 3.4, 0, Math.PI * 2);
          ctx.fillStyle = "#e0a958";
          ctx.fill();
        }

        drawGate();
        drawCreativeBonuses();
        drawPuzzleRelays();

        for (const g of state.gears) {
          ctx.save();
          ctx.shadowColor = isMutator("gearMagnet") ? "rgba(110, 232, 255, 0.78)" : "rgba(255, 206, 84, 0.65)";
          ctx.shadowBlur = 10;
          drawGear(g.x, g.y, g.r, 8, g.angle, isMutator("gearMagnet") ? "#ffd85e" : "#f5b841", "#fff2ba");
          ctx.restore();
        }

        for (const proj of state.projectiles) {
          ctx.save();
          ctx.translate(proj.x, proj.y);
          const dirSign = proj.vx >= 0 ? 1 : -1;

          const boltGrad = ctx.createLinearGradient(-dirSign * 22, 0, dirSign * proj.r, 0);
          boltGrad.addColorStop(0, "rgba(100, 230, 255, 0)");
          boltGrad.addColorStop(1, proj.overdrive ? "rgba(255, 224, 96, 0.95)" : "rgba(140, 240, 255, 0.92)");
          ctx.fillStyle = boltGrad;
          ctx.beginPath();
          ctx.moveTo(-dirSign * 22, -proj.r * 0.55);
          ctx.lineTo(dirSign * proj.r, 0);
          ctx.lineTo(-dirSign * 22, proj.r * 0.55);
          ctx.closePath();
          ctx.fill();

          ctx.beginPath();
          ctx.arc(0, 0, proj.r * 0.72, 0, Math.PI * 2);
          ctx.fillStyle = proj.overdrive ? "#fff3a8" : "#e8fbff";
          ctx.fill();
          ctx.strokeStyle = proj.overdrive ? "#ffae2b" : "#56d4ff";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        }

        drawObstacles();
        drawZombies();
        drawDinosaurs();
        drawCreatures();
        drawEnemyShots();
        drawMeteors();
        drawCreativeOrangeDrones();

        const p = state.player;
        if (p.invuln % 6 < 4) {
          drawDetailedCharacter(p);
        }

        for (const sf of state.puffs) {
          ctx.beginPath();
          ctx.arc(sf.x, sf.y, sf.r, 0, Math.PI * 2);
          if (sf.color) {
            ctx.fillStyle = sf.color.replace("ALPHA", sf.alpha.toFixed(3));
          } else {
            ctx.fillStyle = `rgba(248, 236, 210, ${sf.alpha.toFixed(3)})`;
          }
          ctx.fill();
        }

        for (const ft of state.floatingTexts) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
          ctx.font = "bold 14px sans-serif";
          ctx.textAlign = "center";
          ctx.fillStyle = ft.color;
          ctx.fillText(ft.text, ft.x, ft.y);
          ctx.restore();
        }

        drawWeatherEffects(palette);
        drawHeroLensGlowOverlay(palette);
        drawDailyCanvasBanner();

        const bannerBaseY = state.mode === "daily" ? 88 : 64;

        if (state.noticeBannerTimer > 0 && state.status === "playing") {
          ctx.save();
          ctx.globalAlpha = Math.min(1, state.noticeBannerTimer / 20);
          ctx.fillStyle = "rgba(18, 18, 22, 0.86)";
          ctx.fillRect(viewW / 2 - 175, bannerBaseY, 350, 28);
          ctx.strokeStyle = state.noticeBannerColor;
          ctx.lineWidth = 1.6;
          ctx.strokeRect(viewW / 2 - 175, bannerBaseY, 350, 28);
          ctx.fillStyle = state.noticeBannerColor;
          ctx.font = "bold 12.5px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(state.noticeBannerText, viewW / 2, bannerBaseY + 19);
          ctx.restore();
        }

        if (state.gate.active && state.status === "playing") {
          const gateMsgY = bannerBaseY + 32;
          ctx.fillStyle = "rgba(20, 12, 7, 0.80)";
          ctx.fillRect(viewW / 2 - 230, gateMsgY, 460, 28);
          ctx.strokeStyle = "#ffd27d";
          ctx.lineWidth = 1.2;
          ctx.strokeRect(viewW / 2 - 230, gateMsgY, 460, 28);
          ctx.fillStyle = "#ffcf70";
          ctx.font = "bold 13px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(loc.gateOpenBanner, viewW / 2, gateMsgY + 18);
        }

        if (state.levelBannerTimer > 0 && state.status === "playing") {
          const alpha = Math.min(1, state.levelBannerTimer / 25);
          ctx.save();
          ctx.globalAlpha = alpha;
          const boxH = state.bonusLifeNotice ? 78 : 58;
          ctx.fillStyle = "rgba(24, 14, 8, 0.88)";
          ctx.fillRect(viewW / 2 - 225, 134, 450, boxH);
          ctx.strokeStyle = "#e6b56c";
          ctx.lineWidth = 2;
          ctx.strokeRect(viewW / 2 - 225, 134, 450, boxH);

          ctx.fillStyle = "#ffbe55";
          ctx.font = "bold 20px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(loc.levelBanner(state.level, localizedZone, localizedWeather), viewW / 2, 164);

          if (state.bonusLifeNotice) {
            ctx.fillStyle = "#7cf29c";
            ctx.font = "bold 14px sans-serif";
            ctx.fillText(loc.bonusLife, viewW / 2, 190);
          }
          ctx.restore();
        }
      }

      function renderGuideSprites() {
        const relayMap = {
          relayGear: "gear",
          relayFlame: "flame",
          relayBolt: "bolt",
          relayChrono: "chrono"
        };

        for (const el of guideSpriteCanvases) {
          const kind = el.dataset.sprite;
          const g = el.getContext("2d");
          if (!g) continue;
          g.clearRect(0, 0, 64, 64);

          if (relayMap[kind]) {
            const symId = relayMap[kind];
            const meta = PUZZLE_SYMBOLS[symId];
            g.save();
            g.translate(32, 32);
            g.shadowColor = meta.color;
            g.shadowBlur = 8;
            g.fillStyle = meta.bg;
            g.strokeStyle = meta.color;
            g.lineWidth = 2.4;
            g.beginPath();
            for (let i = 0; i < 8; i++) {
              const a = (i / 8) * Math.PI * 2 + 0.2;
              const px = Math.cos(a) * 21;
              const py = Math.sin(a) * 21;
              if (i === 0) g.moveTo(px, py);
              else g.lineTo(px, py);
            }
            g.closePath();
            g.fill();
            g.stroke();
            g.shadowBlur = 0;
            drawPuzzleSymbolIconTo(g, symId, 0, 0, 16, 0.3);
            g.restore();
            continue;
          }

          if (kind === "hero") {
            g.save();
            g.translate(32, 35);
            g.scale(0.74, 0.74);
            drawHeroBodyTo(g, { tick: 20, vx: 3, onGround: true, overdrive: false, vent: 0, steam: 80, jetpack: false, muzzle: 0, vy: 0, capePhase: 1.3, capeSpeed: 3, capeWhip: 0, alert: 0, beanie: false });
            g.restore();
            continue;
          }

          if (kind === "gearCollect") {
            g.save();
            g.shadowColor = "rgba(255, 206, 84, 0.7)";
            g.shadowBlur = 8;
            drawGearTo(g, 32, 32, 18, 8, 0.35, "#f5b841", "#fff2ba");
            g.restore();
            continue;
          }

          if (kind === "heal" || kind === "shield" || kind === "overdrive" || kind === "chrono") {
            g.save();
            g.translate(32, 33);
            g.scale(0.86, 0.86);
            for (const side of [-1, 1]) {
              g.save();
              g.translate(side * 15, -4);
              g.scale(side, 1);
              g.rotate(-0.2);
              g.fillStyle = "rgba(255, 224, 150, 0.82)";
              g.strokeStyle = "#b87a2e";
              g.lineWidth = 1.6;
              g.beginPath();
              g.moveTo(0, 0);
              g.quadraticCurveTo(13, -13, 18, -4);
              g.quadraticCurveTo(11, 4, 0, 5);
              g.closePath();
              g.fill();
              g.stroke();
              g.restore();
            }
            if (kind === "heal") {
              g.fillStyle = "#19482c";
              g.strokeStyle = "#88ffad";
              g.lineWidth = 2.4;
              g.beginPath();
              g.arc(0, 2, 15, 0, Math.PI * 2);
              g.fill();
              g.stroke();
              g.fillStyle = "#d49b4b";
              g.fillRect(-5, -17, 10, 5);
              g.fillStyle = "#8f5422";
              g.fillRect(-4, -21, 8, 4);
              g.fillStyle = "#8cffb3";
              g.beginPath();
              g.moveTo(0, 9);
              g.bezierCurveTo(-9, 2, -9, -5, -4, -5);
              g.bezierCurveTo(-1, -5, 0, -2, 0, -2);
              g.bezierCurveTo(0, -2, 1, -5, 4, -5);
              g.bezierCurveTo(9, -5, 9, 2, 0, 9);
              g.fill();
            } else if (kind === "shield") {
              drawGearTo(g, 0, 0, 17, 8, 0.25, "#1c4d66", "#7be8ff");
              g.beginPath();
              g.arc(0, 0, 8, 0, Math.PI * 2);
              g.fillStyle = "#9cf2ff";
              g.fill();
            } else if (kind === "overdrive") {
              g.fillStyle = "#4d1f0c";
              g.strokeStyle = "#ffc254";
              g.lineWidth = 2.4;
              g.beginPath();
              g.arc(0, 0, 15, 0, Math.PI * 2);
              g.fill();
              g.stroke();
              g.fillStyle = "#ffe680";
              g.beginPath();
              g.moveTo(2, -10);
              g.lineTo(-7, 1);
              g.lineTo(-1, 1);
              g.lineTo(-3, 10);
              g.lineTo(7, -1);
              g.lineTo(1, -1);
              g.closePath();
              g.fill();
            } else {
              g.fillStyle = "#2b1b42";
              g.strokeStyle = "#d2a8ff";
              g.lineWidth = 2.4;
              g.beginPath();
              g.arc(0, 0, 15, 0, Math.PI * 2);
              g.fill();
              g.stroke();
              g.fillStyle = "#e6b56c";
              g.fillRect(-3, -19, 6, 4);
              g.strokeStyle = "#f4dcff";
              g.lineWidth = 2;
              g.beginPath();
              g.moveTo(0, 0);
              g.lineTo(0, -8);
              g.moveTo(0, 0);
              g.lineTo(6, 4);
              g.stroke();
            }
            g.restore();
            continue;
          }

          if (kind === "drone") {
            g.save();
            g.translate(31, 35);
            g.scale(0.84, 0.84);
            drawGearTo(g, -2, 13, 10, 7, 0.3, "#d95b16", "#ffc36e");
            g.save();
            g.translate(2, -13);
            g.rotate(-0.45);
            g.fillStyle = "rgba(255, 210, 140, 0.65)";
            g.strokeStyle = "#e69a3e";
            g.lineWidth = 1.6;
            g.beginPath();
            g.ellipse(8, -6, 14, 5, -0.3, 0, Math.PI * 2);
            g.fill();
            g.stroke();
            g.restore();
            g.fillStyle = "#592b14";
            g.fillRect(14, -5, 9, 10);
            g.fillStyle = "#ff9124";
            g.beginPath();
            g.moveTo(23, -4);
            g.lineTo(31, 0);
            g.lineTo(23, 4);
            g.closePath();
            g.fill();
            const grad = g.createRadialGradient(-4, -3, 3, 0, 0, 22);
            grad.addColorStop(0, "#ffc04d");
            grad.addColorStop(0.6, "#e3681e");
            grad.addColorStop(1, "#7d2e0b");
            g.fillStyle = grad;
            g.strokeStyle = "#ffb75e";
            g.lineWidth = 2.2;
            g.beginPath();
            g.ellipse(0, 0, 19, 16, 0, 0, Math.PI * 2);
            g.fill();
            g.stroke();
            g.fillStyle = "#e8b36b";
            g.beginPath();
            g.moveTo(-16, -5);
            g.lineTo(-25, -9);
            g.lineTo(-19, -1);
            g.closePath();
            g.fill();
            g.beginPath();
            g.moveTo(-16, 5);
            g.lineTo(-25, 9);
            g.lineTo(-19, 1);
            g.closePath();
            g.fill();
            g.beginPath();
            g.arc(-7, -2, 6, 0, Math.PI * 2);
            g.fillStyle = "#2b0d06";
            g.fill();
            g.beginPath();
            g.arc(-7.5, -2, 3.8, 0, Math.PI * 2);
            g.fillStyle = "#ffea70";
            g.fill();
            g.restore();
          } else if (kind === "zombie") {
            g.save();
            g.translate(34, 34);
            g.scale(0.78, 0.78);
            g.fillStyle = "#293628";
            g.fillRect(-12, 11, 9.5, 19);
            g.fillRect(2.5, 11, 9.5, 19);
            g.fillStyle = "#5c3b20";
            g.fillRect(-13, 25, 11, 6);
            g.fillRect(2, 25, 11, 6);
            g.fillStyle = "#523a29";
            g.strokeStyle = "#2b1b11";
            g.lineWidth = 1.8;
            g.fillRect(-15, -11, 30, 25);
            g.strokeRect(-15, -11, 30, 25);
            g.fillStyle = "#c48e47";
            g.fillRect(-15, 7, 30, 5);
            g.fillStyle = "#85ad72";
            g.fillRect(-27, -6, 13, 8);
            g.fillStyle = "#88b374";
            g.strokeStyle = "#3c5432";
            g.beginPath();
            g.arc(0, -21, 13.5, 0, Math.PI * 2);
            g.fill();
            g.stroke();
            g.strokeStyle = "#e0a552";
            g.lineWidth = 2.4;
            g.strokeRect(-12, -26, 10.5, 8);
            g.fillStyle = "#ff4733";
            g.fillRect(-9.5, -23.5, 5.5, 3.5);
            g.restore();
          } else if (kind === "rex") {
            g.save();
            g.translate(31, 32);
            g.scale(0.62, 0.62);
            g.fillStyle = "#4d5932";
            g.strokeStyle = "#d49b4b";
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(14, 2);
            g.lineTo(42, -6);
            g.lineTo(16, 16);
            g.closePath();
            g.fill();
            g.stroke();
            g.fillStyle = "#374223";
            g.fillRect(-10, 14, 11, 18);
            g.fillRect(6, 14, 11, 18);
            g.fillStyle = "#c48e47";
            g.fillRect(-12, 29, 13, 5);
            g.fillRect(4, 29, 13, 5);
            g.fillStyle = "#5c6b39";
            g.strokeStyle = "#e6b56c";
            g.lineWidth = 2.4;
            g.beginPath();
            g.ellipse(2, 4, 24, 18, -0.15, 0, Math.PI * 2);
            g.fill();
            g.stroke();
            g.fillStyle = "#d49237";
            for (let sx = -4; sx <= 16; sx += 9) {
              g.beginPath();
              g.moveTo(sx, -12);
              g.lineTo(sx + 4, -21);
              g.lineTo(sx + 8, -10);
              g.closePath();
              g.fill();
            }
            g.fillStyle = "#62733d";
            g.strokeStyle = "#ffd27d";
            g.beginPath();
            g.roundRect(-36, -26, 28, 16, [8, 8, 2, 2]);
            g.fill();
            g.stroke();
            g.fillStyle = "#4d5930";
            g.beginPath();
            g.roundRect(-34, -8, 22, 8, 3);
            g.fill();
            g.stroke();
            g.beginPath();
            g.arc(-25, -19, 4, 0, Math.PI * 2);
            g.fillStyle = "#ff9d2e";
            g.fill();
            g.restore();
          } else if (kind === "ptero") {
            g.save();
            g.translate(35, 36);
            g.scale(0.78, 0.78);
            g.fillStyle = "rgba(154, 78, 44, 0.9)";
            g.strokeStyle = "#f2b872";
            g.lineWidth = 1.8;
            g.beginPath();
            g.moveTo(0, -2);
            g.lineTo(14, -24);
            g.lineTo(24, -4);
            g.closePath();
            g.fill();
            g.stroke();
            g.fillStyle = "#7a3b24";
            g.strokeStyle = "#ffbe55";
            g.lineWidth = 2;
            g.beginPath();
            g.ellipse(2, 2, 20, 10, 0, 0, Math.PI * 2);
            g.fill();
            g.stroke();
            g.fillStyle = "#d49237";
            g.beginPath();
            g.moveTo(-14, -4);
            g.lineTo(-34, 2);
            g.lineTo(-14, 7);
            g.closePath();
            g.fill();
            g.stroke();
            g.beginPath();
            g.moveTo(-14, -4);
            g.lineTo(-2, -16);
            g.lineTo(-6, -2);
            g.closePath();
            g.fill();
            g.beginPath();
            g.arc(-15, 0, 3.2, 0, Math.PI * 2);
            g.fillStyle = "#ff4733";
            g.fill();
            g.restore();
          } else if (kind === "creature") {
            g.save();
            g.translate(33, 35);
            g.scale(0.76, 0.76);
            const cGrad = g.createRadialGradient(-4, 0, 4, 0, 4, 24);
            cGrad.addColorStop(0, "#8f3454");
            cGrad.addColorStop(0.6, "#5c2438");
            cGrad.addColorStop(1, "#2f101c");
            g.fillStyle = cGrad;
            g.strokeStyle = "#e08e55";
            g.lineWidth = 2.2;
            g.beginPath();
            g.ellipse(0, 4, 22, 19, 0, 0, Math.PI * 2);
            g.fill();
            g.stroke();
            g.fillStyle = "#c98a3e";
            g.strokeStyle = "#ffe09c";
            g.lineWidth = 1.4;
            g.beginPath();
            g.moveTo(-10, -14);
            g.lineTo(-5, -28);
            g.lineTo(0, -14);
            g.closePath();
            g.fill();
            g.stroke();
            g.beginPath();
            g.moveTo(2, -14);
            g.lineTo(8, -29);
            g.lineTo(13, -13);
            g.closePath();
            g.fill();
            g.stroke();
            g.beginPath();
            g.arc(-10, -5, 5.5, 0, Math.PI * 2);
            g.fillStyle = "#ffae34";
            g.fill();
            g.fillStyle = "#ff6833";
            g.beginPath();
            g.ellipse(-20, -1, 6, 7, 0, 0, Math.PI * 2);
            g.fill();
            g.strokeStyle = "#ffd166";
            g.stroke();
            g.fillStyle = "#421827";
            g.fillRect(-13, 18, 9, 9);
            g.fillRect(4, 18, 9, 9);
            g.restore();
          } else if (kind === "meteor") {
            g.save();
            g.translate(27, 37);
            g.save();
            g.rotate(-0.78);
            const tGrad = g.createLinearGradient(0, 0, 28, 0);
            tGrad.addColorStop(0, "rgba(255, 175, 55, 0.9)");
            tGrad.addColorStop(1, "rgba(255, 70, 20, 0)");
            g.fillStyle = tGrad;
            g.beginPath();
            g.moveTo(0, -10);
            g.lineTo(28, 0);
            g.lineTo(0, 10);
            g.closePath();
            g.fill();
            g.restore();
            g.fillStyle = "#593424";
            g.strokeStyle = "#ff9d3b";
            g.lineWidth = 2.2;
            g.beginPath();
            const spikes = 7;
            for (let i = 0; i < spikes * 2; i++) {
              const rad = i % 2 === 0 ? 14 : 10;
              const a = (i / (spikes * 2)) * Math.PI * 2;
              const px = Math.cos(a) * rad;
              const py = Math.sin(a) * rad;
              if (i === 0) g.moveTo(px, py);
              else g.lineTo(px, py);
            }
            g.closePath();
            g.fill();
            g.stroke();
            g.beginPath();
            g.arc(0, 0, 5, 0, Math.PI * 2);
            g.fillStyle = "#ffd166";
            g.fill();
            g.restore();
          } else if (kind === "spikeBarricade") {
            g.save();
            g.fillStyle = "#5c361c";
            g.strokeStyle = "#d49b4b";
            g.lineWidth = 2;
            g.fillRect(14, 28, 36, 24);
            g.strokeRect(14, 28, 36, 24);
            g.strokeStyle = "rgba(30, 16, 8, 0.75)";
            g.beginPath();
            g.moveTo(14, 28);
            g.lineTo(50, 52);
            g.moveTo(50, 28);
            g.lineTo(14, 52);
            g.stroke();
            g.fillStyle = "#d9e2ec";
            g.strokeStyle = "#627385";
            g.lineWidth = 1.4;
            for (let sx = 16; sx <= 40; sx += 11) {
              g.beginPath();
              g.moveTo(sx, 28);
              g.lineTo(sx + 5, 14);
              g.lineTo(sx + 10, 28);
              g.closePath();
              g.fill();
              g.stroke();
            }
            g.restore();
          } else if (kind === "steamVent") {
            g.save();
            const jet = g.createLinearGradient(0, 36, 0, 8);
            jet.addColorStop(0, "rgba(255, 248, 220, 0.9)");
            jet.addColorStop(0.55, "rgba(180, 238, 255, 0.6)");
            jet.addColorStop(1, "rgba(180, 238, 255, 0)");
            g.fillStyle = jet;
            g.fillRect(21, 8, 22, 28);
            g.fillStyle = "#7a441e";
            g.strokeStyle = "#e6b56c";
            g.lineWidth = 2;
            g.beginPath();
            g.roundRect(14, 34, 36, 18, 4);
            g.fill();
            g.stroke();
            g.fillStyle = "#ff4e2b";
            g.beginPath();
            g.arc(32, 43, 4.2, 0, Math.PI * 2);
            g.fill();
            g.restore();
          } else if (kind === "sawPost") {
            g.save();
            g.fillStyle = "#4d2c17";
            g.strokeStyle = "#c48e47";
            g.lineWidth = 2;
            g.fillRect(25, 28, 14, 26);
            g.strokeRect(25, 28, 14, 26);
            drawGearTo(g, 32, 24, 16, 10, 0.3, "#cfd8e3", "#ff9d3b");
            g.restore();
          } else if (kind === "teslaArc") {
            g.save();
            g.strokeStyle = "rgba(212, 155, 75, 0.6)";
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(18, 4);
            g.lineTo(18, 20);
            g.moveTo(46, 4);
            g.lineTo(46, 20);
            g.stroke();
            g.fillStyle = "#362742";
            g.strokeStyle = "#8cebff";
            g.lineWidth = 2;
            g.beginPath();
            g.roundRect(10, 20, 44, 24, 7);
            g.fill();
            g.stroke();
            g.strokeStyle = "#b8f4ff";
            g.lineWidth = 2.2;
            g.beginPath();
            g.moveTo(14, 32);
            g.lineTo(25, 25);
            g.lineTo(39, 39);
            g.lineTo(50, 32);
            g.stroke();
            g.restore();
          }
        }
      }

      function loop() {
        update();
        draw();
        requestAnimationFrame(loop);
      }

      resizeCanvas();
      applyLanguageUI();
      applyGuideLanguageUI();
      renderGuideSprites();
      syncOverlaysAndButtons();
      updateHud();
      loop();
    })();
