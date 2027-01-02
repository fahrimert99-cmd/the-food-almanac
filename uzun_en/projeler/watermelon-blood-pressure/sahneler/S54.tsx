// Sahne 54 — özet: havuzlanmış denemeler ve karışım uyarısı.
import React from "react";
import {
  ANTON, Baslik, Etiket, Hap, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol,
} from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [l1, l2] = s.meta.baslik!.satirlar;
  const bMix = K(1, "mix"), bArg = K(1, "arginine");
  const [s1, a1] = pop(t, K(0, "older adults"), 0.5);
  const [s2, a2] = pop(t, K(0, "on top"), 0.5);
  const kutu = (metin: string, bas: number, y: number, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1270, top: y, width: 570, padding: "18px 0", textAlign: "center", opacity: al,
        transform: `scale(${sc})`, background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24,
        fontFamily: ANTON, fontSize: 54, color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 30, 1920], [0, 60, 1830])}>
        <Etiket t={t} bas={K(1, "watermelon")} capa={[340, 360]} konum={[250, 150]} metin="WATERMELON" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "concentrated")} capa={[815, 650]} konum={[1000, 300]} metin="CONCENTRATED CITRULLINE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Pooled")} metin={l1} x={1555} y={210} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "about")} metin={l2} x={1555} y={335} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1555, top: 440, transform: `translate(-50%, 0) scale(${s1})`, opacity: a1 * sol(t, bMix) }}>
        <Hap metin="OLDER ADULTS" renk={RENK.yesil} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 1555, top: 540, transform: `translate(-50%, 0) scale(${s2})`, opacity: a2 * sol(t, bMix) }}>
        <Hap metin="TOP NUMBER (SYSTOLIC)" renk={RENK.lacivert} boyut={30} />
      </div>
      <div style={{ position: "absolute", left: 1270, top: 450, width: 570, textAlign: "center", fontFamily: INTER, fontWeight: 800,
        fontSize: 28, letterSpacing: 3, color: RENK.altin, opacity: pop(t, K(1, "biggest"), 0.5)[1] }}>BIGGEST EFFECTS</div>
      {kutu("CITRULLINE", K(1, "biggest"), 510, RENK.altin)}
      <div style={{ position: "absolute", left: 1270, top: 632, width: 570, textAlign: "center", fontFamily: ANTON, fontSize: 60,
        color: RENK.altin, opacity: pop(t, bArg, 0.5)[1] }}>+</div>
      {kutu("ARGININE", bArg, 730, RENK.altin)}
    </>
  );
};

export default S54;
