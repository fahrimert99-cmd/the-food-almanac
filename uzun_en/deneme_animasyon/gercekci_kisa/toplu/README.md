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
| `elbak.py`, `yavas.py`, `soluk.py` | burada | el ve yüz yakın planı; klibin sağlam bölümünü yayma (ya da `don` ile gidip gelme); aşırı kırmızı eti çiğ tavuk pembesine çekme |
| `yaziprova.py`, `sonbak.py` | burada | başlık yüze biniyor mu (klip gelmeden, sabit görselle de olur); bitmiş videodan çekim başına üç kare |
| `gorsel3.py` | Colab | klip sırası boşalınca bekleyen görselleri hızlı çizer ve kapanır (görsel 8–16 sn) |
| `ocak2027/kuyruk.json`, `yay.json` | veri | kalan kliplerin sırası ve tarifleri; yayın metinleri |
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

## Öğrenilenler (tavuk videosunda kullanıcı "parmaklarda problemler vardı" dedi)

- **Kol ve parmağı klipten önce, sabit görselde say.** Hatalı görselin klibi de hatalı çıkıyor; klip 2–3,5 dk, görsel 8 sn. Fazla el en çok kalabalık sahnede çıkıyor (üç elli aşçı, üç elli dede).
- Eller hızlanınca bozuluyor. Eli düz, sakin ve tek hareketli yaz; "The hand keeps its natural shape" ekle. Gereksizse eli hiç gösterme: insanı arkadan çek, elleri kadraj ya da masa altında bırak.
- Ayak parmağı, çömelme tutuşu, bıçak ve havlu gibi karmaşık nesneler çoğu denemede bozuk: çorap, hazır dilim, düz duruş kullan.
- Başlık bölgesi karenin %8–23'ü, sayı kutusu %26–39'u: yüz oraya gelmemeli (`kay` ile aşağı al ya da başı kadraj dışında bırak).
- Hareket tarifi seçilen görsele uymalı: kaşığı elsiz karıştırma, zaten tartıda olan ayağa "bassın" deme.
- `gorsel3.py` klip sırası **boşken** başlar: önce görselleri çiz, klip işlerini sonra yaz (ya da `.bekle` ile ertele); ikisi aynı anda karta sığmaz.
- Klip hareketi tersine dönmüşse (kolu kaldırmak yerine indiriyor) `yavas.py ... don` ile ileri geri oynat; klibin başında beliren nesneyi (boş elde dambıl) baştan keserek at.
- Anlatımla karşılaştır: "zorlu efor" denirken adam merdivenden iniyordu, yeniden çizildi.
