// Sahne 33 — yalnızca bütün elma: üstte iki kart, karşılaştırma ürünlü denemeler daha net.
import React from "react";
import { ANTON, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; x: number; renk: string; ust: string; children: React.ReactNode }> = ({ t, bas, x, renk, ust, children }) => {
  const [sc, al] = pop(t, bas, 0.55);
  return (
    <div style={{ position: "absolute", left: x, top: 96, width: 640, height: 196, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.18)", textAlign: "center" }}>
      <div style={{ marginTop: 16, fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: RENK.lacivert }}>{ust}</div>
      {children}
    </div>
  );
};

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [, a0] = pop(t, K(0, "average change"), 0.5);
  const [s1, a1] = pop(t, K(0, "similarly small"), 0.5);
  const [s2, a2] = pop(t, K(1, "about 4"), 0.5);
  const [, a3] = pop(t, K(1, "clearer"), 0.5);
  const satir: React.CSSProperties = { fontFamily: ANTON, lineHeight: 1.15, whiteSpace: "nowrap" };
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 0, 1820])} />
      <Kart t={t} bas={K(0, "average change") - 0.4} x={470} renk={RENK.altin} ust="WHOLE APPLES ONLY">
        <div style={{ position: "absolute", left: 0, right: 0, top: 76, fontFamily: INTER, fontWeight: 600, fontSize: 30, color: RENK.gri,
          opacity: a0 * (1 - a1) }}>average change</div>
        <div style={{ ...satir, marginTop: 18, fontSize: 64, color: RENK.altin, transform: `scale(${s1})`, opacity: a1 }}>SMALL, UNCERTAIN</div>
      </Kart>
      <Kart t={t} bas={K(1, "comparison product") - 0.3} x={1200} renk={RENK.koyuYesil} ust="VS. A COMPARISON PRODUCT">
        <div style={{ ...satir, marginTop: 4, fontSize: 80, color: RENK.koyuYesil, transform: `scale(${s2})`, opacity: a2 }}>≈ 4 LOWER</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.lacivert, opacity: a3 }}>a clearer result</div>
      </Kart>
    </>
  );
};

export default S33;
