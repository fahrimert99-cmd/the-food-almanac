# Gerçekçi Shorts (Colab L4)

Var olan bir Shorts'u, aynı anlatım ve aynı yazı şablonuyla, gravür çizimler yerine **fotoğraf gibi, hareketli** çekimlerle yeniden kurar.
**Hatta bağlı değil**, elle çalıştırılır. İlk örnek (29 Aralık 2026, kullanıcının isteği): `garlic-blood-pressure` Shorts 2, 51 sn, 19 çekim.

## Sıra

1. `python3 uzun_en/araclar/kisa.py --proje SLUG --no N` → `kisa_props.json` (kelime zamanları), `kisa_ses.wav`, `kisa_anlatim.wav`.
2. `plan.py`: çekim listesi `(no, başlangıç sn, görsel tarifi, örnek görsel, hareket + ses tarifi)`. Kesmeleri kelime zamanlarına oturt, çekim başına 1,5–5 sn.
   `python3 plan.py` görsel işlerini (`isler/g/*.json`) yazar.
3. Colab L4 (dosyalar `../konusan/hf_aktar.py` ile taşınır, izin kartı çıkmaz): `../konusan/README.md`'deki kurulum (`isci.py`, `indir.py`, `gorsel_sunucu.py`). Önce karakter kartı ve mekân, sonra çekimler (çekim başına 4 aday). Seçilenler `sec/sNN.jpg`.
4. `klip_is.py CEKIM:GORSEL:TOHUM ...` klip işlerini yollar (LTX-2.5 tarifleri `isler25.py`); `../konusan/video_sunucu.py` ("ses" verilmeyince) klibi doğal sesiyle üretir. **Bütün işleri sunucuyu açmadan önce koy:** ilk toplu tarif okuması 2 dk, sonradan eklenen her yeni tarif ~35 sn.
5. `secim.json` (`{"01":{"klip":"k01_7","bas":3,"ses":1.0}}`; isteğe bağlı `ses_klip`/`ses_bas`, `zum`, `etiket`, `etiket_bitis`) → `render.sh`: `arka.py` (klipleri dizer) → `props.py` → `miks.py` (doğal ses, anlatımın altında kısılır) → Remotion `src/indexKisa.tsx` (`arka` alanı doluysa `Kisa.tsx` çizim yerine o videoyu kullanır).

Ortam değişkenleri: `CALISMA` (çalışma klasörü), `KISA` (`cikti/kisa_N` klasörü).

## Öğrenilenler

