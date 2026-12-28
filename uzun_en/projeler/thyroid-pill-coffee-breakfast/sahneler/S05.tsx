// Sahne 5 — tiroit bezi; sağda ilacın adı ve ne işe yaradığı.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const uc = c[2].bas - 0.1;
  const pKart = eout(ilerle(t, K(2, "underactive") - 0.1, 0.5));
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 36, 1870], [30, 55, 1810])}>
        {/* görselin sağ yarısı sola göre açık: çarpma katmanıyla ek yeri gizlenir */}
        <div style={{ position: "absolute", left: 1170, top: 0, width: 750, height: 1080, background: "rgb(254,251,247)", mixBlendMode: "multiply" }} />
        {/* hapın yanındaki çizim artığı örtülür */}
        <div style={{ position: "absolute", left: 795, top: 875, width: 108, height: 130,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, #F6F3E4 0%, #F6F3E4 72%, rgba(246,243,228,0) 100%)` }} />
        <Etiket t={t} bas={K(0, "medicine")} bitis={uc} capa={[955, 915]} konum={[1330, 860]} metin="THE PILL" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "your thyroid gland")} capa={[900, 470]} konum={[1330, 640]} metin="THYROID GLAND" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "levothyroxine")} metin={s.meta.baslik!.satirlar[0]} x={1850} y={220} boyut={100} hiza="sag" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "Synthroid")} metin="for example, Synthroid" x={1850} y={292} boyut={34} hiza="sag" renk={RENK.gri} />
      <Not t={t} bas={K(1, "copy")} metin="A copy of a thyroid hormone" x={1850} y={376} boyut={38} hiza="sag" agirlik={800} />
      <Not t={t} bas={K(1, "replaces")} metin="Replaces what is missing" x={1850} y={436} boyut={38} hiza="sag" agirlik={800} />
      <div style={{ position: "absolute", left: 1150, top: 735, width: 720, height: 200, borderRadius: 26, background: "#FCF8EC",
        border: `4px solid ${RENK.altin}`, boxShadow: "0 10px 26px rgba(48,40,34,0.16)", opacity: pKart }} />
      <Baslik t={t} bas={K(2, "underactive")} metin="UNDERACTIVE THYROID" x={1510} y={798} boyut={58} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "hypothyroidism")} metin="HYPOTHYROIDISM" x={1510} y={878} boyut={68} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S05;
