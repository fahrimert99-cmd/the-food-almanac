// Sahne 4 — kanal tanıtımı ve meyan kökü demeti.
import React from "react";
import { ANTON, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "The Food"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "root")} capa={[560, 420]} konum={[260, 860]} metin="LICORICE ROOT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "real licorice")} capa={[1500, 560]} konum={[1640, 240]} metin="REAL LICORICE" renk={RENK.lacivert} />
      </Kamera>
      <div style={{ position: "absolute", left: 60, top: 40, opacity: al * sol(t, s.cumleler[1].bas + 0.4), transform: `scale(${sc})`,
        transformOrigin: "0 50%", background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "8px 36px",
        fontFamily: ANTON, fontSize: 52, letterSpacing: 2, whiteSpace: "nowrap" }}>{MARKA.ad.toUpperCase()}</div>
    </>
  );
};

// kanal adı bu sahnede büyük yazıldığı için filigran gizli
export const ayar = { filigran: false };

export default S04;
