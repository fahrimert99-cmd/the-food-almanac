// Sahne 48: hamilelik uyarısı
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "large amounts"), 0.5);
  const [sc2, al2] = pop(t, K(1, "early delivery"), 0.5);
  const tA = K(1, "advise against");
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "large amounts") + 0.3} capa={[1390, 660]} konum={[1600, 480]} metin="LICORICE" renk={RENK.mercan} />
        <Ikon t={t} bas={tA} ad="carpi" x={1390} y={690} boyut={130} zemin={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "pregnancy")} satirlar={["PREGNANCY"]} x={80} y={140} boyut={112} />
      <div style={{ position: "absolute", left: 84, top: 220, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="LARGE AMOUNTS" renk={RENK.altin} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 500, top: 220, transform: `scale(${sc2})`, transformOrigin: "0 50%", opacity: al2 }}>
        <Hap metin="→ EARLY DELIVERY" renk={RENK.mercan} boyut={32} />
      </div>
      <BaslikBlok t={t} bas={tA} satirlar={["ADVISED", "AGAINST"]} x={1840} y={150} boyut={96} hiza="sag"
        renkler={[RENK.mercan, RENK.mercan]} />
    </>
  );
};

export default S48;
