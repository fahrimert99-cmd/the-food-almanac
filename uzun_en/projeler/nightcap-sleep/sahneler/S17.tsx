// Sahne 17 — uyku döngüleri: solda patika görseli, sağda gecenin iki yarısı.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satirlar = s.meta.baslik?.satirlar ?? ["SLEEP", "IN CYCLES"];
  const tDerin = K(1, "deep sleep"), tRem = K(2, "REM sleep"), tHafiza = K(2, "memory");
  const kart = (bas: number, y: number, ust: string, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: 1330, top: y, width: 500, transform: `scale(${sc})`, opacity: al,
        background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 24, padding: "16px 28px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.16)", fontFamily: INTER, fontWeight: 800 }}>
        <div style={{ fontSize: 22, letterSpacing: 4, color: RENK.altin }}>{ust}</div>
        <div style={{ fontSize: 40, color: renk, marginTop: 4 }}>{metin}</div>
      </div>
    );
  };
  const aH = eout(ilerle(t, tHafiza, 0.5));
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 15, 1850])}>
        <Etiket t={t} bas={K(2, "Toward morning")} capa={[760, 500]} konum={[800, 200]} metin="TOWARD DAWN" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "cycles") - 0.3} satirlar={satirlar} x={1330} y={220} boyut={100} />
      {kart(tDerin, 450, "EARLY NIGHT", "MORE DEEP SLEEP", RENK.lacivert)}
      {kart(tRem, 620, "TOWARD MORNING", "MORE REM SLEEP", RENK.koyuYesil)}
      <div style={{ position: "absolute", left: 1330, top: 790, width: 500, opacity: aH, transform: `translateY(${(1 - aH) * 12}px)`,
        fontFamily: INTER, fontWeight: 600, fontSize: 30, lineHeight: 1.35, color: RENK.lacivert }}>
        Linked with memory and emotional processing
      </div>
    </>
  );
};

export default S17;
