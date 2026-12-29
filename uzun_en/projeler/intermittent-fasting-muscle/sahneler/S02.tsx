// Sahne 2 — daha yumuşak günlük programlar farklı görünüyor; ayrıntılar önemli.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(0, "some trials"), 0.5);
  const [s2, a2] = pop(t, K(0, "details"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1900])}>
        <Etiket t={t} bas={K(0, "daily schedule")} capa={[660, 330]} konum={[1020, 190]} metin="DAILY SCHEDULE" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 1420, top: 290, transform: `translate(-50%,0) scale(${s1})`, opacity: a1 }}>
        <Hap metin="SOME TRIALS" renk={RENK.altin} boyut={32} />
      </div>
      <Baslik t={t} bas={K(0, "looked")} metin="NOT ALL" x={1420} y={470} boyut={150} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "different")} metin="THE SAME" x={1420} y={640} boyut={150} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1420, top: 780, transform: `translate(-50%,0) scale(${s2})`, opacity: a2 }}>
        <Hap metin="THE DETAILS MATTER" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S02;
