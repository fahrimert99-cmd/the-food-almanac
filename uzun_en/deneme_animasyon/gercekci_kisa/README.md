# Gerçekçi Shorts (Colab L4)

Var olan bir Shorts'u, aynı anlatım ve aynı yazı şablonuyla, gravür çizimler yerine **fotoğraf gibi, hareketli** çekimlerle yeniden kurar.
**Hatta bağlı değil**, elle çalıştırılır. İlk örnek (29 Aralık 2026, kullanıcının isteği): `garlic-blood-pressure` Shorts 2, 51 sn, 19 çekim.

## Sıra

1. `python3 uzun_en/araclar/kisa.py --proje SLUG --no N` → `kisa_props.json` (kelime zamanları), `kisa_ses.wav`, `kisa_anlatim.wav`.
2. `plan.py`: çekim listesi `(no, başlangıç sn, görsel tarifi, örnek görsel, hareket + ses tarifi)`. Kesmeleri kelime zamanlarına oturt, çekim başına 1,5–5 sn.
   `python3 plan.py` görsel işlerini (`isler/g/*.json`) yazar.
3. Colab L4: `../konusan/README.md`'deki kurulum (`isci.py`, `indir.py`, `gorsel_sunucu.py`). Önce karakter kartı ve mekân, sonra çekimler (çekim başına 4 aday). Seçilenler `sec/sNN.jpg`.
4. `klip_is.py CEKIM:GORSEL:TOHUM ...` klip işlerini yollar; `../konusan/video_sunucu.py` ("ses" verilmeyince) klibi doğal sesiyle üretir. **Bütün işleri sunucuyu açmadan önce koy:** ilk toplu tarif okuması 2 dk, sonradan eklenen her yeni tarif ~35 sn.
5. `secim.json` (`{"01":{"klip":"k01_7","bas":3,"ses":1.0}}`) → `render.sh`: `arka.py` (klipleri dizer) → `props.py` → `miks.py` (doğal ses, anlatımın altında kısılır) → Remotion `src/indexKisa.tsx` (`arka` alanı doluysa `Kisa.tsx` çizim yerine o videoyu kullanır).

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
