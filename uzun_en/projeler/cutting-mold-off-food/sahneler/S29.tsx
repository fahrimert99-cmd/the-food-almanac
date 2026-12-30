// Sahne 29 — bıçağı küfe değdirme, taze sargı, tekrar kontrol.
import React from "react";
import { Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani, Baslik, Not } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {/* bıçak ağzı sahte yazıyı örtmek için yeniden boyanır */}
          <defs>
            <linearGradient id="celik29" x1="0" y1="0" x2="0.35" y2="1">
              <stop offset="0%" stopColor="#C9CBC6" /><stop offset="55%" stopColor="#EDEDE8" /><stop offset="100%" stopColor="#BFC1BC" />
            </linearGradient>
          </defs>
          <polygon points="900,854 967,787 1032,741 1097,706 1183,662 1285,622 1350,660 1360,669 1335,682 1227,734 1097,792 988,836 923,853" fill="url(#celik29)" />
          <path d="M 906 851 L 1100 779 L 1345 667" fill="none" stroke="#83857F" strokeWidth={3} />
        </svg>
        <Etiket t={t} bas={K(0, "knife")} capa={[1120, 750]} konum={[1520, 870]} metin="KEEP OUT OF MOLD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "fresh wrap")} capa={[1130, 330]} konum={[1500, 240]} metin="FRESH WRAP" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "check")} capa={[760, 500]} konum={[320, 300]} metin="CHECK NEXT TIME" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "drag")} metin="DON'T DRAG IT" x={80} y={790} boyut={70} renk={RENK.mercan} bitis={K(1, "then") + 0.2} />
      <Not t={t} bas={K(0, "clean food")} metin="into clean food" x={84} y={850} boyut={34} bitis={K(1, "then") + 0.2} />
    </>
  );
};

export default S29;
