# The Food Almanac — İngilizce uzun video hattı (otonom)

Bu hat The Food Almanac kanalının (@FoodAlmanacTV) bütün videolarını üretir. Her hafta **Pazartesi, Çarşamba ve Cuma 14:00 UTC'de**
(17:00 TR, 10:00 New York) birer adet, yaklaşık 10–11 dakikalık İngilizce video yayınlar. Videolar kanıta dayalı
beslenme ve gıda bilimi anlatımlarıdır.

## Akış

Bütün akış `.github/workflows/uzun_en.yml` içindedir ve saatte bir (gece dahil) kendiliğinden çalışır.

```
plan.py ─► (konu havuzu boşsa) KONU ajanı
        ─► SENARYO ajanı: araştırır (WebSearch/WebFetch), kaynaklı senaryoyu proje.json olarak yazar
        ─► proje_kontrol.py: yapı denetimi (+ bir düzeltme turu)
        ─► DOĞRULA ajanı: bağımsız editör, her iddiayı kaynağından kontrol eder; düzeltir ya da reddeder
        ─► gorsel.py (NVIDIA FLUX gravür) + ses.py (Kokoro) ->  GitHub sürümüne (uzun-en-<slug>) arşiv
        ─► SAHNE ajanları: 8 paralel grup, her sahneyi Remotion'da kelime kelime senkron tasarlar
        ─► hazirla.py (zaman çizelgesi, altyazı, müzik) ─► Remotion render (1080p)
        ─► kalite.py ─► meta.py (başlık, bölümler, kaynaklar, kapak) ─► yukle.py (private + publishAt)
```

### Kesintiler ve gecikmeler

- **Kota bitmesi ya da hata.** Kesilen aşama bir sonraki çalıştırmada kaldığı yerden devam eder.
- **YouTube kotası dolarsa üretim durmaz.** Video (ve Shorts) yine render edilir ve GitHub sürümüne
  (`uzun-en-<slug>`) arşivlenir. Uzun video `durum.json`'da `yukleme_bekliyor`, Shorts `kisa*_yayin.json`'da
  `"bekliyor": true` olarak işaretlenir ve hat sıradaki videoya geçer. Saatlik plan işi (`yukle.py --tamamla`)
  kota açılınca (07:00 UTC) bekleyenleri sürümden indirip yayın sırasıyla YouTube'a yükler. Uzun video yüklenince
  Shorts'ları başlatılır. Günlük kota yaklaşık 6 yüklemeye, yani 2 video setine yeter.
- **Slot yaklaşınca.**
  - Slota 14 saatten az kaldığında, ya da sahne tasarımı 3 kez kesildiğinde, kalan sahneler otomatik şablonla
    (`Genel`) çizilir. Video yine zamanında çıkar.
  - Slot kaçarsa video bir sonraki boş slota kayar.
- **Kalite.** Kalite kontrolünü geçemeyen video yüklenmez ve repoda bir **Issue** açılır. GitHub size e-posta
  bildirimi gönderir.

## Ücretler: kredi harcanmaz

| İş | Ne kullanılır |
|---|---|
| Claude | Sırayla `CLAUDE_YEDEK2_TOKEN`, `CLAUDE_ANA_TOKEN`, `CLAUDE_CODE_OAUTH_TOKEN`; kota/yetki hatasında sıradakine geçilir (`araclar/claude_calistir.sh`). Üçü de abonelik kotası; `sk-ant-api...` API anahtarları kredi harcamamak için atlanır. |
| Gemini | `GEMINI_API_KEY` ücretsiz katman (faturalandırma kapalı). Claude kotası bitince devralır. |
| Görsel | NVIDIA ücretsiz API; çökerse Cloudflare Workers AI FLUX (günlük ücretsiz kota; ilk hesabın kotası bitince ikinci ücretsiz hesap `CLOUDFLARE_ACCOUNT_ID_2`/`CLOUDFLARE_API_TOKEN_2`); o da dolunca Hugging Face ZeroGPU, aynı model (`hf_gorsel.py`, sayfa kodu `hf_sayfa/`, secret `HF_TOKEN`, günde 5 dk ücretsiz); 26 saat hiç kaliteli görsel gelmezse acil yedek: aynı model GitHub makinesinde (`uzun_en_gorsel_yedek.yml`, yavaş, kotasız) |
| Ses | Kokoro "Michael" (yerel, açık kaynak; ilk iki video Piper ile) |
| Müzik | Kodla üretilir |
| YouTube | Ücretsiz Data API kotası |
| GitHub Actions | Repo herkese açık olduğu için dakika sınırı yok. |

