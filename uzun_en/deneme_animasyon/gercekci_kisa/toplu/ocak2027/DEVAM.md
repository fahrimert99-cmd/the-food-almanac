# Dört Ocak Shorts'u: kaldığımız yer

Bu dosya, işe **başka bir oturumdan ya da başka bir Claude profilinden** devam edebilmek içindir. Her ilerlemede güncellenir. Kullanıcının isteği (29 Aralık 2026): sarımsak
Shorts'u gibi gerçekçi dört Shorts, sırayla her Cumartesi 20:00 TR (17:00 UTC). Her video bitince **önce sohbette kullanıcıya gönderilir**, onaylayınca zamanlanır.

## Durum (29 Aralık 2026, 22:20 TR: paket ve tursu klipleri L4 makinede üretiliyor; kullanıcı "diğer videolar da bitince yükle" dedi)

| Video | Proje | Cumartesi | Durum |
| :--- | :--- | :--- | :--- |
| tavuk | `washing-raw-chicken` | 9 Ocak | **bitti, YouTube'a zamanlandı** (`RbtMCXePbcQ`) |
| kreatin | `creatine-after-60` | 16 Ocak | **bitti**, `flow_kisa.json` eklendi (hat 16 Ocak'a zamanlar) |
| paket | `ultra-processed-foods` | 23 Ocak | görseller hazır, klip 0/21 (~48 dk) |
| tursu | `pickle-juice-leg-cramps` | 30 Ocak | görseller hazır (yalnızca s21 çizilecek), klip 0/21 (~49 dk) |

## Ne nerede

| Ne | Yer |
| :--- | :--- |
| Anlatım, kanca, başlık / çekim listesi / ekran yazıları | `metin.py` / `cekim.py` / `yazi.py` |
| **Kalan 51 klibin sırası**: görsel adı, kare sayısı, tohum, güncel hareket tarifi | `kuyruk.json` → `klip` (sıra 2 kreatin, 3 paket, 4 tursu) |
| Yeniden çizilen görsellerin tarifi; çizilecek iki yeni görsel (`k08q`, `s21q`) | `kuyruk.json` → `gorsel` |
| Öbür görsellerin tarifi ve tohumu | `gorseller.json` |
| Kurgudaki klipler | `secim_tavuk.json`, `secim_kreatin.json` |
| Sesler (FLAC), altyazı zamanları, ilk tavuk klipleri, k01 | commit `d0e8871b0c1617e081b500841f8e31abb27a85aa` |
| Seçilmiş 65 görsel (`sec/`) | commit `2ba415e51c9080c19e81ec6b2beff338b2fb1372` |
| Bitmiş tavuk videosu, düzeltilmiş klipler, k02–k09, yenilenen görseller (`sec/*r.jpg`, `s20.jpg`, `k02.jpg`) | commit `97807425f492b99c0ad071eee0237477a1257e8c` |
| Bitmiş kreatin videosu, k08–k17, `k08q.jpg`, `s21q.jpg` | commit `6174ba32a3ca36c61d007e53cf05187945f401b1` |

Dördü de `uzun_en/flow/medya/ocak2027/` klasöründedir, ana dalda görünmez. Almak: `git fetch origin COMMIT && git archive COMMIT uzun_en/flow/medya/ocak2027 | tar -x -C CALISMA`.
Sıra önemli: kayıtları bu sırayla aynı klasöre üst üste aç. Çalışma klasörü düzeni: `CALISMA/klip/*.mp4`, `CALISMA/KOD/{kisa_props.json,kelime.json,kisa_ses.wav,kisa_anlatim.wav,secim.json}`,
`CALISMA/{metin,cekim,yazi}.py`, `CALISMA/remotion/` (`uzun_en/remotion` kopyası + `npm ci` + `public/fonts`). FLAC'ları `ffmpeg -i x.flac x.wav` ile çevir.

## Devam sırası

1. Colab'da L4 aç, `../README.md`'deki kurulum (~10 dk). `sec/` görsellerini makineye gönder (`hf_aktar.py girdi`); yeniden çizmek gerekmez.
2. `k08q` ve `s21q` çizildi: k08q 83 (üstteki yüz gölgeye alındı), s21q 72. (k08: baş kadraj dışında kalsın, yoksa başlık ve sayı kutusu adamın yüzünü kapatıyor. s21: çoraplı ayak, el ve havlu yok.)
3. `kuyruk.json`'daki klipleri LTX-2.5 ile sırayla üret. 15–20 dk'da bir al; **makine kapanırsa üzerindeki her şey silinir.**
4. Her klibe `bak.py`, elin göründüğü her sahneye `elbak.py` ile **yakından** bak: kol, parmak, dambıl, musluk. Bozuk bölüm klibin başında ya da sonundaysa yeniden üretme; sağlam bölümü
   `yavas.py` ile yay (k04y, k06y, k07y, t18y böyle yapıldı).
5. `sec.py`, `sesbagla.py`, `kurgu.py KOD` (3–4 dk), `denet.py KOD`. Başlık yüze biniyorsa `sec.py ad=klip:bas:kay` ile çekimi aşağı kaydır. Hedef: -15 LUFS, tepe -1,4 dB.
6. Videoyu kullanıcıya gönder ve bildir ("kreatin videosu da bitince gönder"). Onaylayınca `flow_kisa.json` (örnek: `projeler/washing-raw-chicken/flow_kisa.json`; metinler `yay.json`'da) + `medya`
   (commit + sha256) → PR → `flow_kisa.yml` sıradaki boş Cumartesiye zamanlar. O günkü otomatik Shorts kuyruğun sonuna kayar.
7. Makineyi kapat, bu dosyayı ve CLAUDE.md'yi güncelle.

## Colab

Aynı hesabı "AI dizi üretim projesi" oturumu da kullanıyor (`kapak-kizi-cpu`): o makineye dokunma. Kullanıcı makineden gelen izin kartlarını tek tek onaylamak istemiyor: Colab bağlayıcısında araçları
"Her zaman izin ver" yapması yeterli (claude.ai → Bağlayıcılar → Google Colab); ayrıca komutları birleştir, makineye seyrek git.
