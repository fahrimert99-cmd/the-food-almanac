// Sahne 34 — anason meyan kökü değildir.
import React from "react";
import { BaslikBlok, Etiket, INTER, IkonYol, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "no glycyrrhizin"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        <Etiket t={t} bas={K(0, "anise oil")} capa={[630, 575]} konum={[900, 880]} metin="ANISE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "like licorice")} capa={[1030, 690]} konum={[1420, 660]} metin="BLACK CANDY" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "flavored")} satirlar={s.meta.baslik!.satirlar} x={1850} y={220} boyut={100} hiza="sag" />
      <Not t={t} bas={K(0, "United States")} metin="Many U.S. “licorice” candies" x={1850} y={420} hiza="sag" />
      <div style={{ position: "absolute", left: 1550, top: 500, transform: `translateX(-50%) scale(${sc})`, opacity: al, display: "flex",
        alignItems: "center", gap: 16, background: RENK.kagitAcik, border: `4px solid ${RENK.mercan}`, borderRadius: 999,
        padding: "12px 30px 12px 14px", whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>
        <span style={{ width: 48, height: 48, borderRadius: "50%", background: RENK.mercan, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IkonYol ad="carpi" boyut={28} renk="#fff" />
        </span>
        NO GLYCYRRHIZIN
      </div>
    </>
  );
};

export default S34;
