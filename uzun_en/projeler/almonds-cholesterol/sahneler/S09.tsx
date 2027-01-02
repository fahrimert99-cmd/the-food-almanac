// Sahne 9 — terazi: doymuş yağ / rafine nişasta yerine badem; yağ karışımı ve lif.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, INTER } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tMix = K(0, "mix of fats");
  const [sc, al] = pop(t, K(1, "Fiber"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1780])}>
        <Etiket t={t} bas={K(0, "saturated fat")} capa={[900, 500]} konum={[960, 200]} metin="SATURATED FAT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "refined starch")} capa={[1030, 540]} konum={[1070, 760]} metin="REFINED STARCH" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "almonds")} capa={[370, 500]} konum={[300, 200]} metin="ALMONDS" renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, tMix - 0.3, 0.6))} genislik={720} />
      <BaslikBlok t={t} bas={tMix} satirlar={b.satirlar} x={1850} y={330} boyut={128} hiza="sag" />
      <Not t={t} bas={K(0, "your body")} metin="a different mix of fats for your body" x={1850} y={540} hiza="sag" genislik={480} />
      <div style={{ position: "absolute", right: 70, top: 700, transform: `scale(${sc})`, transformOrigin: "100% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 16, background: RENK.kagitAcik, border: `4px solid ${RENK.yesil}`, borderRadius: 999,
        padding: "14px 34px 14px 20px", fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 2, color: RENK.koyuYesil,
        boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>
        <span style={{ background: RENK.yesil, color: "#fff", borderRadius: 999, padding: "4px 18px", fontSize: 28 }}>+</span>
        FIBER, A LITTLE
      </div>
    </>
  );
};

export default S09;
