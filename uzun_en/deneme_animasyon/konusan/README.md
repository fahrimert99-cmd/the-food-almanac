# Gerçekçi, konuşan klip (Colab L4)

Fotoğraf gibi bir karakter görselini, verilen ses dosyasıyla konuşan Full HD klibe çevirir: dudak, çene ve yüz ifadesi sesi izler. **Hatta bağlı değil**,
elle çalıştırılır. 29 Aralık 2026'da 10 saniyelik iki kişilik bir sahnede denendi; ağız-ses uyumu ölçüldü (aşağıda).

Modeller (hepsi ücretsiz, giriş istemez): FLUX.2 klein 4B (görsel), LTX-2.3 22B damıtılmış (sesle sürülen klip), Gemma 3 12B (tarif okuyucu), SyncNet (ölçüm).
LTX-2 lisansı yıllık geliri 10 milyon doların altındakilere ücretsizdir; yayınlanan videonun yapay zekâ ile üretildiği belirtilmeli, gerçek kişi taklit edilmemeli.

## Sıra

1. L4 makine aç, adresini ağ iznine ekle. Dosyaları `/content/y/` altına koy, `isci.py`'yi bir hücrede çalıştır (hücre dolu kaldığı sürece makine kapanmaz);
   `/content/is/*.sh` olarak konan her işi başlatır: `kur.sh`, `python3 /content/y/indir.py` (70 GB, ~4 dk), `python3 /content/y/gorsel_sunucu.py`.
2. Görseller: `/content/is/g/AD.json` = `{ad, istem, ref:[karakter kartı, mekân], w:1920, h:1088, tohum:[...]}` → `/content/is/aday/`. Önce karakter kartı ve boş mekân çizilir,
   sonra çekimler ikisi örnek gösterilerek çizilir. İş bitince `/content/g_dur` dosyasıyla kapat (kartı boşaltır).
3. Klipler: `/content/ltxenv/bin/python /content/y/video_sunucu.py`; iş `/content/is/v/AD.json` = `{ad, resim, ses, kare (8k+1), istem, tohum, w:1920, h:1088, mod:1.0}` → `/content/is/klip/`.
4. Ölçüm: `olc.sh` her klip için kayma (kare) ve güven yazar. Güven 4,5 ve üstü iyi.

## Ölçülen süreler (L4, 1920x1088, 24 kare/sn)

Görsel 16 sn; 3 sn'lik klip 129 sn, 4 sn'lik 179 sn, 5 sn'lik 204 sn; ilk yükleme ~2 dk; her yeni tarif ~50 sn. Kart belleği en çok 6,1 GB (ağırlıklar bellekten akıtılır), makine belleği ~26 GB.

## Öğrenilenler

- Tarifte "kadraj dışındaki birine bakıyor" yazma: model o kişiyi önden omuz olarak ekliyor. "Baştan sona tek kişi, ön plan boş" yaz.
- `mod` (sesin gücü) 1.0 en iyisi; 3.0 hem uyumu düşürdü (5,6 → 4,7) hem yabancı kişi ekledi.
- Dudaklar her klipte sesten 2 kare önde: kurguda görüntüyü 2 kare geri al (düzeltince ölçüm 0).
- 1280x704 yalnızca taslak içindir; bıyıklı karakterde uyum Full HD'de 2,2'den 4,7'ye çıktı.
- Bir klibe aynı kişinin iki repliği, arada ~0,8 sn boşlukla konabilir; kurguda ikiye bölünür (karşılıklı konuşma için bir klip iki plan verir).
- Kareleri `bgr24` ile ffmpeg'e verirken `scale=out_color_matrix=bt709` ekle; yoksa kırmızılar turuncuya kayar.

## LTX-2.5 (29 Aralık 2026'da tek klipte denendi)

- Aynı görsel, ses, tarif ve tohumla uyum güveni 5,4'ten 6,2'ye çıktı; kayma yine 2 kare (kurguda aynı düzeltme). Arka plandaki turuncu leke bu sürümde çıkmadı.
- 5 sn'lik 1920x1088 klip ~340 sn (2.3'te 204 sn): süreyi yeni çözücü uzatıyor. Kart belleği 14,3 GB.
- `video_sunucu.py` aynı damıtılmış modelle çalışır (`LTX=2.5`, ek LoRA gerekmez). Kurulum ve konuşmasız çekimlerin karşılaştırması: `../gercekci_kisa/README.md`.