- Yüzlü çekimde başlık yüzü örtmesin: tarife "üst üçte bir boş, yüz tam ortada" yaz. Nesnede "konu geniş, kadrajın ortasında".
- "Crushed garlic" tuhaf çiziliyor (baş üstünde kıyma); "finely chopped garlic, yanında bütün baş ve diş" yaz.
- Bıçağın yanıyla ezme pozu bozuk çıkıyor; havan ve tokmak temiz.
- Etiketli şişede uydurma yazı çıkar: "without label" yetmeyebilir, seçtikten sonra bölgeyi temizle.
- Sayı, saat kadranı ve ekran isteme; süre için kum saati kullan.
- "Kum bitiyor, duruyor" gibi tarifte model kapaktan kum döküyor; kızartmada araya el ya da tava sokabiliyor. Aynı tarifle 2–3 tohum dene, kısa çekimde temiz bölümü kes.
- Kişili uzun çekimde (4 sn) kişi kadrajdan çıkabiliyor: en çok 2,5–3 sn kullan.
- Doğal ses: klibin kendi sesi (cızırtı, bıçak, kapsül) çekim başına hedef düzeye getirilir (`secim.json` → `ses`), anlatımın altında kısılır. Yüklemeden önce konuşma olup olmadığını denetle.
- Süre (51 sn'lik video): görseller ~25 dk, klipler ~55 dk, kurgu 3 dk; L4 kartında toplam ~1,5–2 saat.
- **Colab makinesi:** bağlayıcıdan ~20 dk hiç çağrı gelmeyince, hücre çalışsa bile kapandı (29 Aralık'ta iki kez). En geç 10 dk'da bir `execute_code` ile yokla, her klibi hemen indir.
  Yoklamayı arka plan komutuyla **aynı anda** çağırma: aynı gün iki kez çağrı 15–20 dk takılı kaldı, makine boşta sayılıp kapandı. Ayrı ve kısa çağır; işi biten makineyi hemen kapat.

## LTX-2.5 (29 Aralık 2026'da denendi)

Aynı görsel, tarif ve tohumla altı klip iki sürümde üretilip karşılaştırıldı:

| Çekim | LTX-2.3 | LTX-2.5 |
| :--- | :--- | :--- |
| Havanda ezme (2 deneme) | 1'inde tahtadaki sarımsaklar kayboldu, elde bulanıklık | ikisi de temiz; sarımsak gerçekten eziliyor |
| Kadın kokluyor ("dudaklar kapalı") | ağız açılıyor, hızlı harekette yüz bulanık | tarife uyuyor, yüz hep net |
| Kum saati | kum kapaktan içeri akıyor | üst hazne boşalıyor, alt doluyor, akış inceliyor |
| Tavada kızartma (2 deneme) | alev alan yığın / pembe köpük | ilk 1,2 sn doğal, sonra tavayı kaldırıyor (ikisinde de) |

- Tava, tarife "tava bütün çekim boyunca yerinden oynamaz, kimse dokunmaz, el görünmez, sabit kamera" yazılınca ilk denemede temiz çıktı. Sabit kalması gerekeni açıkça yaz.
- Doğal seste vuruş aralarındaki hışırtı ~12 dB daha az; klipte istenmeyen konuşma çıkmadı.
- **Ses bazen hiç çıkmıyor** (mikrodalga, cızırtı, pompa çekimleri -70 dB'nin altında kaldı): klipleri aldıktan sonra düzeyi ölç; sessizse `secim.json`'da `"ses_klip"` ve `"ses_bas"` ile sesi aynı sahnenin başka klibinden al.
- Birleşen iki damlada ilk deneme saydam bindirme yaptı; tarife "yüzey gerilimi ikisini birden çeker, sıvılar opak kalır, saydam üst üste binmez" yazılınca tek damlada karıştı. İnce cam uç da uzayabiliyor: "cam sert, biçimi ve boyu değişmez" yaz.
- Tarife "static camera" yazılsa bile bazen yavaşça yaklaşıyor; başlığın arkası aydınlanıyorsa klibin ilk bölümünü kullan. İlk 5–10 kare genelde durgun, kurguda atla.
- Süre klip başına %30–40 uzun (49 kare 115 sn, 57 kare 133 sn, 73 kare 169 sn; 2.3'te 82, 94, 129). Kart belleği en çok 13,9 GB, makine belleği ~25 GB.
- Kurulum: `apt-get install aria2`, `python3 ../konusan/indir25.py` (71 GB, ~3,5 dk), sonra `LTX=2.5 /content/ltxenv/bin/python ../konusan/video_sunucu.py`. İş dosyaları aynı.
- Resmî sayfa (`Lightricks/LTX-2.5`) kullanıcı onayı ister; kullanıcı 29 Aralık'ta lisansın izin verdiği herkese açık kopyadan indirmeyi seçti. `indir25.py` her dosyanın parmak izini resmî listeyle karşılaştırır.
- `natten` paketini kurma: indirme adresi (`whl.natten.org`) 29 Aralık'ta boş bir yer tutucu sayfaydı. Kodun yerleşik Triton yedeği çalışıyor.

**Sarımsak Shorts'u 2.5 ile yeniden üretildi (29 Aralık 2026):** 19 çekimin hepsi yeni sürümle. Toplam L4 süresi ~94 dk (makine kapandığı için iki kez kuruldu; ~13 dk boşta kalma dahil).
