# 3 boyutlu Shorts denemesi (Three.js)

23 Aralık 2026'da yapılan 67 saniyelik deneme: soğutulmuş pirinç (`cooling-rice-resistant-starch`). Yayınlanmadı; kanal sahibi
"şimdi yapma, bekle" dedi. Hiçbir iş akışı bu klasörü kullanmaz.

Yeniden üretmek (bu klasörde, ~15 dk, ekran kartı gerekmez):

1. `npm pack three@0.180.0`, aç ve `package/` klasörünü `three/` yap. `assets/font`'tan Anton-Regular.ttf, Inter-ExtraBold.otf,
   Inter-Bold.otf dosyalarını buraya kopyala.
2. Sürüm `uzun-en-cooling-rice-resistant-starch` içindeki `ses.tar`'ı `ses/` klasörüne aç; `python3 ses_kur.py`, `python3 efekt.py`.
3. `mkdir kareler`, sonra 4 işçiyle: `for i in 0 1 2 3; do node cek.js kare $i 99999 4 kareler & done; wait` (Playwright gerekir).
   Tek kare denemesi: `node cek.js deneme 4.5 21`.
4. `ffmpeg -framerate 30 -i kareler/%05d.jpg -i son_ses.wav -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest video.mp4`

Sahneler ve zamanlar `sahne.js`'te; metin ve rakamlar projenin `proje.json`'undan gelir.
