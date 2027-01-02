// Sahne 5 — bölüm kartı: sudan fazlası (neredeyse %92 su).
import React from "react";
import { BolumKarti, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

// Bölümün görsellerinden 4:3 kırpımlar (08: üstteki üçüncü hortum dışarıda)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/06", kirp: [50, 180, 1050, 930] },
  { gorsel: "tam/07", kirp: [30, 300, 630, 750] },
  { gorsel: "tam/08", kirp: [130, 430, 970, 1060] },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t92 = K(0, "92 percent");
  const p = eout(ilerle(t, t92, 1.0));
  const a = eout(ilerle(t, t92 - 0.1, 0.4));
  const q = eout(ilerle(t, K(1, "something unusual"), 0.5));
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {/* su payı çubuğu; kalan küçük dilim "sıra dışı" sözünde parlar */}
      <div style={{ position: "absolute", left: 140, top: 800, width: 820, opacity: a, fontFamily: INTER, fontWeight: 800 }}>
        <div style={{ position: "relative", height: 44, borderRadius: 22, background: "#E4DCC8", overflow: "hidden" }}>
          <div style={{ width: `${92 * p}%`, height: "100%", background: "#5B8DB8" }} />
          <div style={{ position: "absolute", left: "92%", top: 0, bottom: 0, right: 0, background: RENK.altin, opacity: q }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, fontSize: 28, letterSpacing: 2 }}>
          <span style={{ color: RENK.lacivert }}>ALMOST 92% WATER</span>
          <span style={{ color: RENK.altin, opacity: q }}>THE REST ↑</span>
        </div>
      </div>
    </>
  );
};

export default S05;
