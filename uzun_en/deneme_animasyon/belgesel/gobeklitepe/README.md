# Göbeklitepe'de Bir Gün (Türkçe, yatay, ~10 dk)

Kullanıcının isteği (31 Aralık 2026). `cekim.txt` tek kaynak: her satır bir çekim (K klip, G durağan). `python3 tablo.py` → `cekim.json` ve onay sayfası `senaryo.html`.
Ses ElevenLabs `eleven_v4` (~8.000 harf). YouTube'a yükleme ve takvim için ayrıca sorulur.

**Durum (31 Aralık 2026):** video bitti ve kullanıcı onayladı (10 dk 6 sn, 20 klip + 78 görsel, L4); hiçbir yere yüklenmedi. Yedekler gizli `almanac-aktarim` deposunda: `Gobeklitepede_Bir_Gun.mp4`, `gobeklitepe.srt`, `gobeklitepe_ses.tar`, `gobeklitepe_gorsel.tar`, `gobeklitepe_klip.tar`. Seçilen klipler `secim.json`.

1. Seslendirme bitti (10 dk 6 sn), yeniden okutma: `ses/` ve `zaman.json`, gizli `almanac-aktarim` deposunda `gobeklitepe_ses.tar`. `CALISMA` altına aç.
2. Makine açılınca: girdi klasörü = `cekim.json`, `isle.py`, `y/` (`../../konusan` betikleri), `sh_a..d` (`../../gercekci_kisa/toplu`; `/content/y/` yolu `/content/is/y/` olur, `sh_d` klip işleri yazılana dek `.bekle`).
   `isle.kart()` → kartları seç (`sec/k_T.jpg` ...) → `isle.gorsel()` → `isle.levha()` → **2. onay** (kartlar, mekân, bütün görseller tek sayfada) → `isle.klip()` → kurgu → **3. onay** (MP4).
3. Kesme anları `zaman.py`'den gelir. YouTube'a yükleme ve takvim için ayrıca sorulur.

## Öğrenilenler (görseller)

- "Quarry", "leather clothes", "hunters" günümüze kayıyor (baret, pantolon, şapka, metal uç). "Prehistoric people with long hair, bare arms, brown animal hides, bare feet, no trousers" yaz.
- Mekân kartı örnek verilince kamera hep aynı açıda kalıyor. Değişik açı için örneksiz çiz, biçimi sözle anlat ("shaped like a giant capital T: tall slim shaft, wide flat block on top").
- Kişi kartı örnek verilen boş sahneye kişi ekleniyor; kişisiz çekimde kart verme. "Column" ve "pillars" tek başına Yunan sütunu çiziyor.
- Yatan ya da gölgesi düşen T biçimi kolayca haça dönüyor; seçerken bak.
- Sunucu iş listesini tur başında okur: sıradaki işin dosyasını değiştirmek işe yarar, yeni eklenen iş turun sonunu bekler. Colab çağrısı 60 sn'de kesiliyor.

## Klipler ve kurgu

- Sıra: `zaman.py` → `kurgu.py ses props render bitir srt` → `denet.py`. 12 parça render ~25 dk (4 çekirdek); klipler gelirken `YALNIZ=0,1` ile hazır parçalar önceden çıkarılabilir.
- LTX-2.5, 81 kare 1920x1088: klip başına 195 sn (L4). 21 klibin 1'i yeniden üretildi (el bozuldu): "hands stay resting on the stone and never lift" düzeltti.
- Uzaktaki küçük ayrıntılara yakından bak: ovada yol ve ışık, arkada çadır ya da şapka çıkabiliyor. Kırpma, `cv2.inpaint` ya da bulanıklıkla temizlendi.
- Remotion çıktısı tam aralıklı (pc) gelir; teslimde bt709 tv aralığına çevrilir.
