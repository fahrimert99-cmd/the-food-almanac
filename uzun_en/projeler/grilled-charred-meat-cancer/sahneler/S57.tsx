// Sahne 57 — her seferinde termometre; polip/kanser öyküsü varsa doktora danış.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; x: number; y: number; ust: string; satirlar: string[] }> = ({ t, bas, x, y, ust, satirlar }) => {
  const a = eout(ilerle(t, bas, 0.5)) * sol(t, 1e9);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: a, transform: `translateY(${(1 - a) * 18}px)`,
      background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 24, padding: "16px 30px 18px",
      boxShadow: "0 10px 26px rgba(48,40,34,0.20)", whiteSpace: "nowrap" }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: RENK.altin }}>{ust}</div>
      {satirlar.map((m) => (
        <div key={m} style={{ fontFamily: ANTON, fontSize: 54, lineHeight: 1.2, color: RENK.lacivert }}>{m}</div>
      ))}
    </div>
  );
};

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      {/* pencere, görselin çerçeve kenarını dışarıda bırakır */}
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [80, 44, 1750], [130, 70, 1660])}>
        <Etiket t={t} bas={K(0, "thermometer")} capa={[850, 420]} konum={[1330, 210]} metin="USE IT EVERY TIME" renk={RENK.yesil} boyut={34}
          bitis={K(1, "how much") - 0.3} />
        <Etiket t={t} bas={K(1, "ask your doctor")} capa={[1320, 760]} konum={[1495, 590]} metin="ASK YOUR DOCTOR" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Kutu t={t} bas={K(1, "colon polyps")} x={60} y={160} ust="IF YOU'VE HAD" satirlar={["COLON POLYPS", "OR CANCER"]} />
      <Kutu t={t} bas={K(1, "how much")} x={1210} y={140} ust="HOW MUCH?" satirlar={["RED AND", "PROCESSED MEAT"]} />
    </>
  );
};

export default S57;