## Kurulum (yapıldı)

1. **Secret'lar:** `CLAUDE_ANA_TOKEN`, `CLAUDE_CODE_OAUTH_TOKEN`, `GEMINI_API_KEY`, `NVIDIA_API_KEY`, `YT_CLIENT_ID`, `YT_CLIENT_SECRET`,
   `YT_REFRESH_TOKEN`.
   - YouTube token'ı yenilemek gerekirse: `python3 uzun_en/araclar/token_al.py` (bilgisayarda bir kez).
   - Claude token'ı yenilemek gerekirse: `claude setup-token`.
2. **YouTube Studio'dan elle ayarlananlar** (API bunları değiştiremez):
   - kanal adı **The Food Almanac**,
   - kullanıcı adı **@FoodAlmanacTV**,
   - profil fotoğrafı `assets/marka_en/avatar.png`,
   - banner `assets/marka_en/banner.jpg`.
3. **API ile ayarlananlar:** Kanal açıklaması ve anahtar kelimeler `uzun_en_kanal.yml` ile ayarlandı.
   - `kanal_islem.json` dosyası değişince bu iş akışı yeniden çalışır.
   - Banner elle konduğu için API onun üzerine yazmaz (`"banner": false`).

## Günlük kullanım

- **İzlemek:** Actions → **Uzun Video EN**. Her video için GitHub Releases → `uzun-en-<slug>` altında izlemelik
  720p kopya, kapak ve tüm görseller bulunur.
- **Konu eklemek ya da sırayı değiştirmek:** `uzun_en/konular.json` dosyasında `bekliyor` durumundaki ilk konu
  sıradaki videodur.
- **Hemen çalıştırmak:** `uzun_en/calistir.json` içindeki `tetik` sayısını artırın, ya da Actions → Run workflow.
- **Önde üretim:** Hat boşta kaldığında sıradaki slotların videolarını önceden üretir ve YouTube'a zamanlanmış yükler.
  - **Şu an 100** (`marka.json` → `onde_uretim_azami`, 8 Kasım 2026, kanal sahibinin isteğiyle "üretim durmasın"):
    yayın bekleyen 100 video olana kadar (yaklaşık bir yıl) üretim kota oldukça sürer; Claude ya da görsel kotası
    bitince bekler, YouTube kotası bitince video GitHub'da bekler (yukarıya bakın). 0 yapılırsa her video slotuna 72 saat kala üretilir. Görsel kotası (iki ücretsiz Cloudflare hesabı) günde yaklaşık
    2 uzun video taşır; yüksek sınır kotayı tüketip sonraki videoları bekletebilir.
  - Sınıra ulaşıldıysa yarıda kalmış video da bekletilir; slotuna 72 saat kala kaldığı aşamadan devam eder.
  - Slota 72 saatten fazla varken iş yalnızca Claude kotasıyla yürür; kota bitince yedek modele geçilmez, sonraki
    çalıştırma (saatte bir) kaldığı yerden devam eder.
  - Slot yaklaşınca (72 saat) normal kurallar geçerlidir: gerekirse Gemini ve şablon sahneler devreye girer.
  - Hat boş beklemez: uzun video yüklenince plan hemen yeniden çalışır. Her Shorts başarıyla bitince de sıradaki
    Shorts başlar: önce aynı videonunki, sonra Shorts'u eksik bir sonraki video. İş kalmayınca zincir kendiliğinden
    durur.
