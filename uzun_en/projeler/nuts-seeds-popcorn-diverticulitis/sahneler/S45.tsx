// Sahne 45.
import React from "react";
import { BolumKarti, IkonYol, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Kart görselleri: bölümün sahnelerinden 4:3 kırpımlar
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/47", kirp: [140, 310, 1140, 1060] },
  { gorsel: "tam/49", kirp: [380, 270, 1540, 1140 - 60] },
  { gorsel: "tam/50", kirp: [120, 260, 1120, 1010] },
];

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBes = K(0, "five sensible");
  const [sc, al] = pop(t, K(0, "flare-free"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 16 }}>
        {[1, 2, 3, 4, 5].map((n, i) => {
          const [sn, an] = pop(t, tBes + i * 0.16, 0.45);
          return (
            <div key={n} style={{ width: 66, height: 66, borderRadius: "50%", background: RENK.lacivert, color: "#fff", display: "flex",
              alignItems: "center", justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 30, transform: `scale(${sn})`, opacity: an }}>{n}</div>
          );
        })}
        <div style={{ marginLeft: 14, width: 66, height: 66, borderRadius: "50%", background: RENK.yesil, display: "flex", alignItems: "center",
          justifyContent: "center", transform: `scale(${sc})`, opacity: al }}>
          <IkonYol ad="onay" boyut={40} renk="#fff" />
        </div>
      </div>
    </>
  );
};

export default S45;
