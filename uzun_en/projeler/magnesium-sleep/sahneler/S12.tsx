// Sahne 12
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, INTER, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Konumu x = orta, y = üst olan küçük hap
const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number }> = ({
  t, bas, x, y, metin, renk = RENK.lacivert, boyut = 32,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
      fontSize: boyut, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "Placebo-controlled") + 0.5} capa={[355, 560]} konum={[215, 100]} metin="MAGNESIUM" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "lookalike")} capa={[610, 560]} konum={[840, 150]} metin="NO MAGNESIUM" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={["WHY A", "PLACEBO?"]} x={1860} y={260} boyut={116} hiza="sag" />
      <Cip t={t} bas={K(1, "expecting")} x={1500} y={540} metin="EXPECTING BETTER SLEEP" renk={RENK.altin} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: "rotate(90deg)", transformOrigin: "1500px 668px" }}>
        <Ikon t={t} bas={K(1, "can change")} ad="ok" x={1500} y={668} boyut={76} zemin={RENK.altin} />
      </div>
      <Cip t={t} bas={K(1, "how a night feels")} x={1500} y={730} metin="CAN CHANGE HOW A NIGHT FEELS" renk={RENK.lacivert} boyut={28} />
    </>
  );
};

export default S12;
