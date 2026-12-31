// Sahne 14 — örnek: LDL 160 → yaklaşık 147; söz değil, örnek.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const sayi = (bas: number, metin: string, x: number, renk: string) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: x, top: 380, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
        fontFamily: ANTON, fontSize: 180, lineHeight: 1.1, color: renk }}>{metin}</div>
    );
  };
  const [sd, ad] = pop(t, K(1, "13"), 0.5);
  const [sn, an] = pop(t, K(2, "not a promise"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])} />
      <Baslik t={t} bas={0.3} metin="AN EXAMPLE" x={1545} y={230} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "LDL")} metin="LDL cholesterol" x={1545} y={310} boyut={36} hiza="orta" genislik={600} agirlik={800} />
      {sayi(K(0, "160"), "160", 1340, RENK.lacivert)}
      {sayi(K(1, "147") - 0.05, "147", 1750, RENK.yesil)}
      <div style={{ position: "absolute", left: 1545, top: 450, transform: `translate(-50%,0) scale(${sd})`, opacity: ad,
        fontFamily: ANTON, fontSize: 60, color: RENK.altin }}>→</div>
      <div style={{ position: "absolute", left: 1545, top: 625, transform: `translate(-50%,0) scale(${sd})`, opacity: ad, whiteSpace: "nowrap",
        background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 999, padding: "8px 34px", fontFamily: INTER, fontWeight: 800,
        fontSize: 34, color: RENK.lacivert }}>average drop: 13</div>
      <div style={{ position: "absolute", left: 1545, top: 760, transform: `translate(-50%,0) scale(${sn})`, opacity: an, whiteSpace: "nowrap",
        background: RENK.lacivert, borderRadius: 999, padding: "14px 38px", fontFamily: INTER, fontWeight: 800, fontSize: 34,
        color: "#fff" }}>AN EXAMPLE, NOT A PROMISE</div>
      <Not t={t} bas={K(2, "respond differently")} metin="people respond differently" x={1545} y={860} boyut={32} hiza="orta" genislik={600} />
    </>
  );
};

export default S14;
