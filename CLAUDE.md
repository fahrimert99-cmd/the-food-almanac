# The Food Almanac: oturum başlangıç notu

Bu dosya her yeni Claude oturumunda otomatik okunur. Kanal sahibi (Fahri Mert) işleri her oturumda baştan anlatmak
zorunda kalmasın diye var. Bir iş bittiğinde ya da yeni bir karar alındığında **bu dosyayı güncelle** (bir satır yeter).
Ayrıntılar: `uzun_en/README.md`. Burası yalnızca "bilmen gerekenler".

## Kim, ne

- Kullanıcıyla her zaman **Türkçe** konuş; kısa, somut, rakamlı. Teknik laf kalabalığı yok.
- Kanal: **The Food Almanac** (@FoodAlmanacTV), İngilizce, kanıta dayalı gıda bilimi. Depo: `fahrimert99-cmd/the-food-almanac`.
- Üretim tamamen GitHub Actions'ta otonom: senaryo → görsel → ses (Kokoro `am_michael`) → Remotion render → YouTube'a
  zamanlanmış yükleme → Shorts → Reels. Saatlik iş akışı `uzun_en.yml`. Kod ve kurallar `uzun_en/` altında.
- Yayın günleri: **Pazartesi, Çarşamba, Cuma 14:00 UTC** (17:00 TR). Canlı maraton: Çarşamba ve Cumartesi 17:47 UTC.

## Değişmez kurallar (kullanıcı koydu)

- **Kredi harcama yok.** Ücretsiz katmanlar ve abonelik OAuth'u dışında ücretli API kullanma. Ücretli bir şey önermeden sor.
- **YouTube videolarını ve maraton kayıtlarını silme** (açık onay olmadan). Issue kapatma ve dal silme için de önce sor.
- **Ses değişmez** (Kokoro Michael); ses klonuna geçiş kararı kullanıcıyla birlikte, onaysız değiştirme.
- Make senaryosu `8110313`'e dokunma. Sırları (token, anahtar) asla yazdırma.
- Commit ve PR'lerde model adı yazma (sistemin verdiği imza satırları hariç). Dosyalarda JSON'u minimal düzenle.
- Senaryo kurallarını ve Shorts planını, kullanıcı istemedikçe değiştirme. Kural değişikliği önermeden önce sor.
- **Shorts takvimi (1 Aralık 2026):** uzun video ve Flow Shorts günlerinde otomatik Shorts yok; günde en çok bir Shorts.
- **Üretim AÇIK (24 Aralık 2026, kullanıcı "yeni videolar üretelim eski yapıdan" dedi):** eski senaryo yapısı, sıra 19 Şubat 2027'den devam.
  **Shorts üretimi kapalı** (`marka.json` → `kisa_durdur: true`; sırada ~100 Shorts var). "Durdur" derse `uretim_durdur: true`.

## Nasıl çalışılır (bu ortamda)

- **GitHub:** `gh api` (REST) çalışır; GraphQL ve `gh pr` / `gh issue` / `gh workflow run` çalışmaz. Akış: dal
  `claude/jolly-johnson-m92l9s` → `git push -qf` → `gh api -X POST repos/fahrimert99-cmd/the-food-almanac/pulls` →
  `check-runs` ("kontrol" ×2) bitene kadar bekle → `gh api -X PUT .../pulls/N/merge -f merge_method=squash` →
  `git fetch origin main && git reset --hard origin/main && git push -qf`. PR taslak açıldıysa önce
  `gh api repos/.../pulls/N/ccr/ready_for_review`. Stop hook "unpushed commit" derse dalı main'e eşitleyip gönder.
- **İş akışını elle çalıştırmak:** `gh workflow run` 403 verir; `uzun_en/calistir.json` içindeki `tetik` sayısını
  artırıp PR ile main'e gönder. (Canlı: `uzun_en/canli/tetik.json`, analiz: `uzun_en/analiz/tetik.json`.)
