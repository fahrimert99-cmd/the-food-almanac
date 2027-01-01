# Belgesel hattı: gerçekçi, anlatımlı yatay film (Colab L4 + Remotion)

Senaryodan 1920x1080 bitmiş filme: fotoğraf gibi görseller (FLUX.2 klein 4B), canlı klipler (LTX-2.5), dış ses, kodla üretilen müzik, bölüm yazıları, altyazı, YouTube yükleme.
İlk film: "Göbeklitepe'de Bir Gün" (31 Aralık 2026, 10 dk 6 sn, 20 klip + 78 görsel). `projeler/gobeklitepe` o filmin tam örneğidir.

**Bu klasör iki kanalın deposunda aynıdır; yalnızca YouTube kanalı farklıdır** (hangi kanal: bu deponun `kanal.json` dosyası).

Depoya özel olanlar: `kanal.json` (kanal kimliği, ses, görsel üslubu), `yukle.json` (yükleme tetiği), `projeler/`. Geri kalanı ortak çekirdektir: bir depoda düzeltince
`python3 araclar/esitle.py /oteki/deponun/yolu --uygula` ile ötekine taşı. Depodaki günlük otomatik hatlar bundan bağımsızdır.

## Kurallar

- **Üç onay noktası:** (1) senaryo + çekim tablosu, (2) karakterler, mekânlar ve bütün görseller tek sayfada, (3) bitmiş MP4. Yükleme ayrıca sorulur.
- Ücretli API ve kredi yok. Colab'da kullanıcının başka işi varsa durdurma; iş bitince makineyi kapat.
- **Ses:** kanalda yayınlanacak filmde `kokoro` (ücretsiz, ticari kullanım serbest). ElevenLabs ücretsiz planı ticari kanalda kullanılamaz; araç bunu engeller. Kokoro harf zamanı yalnızca İngilizcede var.
- Gerçek kişilerin yüzü ve sesi taklit edilmez. Emin olunmayan bilgi kaynakla doğrulanır, doğrulanamazsa yumuşatılır. YouTube'da yapay içerik beyanı hep açık (yükleyici işaretler).

## Sıra

Hepsi `araclar/` içinden, `--proje SLUG` ile. Büyük dosyalar `~/belgesel_is/SLUG` altında (`BELGESEL_IS` ile değişir), repoya girmez.

1. `python3 yeni.py SLUG "Başlık"` → `projeler/SLUG/proje.json` (kartlar, bölüm yazıları, YouTube metni) ve `cekim.txt` (biçimi `tablo.py` başında). Klip cümlesi en çok ~41 harf (`proje.json` → `klip_en_cok_sn: 5.6` ile ~75 harf; kare sayısını `zaman.py` yazar, seslendirme görsel paketinden önce biter), durağan ~100 harf. İsteğe bağlı `ceviri.txt` onay sayfasında Türkçesini gösterir.
2. `tablo.py` → süre tahmini + `senaryo.html` → **1. onay**.
3. `kokoro_kur.sh` (bir kez, ~2 dk), sonra `~/belgesel_kokoro/bin/python seslendir.py` → `zaman.py` (kesin kesmeler). `denet.py anlatim` okumayı denetler.
4. Colab L4 aç. `paket.py gorsel` bir adres yazar; Colab'da: `curl` ile `/content/girdi.tar`, `/content/is` altına aç, `import isle`, `isle.kart()`, `y/isci.py`'yi arka planda başlat.
   Kartları seç (`isle.sec('k_A','k_A_1')`), `isle.gorsel()`, `isle.levhalar()`; bozukları yeni tarifle yeniden çiz (`istem=, ek='b', ref='-'`), `isle.al('01_14 02b_22')`. Bitince `isle.gorselleri_paketle()`.
