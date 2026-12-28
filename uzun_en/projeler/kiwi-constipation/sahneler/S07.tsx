// Sahne 7 — rol oynayabilecek ilaçlar
import React from "react";
import { Baslik, INTER, Kamera, SP, RENK, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cipler: [string, string, number, number][] = [
    ["IRON", "iron", 270, 838],
    ["SOME WATER PILLS", "some water", 650, 838],
    ["CALCIUM CHANNEL BLOCKERS", "calcium", 1370, 838],
    ["NARCOTIC PAIN MEDICINES", "narcotic", 620, 920],
    ["SOME ANTIDEPRESSANTS", "some antidepressants", 1300, 920],
  ];
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])} />
      <Baslik t={t} bas={K(0, "Medicines")} metin="MEDICINES CAN PLAY A PART" x={960} y={92} boyut={80} hiza="orta" renk={RENK.lacivert} />
      {cipler.map(([metin, ifade, x, y]) => {
        const [sc, al] = pop(t, K(0, ifade), 0.5);
        return (
          <div key={metin} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
            background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "12px 30px",
            fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert, whiteSpace: "nowrap",
            boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>{metin}</div>
        );
      })}
    </>
  );
};

export default S07;
