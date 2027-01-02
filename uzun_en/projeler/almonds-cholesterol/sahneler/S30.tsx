// Sahne 30 — boş deftere yazılan notlar: uyarı ve kendi LDL değerine bakma.
import React from "react";
import { ANTON, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const yaz = (bas: number, x: number, y: number, metin: string, boyut: number, renk: string, anton = true) => {
    const a = eout(ilerle(t, bas, 0.5));
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) translateY(${(1 - a) * 14}px) rotate(-5deg)`,
        opacity: a, whiteSpace: "nowrap", fontFamily: anton ? ANTON : INTER, fontWeight: anton ? 400 : 800, fontSize: boyut, color: renk }}>{metin}</div>
    );
  };
  return (
    <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 55, 1760])}>
      {yaz(K(0, "study design"), 675, 380, "STUDY DESIGN", 58, RENK.lacivert)}
      {yaz(K(0, "part of that gap"), 690, 450, "may explain part of the gap", 27, RENK.lacivert, false)}
      {yaz(K(1, "higher LDL"), 700, 590, "HIGHER LDL", 58, RENK.koyuYesil)}
      {yaz(K(1, "more room"), 715, 665, "more room to improve", 30, RENK.koyuYesil, false)}
      {yaz(K(2, "latest lab report"), 1170, 320, "YOUR LAB REPORT", 52, RENK.lacivert)}
      {yaz(K(2, "which side"), 1185, 400, "which side are you on?", 30, RENK.lacivert, false)}
      {yaz(K(2, "130"), 1215, 540, "130", 170, RENK.altin)}
      {yaz(K(2, "130") + 0.3, 1200, 420 + 25, "▲ HIGHER", 30, RENK.koyuYesil, false)}
      {yaz(K(2, "130") + 0.45, 1232, 660, "▼ BELOW", 30, RENK.mercan, false)}
    </Kamera>
  );
};

export default S30;
