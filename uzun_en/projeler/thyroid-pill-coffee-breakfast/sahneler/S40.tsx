// Sahne 40 — defter sayfalarına not: ne ölçüldü, derleme ne dedi.
import React from "react";
import { ANTON, INTER, IkonYol, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const degis = s.cumleler[1].bas - 0.2;
  const not = (bas: number, y: number, ust: string, ana: string, renk: string, ikon: "onay" | "soru", bitis = 1e9) => {
    const p = eout(ilerle(t, bas, 0.5));
    const a = p * sol(t, bitis);
    return (
      <div style={{ position: "absolute", left: 525, top: y, width: 430, opacity: a, transform: `translateY(${(1 - p) * 16}px)` }}>
        <div style={{ width: 66, height: 66, borderRadius: "50%", background: renk, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IkonYol ad={ikon} boyut={42} renk="#fff" />
        </div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: RENK.altin, marginTop: 14 }}>{ust}</div>
        <div style={{ fontFamily: ANTON, fontSize: 60, lineHeight: 1.12, color: RENK.lacivert, whiteSpace: "pre-line" }}>{ana}</div>
      </div>
    );
  };
  const tSinir = K(1, "evidence limited");
  const [sc, al] = pop(t, tSinir, 0.55);
  const pA = eout(ilerle(t, K(1, "lower absorption"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 45, 1760])}>
        {not(K(0, "blood levels") - 0.1, 250, "MOSTLY MEASURED", "BLOOD\nLEVELS", RENK.yesil, "onay", degis)}
        {not(K(0, "how people felt"), 545, "LESS SO", "HOW PEOPLE\nFELT OVER YEARS", RENK.mercan, "soru", degis)}
        <div style={{ position: "absolute", left: 525, top: 270, width: 430, opacity: eout(ilerle(t, K(1, "review"), 0.5)) }}>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: RENK.altin }}>REVIEW</div>
          <div style={{ fontFamily: ANTON, fontSize: 130, lineHeight: 1.1, color: RENK.lacivert }}>2021</div>
        </div>
        <div style={{ position: "absolute", left: 525, top: 500, opacity: al, transform: `scale(${sc}) rotate(-3deg)`, transformOrigin: "0% 50%",
          border: `5px solid ${RENK.mercan}`, borderRadius: 16, padding: "6px 24px", fontFamily: ANTON, fontSize: 54, lineHeight: 1.15,
          color: RENK.mercan, textAlign: "center" }}>EVIDENCE<br />LIMITED</div>
        <div style={{ position: "absolute", left: 525, top: 710, width: 440, opacity: pA, transform: `translateY(${(1 - pA) * 14}px)` }}>
          <div style={{ fontFamily: ANTON, fontSize: 46, lineHeight: 1.15, color: RENK.koyuYesil }}>CAN LOWER<br />ABSORPTION</div>
        </div>
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(1, "review")} metin={s.meta.etiket} />}
    </>
  );
};

export default S40;
