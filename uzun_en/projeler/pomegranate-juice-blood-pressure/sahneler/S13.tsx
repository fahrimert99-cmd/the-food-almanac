// Sahne 13 — nar suyunda 136/80 → 129/76; plaseboda anlamlı değişim yok.
import React from "react";
import { ANTON, IkonYol, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ y: number; h: number; renk: string; o: number; sc: number; children: React.ReactNode }> = ({ y, h, renk, o, sc, children }) => (
  <div style={{ position: "absolute", left: 1140, top: y, width: 720, height: h, opacity: o, transform: `scale(${sc})`, background: "#FCF8EC",
    border: `4px solid ${renk}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>{children}</div>
);
const yazi = (boyut: number, renk: string): React.CSSProperties => ({ position: "absolute", fontFamily: ANTON, fontSize: boyut,
  lineHeight: 1.1, color: renk, whiteSpace: "nowrap" });
const kucuk: React.CSSProperties = { position: "absolute", left: 40, fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2,
  color: RENK.lacivert, whiteSpace: "nowrap" };

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(0, "pomegranate"), 0.5);
  const [s2, a2] = pop(t, K(1, "placebo"), 0.5);
  const a136 = eout(ilerle(t, K(0, "136"), 0.4));
  const a129 = eout(ilerle(t, K(0, "129"), 0.4));
  const aDeg = eout(ilerle(t, K(1, "didn't change"), 0.4));
  const aNot = eout(ilerle(t, K(0, "average"), 0.4));
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])}>
        {/* kadrandaki bozuk rakamlar örtülür */}
        {[[357, 322], [512, 402], [453, 458]].map(([x, y]) => (
          <div key={x} style={{ position: "absolute", left: x - 13, top: y - 13, width: 26, height: 26, borderRadius: "50%", background: "#F8F7F0" }} />
        ))}
      </Kamera>
      <Kart y={150} h={470} renk={RENK.mercan} o={a1} sc={s1}>
        <div style={{ ...kucuk, top: 26, color: RENK.mercan }}>ON POMEGRANATE</div>
        <div style={{ ...kucuk, top: 66, fontWeight: 600, fontSize: 26, letterSpacing: 0, opacity: aNot }}>average reading · {s.meta.baslik!.not}</div>
        <div style={{ ...yazi(130, "#C9C3B4"), left: 40, top: 120, opacity: aNot * (1 - a136) }}>– / –</div>
        <div style={{ ...yazi(130, RENK.gri), left: 40, top: 120, opacity: a136 }}>136/80</div>
        <div style={{ position: "absolute", left: 500, top: 165, opacity: a129, transform: "rotate(90deg)" }}>
          <IkonYol ad="ok" boyut={90} renk={RENK.altin} kalinlik={7} /></div>
        <div style={{ ...yazi(180, RENK.koyuYesil), left: 40, top: 260, opacity: a129 }}>129/76</div>
      </Kart>
      <Kart y={660} h={230} renk={RENK.lacivert} o={a2} sc={s2}>
        <div style={{ ...kucuk, top: 30 }}>ON THE PLACEBO DRINK</div>
        <div style={{ ...yazi(72, RENK.lacivert), left: 40, top: 90, opacity: aDeg }}>NO MEANINGFUL CHANGE</div>
      </Kart>
    </>
  );
};

export default S13;
