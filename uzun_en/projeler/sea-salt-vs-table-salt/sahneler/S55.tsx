// Sahne 55 — özet: üç tuz öbeği, sodyum hemen hemen aynı.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gecis = c[1].bas - 0.15;
  const [sc, al] = pop(t, K(1, "extra minerals"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [48, 27, 1824])}>
        <Etiket t={t} bas={K(0, "sea salt")} capa={[960, 660]} konum={[960, 800]} metin="SEA SALT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "table salt")} capa={[460, 660]} konum={[460, 800]} metin="TABLE SALT" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "pink salt")} capa={[1465, 660]} konum={[1465, 800]} metin="PINK SALT" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "same sodium")} bitis={gecis} metin="ABOUT THE SAME SODIUM" x={960} y={80} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "test")} metin="IN ONE TEST" x={960} y={80} boyut={80} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "same sodium") + 0.25} bitis={gecis} vurgu="≈ SAME" not="by weight" x={960} y={170} boyut={58} genislik={300} />
      <VurguRozet t={t} bas={K(1, "only a little less")} vurgu="A LITTLE LESS" not="sodium in pink salt" x={1440} y={180} boyut={56} genislik={430}
        renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 960, top: 868, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "12px 32px", fontFamily: INTER,
        fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.18)" }}>
        EXTRA MINERALS: TOO SMALL TO MATTER
      </div>
    </>
  );
};

export default S55;
