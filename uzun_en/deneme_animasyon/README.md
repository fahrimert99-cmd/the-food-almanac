# Açılış canlandırma denemesi (Wan 2.2 I2V A14B)

Çizimleri 5 saniyelik kliplere çevirir ve videonun açılışına koyar. **Hatta bağlı değil**, elle çalıştırılır.

- `sayfa/`: kullanıcının Hugging Face hesabındaki özel `almanac-animasyon` sayfasının kodu (ZeroGPU). Sürümler kilitli:
  derlenmiş hızlandırma paketi yalnızca diffusers 0.38/0.39 ile çalışır; 0.40'tan itibaren çıktı karıncalanma olur.
- `iste.py SN KARE EN BOY ad...`: `isler.json`'daki sahneleri tek istekte canlandırır (832x464, 33 kare = 13 sn kart süresi).
  Hugging Face istenen sürenin 1,5 katını kalan günlük haktan (5 dk, görsel üretimiyle ortak) ayırır; sığmazsa `null` döner.
- `kareler.py KLASOR KLIP GORSEL SANIYE [hiz] [ileri-geri] [bolge=x0,y0,x1,y1]`: duran yerlerde orijinal çizimi korur,
  yalnızca hareket eden yerleri klipten alır; 30 kare/sn, 1920x1080.
  İnce detaylı (zincir, kalem) ve doğal hızlı kliplerde `arasiz` kullan; ara kare üretimi leke bırakıyor. Yavaşlatılan duman/dökülme sahnesinde gerekmez.
- 26 Aralık 2026 ayarları (kolajen): `kareler.py a01 k/s1.mp4 g/01.jpg 10.44 0.48 bolge=0,0,985,640`, `a02 k/s2b.mp4 g/02.jpg 5.08 1.0 arasiz`,
  `a03 k/s3b.mp4 g/03.jpg 3.85 1.0 arasiz bolge=0,690,1920,1080`. Etiketler sabit durduğu için nesne az hareket etmeli.
- `ortak.patch` + `render.sh CIKTI SON_KARE "1:klasor 2:klasor"`: canlı sahneleri gerçek videonun (etiket, altyazı, ses) içine koyar.
- `colab/`: aynı işin kullanıcının Colab Pro hesabındaki A100 sürümü (kullanıcı onayladı, 28 Aralık 2026; aylık işlem biriminden harcar, saatte ~12).
  Sıra: `kur.py` (paketler, model indirme) → `cizim.py` (FLUX.2 klein, `cizim.json`) → `wan.py` (`canlandir(...)`). `aktar.py` dosya indirir/yükler.
  **L4 sürümü (28 Aralık 2026'da çalışan; A100 8 denemede açılmadı, makineyi kullanıcı Colab'dan elle açtı):** `cizim.py` aynen, sonra
  `l4_hazirla.py 1` ve `2` (LoRA birleştirilir, 8 bit olarak diske yazılır; iki model birden 52 GB belleğe sığmıyor), sonra `l4_wan.py isler.json`.
  Önce `pip install ftfy`; Colab'daki diffusers 0.43 ve peft 0.22 yetiyor. Makine adresi ağ iznine her seferinde eklenmeli.
  Kullanıcının kendi Colab makinelerine ve oturumlarına dokunma; yalnızca kendi açtığını kapat.
