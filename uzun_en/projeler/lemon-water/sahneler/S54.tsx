// İki bardak: sevdiysen limonlu, sevmediysen sade su.
import React from "react";
import { Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Alt: React.FC<{ t: number; bas: number; x: number; metin: string; renk: string }> = ({ t, bas, x, metin, renk }) => {
  const [sc, a] = pop(t, bas, 0.5);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: 868, transform: `translate(-50%, 0) scale(${sc})`, opacity: a, whiteSpace: "nowrap",
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER,
      fontWeight: 800, fontSize: 32, color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>{metin}</div>
  );
};

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "enjoy it")} capa={[1330, 350]} konum={[1660, 170]} metin="ENJOY IT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "plain water")} capa={[560, 500]} konum={[260, 170]} metin="PLAIN WATER" renk={RENK.yesil} />
      </Kamera>
      <Alt t={t} bas={K(0, "pleasant glass")} x={1270} metin="A PLEASANT GLASS" renk={RENK.altin} />
      <Alt t={t} bas={K(1, "main job")} x={650} metin="DOES THE MAIN JOB" renk={RENK.yesil} />
    </>
  );
};

export default S54;
