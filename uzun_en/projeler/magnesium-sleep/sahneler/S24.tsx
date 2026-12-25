// Sahne 24 — ilginç ayrıntı: yarıdan fazlası az magnezyum alıyordu; kanda düşük olanlarda takviye yükseltti.
import React from "react";
import { Baslik, Etiket, IkonYol, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "did raise"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1780])}>
        <Etiket t={t} bas={K(1, "magnesium than required")} capa={[590, 800]} konum={[1190, 860]} renk={RENK.koyuYesil} metin="FOOD INTAKE" />
        <Etiket t={t} bas={K(1, "low blood levels")} capa={[760, 370]} konum={[1040, 200]} renk={RENK.koyuYesil} metin="BLOOD LEVELS" />
      </Kamera>
      <Baslik t={t} bas={K(0, "interesting detail")} metin="ONE DETAIL" x={1520} y={210} boyut={44} renk={RENK.altin} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "More than half")} vurgu="58%" not="ate less than required" x={1520} y={300} genislik={480} boyut={150} />
      <Baslik renk={RENK.lacivert} t={t} bas={K(1, "low blood levels")} metin="LOW LEVELS" x={1520} y={640} boyut={92} hiza="orta" />
      <div style={{ position: "absolute", left: 1520, top: 730, transform: `translate(-50%,0) scale(${sc})`, opacity: al, display: "flex",
        alignItems: "center", gap: 14, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `4px solid ${RENK.yesil}`, borderRadius: 999,
        padding: "12px 32px", fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.koyuYesil }}>
        <span style={{ display: "flex", transform: "rotate(-90deg)" }}><IkonYol ad="ok" boyut={40} renk={RENK.yesil} /></span>
        SUPPLEMENT RAISED THEM
      </div>
    </>
  );
};

export default S24;
