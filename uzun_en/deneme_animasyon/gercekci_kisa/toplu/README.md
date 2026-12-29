# Birden çok gerçekçi Shorts'u tek seferde üretmek (Colab L4)

İlk kullanım: 29 Aralık 2026, kullanıcının isteğiyle dört video (`ocak2027/`; 9, 16, 23 ve 30 Ocak 2027 Cumartesi 20:00 TR). `../README.md`'deki tek videoluk yolun
genelleştirilmişi; farkı, anlatımın da burada yazılıp kanalın sesiyle (Kokoro `am_michael`) okunması ve bütün videoların tek makinede sıraya girmesi.

## Dosyalar

| Dosya | Nerede çalışır | İş |
| :--- | :--- | :--- |
| `ocak2027/metin.py` | veri | anlatım cümleleri, kanca, YouTube başlığı |
| `ocak2027/cekim.py` | veri | çekim listesi: kesme anı, görsel tarifi, hareket + ses tarifi, karakter ve mekân kartları |
| `ocak2027/yazi.py` | veri | ekrandaki başlık, sayı rozeti ve kaynak etiketi (zamanlı) |
| `ocak2027/secim_*.json` | veri | kurguda kullanılan klipler |
| `seslendir.py` | burada | anlatım, altyazı zamanları, müzik (`kisa.py` ile aynı kurallar) |
| `uret.py`, `sh_*.sh` | Colab | görsel ve klip işleri, kontrol levhası, paketleme |
| `bak.py`, `sec.py`, `sesolc.py`, `sesbagla.py`, `kurgu.py`, `denet.py` | burada | klip denetimi, seçim, sessiz klipler, doğal ses bağlama, kurgu, son denetim |
| `ocak2027/gorseller.json`, `duzeltme.json` | veri | seçilmiş görsellerin tam tarifi + tohumu, güncel hareket tarifleri |
| `ocak2027/DEVAM.md` | not | **iş nerede kaldı, başka oturumdan nasıl sürdürülür** |

Hepsi `CALISMA` klasöründeki `metin.py`, `cekim.py`, `yazi.py` ile çalışır.

## Sıra

1. **Metin:** uzun videonun `proje.json` anlatımından, yalnızca oradaki doğrulanmış bulgularla. `gorev/KISA.md` kuralları: ilk cümle 4 sn'nin altında, sayı erken, gerilim → neden → yapılacak iş, 40–45 sn.
2. `python seslendir.py KOD...` → süreler. Whisper ile bir kez yazıya dök (telaffuz), kesmeleri kelime zamanlarına oturt (`cekim.py`).
3. L4 makine aç (ilk istek "Precondition check failed" verebilir, yeni kimlikle yinele; dakikada birkaç istekten fazlası reddedilir). Girdi paketi: `hf_aktar.py girdi` (`../../konusan/README.md`).
   Makinede `sh_a`, `sh_b`, `sh_c` aynı anda başlar: klip ortamı, LTX-2.5 dosyaları, görsel sunucusu.
4. `uret.kart()` → karakter ve mekân kartları, seç (`sec`), sonra `cekim(...)`. Levhaya bak, bozukları **sunucu açıkken** yeniden sıraya koy. Görsel 8,5 sn, örnek görselli 16 sn.
5. `/content/g_dur` ile görsel sunucusunu kapat, `klip(...)` işlerini yaz, `sh_d`'yi başlat. Klipleri 20–25 dk'da bir paketle al; arada en geç 8 dk'da bir `durum()`.
6. `bak.py` ile her klibe bak, `sec.py` ile seç, `kurgu.py KOD`.
