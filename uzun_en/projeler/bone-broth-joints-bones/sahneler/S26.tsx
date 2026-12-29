// Sahne 26 — 2024 analizi: 25 deneme, küçük–orta etki; ortalama, söz değil.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t3 = c[2].bas - 0.2;
  const tS = K(1, "effect");
  const a = eout(ilerle(t, tS, 0.5)) * sol(t, t3);
  const p = eout(ilerle(t, K(1, "small"), 0.8));
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [10, 6, 1900], [66, 37, 1790])}>
        <Etiket t={t} bas={K(0, "collagen products")} capa={[1430, 850]} konum={[1690, 700]} metin="COLLAGEN" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "25 trials")} vurgu="25" not="trials, 2024 analysis" x={1570} y={120} genislik={440} />
      <Not t={t} bas={K(0, "less pain")} bitis={t3} metin="Also found less pain" x={1570} y={380} hiza="orta" genislik={460} agirlik={800} boyut={38} />
      {a > 0 && (
        <div style={{ position: "absolute", left: 1300, top: 460, width: 540, opacity: a, fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
          <div style={{ position: "relative", height: 34, borderRadius: 17, background: "#E2DCCB" }}>
            <div style={{ position: "absolute", left: 90, width: 270 * p, top: 0, bottom: 0, borderRadius: 17, background: RENK.altin }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, marginTop: 12 }}>
            <span>SMALL</span><span>MODERATE</span><span style={{ opacity: 0.5 }}>LARGE</span>
          </div>
          <div style={{ textAlign: "center", fontFamily: ANTON, fontSize: 30, color: RENK.gri, marginTop: 8, letterSpacing: 2 }}>ILLUSTRATIVE</div>
        </div>
      )}
      <BaslikBlok t={t} bas={K(2, "average")} satirlar={["AN AVERAGE,"]} x={1860} y={430} boyut={88} hiza="sag" />
      <BaslikBlok t={t} bas={K(2, "not a promise")} satirlar={["NOT A PROMISE"]} x={1860} y={535} boyut={88} hiza="sag" renkler={[RENK.koyuYesil]} />
    </>
  );
};

export default S26;
