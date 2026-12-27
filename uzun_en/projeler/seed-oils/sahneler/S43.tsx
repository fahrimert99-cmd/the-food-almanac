// Sahne 43: tereyağı ve 13 g sınırı (yatay oran çubuğu)
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tGun = K(0, "2,000"), t13 = K(0, "13 grams"), tKasik = K(1, "single tablespoon");
  const t7 = K(1, "7 grams"), tYari = K(1, "more than half"), tEkle = K(2, "add up");
  const pCub = eout(ilerle(t, t13, 0.8)), p7 = eout(ilerle(t, t7, 0.8));
  const x = 1080, w = 740;
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 10, 1900], [30, 40, 1780])}>
        <Etiket t={t} bas={tKasik} capa={[440, 610]} konum={[260, 360]} metin="BUTTER" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={tGun} metin="ON A 2,000 CALORIE DAY" x={1450} y={150} hiza="orta" boyut={34} agirlik={800} genislik={760} bitis={tKasik - 0.2} />
      <Baslik t={t} bas={tKasik} metin={b.satirlar[0]} x={1450} y={190} boyut={104} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={t7} vurgu={b.vurgu!} not="saturated fat" x={1450} y={290} boyut={150} genislik={420} />
      {t >= t13 && (
        <div style={{ opacity: pCub }}>
          <div style={{ position: "absolute", left: x, top: 640, width: w * pCub, height: 90, borderRadius: 18,
            background: "#FCF8EC", border: `5px solid ${RENK.lacivert}`, boxSizing: "border-box", overflow: "hidden" }}>
            <div style={{ width: (w * 7 / 13) * p7, height: "100%", background: RENK.altin }} />
          </div>
          <div style={{ position: "absolute", left: x, width: w, top: 570, textAlign: "right", fontFamily: ANTON, fontSize: 48, color: RENK.lacivert }}>ABOUT 13 g</div>
          <div style={{ position: "absolute", left: x, top: 588, fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>SATURATED FAT</div>
        </div>
      )}
      <Baslik t={t} bas={tYari} bitis={tEkle - 0.15} metin="MORE THAN HALF" x={x + (w * 7) / 26} y={780} boyut={44} renk={RENK.mercan} hiza="orta" />
      <div style={{ opacity: sol(t, 1e9) }}>
        <Baslik t={t} bas={tEkle} metin="SPOONS ADD UP" x={1450} y={830} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
      </div>
    </>
  );
};

export default S43;
