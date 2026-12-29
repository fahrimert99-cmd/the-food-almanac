// Sahne 5 — üst (sistolik) ve alt (diyastolik) sayı.
import React from "react";
import { BaslikBlok, Etiket, INTER, ANTON, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; y: number; ust: string; ad: string; adBas: number; acik: string; acikBas: number; renk: string }> =
  ({ t, bas, y, ust, ad, adBas, acik, acikBas, renk }) => {
    const [sc, al] = pop(t, bas, 0.55);
    if (al <= 0) return null;
    return (
      <div style={{ position: "absolute", left: 1130, top: y, width: 710, height: 196, opacity: al, transform: `scale(${sc})`,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ position: "absolute", left: 34, top: 20, fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 5, color: renk }}>{ust}</div>
        <div style={{ position: "absolute", left: 34, top: 52, fontFamily: ANTON, fontSize: 68, lineHeight: "84px", color: RENK.lacivert,
          opacity: eout(ilerle(t, adBas, 0.4)) }}>{ad}</div>
        <div style={{ position: "absolute", left: 34, top: 142, fontFamily: INTER, fontWeight: 600, fontSize: 30, color: RENK.lacivert,
          opacity: eout(ilerle(t, acikBas, 0.5)) }}>{acik}</div>
      </div>
    );
  };

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tAtis = K(1, "heart beats");
  const tDur = K(2, "rests");
  // kalp atışı halkaları: yalnızca "heart beats" cümlesinde
  const aH = eout(ilerle(t, tAtis, 0.3)) * sol(t, c[2].bas);
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {aH > 0 && [0, 0.5].map((g) => {
            const u = (((t - tAtis) / 1.0 + g) % 1 + 1) % 1;
            return <ellipse key={g} cx={500} cy={610} rx={270 + 80 * u} ry={310 + 80 * u} fill="none" stroke={RENK.mercan}
              strokeWidth={7} opacity={aH * (1 - u) * 0.8} />;
          })}
        </svg>
        <Etiket t={t} bas={K(1, "arteries")} bitis={c[2].bas} capa={[545, 130]} konum={[850, 100]} metin="ARTERIES" renk={RENK.mercan} />
        <Etiket t={t} bas={tDur} capa={[430, 650]} konum={[150, 480]} metin="AT REST" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={0.2} satirlar={s.meta.baslik!.satirlar} x={1485} y={190} boyut={100} hiza="orta" />
      <Kart t={t} bas={K(0, "top number")} y={430} ust="TOP NUMBER" ad="SYSTOLIC" adBas={K(0, "systolic")}
        acik="pressure when your heart beats" acikBas={K(1, "pressure")} renk={RENK.mercan} />
      <Kart t={t} bas={K(2, "bottom number")} y={668} ust="BOTTOM NUMBER" ad="DIASTOLIC" adBas={K(2, "diastolic")}
        acik="pressure while the heart rests" acikBas={K(2, "while")} renk={RENK.yesil} />
    </>
  );
};

export default S05;