- Ön plandaki `sleep N; komut` engelli; `until` döngüsü ya da arka plan komutu kullan.
- **Bu ortamdan yapılamayanlar:** Google Flow'a girmek (ağ + giriş), Google'a giriş yapmak, kullanıcının bilgisayarına
  bağlanmak (Remote Control klasörleri bulut oturumlarına kapalı). Bunlar için kullanıcıdan dosya (MP4) iste.
- Veri: YouTube Analytics 1–2 gün gecikmeli. Analiz çıktısı `uzun_en/analiz/*.json`.
  Günlük gösterim ve tıklanma oranı (video × gün) kümülatif `uzun_en/analiz/gunluk_gosterim.json`'da birikir; kapak ya da
  başlık etkisini ölçmek için `python3 uzun_en/araclar/kapak_etkisi.py --proje SLUG --tarih YYYY-AA-GG` (önce/sonra).
- Model: günlük işleri Sonnet yapar, danışman Opus 5.5 (kullanıcı seçti). Büyük ve riskli işlerden önce danışmana sor.

## Bu ana kadar alınan kararlar ve öğrenilenler

- **Senaryo yapısı: ESKİ YAPIYA DÖNÜLDÜ (20 Aralık 2026, kullanıcı kararı).** 16 Kasım "cevapsız açılış" kuralı ve 23 Kasım
  "merak haritası" (+ ana soru 2 dk, en çok 8 bölüm denetimi) kaldırıldı: `gorev/SENARYO.md` ve `araclar/proje_kontrol.py`
  #354 öncesi hâline döndü (video bazında trafik analizi `analiz.py`'de duruyor). Sebep: ilk test videosu chamomile-sleep
  zayıf çıktı (18 izlenme, 1. dakikada %8). Ayrıca `uretim_tek: "yeni"` aracı `plan.py`'de duruyor. Chamomile yayında kalır.
  Yeni kural önermeden önce sor.
- **how-much-protein kapağı (21 Aralık 2026, kullanıcı seçti):** elle yapılmış "RDA TOO LOW?" kapağı repoya `projeler/how-much-protein/kapak_yt.jpg`
  olarak konuldu (repo dosyası önceliklidir; `kapak_yenile.py` çalıştırılırsa ezilir). Ölçüm: `kapak_etkisi.py --proje how-much-protein
  --tarih 2026-12-22 --gun 60` (öncesi %1,8 tıklanma, 2.366 gösterim; `--gun` verilmezse "önce" yalnızca 57 gösterim). Video artık
  günde 3–4 kez gösteriliyor, 300 gösterim ~3 ay sürer. 23 Kasım şablonu eskisinden kötü çıkmadı (%1,98 vs %1,62).
- **Kapak denemesi (21 Aralık 2026):** yayın öncesi 3 videoya farklı kapak fikri: cooking-and-vegetable-nutrients = mevcut şablon (kontrol),
  dark-chocolate-heart = soru ("GOOD FOR YOUR HEART?"), cooling-rice-resistant-starch = dev sayı ("–18% COOLED RICE?"). Elle yapılmış
  `kapak_yt.jpg` repo dosyaları (öncelikli). Değerlendirme: yayından ~10 gün sonra `kapak_etkisi.py --proje SLUG --ilk 7` ile üçünün ilk 7 gün
  tıklanma oranını kıyasla (referans: yeni videolar %1–2; protein %1,8). Örnek küçük, kesin hüküm verme.
- **Konu seçimi (24 Aralık 2026):** 30 aday YouTube talebine göre puanlandı (`araclar/konu_puan.py`, `konu_aday.json` → `analiz/konu_puan.json`).
  Zirve: 60 yaş sonrası kreatin (benzer videolarda ortanca 417 bin izlenme, küçük kanallar da tutuyor). İlk 11 yeni konu + bekleyen 2 konu
  `konular.json`'da sırada. creatine-after-60 öne alındı: 5 Ocak 2027 Salı (ek gün, kullanıcı kararı). Havuz bitmeden yeni adayları aynı yolla puanla; bitince hat kendi 8 konu ekler (puanlamadan).
