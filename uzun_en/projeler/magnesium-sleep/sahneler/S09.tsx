// Sahne 9
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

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

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(0, "medicines")} capa={[640, 620]} konum={[190, 330]} metin="MEDICINES" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "eat less") - 0.1} satirlar={["OLDER ADULTS", "EAT LESS"]} x={1860} y={190} boyut={92} hiza="sag" />
      <Cip t={t} bas={K(0, "long-term")} x={1540} y={390} metin="LONG-TERM ILLNESS" renk={RENK.mercan} />
      <Cip t={t} bas={K(0, "drain")} x={1540} y={480} metin="CAN DRAIN IT FURTHER" renk={RENK.altin} />
    </>
  );
};

export default S09;
