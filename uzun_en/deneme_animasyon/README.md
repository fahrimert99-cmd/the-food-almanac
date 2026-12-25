# Açılış canlandırma denemesi (Wan 2.2 I2V A14B)

Çizimleri 5 saniyelik kliplere çevirir ve videonun açılışına koyar. **Hatta bağlı değil**, elle çalıştırılır.

- `sayfa/`: kullanıcının Hugging Face hesabındaki özel `almanac-animasyon` sayfasının kodu (ZeroGPU). Sürümler kilitli:
  derlenmiş hızlandırma paketi yalnızca diffusers 0.38/0.39 ile çalışır; 0.40'tan itibaren çıktı karıncalanma olur.
- `iste.py SN KARE EN BOY ad...`: `isler.json`'daki sahneleri tek istekte canlandırır (832x464, 33 kare = 13 sn kart süresi).
  Hugging Face istenen sürenin 1,5 katını kalan günlük haktan (5 dk, görsel üretimiyle ortak) ayırır; sığmazsa `null` döner.
- `kareler.py KLASOR KLIP GORSEL SANIYE [hiz] [ileri-geri] [bolge=x0,y0,x1,y1]`: duran yerlerde orijinal çizimi korur,
  yalnızca hareket eden yerleri klipten alır; 30 kare/sn, 1920x1080.
- `ortak.patch` + `render.sh CIKTI SON_KARE "1:klasor 2:klasor"`: canlı sahneleri gerçek videonun (etiket, altyazı, ses) içine koyar.