- **3 boyutlu Shorts denemesi (Three.js):** kullanıcı "şimdi yapma, bekle" dedi. Kod `uzun_en/deneme_3d/`; yayınlanmadı. İstenmeden önerme.
- **Ses ortamı kilitli (24 Aralık 2026):** torch 2.16.0 Kokoro'yu bozunca sürümler `uzun_en/ses_kilit.txt` (+ iş akışında `torch==2.15.0`) ile
  sabitlendi. Yükseltmeden önce `ses_ornek.yml` ile dene. `kisa_durdur` hattın kendi başlattığı Shorts'ları da durdurur.
- **Görsel kaynağı (24 Aralık 2026):** NVIDIA `flux.1-dev` 6 Aralık'ta kapandı (HTTP 410); görseller yalnızca 2 ücretsiz Cloudflare hesabından
  geliyor, günde ~3 uzun videoya yetiyor (kota kullanımdan ~24 saat sonra açılır, 03:00 TR'de değil; hat 3 saatte bir kendisi dener). NVIDIA'nın yeni modeli
  `flux.2-klein-4b` denendi: anahtar ve 1344x768 kabul ediliyor, 3–5 sn, ama 19 Aralık'tan beri herkeste her tarifi filtreleyip siyah görsel
  veriyor (NVIDIA arızası); hatta eklenmedi. Yeniden denemek için `uzun_en/gorsel_deneme.json` → `tetik` (claude/ dalında). Düzelirse
  `nvidia_gorsel.py`: `seed` gönderilmez, adım 4, tarif en çok 800 karakter (kapak ve dikey tarifler uzun, kısaltılmalı).
- **Hugging Face ikinci görsel kaynağı (25 Aralık 2026, kullanıcı onayladı):** Cloudflare kotası dolunca kalan görsellerin hepsi tek istekte kullanıcının
  Hugging Face hesabındaki özel `almanac-gorsel` sayfasından alınır (`araclar/hf_gorsel.py`, sayfanın kodu `uzun_en/hf_sayfa/`; aynı model, 54 görsel ~80 sn).
  Ücretsiz hak günde 5 dk ekran kartı (~3 video), ilk kullanımdan 24 saat sonra yenilenir; bitince ücret yazmaz. GitHub secret'ı: `HF_TOKEN`. Sıra: Cloudflare →
  Hugging Face → (26 saat hiçbiri vermezse) acil yedek. Sahne ajanlarının yeniden çizimi de aynı sırayı kullanır.
- **Görselleri canlandırma denemesi (Wan 2.2, 25 Aralık 2026):** küçük model (5B Turbo) GitHub gücünde makinede klip başına 32–35 dk, 1,4 sn hareket;
  kahve ve parkta yürüyen kadın iyi, ince detaylı kronometre 2 denemede de bozuk. Hatta eklenmedi. **Büyük model (14B, özel `almanac-animasyon` sayfası) 26 Aralık'ta
  kolajen açılışında (3 sahne, 19 sn) denendi, sonuç çok temiz;** kullanıcıya gösterildi, hatta ekleme kararı onda. Ölçüm: 5 sn'lik klip ~38 sn kart süresi, günde en çok
  6–7 klip (görsel hakkıyla aynı 5 dk), bir açılış 3 klip. 5 klipten 2'si yeniden üretildi (takvimde uydurma yazı, fazla salınım): çıktı kontrolü şart, boş kâğıt/takvim olan
  sahnede "yazı yok" yetmez, bölge sınırla. Araçlar: `uzun_en/deneme_animasyon/`.
  **Kreatin denemesi (28 Aralık, kullanıcı "Kreatini canlandır" dedi):** klipler `projeler/creatine-after-60/animasyon/` (3 sahne, hepsi hazır; 1, 6, 34 ve 40. sahnenin çizimi de yenilendi, 28 Aralık'ta kullanıcının Colab L4 makinesinde). Kullanıcı: "3 sahne yeter ama görsel hata olmasın": klibin BÜTÜN karelerine bak, bozukları kes, hatalı sabit çizimi de değiştir;
  **28 Aralık'ta yüklendi** (`b_mv9Beh5f0`, 5 Ocak 17:00 TR; eskisi `gFY_2FbzysE` gizli, `calistir.json` → `"degistir"` ile silinmeden değişti). Ölçüm: yayından ~10 gün sonra ilk 30 sn'de kalan oranı.
  **Colab (Pro, kullanıcı onayladı):** L4'te klip başına ~4 dk; kod ve sıra `deneme_animasyon/README.md`. A100 28 Aralık'ta hiç açılmadı. Makinede kullanıcının başka işi varsa durdurmadan önce sor. Makine, içinde hücre çalışmıyorsa ~30 dk'da kapanıyor (arka plan işi sayılmıyor, 28 Aralık'ta iki kez oldu): uzun işi hücrenin içinde bekleterek çalıştır, her adımın çıktısını hemen indir. Bağlayıcı L4 açabiliyor; iş bitince makine kapatılır.
  **Ağ izni kartı artık çıkmıyor (29 Aralık 2026, kullanıcı istedi):** Colab adresini izne EKLEME; dosyaları kullanıcının Hugging Face hesabındaki gizli `almanac-aktarim` deposundan taşı (`deneme_animasyon/konusan/hf_aktar.py` + `kopru.py`, sıra README'de). Sabit adresler (`huggingface.co`, `cdn-lfs-us-1.hf.co`) izinli.
  İstek sırasında bağlantıyı kesme (hak yine harcanır, klipler kaybolur). Real-ESRGAN gravür taramasını bozuyor, kullanma.
- **ElevenLabs (28 Aralık 2026, kullanıcının ücretsiz hesabı, anahtarı ortamda kayıtlı):** kullanıcının kendi Türkçe videosu için kullanıldı. Ayda 24.580 kredi (1 harf ~1),
  aynı anda en çok 2 istek, Türkçede `eleven_v4` en iyisi. Türkçe kitaplık sesleri ve ses tasarımı dışarıdan yalnızca ücretli planda; ücretsiz planda ticari kullanım yok. Kanalın sesi Kokoro kalır.
- **Gerçekçi, konuşan klip (29 Aralık 2026, kullanıcının kendi Türkçe dizisi için denendi, kanalda kullanılmıyor):** Colab L4'te fotoğraf gibi karakter + ses dosyası → dudağı sese uyan Full HD klip
  (5 sn'lik klip 204 sn, görsel 16 sn). Kod, sıra ve öğrenilenler: `uzun_en/deneme_animasyon/konusan/README.md`. Yayınlanırsa yapay zekâ içeriği olarak işaretlenmeli (lisans ve YouTube kuralı).
- **Gerçekçi Shorts denemesi (29 Aralık 2026, kullanıcının isteği):** `garlic-blood-pressure` Shorts 2, aynı anlatım ve yazı şablonuyla 19 gerçekçi hareketli çekimle yeniden kuruldu (51 sn), kullanıcıya gönderildi;
  aynı gün 19 çekimin hepsi LTX-2.5 ile yeniden üretildi (kullanıcının isteği). **Kullanıcı onayıyla 2 Ocak 2027 Cumartesi 20:00 TR'ye zamanlandı** (Flow Shorts yuvası, `projeler/garlic-blood-pressure/flow_kisa.json`; o günkü otomatik Shorts kuyruğun sonuna kaydı). Ölçüm: ~10 gün sonra izlenme ve kalma oranını çizimli hâliyle (`CGYKfqkC-eQ`, 937 izlenme) kıyasla. Kod, sıra ve öğrenilenler: `uzun_en/deneme_animasyon/gercekci_kisa/README.md`. L4'te video başına ~1,5–2 saat. `Kisa.tsx`'te `arka` alanı boşken hat aynen çalışır.
- **LTX-2.5 denendi (29 Aralık 2026, kullanıcının isteği):** gerçekçi kliplerde 2.3'ten belirgin iyi (tarife uyum, el ve yüz netliği, kum/ezme fiziği, dudak uyumu 5,4 → 6,2), klip başına %30–65 yavaş. Bundan sonraki gerçekçi klipler için önerilen sürüm;
  `LTX=2.5` ile açılır (`konusan/video_sunucu.py`, indirme `konusan/indir25.py`). Sabit kalması gerekeni tarife açıkça yaz ("tava yerinden oynamaz"). Karşılaştırma tablosu `gercekci_kisa/README.md`'de.
- **Belgesel hattı (31 Aralık 2026, kullanıcının isteği):** gerçekçi, anlatımlı yatay film sistemi `belgesel/` klasöründe (kılavuz: `belgesel/README.md`; FLUX + LTX-2.5 Colab L4'te, Remotion kurgu, kodla müzik). Aynı klasör kullanıcının öteki kanalının deposunda da var:
  **çekirdek iki yerde aynı kalmalı** (`belgesel/araclar/esitle.py`), yalnızca `kanal.json`, `yukle.json` ve `projeler/` farklı. Günlük hattan (`uzun_en/`) bağımsız; yükleme yalnızca `belgesel/yukle.json` ile ve kullanıcı onayıyla.
  İlk film "Göbeklitepe'de Bir Gün" (10 dk 6 sn) onaylandı, **hiçbir yere yüklenmedi**; sesi ElevenLabs ücretsiz planı olduğundan kanalda kullanılamaz. Müzik kararı: kodla üretilen gizemli müzik kalır (kullanıcı onayladı). Kanal filmlerinde ses `kokoro`. A100 bu gün de açılmadı.
- **Acil görsel yedeği (24 Aralık 2026, kullanıcı onayladı):** günlük kota yenilenmesine rağmen 26 saat kaliteli görsel gelmezse hat
  `uzun_en_gorsel_yedek.yml`'i kendisi başlatır: aynı model (FLUX.2 klein 4B) GitHub makinesinde, 14 makinede, görsel başına 17–30 dk, video başına 2–2,5 saat, kota ve kredi yok.
  Yalnızca eksik görseller üretilir. Olağan kota beklemesinde ÇALIŞMAZ; günlük üretim için kullanma. Elle deneme: `gorsel_yedek_deneme.json` (claude/ dalı).
- **Kapak ve başlık (17 Kasım):** soru biçimi, en çok 4 kelime, lacivert stil. Etkisi 11 Aralık analizinde ölçülecek.
- Asıl sorun: ilk izlenimde kayıp (düşük tıklanma %2–4, ilk dakikada çıkış), süre değil. Shorts izleyicisi uzun
  videoya geçmiyor (aboneler uzun videoların yalnızca %15'ini izliyor). Aramadan neredeyse hiç izleyici gelmiyor.
- **Gemini 3.8 Flash denendi, iptal** (Google sürekli 503 "yoğun"). Gemini yalnızca Claude kotası biterse yedek.
- Gemini/Remotion/Flow dışı araç incelemeleri (auto-editor, cinecode, MoneyPrinterTurbo, Open Generative AI,
  Heretic, reverse-api-engineer): kurulmadı; çoğu bizde zaten var ya da risk taşıyor. Yeniden önermeye gerek yok.
- Flow Shorts: haftada bir, Cumartesi 17:00 UTC, kullanıcı Flow'da üretir (ya da MP4 gönderir), geri kalanı hat yapar.

## Bekleyenler (güncel tut)

0. **SÜREN İŞ: dört gerçekçi Ocak Shorts'u (Cumartesi 20:00 TR).** Tavuk 9 Ocak'a, kreatin 16 Ocak'a YouTube'da zamanlandı. **Kalan ikisi:** `ultra-processed-foods` (23 Ocak, klip 3/21) ve
   `pickle-juice-leg-cramps` (30 Ocak, klip 0/21). 29 Aralık'ta kullanıcı üretimi durdurdu (Colab makinesi kapalı, her şey GitHub'da). Kaldığı yer ve sürdürme:
   `uzun_en/deneme_animasyon/gercekci_kisa/toplu/ocak2027/DEVAM.md`. "Devam et" derse önce onu oku; bitince denetle, sohbette gönder ve yükle (kullanıcı "diğer videolar da bitince yükle" dedi).
1. **Ceviz Flow Shorts'u** (`walnuts-heart`): senaryo taslağı hazır (tahmin formatı, kanca `WALNUTS DAILY / LDL DROP?`).
   (19 Aralık'ta MP4 gelmedi, o hafta Flow Shorts çıkmadı.) Taslaklar: `uzun_en/flow/taslak/walnuts-heart_flow_kisa.json` (hazır JSON; `sure_sn` ve `uretim` MP4'ten sonra
   doldurulur) ve `walnuts-heart_almanac_studio.txt` (Almanac Studio'ya yapıştırılacak metin). Kullanıcıdan MP4 gelince:
   `son_islem.py` → sürüme yükle → JSON'u `uzun_en/projeler/walnuts-heart/flow_kisa.json` olarak main'e koy → hat 19 Aralık
   Cumartesi 17:00 UTC'ye zamanlar (o gün otomatik Shorts kaydırılır).
2. **Aylık analiz: her ayın 1'i 12:47 TR** (`trig_01KpzunTgZdwxufFEt6HCBnr`, bu oturumda çalışır). 22 Aralık'ta kurulan 7 Ocak görevi hesapta bulunamadı (silinmiş); kullanıcı istemeden yeniden kurma.
   **1 Ocak 2027 raporu** (`uzun_en/analiz/2027-01-01.json`): Kasım → Aralık uzun izlenme 573 → 341, Shorts 2.003 → 330, abone 124 → 130, gösterim ~8.350 (aynı), tıklanma %2,3 → %1,8. Aralık videolarında ortanca 20 izlenme,
   30 sn'de kalan %56 (Kasım %61). Shorts akışı 27 Ekim'den beri kapalı gibi: o günden sonra her Shorts 10–110 izlenme (tek istisna 2 Kasım, 994). Aramadan gelen uzun izlenme 47 → 80 (artıyor).
   Kapak denemesi: kontrol %1,7 (1.060 gösterim), soru %2,1 (680), dev sayı %1,6 (560): anlamlı fark yok. "By the end you'll know…" ve kanal tanıtımı cümlesi kopuşun sebebi değil (benzer videolara göre puan
   baştan beri 0,26–0,30; o cümlelerde değişmiyor): bu kalıbı suçlama. **Ses:** tıklanma düşükken sesin etkisi ölçülemez; öneri "Michael kalsın". Kullanıcıya Ocak planı soruldu (ses kalsın + üretimi duraklat +
   üç videoda gerçekçi kapak), yanıt bekleniyor.
3. Make bağlantıları (Facebook/Instagram): kullanıcı 21 Aralık 2026'da "gerek yok" dedi, yenilenmeyecek. Hatırlatma. Reels/Facebook paylaşım hataları beklenen sonuçtur, kullanıcıya hata diye sunma.
4. Eski Shorts yükleme hataları: issue #339, #341, #363 çözüldü (Shorts'lar sonradan yüklendi), kapatmak için kullanıcı onayı bekleniyor.
   #370 (gluten-free-healthier 1) açık: üretim durdurulmuşken günlük tarama yeniden denemez.
5. Kullanıcı bir bilgisayar almayı düşünüyor (RTX 5060 Ti'li masaüstü ~105–135 bin TL önerildi); karar onda.
6. Yorum cevapları kullanıcı tarafından Studio'dan yazılıyor (otomatik cevap sistemi yok); istenirse taslak yaz.
7. **Canlı maraton geç başlıyor** (22 Aralık 2026'da bulundu): GitHub zamanlayıcısı yüzünden son 11 maraton 17:47 UTC'den 3,5–26 saat
   sonra başladı. Ücretsiz düzeltme kullanıcıya önerildi, yanıt bekleniyor.