5. Dosya alışverişi: Colab'da `kopru.paket()` özet yazar → burada `hf_aktar.py adres AD ÖZET BOY` → Colab'da `kopru.yolla(AD, ADRES)` → burada `hf_aktar.py al AD ÖZET BOY KLASÖR`. Seçilenleri `sec/cNN.jpg`, `sec/k_X.jpg` olarak koy.
6. `onay.py` → `gorseller.html` → **2. onay**. Onay beklerken makine kapanabilir; `yedek.py koy gorsel` ile sakla.
7. Klipler: makine açıksa `/content/g_dur` oluştur, `isle.klip()`, `sh_d.bekle` → `sh_d.sh`. Kapandıysa `paket.py klip` ile yeni makine. Gelenleri `klip/` altına al, `denet.py klip` + yakından bak, `secim.json`'a yaz.
8. `kurgu.py` (adımlar: `muzik ses props render teslim srt`); klipler gelirken `YALNIZ=0,1` ile hazır parçalar önceden çıkarılır. `denet.py video` → **3. onay** (`SLUG_telefon.mp4`).
9. Yükleme istenirse: `yedek.py koy video`, `kapak.jpg`'yi projeye koy, `yukle.json`'da `mod: "yukle"`, `proje`, istenirse `yayin` (UTC) yaz, `tetik`'i artır, PR ile main'e al. İş akışı `belgesel_yukle.yml`:
   token'ın kanalı `kanal.json`'daki kimlikle aynı değilse hiçbir şey yüklemez. Gerekli secret'lar: `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN`, `HF_TOKEN` (gizli aktarım deposunu okuyan Hugging Face anahtarı).

## Ölçülen süreler (L4, 98 çekim)

Kurulum 5–9 dk; görsel 8,4 sn (örnekli 13,2 sn), yeniden çizimlerle toplam ~1 sa 40 dk; klip 195 sn (81 kare), 300 sn (105 kare), 390 sn (145 kare): 63 uzun klip ~5 sa 10 dk; müzik 2 dk; render ~25 dk; son sıkıştırma ~20 dk (4 çekirdek).

## Öğrenilenler

- **Dönem hataları:** "quarry", "leather clothes", "hunters" günümüze kayıyor (baret, pantolon, metal uç). "Prehistoric people with long hair, bare arms, brown animal hides, bare feet, no trousers" gibi ayrıntılı yaz. "Column" Yunan sütunu çiziyor.
- **"Lamp" deme:** modern duvar lambası çiziyor ("oil lamp" bile). "Torch", "naked flame in a flat clay dish" yaz; "no electric lights" ekle. "Like a pine tree" gibi benzetme gerçek ağaç çizdirir, "column of smoke" taş sütun/baca çıkarır: sonucu düz anlat.
- Genel öneke kent adı koyma: yakın çekimlerin arkasına bugünkü kasaba sızıyor. Önek kısa ve yersiz olsun, kent yalnızca dış çekimde geçsin.
- **Mekân kartı** örnek verilince kamera hep aynı açıda kalıyor: değişik açı için `ref='-'` ile örneksiz çiz, biçimi sözle anlat. Kişi kartı verilen boş sahneye kişi ekleniyor; kişisiz çekimde kart `-`.
- Yatan ya da gölgesi düşen T biçimi haça dönüyor; seçerken bak. Uzaktaki küçük ayrıntılara (yol, ışık, çadır, şapka) yakından bak; kırpma, inpaint ya da bulanıklıkla temizlenir.
- **Kalabalık eklenmesin:** klip tarifine "all people ..." yazmak boş sokağa insan doldurdu; boş sahnede "the street stays completely empty" yaz. Kişi dönmesin/konuşmasın istiyorsan açıkça yaz.
- **Patlama:** duman zaten görünen kareden başlatınca neredeyse hareketsiz kalıyor; sakin kareden başlat ("after one calm second the summit bursts open"). Yavaş kalan klip için `secim.json` → `hiz`.
- **Eller:** "hands stay resting on the stone and never lift, the hands keep their natural shape". Sabit kalması gerekeni tarife açıkça yaz.
- Görsel sunucusu iş listesini tur başında okur: sıradaki işin dosyasını değiştirmek işe yarar, yeni iş turun sonunu bekler.
- Colab bağlayıcısının çağrısı 60 sn'de kesiliyor: uzun bekleme yazma, en geç ~10 dk'da bir `isle.durum()` ile yokla; yoksa makine kapanır ve üzerindekiler silinir. A100 hiç açılmadı, L4 yeterli.
- LTX dosyaları resmî listeyle parmak izi karşılaştırılarak herkese açık kopyadan iner (`colab/indir25.py`).