- **Üretimi durdurmak (yayın sürer):** `uzun_en/marka.json` → `"uretim_durdur": true`. Yeni uzun video ve Shorts
  üretilmez, boş günlere ek Shorts ayrılmaz; zamanlanmış videoların yayını, yorumlar, Reels/TikTok/X paylaşımı ve
  kota bekleyen yüklemeler sürer. Yarıda kalan video kaldığı aşamada bekler. Yeniden başlatmak: `false` yapın.
  (24 Aralık 2026'da `false`: kanal sahibinin isteğiyle üretim eski senaryo yapısıyla yeniden başladı.)
  Durdurulmuşken tek bir yarım videoyu bitirtmek: `"uretim_tek": "slug"` (yalnızca o aktif proje ilerler; Shorts yine üretilmez).
  Durdurulmuşken tek bir yeni video: `"uretim_tek": "yeni"` (sıradaki konu baştan üretilir, bitince yine durur).
- **Durdurmak:** Actions → Uzun Video EN → "..." → **Disable workflow**. (her şeyi, yayın denetimini de durdurur)
- **Durum:** `uzun_en/durum.json` her videonun aşamasını, slotunu ve YouTube kimliğini tutar
  (`projeler/<slug>/yayin.json`).
- **Analiz:** Kanal Analizi iş akışı her pazartesi YouTube Analytics verisini `analiz/<tarih>.json` dosyasına
  yazar: ülke, trafik kaynağı, abone durumu, izleyici tutma. Gelir verisi alınmaz. Hemen çalıştırmak için
  `analiz/tetik.json` içindeki sayıyı artırın.
- **Yalnızca Shorts üretimini durdurmak:** `uzun_en/marka.json` → `"kisa_durdur": true`. Uzun video üretimi ve zamanlanmış
  Shorts yayınları sürer. (24 Aralık 2026'dan beri `true`: sırada ~100 Shorts var ve çok az gösteriliyor.)
- **Konu puanlama:** `uzun_en/konu_aday.json`'a aday konu yazıp main'e gönderin; `uzun_en_konu_puan.yml` YouTube'daki gerçek
  talebe göre puanlar (`analiz/konu_puan.json`). Seçilenleri `konular.json`'a sırayla ekleyin.
- **Shorts takvimi:** Uzun video günlerinde (Pzt, Çar, Cuma ve takvimdeki ek günler) ve Flow Shorts günlerinde otomatik
  Shorts çıkmaz; günde en çok bir Shorts. Shorts'lar sırayla ilk boş güne yerleşir, sığmayanlar ileri kayar
  (`yukle.py` `kisa_takvim_plani`/`kisa_slot`; 1 Aralık 2026, kanal sahibinin isteği). Mevcut Shorts'ları yeniden
  dizmek: `calistir.json` → `"kisa_takvim": true`.
- **Instagram Reels:** YouTube'da yayınlanan Shorts'lar günde en çok bir tane Reels olarak paylaşılır.
  - **Kuyruk:** `reels.yml` her gün 06:23, 10:23 ve 12:23 UTC'de çalışır (`araclar/reels.py`); GitHub zamanlayıcısı gecikebildiği için üç deneme var, günde yine en çok bir Reels eklenir.
    - Yayınlanmış ve henüz paylaşılmamış en eski Shorts'u seçer.
    - Videoyu Instagram koşullarına göre yeniden kodlar.
    - Videoyu `reels-medya` dalına ve `reels.xml` beslemesine koyar.
    - Kaydı `uzun_en/reels.json` dosyasına yazar.
  - **Yayın:** Make senaryosu "Food Almanac – Instagram + Facebook Reels" beslemeyi her gün 14:00 UTC'de okur.
    Yeni öğeyi sırayla şuralara gönderir:
    - Instagram @foodalmanactv (Create a reel post),
    - Facebook Sayfası FoodAlmanactv (Publish a Reel),
    - Pinterest (video pin; kapak karesi `SLUG-N.jpg`, bağlantı uzun video).
  - **Hemen kuyruğa almak:** `reels_islem.json` içindeki sayıyı artırın. Günde birden fazla Reels eklenmez.
  - **TikTok:** Aynı video `reels.yml` içinde doğrudan TikTok'a gider (`araclar/tiktok.py`). İncelemeden geçmemiş
    TikTok uygulamaları yalnızca gizli paylaşabildiğinden video gizli yüklenir; kanal sahibi uygulamadan herkese açar.
    - Bağlantı: `tiktok_baglan.yml` (yetki kodu). Token "tiktok" ön-sürümünde şifreli durur.
    - Gerekli gizli ayarlar: `TIKTOK_CLIENT_KEY`, `TIKTOK_CLIENT_SECRET`.
    - `marka.json` → `tiktok_mod: "taslak"` ile video gizli paylaşım yerine TikTok gelen kutusuna taslak olarak gider.
- **Ayarlar** (Settings → Variables, isteğe bağlı):

  | Değişken | Ne işe yarar |
  |---|---|
  | `UZUN_CLAUDE_MODEL` | `opus` ya da `sonnet`. Sonnet kotayı daha az tüketir. |
  | `UZUN_SAHNE_GRUP` | Paralel sahne ajanı sayısı (varsayılan 8). |

## Canlı maraton (haftada iki gün)

`.github/workflows/uzun_en_canli.yml` her çarşamba ve cumartesi 17:47 UTC'de yayınlanmış bölümleri arka arkaya canlı yayın olarak
akıtır (`araclar/canli.py`): açılış kartı, her bölümden önce "Up next" kartı, kapanış kartı, sağ üstte
"LIVE MARATHON i/N" rozeti. Yalnızca YouTube'da herkese açık bölümler kullanılır; son maratondan beri yayınlananlar
önce, sonra izlenmeye göre; toplam en çok 150 dk. Kayıtlar `canli/kayit.json`'a yazılır.

- Hemen denemek: `canli/tetik.json` içindeki sayıyı artırın. `"mod": "deneme"` özel (private), 2 bölümden 45 sn;
  `"mod": "tam"` herkese açık maraton.
- Kanalda canlı yayın bir kez YouTube Studio'dan etkinleştirilmiş olmalı (onay 24 saate kadar sürebilir).

## Bekleyen kararlar

- **Anlatıcı sesi (19 Ekim 2026):** Kanal sahibinin kendi ses klonu (Chatterbox Turbo, `klon` motoru) hazır ve
  denendi. Yumurta videosunun Shorts ve uzun önizlemesi üretildi (`ses_klon_video.yml`), kanal sahibi beğendi.
  - **Karar:** Ses ŞİMDİLİK DEĞİŞMEYECEK. Önce Michael (Kokoro) sesli videoların verilerine bakılacak:
    - ilk 30 saniyede kalan izleyici,
    - ortalama izlenme süresi,
    - Shorts'ta kaydırmadan izleyenlerin oranı.
  - Geçişe kanal sahibiyle birlikte karar verilecek. O zamana kadar `marka.json` → `ses_motoru: kokoro` kalır.
  - Hiçbir oturum ya da ajan sesi kendi başına değiştirmez.
  - Geçiş yapılırsa:
    - yayınlanmış projeler `proje.json`'da `ses_motoru: kokoro` ile sabitlenir;
    - üretim işlerine ses örneğinin çözülmesi ve `chatterbox-tts` kurulumu eklenir (`ses_klon.yml`'deki adımlar).
  - Ses örneği yalnızca şifreli durur: `assets/ses/referans.enc`, `araclar/sifre.sh`.

## Dosyalar

| Yol | Ne |
|---|---|
| `marka.json` | Kanal adı, slogan, yayın günleri/saati, açıklama, anahtar kelimeler, ses |
| `konular.json`, `durum.json` | Konu havuzu, üretim durumu |
| `gorev/*.md` | Ajan görevleri: KONU, SENARYO, DOGRULA, SAHNE |
| `araclar/` | Python araçları (her birinin başında kullanım yazar) |
| `remotion/` | Remotion projesi. `TASARIM.md` sahne tasarım rehberidir. |
| `hyperframes/` | HTML tabanlı HyperFrames önizleme/render projesi; Remotion'a alternatif hızlı prototipleme hattı. |
| `projeler/<slug>/` | proje.json, arastirma.md, dogrulama.md, sahneler/, yayin.json. Görsel ve ses dosyaları sürümdedir. |

Yerelde deneme (YouTube'a yüklemez):

```bash
python3 uzun_en/araclar/hazirla.py --proje food-order-blood-sugar
cd uzun_en/remotion && npx remotion studio
```

HyperFrames ile HTML kompozisyonunu önizlemek veya MP4 üretmek için:

```bash
cd uzun_en/hyperframes
npm run dev
npm run render -- -o out/video.mp4
```

HyperFrames Node.js 22+ ve FFmpeg gerektirir. Remotion hattı mevcut üretim akışının varsayılanıdır;
HyperFrames HTML/CSS tabanlı sahneleri hızlıca denemek ve ayrı render etmek için eklenmiştir.
