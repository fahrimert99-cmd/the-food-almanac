# Dört Ocak Shorts'u: kaldığımız yer

Bu dosya, işe **başka bir oturumdan ya da başka bir Claude profilinden** devam edebilmek içindir. Her ilerlemede güncellenir. Kullanıcının isteği (29 Aralık 2026): sarımsak
Shorts'u gibi gerçekçi dört Shorts, sırayla her Cumartesi 20:00 TR (17:00 UTC). Videolar bitince **önce sohbette kullanıcıya gönderilir**, sonra zamanlanır.

## Durum (29 Aralık 2026, 19:35 TR)

| Video | Proje | Cumartesi | Durum |
| :--- | :--- | :--- | :--- |
| tavuk | `washing-raw-chicken` | 9 Ocak | kurgu hazır, ön izleme gönderildi; aşağıdaki 10 sahne yenileniyor |
| kreatin | `creatine-after-60` | 16 Ocak | ses ve görseller hazır; klip: 2/17 |
| paket | `ultra-processed-foods` | 23 Ocak | ses ve görseller hazır; klip: 0/21 |
| tursu | `pickle-juice-leg-cramps` | 30 Ocak | ses ve görseller hazır; klip: 0/21 |

YouTube'a hiçbiri yüklenmedi, `flow_kisa.json` dosyaları henüz yok.

**Tavukta yenilenen sahneler** (kullanıcı "görsel ve parmak hatalarını düzelt" dedi): t02 (eller birden beliriyor), t03 (sıçrama donuk), t06 ve t14 (et kırmızı, çiğ tavuğa
benzemiyor; t14'te parmaklar karışık), t10 (gömlek kolu yarım), t11 (sağ elde altı parmak), t12 (arkada ikinci el), t13 (su musluğun kolundan akıyor), t16 (fazla kollar), t17
(musluğun ağzı yok). Yeni görsel ve hareket tarifleri `duzeltme.json`'da; seçilen
tohumlar: t02 53, t03 51, t06 51, t10 51, t11 52, t12 52, t13 51, t14 51 (t17 henüz seçilmedi). t16 `gorseller.json`'da. t13'ün hareketi: el boruyu tutuyor, sonra bırakıyor.

## Ne nerede

| Ne | Yer |
| :--- | :--- |
| Anlatım, kanca, başlık | `metin.py` |
| Çekim listesi, kesme anları, ilk tarifler | `cekim.py` |
| Ekran yazıları | `yazi.py` |
| Seçilmiş görsellerin tam tarifi + tohumu, güncel hareket tarifleri | `gorseller.json` (aynı tarif ve tohum aynı görseli verir; 64 görsel ~8 dk) |
| Kurgudaki klipler | `secim_tavuk.json` (diğerleri oldukça eklenir) |
| Sesler (FLAC), altyazı zamanları, hazır klipler | ana dalda değil; commit `d0e8871b0c1617e081b500841f8e31abb27a85aa`, klasör `uzun_en/flow/medya/ocak2027/` |
| Seçilmiş 65 görsel (JPG, `sec/`) | commit `2ba415e51c9080c19e81ec6b2beff338b2fb1372`, aynı klasör |
| **Daha yenisi** | `claude/jolly-johnson-m92l9s` dalının ucu: aynı klasör ve bu dosyanın güncel hâli (iş sürerken oraya gönderilir) |

Medyayı almak: `git fetch origin d0e8871b0c1617e081b500841f8e31abb27a85aa && git archive d0e8871b0c1617e081b500841f8e31abb27a85aa uzun_en/flow/medya/ocak2027 | tar -x -C CALISMA_KLASORU`.
Çalışma klasörü düzeni: `CALISMA/klip/*.mp4`, `CALISMA/KOD/{kisa_props.json,kelime.json,kisa_ses.wav,kisa_anlatim.wav,secim.json}`, `CALISMA/{metin,cekim,yazi}.py`, `CALISMA/remotion/`
(`uzun_en/remotion` kopyası + `npm ci` + `public/fonts`). FLAC'ları `ffmpeg -i x.flac x.wav` ile çevir.

## Devam sırası

1. Colab'da L4 aç, `../README.md`'deki kurulum. `gorseller.json`'dan görselleri çizdir (önce kartlar), sonra eksik klipleri LTX-2.5 ile üret. **Makine kapanırsa her şey silinir:** görselleri
   ve klipleri 15–20 dk'da bir al (`hf_aktar.py` + `kopru.py`; Hugging Face hesabı bağlı değilse Colab adresine ağ izni istenir).
2. Her klibe `bak.py` ile, elin göründüğü her sahneye ayrıca **yakından** bak: kol sayısı, parmak sayısı, musluk/dambıl gibi nesnelerin biçimi. Bozuksa yeni görselle yinele.
3. `sec.py`, `sesbagla.py` (sessiz klibe başka klibin doğal sesi), `kurgu.py KOD`, `denet.py KOD`. Hedef: -15 LUFS, tepe -1,4 dB.
4. Videoyu kullanıcıya gönder ve bildir. Kullanıcı tavuk ve kreatin için özellikle "bitince gönder" dedi.
5. Dördü onaylanınca `flow_kisa.json` (örnek: `projeler/garlic-blood-pressure/flow_kisa.json`; `eklenme` 2027-01-01, 02, 03, 04 sırayı belirler, `format: "gercekci"`, `aciklama_sonu` yapay zekâ
   notu) ve `medya` alanı (commit + sha256) → PR → `flow_kisa.yml` sıradaki boş Cumartesilere zamanlar. O Cumartesilerdeki otomatik Shorts'lar takvim kuralıyla kuyruğun sonuna kayar.
6. Colab makinesini kapat, bu dosyayı ve CLAUDE.md'yi güncelle.

## Colab

29 Aralık'ta bu iş `runtimes/r-679269a4-4650-459f-8d01-0b49eae93c79` (L4) makinesinde sürüyordu. Aynı hesabı "AI dizi üretim projesi" oturumu da kullanıyor (`kapak-kizi-cpu`): ona ait makineye
dokunma. İlk makine 18:30 TR'de kendiliğinden kapandı ve görseller yeniden çizildi.
