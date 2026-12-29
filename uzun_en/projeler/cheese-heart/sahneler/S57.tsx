// Sahne 57 — özet: tereyağına karşı daha düşük, doymamış yağlara karşı daha yüksek LDL.
import React from "react";
import { Etiket, INTER, ANTON, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, eout, ilerle } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; sonucBas: number; x: number; ust: string; sonuc: string; renk: string; alt?: string; altBas?: number }> = ({
  t, bas, sonucBas, x, ust, sonuc, renk, alt, altBas = 0,
}) => {
  const [sc, a] = pop(t, bas, 0.5);
  const [sc2, a2] = pop(t, sonucBas, 0.5);
  const a3 = eout(ilerle(t, altBas, 0.4));
  return (
    <div style={{ position: "absolute", left: x, top: 118, width: 520, height: 262, opacity: a, transform: `scale(${sc})`,
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, textAlign: "center", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
      <div style={{ marginTop: 22, fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1, color: RENK.lacivert }}>{ust}</div>
      <div style={{ fontFamily: ANTON, fontSize: 92, lineHeight: 1.3, color: renk, opacity: a2, transform: `scale(${sc2})` }}>{sonuc}</div>
      {alt && <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, color: RENK.lacivert, opacity: a3 }}>{alt}</div>}
    </div>
  );
};

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "cheese")} capa={[640, 620]} konum={[300, 480]} metin="CHEESE" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(1, "unsaturated")} capa={[1300, 620]} konum={[1650, 500]} metin="UNSATURATED FATS" renk={RENK.yesil} />
      </Kamera>
      <Kart t={t} bas={K(0, "In trials")} sonucBas={K(0, "LDL was lower")} x={60} ust="CHEESE vs BUTTER" sonuc="LDL LOWER" renk={RENK.yesil}
        alt="AT SIMILAR SATURATED FAT" altBas={K(0, "similar saturated")} />
      <Kart t={t} bas={K(1, "But")} sonucBas={K(1, "higher")} x={610} ust="CHEESE vs UNSATURATED" sonuc="LDL HIGHER" renk={RENK.mercan} />
    </>
  );
};

export default S57;
