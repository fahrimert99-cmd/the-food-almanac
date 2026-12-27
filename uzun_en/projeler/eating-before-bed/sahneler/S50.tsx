// Sahne 50
import React from "react";
import { BolumKarti, kelimeZamani, pop, RENK, ANTON, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/52", kirp: [500, 200, 1500, 950] },
  { gorsel: "tam/54", kirp: [460, 200, 1520, 995] },
  { gorsel: "tam/55", kirp: [360, 185, 1540, 1070] },
];

// Bölüm kartı + "five" ile beliren beş adım noktası
const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {[1, 2, 3, 4, 5].map((n, i) => {
        const [sc, al] = pop(t, K(1, "five") + i * 0.16, 0.45);
        return (
          <div key={n} style={{ position: "absolute", left: 140 + i * 112, top: 780, width: 80, height: 80, borderRadius: "50%",
            background: RENK.yesil, color: "#fff", fontFamily: ANTON, fontSize: 40, display: "flex", alignItems: "center",
            justifyContent: "center", transform: `scale(${sc})`, opacity: al }}>{n}</div>
        );
      })}
    </>
  );
};

export default S50;
