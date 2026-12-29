// Sahne 9 — 5 puan mütevazı ama ölçülebilir: terazi üstünde etiketler.
import React from "react";
import { Etiket, Hap, IkonYol, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s2, a2] = pop(t, K(1, "stage 2"), 0.5);
  const [sn, an] = pop(t, K(1, "normal"), 0.5);
  const [sm, am] = pop(t, K(2, "many"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(2, "measure")} capa={[1420, 640]} konum={[1650, 830]} metin="MEASURABLE" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "5 points")} vurgu="5" not="points: a modest change" x={260} y={110} genislik={390} />
      <div style={{ position: "absolute", left: 1870, top: 130, transform: "translateX(-100%)", display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ transform: `scale(${s2})`, opacity: a2 }}><Hap metin="STAGE 2" renk={RENK.mercan} boyut={32} /></div>
        <div style={{ transform: `scale(${sn})`, opacity: an, display: "flex", alignItems: "center", gap: 14 }}>
          <IkonYol ad="carpi" boyut={46} renk={RENK.mercan} kalinlik={8} />
          <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.lacivert }}>NORMAL</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 440, top: 862, transform: `translate(-50%,-50%) scale(${sm})`, opacity: am }}>
        <Hap metin="MANY HAVE TRIED" renk={RENK.altin} boyut={32} />
      </div>
    </>
  );
};

export default S09;
