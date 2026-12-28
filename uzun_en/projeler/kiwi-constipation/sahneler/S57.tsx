// Sahne 57 — özet 1: iki kivi, haftada yaklaşık +1, az yan etki.
import React from "react";
import { ANTON, IkonYol, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const hap = (bas: number, x: number, y: number, renk: string, icerik: React.ReactNode, boyut = 32) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
        display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap", background: RENK.kagitAcik,
        border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800, fontSize: boyut,
        letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.18)" }}>{icerik}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [60, 35, 1800])} />
      {hap(K(0, "Two green kiwis"), 960, 120, RENK.yesil,
        <span style={{ fontFamily: ANTON, fontWeight: 400, color: RENK.koyuYesil }}>2 GREEN KIWIS A DAY</span>, 58)}
      <VurguRozet t={t} bas={K(0, "a bowel movement")} vurgu="≈ +1" not="bowel movement a week" x={1670} y={170} genislik={390} />
      {hap(K(0, "adults with constipation"), 540, 890, RENK.lacivert, "ADULTS WITH CONSTIPATION")}
      {hap(K(0, "few side effects"), 1340, 890, RENK.yesil,
        <><IkonYol ad="onay" boyut={36} renk={RENK.yesil} />FEW SIDE EFFECTS</>)}
    </>
  );
};

export default S57;
