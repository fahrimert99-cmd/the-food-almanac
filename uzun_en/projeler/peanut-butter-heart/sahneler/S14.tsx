// Sahne 14 — bir uyarı: aynı kohortlar, bağımsız doğrulama değil; kanıt kesinliği çok düşük.
import React from "react";
import { Baslik, INTER, Ikon, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tKoh = K(1, "same American cohorts"), tDegil = K(1, "not a second"), tDus = K(2, "very low");
  const tYaz = K(2, "authors");
  const degis = c[2].bas - 0.1;
  const b1 = 1 - eout(ilerle(t, degis, 0.35));
  const kutu = (bas: number, x: number, y: number, w: number, renk: string, metin: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w, height: 90, boxSizing: "border-box", display: "flex",
        alignItems: "center", justifyContent: "center", transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik,
        border: `4px solid ${renk}`, borderRadius: 22, fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1,
        color: RENK.murekkep, whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
    );
  };
  const pc = eout(ilerle(t, tKoh - 0.3, 0.6));
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])} />
      <Panel a={eout(ilerle(t, c[1].bas - 0.3, 0.6))} taraf="sol" genislik={1100} opak={0.97} />
      <Baslik t={t} bas={K(0, "caution")} metin="ONE CAUTION" x={80} y={180} boyut={104} renk={RENK.mercan} />
      {b1 > 0 && (
        <div style={{ opacity: b1 }}>
          {kutu(K(1, "heart disease"), 80, 320, 360, RENK.altin, "2017 STUDY")}
          {kutu(K(1, "numbers"), 480, 320, 360, RENK.altin, "LATER REVIEW")}
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <g opacity={pc} stroke={RENK.lacivert} strokeWidth={5} fill="none" strokeDasharray="12 10">
              <line x1={260} y1={412} x2={420} y2={520} />
              <line x1={660} y1={412} x2={500} y2={520} />
            </g>
          </svg>
          {kutu(tKoh, 130, 522, 660, RENK.koyuYesil, "SAME AMERICAN COHORTS")}
          <Ikon t={t} bas={tDegil} ad="carpi" x={150} y={710} zemin={RENK.mercan} />
          <Baslik t={t} bas={tDegil} metin="NOT INDEPENDENT" x={230} y={680} boyut={66} renk={RENK.lacivert} />
          <Baslik t={t} bas={K(1, "confirmation")} metin="CONFIRMATION" x={230} y={770} boyut={66} renk={RENK.lacivert} />
        </div>
      )}
      <Baslik t={t} bas={tYaz} metin="Authors rated the evidence" x={84} y={350} boyut={40} renk={RENK.lacivert} font="inter" />
      <Baslik t={t} bas={tDus} metin="VERY LOW" x={80} y={510} boyut={170} renk={RENK.mercan} />
      <Baslik t={t} bas={tDus + 0.3} metin="CERTAINTY" x={80} y={690} boyut={110} renk={RENK.lacivert} />
    </>
  );
};

export default S14;
