// Sahne 10 — günlük yeterli alım; bitkisel omega-3 balık yağı değil.
import React from "react";
import { AbsoluteFill, ANTON, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bit = K(1, "But") - 0.1;
  const kartlar = [
    { bas: K(0, "1.6"), x: 700, sayi: "1.6 g", kim: "MEN" },
    { bas: K(0, "1.1"), x: 1220, sayi: "1.1 g", kim: "WOMEN" },
  ];
  const aU = eout(ilerle(t, K(0, "adequate"), 0.5)) * sol(t, bit);
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "plant")} capa={[1400, 480]} konum={[1520, 200]} renk={RENK.koyuYesil} metin="PLANT OMEGA-3" />
        <Etiket t={t} bas={K(1, "fish")} capa={[640, 470]} konum={[480, 200]} renk={RENK.koyuYesil} metin="FISH OIL" />
      </Kamera>
      <AbsoluteFill style={{ backgroundColor: RENK.kagit, opacity: 0.86 * aU }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", opacity: aU, fontFamily: INTER,
        fontWeight: 800, fontSize: 38, letterSpacing: 6, color: RENK.lacivert }}>ADEQUATE DAILY INTAKE · ALA</div>
      {kartlar.map((k) => {
        const [sc, al] = pop(t, k.bas, 0.55);
        return (
          <div key={k.kim} style={{ position: "absolute", left: k.x, top: 340, width: 420, opacity: al * sol(t, bit),
            transform: `translateX(-50%) scale(${sc})`, textAlign: "center", background: "#FCF8EC",
            border: `4px solid ${RENK.koyuYesil}`, borderRadius: 30, padding: "24px 0 30px" }}>
            <div style={{ fontFamily: ANTON, fontSize: 150, lineHeight: 1.1, color: RENK.koyuYesil }}>{k.sayi}</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 5, color: RENK.lacivert }}>{k.kim}</div>
          </div>
        );
      })}
      {(() => {
        const [sc, al] = pop(t, K(1, "not the same"), 0.5);
        return (
          <div style={{ position: "absolute", left: 960, top: 100, transform: `translateX(-50%) scale(${sc})`, opacity: al,
            fontFamily: ANTON, fontSize: 62, whiteSpace: "nowrap", color: "#fff", background: RENK.mercan, borderRadius: 20, padding: "0 36px" }}>NOT THE SAME</div>
        );
      })()}
    </>
  );
};

export default S10;
